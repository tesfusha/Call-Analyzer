import crypto from 'node:crypto';
import type { Express, NextFunction, Request, Response } from 'express';
import { APP_VERSION_NAME, UPDATE_VERSION_URL } from '../src/lib/appInfo';
import type { CalendarLang } from '../src/lib/ethiopianCalendar';
import {
  TELEGRAM_BOT_COMMANDS,
  buildFeedbackConfirmedReply,
  escapeTelegramHtml,
  extractTargetUserIdFromBotMessage,
  formatAdminForwardText,
  handleTelegramCallbackData,
  handleTelegramTextCommand,
  sanitizeHttpsUrl,
  type FeedbackCategory,
  type ReleaseManifestInfo,
  type TelegramReplyPayload,
} from '../src/lib/telegramBotCore';

const TELEGRAM_API_ORIGIN = 'https://api.telegram.org';
const CHAT_RATE_WINDOW_MS = 60_000;
const CHAT_RATE_MAX_EVENTS = 30;
const FEEDBACK_RATE_WINDOW_MS = 10 * 60_000;
const FEEDBACK_RATE_MAX_ITEMS = 5;
const MAX_TRACKED_CHATS = 5_000;
const MAX_ADMIN_REPLY_LINKS = 2_000;
const RELEASE_CACHE_TTL_MS = 5 * 60_000;

type TelegramUser = {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  username?: string;
  language_code?: string;
};

type TelegramPhotoSize = {
  file_id: string;
  width?: number;
  height?: number;
  file_size?: number;
};

type TelegramMessage = {
  message_id: number;
  from?: TelegramUser;
  chat: { id: number; type: string };
  text?: string;
  caption?: string;
  photo?: TelegramPhotoSize[];
  reply_to_message?: TelegramMessage;
};

type TelegramCallbackQuery = {
  id: string;
  from: TelegramUser;
  message?: TelegramMessage;
  data?: string;
};

type TelegramUpdate = {
  update_id: number;
  message?: TelegramMessage;
  callback_query?: TelegramCallbackQuery;
};

type AdminMiddleware = (req: Request, res: Response, next: NextFunction) => void | Promise<void>;

const chatLanguageMap = new Map<number, CalendarLang>();
const chatFeedbackModeMap = new Map<number, FeedbackCategory>();
const chatRateMap = new Map<number, number[]>();
const feedbackRateMap = new Map<number, number[]>();
const adminReplyTargetMap = new Map<number, { userChatId: number; lang: CalendarLang }>();

let cachedRelease: { info: ReleaseManifestInfo; fetchedAt: number } | null = null;
let pollingTimer: ReturnType<typeof setTimeout> | null = null;
let pollingActive = false;
let pollingOffset = 0;

function getBotToken(): string {
  return (process.env.TELEGRAM_BOT_TOKEN ?? '').trim();
}

function getAdminChatId(): number | null {
  const raw = (process.env.TELEGRAM_ADMIN_CHAT_ID ?? '').trim();
  if (!/^-?\d{4,20}$/.test(raw)) return null;
  const parsed = Number(raw);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

function getWebhookSecretToken(): string {
  const explicit = (process.env.TELEGRAM_WEBHOOK_SECRET ?? '').trim();
  if (explicit && /^[A-Za-z0-9_-]{8,256}$/.test(explicit)) {
    return explicit;
  }
  const token = getBotToken();
  if (!token) return '';
  return crypto
    .createHmac('sha256', token)
    .update('call-analyzer-eth-telegram-webhook-secret-v1')
    .digest('base64url')
    .slice(0, 64);
}

function getPublicAppUrl(): string {
  const raw = (process.env.APP_URL ?? '').trim();
  if (!raw || raw === 'MY_APP_URL') return '';
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return '';
    return parsed.origin;
  } catch {
    return '';
  }
}

function isSafePublicHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host === '169.254.169.254' ||
      host.endsWith('.local') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function verifyWebhookSecretHeader(req: Request): boolean {
  const expected = getWebhookSecretToken();
  if (!expected) return false;
  const provided = (req.header('x-telegram-bot-api-secret-token') ?? '').trim();
  if (!provided) return false;
  const expectedBuf = Buffer.from(expected, 'utf8');
  const providedBuf = Buffer.from(provided, 'utf8');
  if (expectedBuf.length !== providedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

function allowSlidingWindow(
  map: Map<number, number[]>,
  chatId: number,
  windowMs: number,
  maxEvents: number,
): boolean {
  const now = Date.now();
  const timestamps = (map.get(chatId) ?? []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxEvents) {
    map.set(chatId, timestamps);
    return false;
  }
  timestamps.push(now);
  map.set(chatId, timestamps);
  if (map.size > MAX_TRACKED_CHATS) {
    const oldest = map.keys().next().value;
    if (oldest !== undefined) map.delete(oldest);
  }
  return true;
}

function resolveChatLang(chatId: number, user?: TelegramUser): CalendarLang {
  const saved = chatLanguageMap.get(chatId);
  if (saved) return saved;
  if (user?.language_code?.toLowerCase().startsWith('am')) {
    return 'amharic';
  }
  return 'english';
}

function saveChatLang(chatId: number, lang: CalendarLang): void {
  chatLanguageMap.set(chatId, lang);
  if (chatLanguageMap.size > MAX_TRACKED_CHATS) {
    const oldest = chatLanguageMap.keys().next().value;
    if (oldest !== undefined) chatLanguageMap.delete(oldest);
  }
}

function setFeedbackMode(chatId: number, mode: FeedbackCategory | null): void {
  if (!mode) {
    chatFeedbackModeMap.delete(chatId);
    return;
  }
  chatFeedbackModeMap.set(chatId, mode);
  if (chatFeedbackModeMap.size > MAX_TRACKED_CHATS) {
    const oldest = chatFeedbackModeMap.keys().next().value;
    if (oldest !== undefined) chatFeedbackModeMap.delete(oldest);
  }
}

function trackAdminReplyTarget(adminMsgId: number, userChatId: number, lang: CalendarLang): void {
  adminReplyTargetMap.set(adminMsgId, { userChatId, lang });
  if (adminReplyTargetMap.size > MAX_ADMIN_REPLY_LINKS) {
    const oldest = adminReplyTargetMap.keys().next().value;
    if (oldest !== undefined) adminReplyTargetMap.delete(oldest);
  }
}

async function getLatestReleaseInfo(): Promise<ReleaseManifestInfo> {
  const now = Date.now();
  if (cachedRelease && now - cachedRelease.fetchedAt < RELEASE_CACHE_TTL_MS) {
    return cachedRelease.info;
  }
  const fallback: ReleaseManifestInfo = {
    versionName: APP_VERSION_NAME,
    apkUrl: null,
    notes: null,
  };
  try {
    const res = await fetch(UPDATE_VERSION_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) return fallback;
    const raw = (await res.json()) as Record<string, unknown>;
    const versionName =
      typeof raw.versionName === 'string' && raw.versionName.trim()
        ? raw.versionName.trim().slice(0, 24)
        : APP_VERSION_NAME;
    const apkUrl =
      typeof raw.apkUrl === 'string' ? sanitizeHttpsUrl(raw.apkUrl) : null;
    const notes =
      typeof raw.notes === 'string' && raw.notes.trim()
        ? raw.notes.trim().slice(0, 500)
        : null;
    const info: ReleaseManifestInfo = { versionName, apkUrl, notes };
    cachedRelease = { info, fetchedAt: now };
    return info;
  } catch {
    return fallback;
  }
}

async function callTelegramApi<T = unknown>(
  method: string,
  body?: Record<string, unknown>,
  timeoutMs = 10_000,
): Promise<{ ok: boolean; result?: T; description?: string }> {
  const token = getBotToken();
  if (!token) {
    return { ok: false, description: 'TELEGRAM_BOT_TOKEN is not configured.' };
  }
  try {
    const res = await fetch(`${TELEGRAM_API_ORIGIN}/bot${token}/${method}`, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeoutMs),
    });
    const parsed = (await res.json()) as { ok?: boolean; result?: T; description?: string };
    return {
      ok: Boolean(parsed.ok),
      result: parsed.result,
      description: parsed.description,
    };
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : 'Telegram request failed.';
    const safeMsg = token ? rawMsg.split(token).join('[REDACTED]') : rawMsg;
    return { ok: false, description: safeMsg.slice(0, 180) };
  }
}

async function sendTelegramMessage(
  chatId: number,
  reply: TelegramReplyPayload,
): Promise<{ ok: boolean; messageId?: number }> {
  const res = await callTelegramApi<{ message_id?: number }>('sendMessage', {
    chat_id: chatId,
    text: reply.text,
    parse_mode: reply.parse_mode,
    disable_web_page_preview: reply.disable_web_page_preview ?? true,
    reply_markup: reply.reply_markup,
  });
  return { ok: res.ok, messageId: res.result?.message_id };
}

async function editOrSendTelegramMessage(
  chatId: number,
  messageId: number | undefined,
  reply: TelegramReplyPayload,
): Promise<void> {
  if (typeof messageId === 'number') {
    const edited = await callTelegramApi('editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text: reply.text,
      parse_mode: reply.parse_mode,
      disable_web_page_preview: reply.disable_web_page_preview ?? true,
      reply_markup: reply.reply_markup,
    });
    if (edited.ok || /message is not modified/i.test(edited.description ?? '')) {
      return;
    }
  }
  await sendTelegramMessage(chatId, reply);
}

async function forwardFeedbackToAdmin(params: {
  category: FeedbackCategory;
  msg: TelegramMessage;
  lang: CalendarLang;
}): Promise<boolean> {
  const adminChatId = getAdminChatId();
  if (!adminChatId) return false;

  const largestPhoto =
    Array.isArray(params.msg.photo) && params.msg.photo.length > 0
      ? params.msg.photo[params.msg.photo.length - 1]
      : null;

  const textBody = (params.msg.text ?? params.msg.caption ?? '').trim();
  const formatted = formatAdminForwardText({
    category: params.category,
    userChatId: params.msg.chat.id,
    firstName: params.msg.from?.first_name,
    username: params.msg.from?.username,
    lang: params.lang,
    messageText: textBody || '(Screenshot attached without caption)',
    maxBodyLength: largestPhoto ? 650 : 1500,
  });

  if (largestPhoto?.file_id) {
    const res = await callTelegramApi<{ message_id?: number }>('sendPhoto', {
      chat_id: adminChatId,
      photo: largestPhoto.file_id,
      caption: formatted,
      parse_mode: 'HTML',
    });
    if (res.ok && typeof res.result?.message_id === 'number') {
      trackAdminReplyTarget(res.result.message_id, params.msg.chat.id, params.lang);
      return true;
    }
    return false;
  }

  const sent = await sendTelegramMessage(adminChatId, {
    text: formatted,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
  });
  if (sent.ok && typeof sent.messageId === 'number') {
    trackAdminReplyTarget(sent.messageId, params.msg.chat.id, params.lang);
    return true;
  }
  return false;
}

async function handleAdminDirectReply(msg: TelegramMessage): Promise<boolean> {
  const adminChatId = getAdminChatId();
  if (!adminChatId || msg.chat.id !== adminChatId) return false;
  const replied = msg.reply_to_message;
  if (!replied) return false;

  const replyText = (msg.text ?? msg.caption ?? '').trim();
  if (!replyText) return false;

  const mapped = adminReplyTargetMap.get(replied.message_id);
  let targetChatId = mapped?.userChatId ?? null;
  let targetLang: CalendarLang = mapped?.lang ?? 'english';

  // Fallback after Cloud Run cold starts: only parse #uid:<id> from messages authored by this bot
  if (!targetChatId && replied.from?.is_bot) {
    targetChatId = extractTargetUserIdFromBotMessage(replied.text ?? replied.caption);
    if (targetChatId) {
      targetLang = resolveChatLang(targetChatId);
    }
  }

  if (!targetChatId) return false;

  const header =
    targetLang === 'amharic'
      ? '📩 <b>መልስ ከ Call Analyzer - ETH ቡድን:</b>'
      : '📩 <b>Reply from Call Analyzer - ETH Team:</b>';

  const sent = await sendTelegramMessage(targetChatId, {
    text: `${header}\n\n${escapeTelegramHtml(replyText.slice(0, 2000))}`,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: targetLang === 'amharic' ? '💬 መልስ ላክ' : '💬 Reply Back',
            callback_data: 'fb:feedback',
          },
          {
            text: targetLang === 'amharic' ? '🏠 ዋና ማውጫ' : '🏠 Main Menu',
            callback_data: 'cmd:start',
          },
        ],
      ],
    },
  });

  await sendTelegramMessage(adminChatId, {
    text: sent.ok
      ? `✅ Reply delivered to user <code>#uid:${targetChatId}</code>.`
      : `⚠️ Could not deliver reply to <code>#uid:${targetChatId}</code> (the user may have blocked the bot).`,
    parse_mode: 'HTML',
  });
  return true;
}

async function processTelegramUpdate(update: TelegramUpdate): Promise<void> {
  const webAppUrl = getPublicAppUrl();

  if (update.callback_query) {
    const cb = update.callback_query;
    const chatId = cb.message?.chat?.id;
    await callTelegramApi('answerCallbackQuery', { callback_query_id: cb.id });
    if (typeof chatId !== 'number' || !allowSlidingWindow(chatRateMap, chatId, CHAT_RATE_WINDOW_MS, CHAT_RATE_MAX_EVENTS)) {
      return;
    }

    const currentLang = resolveChatLang(chatId, cb.from);
    const needsRelease = cb.data === 'cmd:info' || cb.data === 'info:whatsnew';
    const release = needsRelease ? await getLatestReleaseInfo() : null;

    const outcome = handleTelegramCallbackData(cb.data ?? '', {
      lang: currentLang,
      firstName: cb.from?.first_name,
      webAppUrl,
      release,
    });
    if (outcome.newLang) saveChatLang(chatId, outcome.newLang);
    if (outcome.setFeedbackMode !== undefined) setFeedbackMode(chatId, outcome.setFeedbackMode);
    await editOrSendTelegramMessage(chatId, cb.message?.message_id, outcome.reply);
    return;
  }

  const msg = update.message;
  if (!msg || typeof msg.chat?.id !== 'number') return;
  const chatId = msg.chat.id;
  if (!allowSlidingWindow(chatRateMap, chatId, CHAT_RATE_WINDOW_MS, CHAT_RATE_MAX_EVENTS)) return;

  // Admin two-way reply shortcut (only active when replying inside TELEGRAM_ADMIN_CHAT_ID)
  if (await handleAdminDirectReply(msg)) {
    return;
  }

  const lang = resolveChatLang(chatId, msg.from);
  const rawText = (msg.text ?? '').trim();

  // Utility command so the owner can quickly read their own numeric Chat ID for TELEGRAM_ADMIN_CHAT_ID
  if (/^\/myid(?:@[a-z0-9_]+)?$/i.test(rawText)) {
    await sendTelegramMessage(chatId, {
      text: `🆔 Your Telegram Chat ID is: <code>${chatId}</code>\n\nAdd this as <code>TELEGRAM_ADMIN_CHAT_ID</code> in Settings → Secrets or Cloud Run to receive user feedback &amp; reply directly from Telegram.`,
      parse_mode: 'HTML',
    });
    return;
  }

  // If user is in Feedback / Bug / Feature capture mode and sends non-command text or a screenshot
  const activeFeedbackMode = chatFeedbackModeMap.get(chatId);
  const isSlashCmd = rawText.startsWith('/');
  if (activeFeedbackMode && !isSlashCmd && (rawText.length > 0 || (msg.photo && msg.photo.length > 0))) {
    if (!allowSlidingWindow(feedbackRateMap, chatId, FEEDBACK_RATE_WINDOW_MS, FEEDBACK_RATE_MAX_ITEMS)) {
      await sendTelegramMessage(chatId, {
        text:
          lang === 'amharic'
            ? '⏳ ብዙ መልዕክቶችን በአጭር ጊዜ ልከዋል። እባክዎ ከጥቂት ደቂቃዎች በኋላ ደግመው ይሞክሩ።'
            : '⏳ You’ve sent several messages recently. Please wait a few minutes before sending another report.',
        parse_mode: 'HTML',
      });
      return;
    }

    setFeedbackMode(chatId, null);
    const deliveredToAdmin = await forwardFeedbackToAdmin({
      category: activeFeedbackMode,
      msg,
      lang,
    });
    const confirm = buildFeedbackConfirmedReply(activeFeedbackMode, deliveredToAdmin, {
      lang,
      firstName: msg.from?.first_name,
      webAppUrl,
    });
    await sendTelegramMessage(chatId, confirm);
    return;
  }

  if (rawText) {
    const needsRelease = /^\/(info|about|app|download|apk|version)\b/i.test(rawText);
    const release = needsRelease ? await getLatestReleaseInfo() : null;
    const outcome = handleTelegramTextCommand(rawText, {
      lang,
      firstName: msg.from?.first_name,
      webAppUrl,
      release,
    });
    if (outcome.newLang) saveChatLang(chatId, outcome.newLang);
    if (outcome.setFeedbackMode !== undefined) setFeedbackMode(chatId, outcome.setFeedbackMode);
    await sendTelegramMessage(chatId, outcome.reply);
    return;
  }

  // Photo sent outside feedback mode: invite user to send as bug/feedback
  if (msg.photo && msg.photo.length > 0) {
    await sendTelegramMessage(chatId, {
      text:
        lang === 'amharic'
          ? '📸 Screenshot ለመላክ መጀመሪያ ከታች <b>🐞 ችግር ሪፖርት አድርግ</b> ወይም <b>💬 አስተያየት ላክ</b> የሚለውን ይጫኑ!'
          : '📸 Want to send that screenshot to our team? Tap <b>🐞 Report a Bug</b> or <b>💬 Send Feedback</b> below first!',
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [
            { text: lang === 'amharic' ? '🐞 ችግር ሪፖርት አድርግ' : '🐞 Report a Bug', callback_data: 'fb:bug' },
            { text: lang === 'amharic' ? '💬 አስተያየት ላክ' : '💬 Send Feedback', callback_data: 'fb:feedback' },
          ],
        ],
      },
    });
  }
}

async function syncBotCommands(): Promise<void> {
  await callTelegramApi('setMyCommands', { commands: TELEGRAM_BOT_COMMANDS });
}

function stopPollingLoop(): void {
  pollingActive = false;
  if (pollingTimer) {
    clearTimeout(pollingTimer);
    pollingTimer = null;
  }
}

async function runPollIteration(): Promise<void> {
  if (!pollingActive) return;
  try {
    const res = await callTelegramApi<TelegramUpdate[]>(
      'getUpdates',
      {
        offset: pollingOffset,
        timeout: 15,
        allowed_updates: ['message', 'callback_query'],
      },
      22_000,
    );
    if (res.ok && Array.isArray(res.result)) {
      for (const upd of res.result) {
        if (typeof upd.update_id === 'number') {
          pollingOffset = Math.max(pollingOffset, upd.update_id + 1);
        }
        try {
          await processTelegramUpdate(upd);
        } catch {
          // Keep polling loop resilient on malformed update
        }
      }
    }
  } catch {
    // Transient network errors retry on next tick
  } finally {
    if (pollingActive) {
      pollingTimer = setTimeout(() => {
        void runPollIteration();
      }, 600);
    }
  }
}

async function startPollingLoop(): Promise<{ ok: boolean; error?: string }> {
  if (!getBotToken()) {
    return { ok: false, error: 'TELEGRAM_BOT_TOKEN is not configured in server environment.' };
  }
  if (pollingActive) return { ok: true };

  const del = await callTelegramApi('deleteWebhook', { drop_pending_updates: false });
  if (!del.ok) {
    return { ok: false, error: del.description ?? 'Failed to clear webhook before polling.' };
  }
  await syncBotCommands();
  pollingActive = true;
  void runPollIteration();
  return { ok: true };
}

export function registerTelegramBotRoutes(app: Express, verifyAdmin: AdminMiddleware): void {
  // Public Telegram Webhook receiver (verified via Telegram Secret Token header)
  app.post('/api/telegram/webhook', (req: Request, res: Response) => {
    if (!getBotToken()) {
      res.status(503).json({ ok: false, error: 'Telegram bot is not configured.' });
      return;
    }
    if (!verifyWebhookSecretHeader(req)) {
      res.status(401).json({ ok: false, error: 'Invalid webhook secret token.' });
      return;
    }
    const update = req.body as TelegramUpdate | undefined;
    if (!update || typeof update !== 'object' || typeof update.update_id !== 'number') {
      res.status(400).json({ ok: false, error: 'Invalid Telegram update payload.' });
      return;
    }

    res.status(200).json({ ok: true });
    void processTelegramUpdate(update).catch(() => {
      // Errors stay contained per update
    });
  });

  // Admin: Inspect Telegram Bot status (never exposes token or webhook secret)
  app.get('/api/telegram/status', verifyAdmin, async (_req: Request, res: Response) => {
    const configured = Boolean(getBotToken());
    const adminForwardingConfigured = Boolean(getAdminChatId());
    const appOrigin = getPublicAppUrl();
    const recommendedWebhookUrl = appOrigin ? `${appOrigin}/api/telegram/webhook` : '';

    if (!configured) {
      res.json({
        configured: false,
        adminForwardingConfigured,
        pollingActive: false,
        recommendedWebhookUrl,
      });
      return;
    }

    const [meRes, hookRes] = await Promise.all([
      callTelegramApi<{ id?: number; username?: string; first_name?: string }>('getMe'),
      callTelegramApi<{
        url?: string;
        pending_update_count?: number;
        last_error_message?: string;
      }>('getWebhookInfo'),
    ]);

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: true,
      adminForwardingConfigured,
      bot: meRes.ok
        ? {
            id: meRes.result?.id ?? null,
            username: meRes.result?.username ?? null,
            firstName: meRes.result?.first_name ?? null,
          }
        : null,
      webhook: hookRes.ok
        ? {
            url: hookRes.result?.url ?? '',
            pendingUpdateCount: hookRes.result?.pending_update_count ?? 0,
            lastErrorMessage: hookRes.result?.last_error_message ?? null,
          }
        : null,
      pollingActive,
      recommendedWebhookUrl,
      error: !meRes.ok ? meRes.description ?? 'Could not reach Telegram Bot API.' : null,
    });
  });

  // Admin: Register Cloud Run / HTTPS webhook + slash commands in one click
  app.post('/api/telegram/webhook/setup', verifyAdmin, async (req: Request, res: Response) => {
    if (!getBotToken()) {
      res.status(503).json({
        ok: false,
        error: 'Set TELEGRAM_BOT_TOKEN in Settings -> Secrets or Cloud Run env vars first.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const appOrigin = getPublicAppUrl();
    const requestedUrl =
      typeof body.webhookUrl === 'string' && body.webhookUrl.trim()
        ? body.webhookUrl.trim()
        : appOrigin
          ? `${appOrigin}/api/telegram/webhook`
          : '';

    if (!requestedUrl || !isSafePublicHttpsUrl(requestedUrl)) {
      res.status(400).json({
        ok: false,
        error: 'A valid public HTTPS webhook URL is required (e.g., your Google Cloud Run URL).',
      });
      return;
    }

    stopPollingLoop();
    await syncBotCommands();
    const secretToken = getWebhookSecretToken();
    const hookRes = await callTelegramApi('setWebhook', {
      url: requestedUrl,
      secret_token: secretToken,
      allowed_updates: ['message', 'callback_query'],
      drop_pending_updates: false,
    });

    if (!hookRes.ok) {
      res.status(502).json({
        ok: false,
        error: hookRes.description ?? 'Telegram rejected the webhook URL.',
      });
      return;
    }

    res.json({
      ok: true,
      webhookUrl: requestedUrl,
      commandsRegistered: TELEGRAM_BOT_COMMANDS.length,
    });
  });

  // Admin: Remove webhook
  app.post('/api/telegram/webhook/delete', verifyAdmin, async (_req: Request, res: Response) => {
    if (!getBotToken()) {
      res.status(503).json({ ok: false, error: 'TELEGRAM_BOT_TOKEN is not configured.' });
      return;
    }
    const delRes = await callTelegramApi('deleteWebhook', { drop_pending_updates: false });
    if (!delRes.ok) {
      res.status(502).json({ ok: false, error: delRes.description ?? 'Failed to remove webhook.' });
      return;
    }
    res.json({ ok: true });
  });

  // Admin: Start/stop dev long-polling for live testing without a public webhook
  app.post('/api/telegram/polling/toggle', verifyAdmin, async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const enable = typeof body.enable === 'boolean' ? body.enable : !pollingActive;
    if (!enable) {
      stopPollingLoop();
      res.json({ ok: true, pollingActive: false });
      return;
    }
    const started = await startPollingLoop();
    if (!started.ok) {
      res.status(502).json({ ok: false, error: started.error ?? 'Could not start polling.' });
      return;
    }
    res.json({ ok: true, pollingActive: true });
  });

  // Auto-start live polling in dev mode so testing works immediately behind private preview URLs.
  // Defer slightly so it never contends with cold server / Vite startup.
  // In production (Google Cloud Run), stay in stateless webhook mode unless TELEGRAM_BOT_MODE=polling.
  const modeEnv = (process.env.TELEGRAM_BOT_MODE ?? '').trim().toLowerCase();
  const shouldAutoPoll =
    Boolean(getBotToken()) &&
    (modeEnv === 'polling' ||
      (process.env.NODE_ENV !== 'production' && modeEnv !== 'webhook' && modeEnv !== 'off'));
  if (shouldAutoPoll) {
    const startTimer = setTimeout(() => {
      void startPollingLoop()
        .then((res) => {
          if (res.ok) {
            console.log('[telegram-bot] Live polling started and support commands synced.');
          }
        })
        .catch((err) => {
          console.warn(
            '[telegram-bot] Live polling skipped:',
            err instanceof Error ? err.message : String(err),
          );
        });
    }, 2_000);
    startTimer.unref?.();
  }
}

export function stopTelegramBotPolling(): void {
  stopPollingLoop();
}
