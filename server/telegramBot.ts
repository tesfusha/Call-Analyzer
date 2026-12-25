import crypto from 'node:crypto';
import type { Express, NextFunction, Request, Response } from 'express';
import { APP_VERSION_NAME, UPDATE_VERSION_URL } from '../src/lib/appInfo.ts';
import type { CalendarLang } from '../src/lib/ethiopianCalendar.ts';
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
  type TelegramInlineKeyboardMarkup,
  type TelegramReplyPayload,
} from '../src/lib/telegramBotCore.ts';

const TELEGRAM_API_ORIGIN = 'https://api.telegram.org';
const CHAT_RATE_WINDOW_MS = 60_000;
const CHAT_RATE_MAX_EVENTS = 30;
const FEEDBACK_RATE_WINDOW_MS = 10 * 60_000;
const FEEDBACK_RATE_MAX_ITEMS = 5;
const MAX_TRACKED_CHATS = 5_000;
const MAX_ADMIN_REPLY_LINKS = 2_000;
const RELEASE_CACHE_TTL_MS = 5 * 60_000;
const LOGIN_CHALLENGE_TTL_MS = 10 * 60_000;
const LOGIN_APPROVED_GRACE_MS = 2 * 60_000;
const MAX_LOGIN_CHALLENGES = 1_000;
const LOGIN_START_RATE_WINDOW_MS = 5 * 60_000;
const LOGIN_START_RATE_MAX = 30;
const BOT_PROFILE_CACHE_TTL_MS = 10 * 60_000;

export type TelegramLoginUser = {
  telegramId: number;
  uid: string;
  displayName: string;
  firstName: string;
  lastName: string;
  username: string | null;
  verifiedAt: number;
};

type TelegramLoginChallenge = {
  nonce: string;
  createdAt: number;
  expiresAt: number;
  lang: CalendarLang;
  mode: 'login' | 'link';
  status: 'pending' | 'approved' | 'cancelled' | 'expired';
  initiatorTelegramId?: number;
  user?: TelegramLoginUser;
  approvedAt?: number;
};

type TelegramUser = {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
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
const loginChallengesMap = new Map<string, TelegramLoginChallenge>();
const loginStartIpRateMap = new Map<string, number[]>();

let cachedRelease: { info: ReleaseManifestInfo; fetchedAt: number } | null = null;
let cachedBotProfile: {
  id: number | null;
  username: string;
  firstName: string;
  fetchedAt: number;
} | null = null;
let pollingTimer: ReturnType<typeof setTimeout> | null = null;
let autoStartTimer: ReturnType<typeof setTimeout> | null = null;
let pollingActive = false;
let pollingOffset = 0;
let pollingForceOverride = false;
let lastPollError: string | null = null;
let lastDeliveryCheckAt = 0;
let cachedDeliveryMode: 'polling' | 'webhook' | 'inactive' = 'inactive';
let deliveryEnsurePromise: Promise<'polling' | 'webhook' | 'inactive'> | null = null;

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

const fallbackEphemeralAuthKey = crypto.randomBytes(32);

function getTelegramLoginSigningKey(overrideSecret?: string): string | Buffer {
  const explicit = (overrideSecret ?? process.env.TELEGRAM_LOGIN_SESSION_SECRET ?? '').trim();
  if (explicit.length >= 16) return explicit;
  const botToken = getBotToken();
  if (botToken) {
    return crypto
      .createHmac('sha256', botToken)
      .update('call-analyzer-eth-telegram-login-signing-v1')
      .digest();
  }
  return fallbackEphemeralAuthKey;
}

function pruneLoginChallenges(now = Date.now()): void {
  for (const [nonce, ch] of loginChallengesMap.entries()) {
    if (
      now > ch.expiresAt + LOGIN_APPROVED_GRACE_MS ||
      (ch.approvedAt && now - ch.approvedAt > LOGIN_APPROVED_GRACE_MS)
    ) {
      loginChallengesMap.delete(nonce);
    }
  }
  while (loginChallengesMap.size > MAX_LOGIN_CHALLENGES) {
    const oldest = loginChallengesMap.keys().next().value;
    if (oldest !== undefined) loginChallengesMap.delete(oldest);
    else break;
  }
}

export function createTelegramLoginChallenge(options?: {
  lang?: string;
  mode?: 'login' | 'link';
  nowMs?: number;
  signingSecret?: string;
}): {
  nonce: string;
  pollToken: string;
  expiresAt: number;
  startParam: string;
} {
  const now = options?.nowMs ?? Date.now();
  pruneLoginChallenges(now);
  const expiresAt = now + LOGIN_CHALLENGE_TTL_MS;
  const expSecHex = Math.floor(expiresAt / 1000)
    .toString(16)
    .padStart(8, '0')
    .slice(-8);
  const randHex = crypto.randomBytes(8).toString('hex');
  const key = getTelegramLoginSigningKey(options?.signingSecret);
  const nonceSig = crypto
    .createHmac('sha256', key)
    .update(`nonce:${randHex}:${expSecHex}`)
    .digest('hex')
    .slice(0, 8);
  const nonce = `${randHex}${expSecHex}${nonceSig}`; // 32 hex chars -> login_<32> = 38 chars
  const lang: CalendarLang =
    options?.lang === 'am' || options?.lang === 'amharic' ? 'amharic' : 'english';
  const mode: 'login' | 'link' = options?.mode === 'link' ? 'link' : 'login';

  loginChallengesMap.set(nonce, {
    nonce,
    createdAt: now,
    expiresAt,
    lang,
    mode,
    status: 'pending',
  });

  const pollSig = crypto
    .createHmac('sha256', key)
    .update(`poll:${nonce}:${expiresAt}`)
    .digest('base64url')
    .slice(0, 32);
  const pollToken = `${expiresAt}.${pollSig}`;

  return {
    nonce,
    pollToken,
    expiresAt,
    startParam: `login_${nonce}`,
  };
}

export function verifyTelegramPollToken(
  nonce: string,
  pollToken: string,
  signingSecret?: string,
): { valid: boolean; expiresAt: number } {
  if (!/^[a-f0-9]{32}$/i.test(nonce)) {
    return { valid: false, expiresAt: 0 };
  }
  const parts = pollToken.trim().split('.');
  if (parts.length !== 2) return { valid: false, expiresAt: 0 };
  const expiresAt = Number(parts[0]);
  const providedSig = parts[1];
  if (!Number.isSafeInteger(expiresAt) || !providedSig) {
    return { valid: false, expiresAt: 0 };
  }
  const key = getTelegramLoginSigningKey(signingSecret);
  const expectedSig = crypto
    .createHmac('sha256', key)
    .update(`poll:${nonce.toLowerCase()}:${expiresAt}`)
    .digest('base64url')
    .slice(0, 32);
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  const providedBuf = Buffer.from(providedSig, 'utf8');
  if (expectedBuf.length !== providedBuf.length) {
    return { valid: false, expiresAt: 0 };
  }
  return {
    valid: crypto.timingSafeEqual(expectedBuf, providedBuf),
    expiresAt,
  };
}

export function signTelegramSessionToken(
  user: TelegramLoginUser,
  signingSecret?: string,
): string {
  const payloadB64 = Buffer.from(
    JSON.stringify({
      uid: user.uid,
      telegramId: user.telegramId,
      username: user.username,
      displayName: user.displayName,
      verifiedAt: user.verifiedAt,
    }),
    'utf8',
  ).toString('base64url');
  const key = getTelegramLoginSigningKey(signingSecret);
  const sig = crypto
    .createHmac('sha256', key)
    .update(`session:${payloadB64}`)
    .digest('base64url');
  return `${payloadB64}.${sig}`;
}

export function verifyTelegramSessionToken(
  sessionToken: string,
  signingSecret?: string,
): TelegramLoginUser | null {
  const parts = (sessionToken ?? '').trim().split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;
  const key = getTelegramLoginSigningKey(signingSecret);
  const expectedSig = crypto
    .createHmac('sha256', key)
    .update(`session:${payloadB64}`)
    .digest('base64url');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  const sigBuf = Buffer.from(sig, 'utf8');
  if (expectedBuf.length !== sigBuf.length || !crypto.timingSafeEqual(expectedBuf, sigBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as Partial<TelegramLoginUser>;
    if (
      !parsed ||
      typeof parsed.telegramId !== 'number' ||
      !Number.isSafeInteger(parsed.telegramId) ||
      parsed.telegramId <= 0 ||
      typeof parsed.displayName !== 'string'
    ) {
      return null;
    }
    return {
      telegramId: parsed.telegramId,
      uid: `tg:${parsed.telegramId}`,
      displayName: parsed.displayName.slice(0, 80),
      firstName: '',
      lastName: '',
      username: typeof parsed.username === 'string' ? parsed.username.slice(0, 40) : null,
      verifiedAt: typeof parsed.verifiedAt === 'number' ? parsed.verifiedAt : Date.now(),
    };
  } catch {
    return null;
  }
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

function resolvePublicOriginForRequest(req: Request): string {
  const envOrigin = getPublicAppUrl();
  if (envOrigin) return envOrigin;
  const protoHeader = (req.header('x-forwarded-proto') ?? req.protocol ?? '').split(',')[0].trim().toLowerCase();
  const hostHeader = (req.header('x-forwarded-host') ?? req.header('host') ?? '').split(',')[0].trim();
  if (protoHeader !== 'https' || !hostHeader || !/^[a-z0-9.-]+(?::\d{1,5})?$/i.test(hostHeader)) {
    return '';
  }
  const candidate = `https://${hostHeader}`;
  return isSafePublicHttpsUrl(candidate) ? new URL(candidate).origin : '';
}

let warnedMissingAppUrl = false;
/** Request headers can be forged, so only APP_URL may decide where Telegram sends the bot's messages. */
function warnMissingAppUrlOnce(): void {
  if (warnedMissingAppUrl) return;
  warnedMissingAppUrl = true;
  console.warn(
    '[telegram-bot] APP_URL is not set, so the webhook is not registered automatically. ' +
      'Set APP_URL to this service\'s https address.',
  );
}

function isPrivatePreviewOrigin(rawUrl: string): boolean {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase();
    return (
      host.startsWith('ais-dev-') ||
      host.startsWith('ais-pre-') ||
      host === 'localhost' ||
      host === '127.0.0.1'
    );
  } catch {
    return true;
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

async function getBotProfile(): Promise<{
  id: number | null;
  username: string;
  firstName: string;
} | null> {
  const now = Date.now();
  if (cachedBotProfile && now - cachedBotProfile.fetchedAt < BOT_PROFILE_CACHE_TTL_MS) {
    return {
      id: cachedBotProfile.id,
      username: cachedBotProfile.username,
      firstName: cachedBotProfile.firstName,
    };
  }
  const meRes = await callTelegramApi<{ id?: number; username?: string; first_name?: string }>('getMe');
  if (!meRes.ok || !meRes.result?.username) {
    return null;
  }
  cachedBotProfile = {
    id: meRes.result.id ?? null,
    username: meRes.result.username.trim(),
    firstName: (meRes.result.first_name ?? 'Call Analyzer Bot').trim(),
    fetchedAt: now,
  };
  return {
    id: cachedBotProfile.id,
    username: cachedBotProfile.username,
    firstName: cachedBotProfile.firstName,
  };
}

function buildLoginStartPromptReply(
  nonce: string,
  user: TelegramUser | undefined,
  lang: CalendarLang,
  mode: 'login' | 'link',
): TelegramReplyPayload {
  const isAm = lang === 'amharic';
  const fullName = [user?.first_name, user?.last_name].filter(Boolean).join(' ').trim();
  const identityLabel = fullName
    ? user?.username
      ? `${escapeTelegramHtml(fullName)} (@${escapeTelegramHtml(user.username)})`
      : escapeTelegramHtml(fullName)
    : user?.username
      ? `@${escapeTelegramHtml(user.username)}`
      : `Telegram #${user?.id ?? ''}`;

  const text = isAm
    ? [
        mode === 'link'
          ? '🔗 <b>Telegram መለያዎን ከ Call Analyzer - ETH ጋር ያገናኙ</b>'
          : '🔐 <b>ወደ Call Analyzer - ETH መግባትዎን ያረጋግጡ</b>',
        '',
        `መለያ: <b>${identityLabel}</b>`,
        'ይህን መግቢያ እርስዎ ከመተግበሪያው ከጀመሩት ከታች <b>✅ አዎ ግባ</b> የሚለውን ይጫኑ።',
      ].join('\n')
    : [
        mode === 'link'
          ? '🔗 <b>Link Telegram to Call Analyzer - ETH</b>'
          : '🔐 <b>Confirm Sign-In to Call Analyzer - ETH</b>',
        '',
        `Account: <b>${identityLabel}</b>`,
        'Only tap <b>✅ Confirm Sign-In</b> if you started this login in the app.',
      ].join('\n');

  return {
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: isAm ? '✅ አዎ ግባ' : '✅ Confirm Sign-In',
            callback_data: `tgauth:confirm:${nonce}`,
          },
          {
            text: isAm ? '❌ ሰርዝ' : '❌ Cancel',
            callback_data: `tgauth:cancel:${nonce}`,
          },
        ],
      ],
    },
  };
}

function buildLoginExpiredReply(lang: CalendarLang): TelegramReplyPayload {
  const isAm = lang === 'amharic';
  return {
    text: isAm
      ? '⏱ የዚህ መግቢያ ሊንክ ጊዜው አልፎበታል። እባክዎ ወደ Call Analyzer - ETH ተመልሰው እንደገና "Continue with Telegram" ይጫኑ።'
      : '⏱ This login link has expired or was already used. Return to Call Analyzer - ETH and tap "Continue with Telegram" again.',
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [{ text: isAm ? '🏠 ዋና ማውጫ' : '🏠 Main Menu', callback_data: 'cmd:start' }],
      ],
    },
  };
}

function verifySignedLoginNonce(
  nonce: string,
  signingSecret?: string,
): { valid: boolean; expiresAt: number } {
  const clean = nonce.toLowerCase();
  if (!/^[a-f0-9]{32}$/.test(clean)) {
    return { valid: false, expiresAt: 0 };
  }
  const key = getTelegramLoginSigningKey(signingSecret);
  const randHex = clean.slice(0, 16);
  const expSecHex = clean.slice(16, 24);
  const providedSig = clean.slice(24, 32);
  const expectedSig = crypto
    .createHmac('sha256', key)
    .update(`nonce:${randHex}:${expSecHex}`)
    .digest('hex')
    .slice(0, 8);
  const sigMatch =
    providedSig.length === expectedSig.length &&
    crypto.timingSafeEqual(Buffer.from(providedSig, 'utf8'), Buffer.from(expectedSig, 'utf8'));
  const expiresAt = Number.parseInt(expSecHex, 16) * 1000;
  if (!sigMatch || !Number.isFinite(expiresAt) || Date.now() > expiresAt) {
    return { valid: false, expiresAt: 0 };
  }
  return { valid: true, expiresAt };
}

export function resolveTelegramLoginStartCommand(
  rawText: string,
  fromUser: TelegramUser | undefined,
  lang: CalendarLang,
  signingSecret?: string,
): { handled: boolean; reply?: TelegramReplyPayload } {
  const match = /^\/start(?:@[a-z0-9_]+)?\s+login_([a-f0-9]{32})$/i.exec(rawText.trim());
  if (!match) return { handled: false };
  const nonce = match[1].toLowerCase();
  const verified = verifySignedLoginNonce(nonce, signingSecret);
  const now = Date.now();
  if (!verified.valid) {
    return { handled: true, reply: buildLoginExpiredReply(lang) };
  }

  let challenge = loginChallengesMap.get(nonce);
  if (!challenge) {
    challenge = {
      nonce,
      createdAt: now,
      expiresAt: verified.expiresAt,
      lang,
      mode: 'login',
      status: 'pending',
    };
    loginChallengesMap.set(nonce, challenge);
  }
  if (challenge.status !== 'pending' || now > challenge.expiresAt) {
    return { handled: true, reply: buildLoginExpiredReply(lang) };
  }
  if (fromUser?.id) {
    challenge.initiatorTelegramId = fromUser.id;
  }
  return {
    handled: true,
    reply: buildLoginStartPromptReply(nonce, fromUser, lang, challenge.mode),
  };
}

export function resolveTelegramLoginCallback(
  callbackData: string,
  fromUser: TelegramUser,
  lang: CalendarLang,
  webAppUrl?: string,
  signingSecret?: string,
): { handled: boolean; reply?: TelegramReplyPayload } {
  const match = /^tgauth:(confirm|cancel):([a-f0-9]{32})$/i.exec(callbackData.trim());
  if (!match) return { handled: false };
  const action = match[1].toLowerCase() as 'confirm' | 'cancel';
  const nonce = match[2].toLowerCase();
  let challenge = loginChallengesMap.get(nonce);
  const now = Date.now();

  // Reconstruct valid signed challenge if server restarted or a different instance handled /start
  if (!challenge) {
    const verified = verifySignedLoginNonce(nonce, signingSecret);
    if (verified.valid) {
      challenge = {
        nonce,
        createdAt: now,
        expiresAt: verified.expiresAt,
        lang,
        mode: 'login',
        status: 'pending',
      };
      loginChallengesMap.set(nonce, challenge);
    }
  }

  if (!challenge || now > challenge.expiresAt || challenge.status !== 'pending') {
    return { handled: true, reply: buildLoginExpiredReply(lang) };
  }

  if (challenge.initiatorTelegramId && challenge.initiatorTelegramId !== fromUser.id) {
    return {
      handled: true,
      reply: {
        text: '⚠️ This sign-in confirmation belongs to a different Telegram account.',
        parse_mode: 'HTML',
      },
    };
  }

  const isAm = lang === 'amharic';
  if (action === 'cancel') {
    challenge.status = 'cancelled';
    return {
      handled: true,
      reply: {
        text: isAm
          ? '❌ መግባቱ ተሰርዟል። አሁን ወደ መተግበሪያው መመለስ ይችላሉ።'
          : '❌ Sign-in cancelled. You can close Telegram and return to the app.',
        parse_mode: 'HTML',
        reply_markup: {
          inline_keyboard: [
            [{ text: isAm ? '🏠 ዋና ማውጫ' : '🏠 Main Menu', callback_data: 'cmd:start' }],
          ],
        },
      },
    };
  }

  const firstName = (fromUser.first_name ?? '').trim().slice(0, 60);
  const lastName = (fromUser.last_name ?? '').trim().slice(0, 60);
  const username = fromUser.username ? fromUser.username.trim().replace(/^@/, '').slice(0, 40) : null;
  const fullName = [firstName, lastName].filter(Boolean).join(' ').trim();
  const displayName = fullName || (username ? `@${username}` : `Telegram ${fromUser.id}`);

  challenge.status = 'approved';
  challenge.approvedAt = now;
  challenge.user = {
    telegramId: fromUser.id,
    uid: `tg:${fromUser.id}`,
    displayName,
    firstName,
    lastName,
    username,
    verifiedAt: now,
  };

  const safeWebUrl = sanitizeHttpsUrl(webAppUrl);
  const rows: TelegramInlineKeyboardMarkup['inline_keyboard'] = [];
  if (safeWebUrl) {
    rows.push([
      {
        text: isAm ? '🌐 ወደ መተግበሪያው ተመለስ' : '🌐 Return to Web App',
        url: safeWebUrl,
      },
    ]);
  }
  rows.push([{ text: isAm ? '🏠 ዋና ማውጫ' : '🏠 Main Menu', callback_data: 'cmd:start' }]);

  return {
    handled: true,
    reply: {
      text: isAm
        ? `✅ በ<b>${escapeTelegramHtml(displayName)}</b> መግባት ተሳክቷል!\n\nአሁን ወደ <b>Call Analyzer - ETH</b> ይመለሱ — መለያዎ ተከፍቷል።`
        : `✅ Signed in as <b>${escapeTelegramHtml(displayName)}</b>!\n\nReturn to <b>Call Analyzer - ETH</b> — your workspace is unlocked.`,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
      reply_markup: { inline_keyboard: rows },
    },
  };
}

export function getTelegramLoginChallengeStatus(
  nonce: string,
  pollToken: string,
  signingSecret?: string,
): {
  validToken: boolean;
  status: 'pending' | 'approved' | 'cancelled' | 'expired';
  user?: TelegramLoginUser;
  sessionToken?: string;
} {
  const tokenCheck = verifyTelegramPollToken(nonce, pollToken, signingSecret);
  if (!tokenCheck.valid) {
    return { validToken: false, status: 'expired' };
  }
  const cleanNonce = nonce.toLowerCase();
  const challenge = loginChallengesMap.get(cleanNonce);
  const now = Date.now();
  if (!challenge) {
    return { validToken: true, status: now > tokenCheck.expiresAt ? 'expired' : 'pending' };
  }
  if (challenge.status === 'approved' && challenge.user) {
    return {
      validToken: true,
      status: 'approved',
      user: challenge.user,
      sessionToken: signTelegramSessionToken(challenge.user, signingSecret),
    };
  }
  if (challenge.status === 'cancelled') {
    return { validToken: true, status: 'cancelled' };
  }
  if (now > challenge.expiresAt || now > tokenCheck.expiresAt) {
    challenge.status = 'expired';
    return { validToken: true, status: 'expired' };
  }
  return { validToken: true, status: 'pending' };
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
    const authOutcome = resolveTelegramLoginCallback(cb.data ?? '', cb.from, currentLang, webAppUrl);
    if (authOutcome.handled && authOutcome.reply) {
      await editOrSendTelegramMessage(chatId, cb.message?.message_id, authOutcome.reply);
      if ((cb.data ?? '').trim().toLowerCase().startsWith('tgauth:confirm:')) {
        const adminChatId = getAdminChatId();
        if (adminChatId) {
          const fullName = [cb.from.first_name, cb.from.last_name].filter(Boolean).join(' ').trim();
          const label = fullName || (cb.from.username ? `@${cb.from.username}` : `User ${cb.from.id}`);
          const handleLine = cb.from.username
            ? ` (@${escapeTelegramHtml(cb.from.username)})`
            : '';
          void sendTelegramMessage(adminChatId, {
            text: `🔐 <b>Telegram Sign-In Confirmed</b>\nUser: <b>${escapeTelegramHtml(label)}</b>${handleLine}\nTelegram ID: <code>${cb.from.id}</code>`,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }).catch(() => {});
        }
      }
      return;
    }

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
    const loginStartOutcome = resolveTelegramLoginStartCommand(rawText, msg.from, lang);
    if (loginStartOutcome.handled && loginStartOutcome.reply) {
      saveChatLang(chatId, lang);
      await sendTelegramMessage(chatId, loginStartOutcome.reply);
      return;
    }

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
  pollingForceOverride = false;
  if (autoStartTimer) {
    clearTimeout(autoStartTimer);
    autoStartTimer = null;
  }
  if (pollingTimer) {
    clearTimeout(pollingTimer);
    pollingTimer = null;
  }
}

async function runPollIteration(): Promise<void> {
  if (!pollingActive) return;
  let nextDelayMs = 250;
  try {
    const res = await callTelegramApi<TelegramUpdate[]>(
      'getUpdates',
      {
        offset: pollingOffset,
        timeout: 10,
        allowed_updates: ['message', 'callback_query'],
      },
      16_000,
    );
    if (res.ok && Array.isArray(res.result)) {
      lastPollError = null;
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
    } else if (!res.ok) {
      const desc = res.description ?? 'getUpdates failed';
      lastPollError = desc;
      if (/webhook is active/i.test(desc)) {
        if (pollingForceOverride) {
          await callTelegramApi('deleteWebhook', { drop_pending_updates: false });
          nextDelayMs = 400;
        } else {
          // Another production deployment registered a webhook; pause passive dev polling cleanly
          stopPollingLoop();
          cachedDeliveryMode = 'webhook';
          return;
        }
      } else if (/terminated by other getUpdates/i.test(desc)) {
        nextDelayMs = 2_500;
      } else {
        nextDelayMs = 1_500;
      }
    }
  } catch (err) {
    lastPollError = err instanceof Error ? err.message : 'Polling network error';
    nextDelayMs = 1_500;
  } finally {
    if (pollingActive) {
      pollingTimer = setTimeout(() => {
        void runPollIteration();
      }, nextDelayMs);
    }
  }
}

async function startPollingLoop(options?: {
  forceDeleteWebhook?: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  if (!getBotToken()) {
    return { ok: false, error: 'TELEGRAM_BOT_TOKEN is not configured in server environment.' };
  }
  const forceDelete = options?.forceDeleteWebhook !== false;
  if (pollingActive) {
    if (forceDelete) {
      pollingForceOverride = true;
      if (lastPollError && /webhook is active/i.test(lastPollError)) {
        await callTelegramApi('deleteWebhook', { drop_pending_updates: false });
        lastPollError = null;
      }
    }
    cachedDeliveryMode = 'polling';
    return { ok: true };
  }

  if (!forceDelete) {
    const hookInfo = await callTelegramApi<{ url?: string; last_error_message?: string }>(
      'getWebhookInfo',
    );
    const activeUrl = (hookInfo.result?.url ?? '').trim();
    const hasHookErr = Boolean((hookInfo.result?.last_error_message ?? '').trim());
    if (hookInfo.ok && activeUrl && !isPrivatePreviewOrigin(activeUrl) && !hasHookErr) {
      cachedDeliveryMode = 'webhook';
      return { ok: true };
    }
  }

  const del = await callTelegramApi('deleteWebhook', { drop_pending_updates: false });
  if (!del.ok) {
    return { ok: false, error: del.description ?? 'Failed to clear webhook before polling.' };
  }
  await syncBotCommands();
  pollingForceOverride = forceDelete;
  lastPollError = null;
  pollingActive = true;
  cachedDeliveryMode = 'polling';
  void runPollIteration();
  return { ok: true };
}

async function ensureBotDelivery(
  options?: { force?: boolean },
): Promise<'polling' | 'webhook' | 'inactive'> {
  const modeEnv = (process.env.TELEGRAM_BOT_MODE ?? '').trim().toLowerCase();
  if (!getBotToken() || modeEnv === 'off') {
    cachedDeliveryMode = 'inactive';
    return 'inactive';
  }

  const now = Date.now();
  if (pollingActive && !lastPollError) {
    cachedDeliveryMode = 'polling';
    return 'polling';
  }
  if (!options?.force && cachedDeliveryMode !== 'inactive' && now - lastDeliveryCheckAt < 20_000) {
    return cachedDeliveryMode;
  }
  if (deliveryEnsurePromise) {
    return deliveryEnsurePromise;
  }

  deliveryEnsurePromise = (async () => {
    try {
      const origin = getPublicAppUrl();
      const isProduction = process.env.NODE_ENV === 'production';
      if (!origin && isProduction && modeEnv !== 'polling') {
        // Keep a webhook the admin already registered; otherwise read messages directly from Telegram.
        warnMissingAppUrlOnce();
        const started = await startPollingLoop({ forceDeleteWebhook: false });
        lastDeliveryCheckAt = Date.now();
        cachedDeliveryMode = !started.ok ? 'inactive' : pollingActive ? 'polling' : 'webhook';
        return cachedDeliveryMode;
      }
      const preferPolling =
        modeEnv === 'polling' ||
        !isProduction ||
        !origin ||
        isPrivatePreviewOrigin(origin);

      if (preferPolling) {
        const started = await startPollingLoop({ forceDeleteWebhook: true });
        lastDeliveryCheckAt = Date.now();
        cachedDeliveryMode = started.ok ? 'polling' : 'inactive';
        return cachedDeliveryMode;
      }

      const expectedWebhookUrl = `${origin}/api/telegram/webhook`;
      const hookInfo = await callTelegramApi<{
        url?: string;
        last_error_message?: string;
      }>('getWebhookInfo');
      const currentUrl = (hookInfo.result?.url ?? '').trim();
      const hookErr = (hookInfo.result?.last_error_message ?? '').trim();

      if (hookInfo.ok && currentUrl === expectedWebhookUrl && !hookErr) {
        lastDeliveryCheckAt = Date.now();
        cachedDeliveryMode = 'webhook';
        return 'webhook';
      }

      // If Telegram already failed delivering webhooks to this exact URL (e.g., IAP/auth proxy),
      // fall back to active polling so Telegram sign-in works reliably right away.
      if (hookInfo.ok && currentUrl === expectedWebhookUrl && hookErr) {
        console.warn('[telegram-bot] Webhook delivery reported error; switching to live polling:', hookErr);
        const started = await startPollingLoop({ forceDeleteWebhook: true });
        lastDeliveryCheckAt = Date.now();
        cachedDeliveryMode = started.ok ? 'polling' : 'webhook';
        return cachedDeliveryMode;
      }

      // Register this production server's webhook automatically
      stopPollingLoop();
      await syncBotCommands();
      const setRes = await callTelegramApi('setWebhook', {
        url: expectedWebhookUrl,
        secret_token: getWebhookSecretToken(),
        allowed_updates: ['message', 'callback_query'],
        drop_pending_updates: false,
      });
      if (setRes.ok) {
        lastDeliveryCheckAt = Date.now();
        cachedDeliveryMode = 'webhook';
        return 'webhook';
      }

      // If webhook registration failed, fall back to polling so sign-in still succeeds
      const started = await startPollingLoop({ forceDeleteWebhook: true });
      lastDeliveryCheckAt = Date.now();
      cachedDeliveryMode = started.ok ? 'polling' : 'inactive';
      return cachedDeliveryMode;
    } finally {
      deliveryEnsurePromise = null;
    }
  })();

  return deliveryEnsurePromise;
}

export function registerTelegramBotRoutes(app: Express, verifyAdmin: AdminMiddleware): void {
  // Public Telegram Login Challenge: Start 1-tap Bot deep-link sign-in
  app.post('/api/auth/telegram/start', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const clientIp = (req.ip || req.header('x-forwarded-for') || 'unknown').split(',')[0].trim().slice(0, 64);
    const now = Date.now();
    const recent = (loginStartIpRateMap.get(clientIp) ?? []).filter((ts) => now - ts < LOGIN_START_RATE_WINDOW_MS);
    if (recent.length >= LOGIN_START_RATE_MAX) {
      res.status(429).json({
        ok: false,
        error: 'Too many Telegram login attempts. Please wait a few minutes and try again.',
      });
      return;
    }
    recent.push(now);
    loginStartIpRateMap.set(clientIp, recent);
    if (loginStartIpRateMap.size > 1_000) {
      const oldest = loginStartIpRateMap.keys().next().value;
      if (oldest !== undefined) loginStartIpRateMap.delete(oldest);
    }

    if (!getBotToken()) {
      res.status(503).json({
        ok: false,
        configured: false,
        error: 'Telegram Bot is not configured on this server yet (set TELEGRAM_BOT_TOKEN).',
      });
      return;
    }

    const [bot, deliveryMode] = await Promise.all([
      getBotProfile(),
      ensureBotDelivery({ force: true }),
    ]);
    if (!bot?.username) {
      res.status(502).json({
        ok: false,
        configured: true,
        error: 'Could not reach the Telegram Bot right now. Please try again shortly.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const lang = typeof body.lang === 'string' ? body.lang : 'en';
    const mode = body.mode === 'link' ? 'link' : 'login';
    const challenge = createTelegramLoginChallenge({ lang, mode });

    res.json({
      ok: true,
      nonce: challenge.nonce,
      pollToken: challenge.pollToken,
      botUsername: bot.username,
      botFirstName: bot.firstName,
      deepLinkUrl: `https://t.me/${encodeURIComponent(bot.username)}?start=${challenge.startParam}`,
      nativeAppUrl: `tg://resolve?domain=${encodeURIComponent(bot.username)}&start=${challenge.startParam}`,
      expiresAt: challenge.expiresAt,
      deliveryMode,
    });
  });

  // Public Telegram Login Challenge: Poll confirmation status
  app.get('/api/auth/telegram/status', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const nonce = typeof req.query.nonce === 'string' ? req.query.nonce.trim() : '';
    const token =
      typeof req.query.pollToken === 'string' && req.query.pollToken.trim()
        ? req.query.pollToken.trim()
        : typeof req.query.token === 'string'
          ? req.query.token.trim()
          : '';
    if (!nonce || !token) {
      res.status(400).json({ ok: false, error: 'Missing Telegram login challenge parameters.' });
      return;
    }
    const result = getTelegramLoginChallengeStatus(nonce, token);
    if (!result.validToken) {
      res.status(401).json({ ok: false, error: 'Invalid Telegram login challenge token.' });
      return;
    }
    if (result.status === 'pending') {
      void ensureBotDelivery().catch(() => {});
    }
    res.json({
      ok: true,
      status: result.status,
      deliveryMode: pollingActive ? 'polling' : cachedDeliveryMode,
      ...(result.user ? { user: result.user } : {}),
      ...(result.sessionToken ? { sessionToken: result.sessionToken } : {}),
    });
  });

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
  app.get('/api/telegram/status', verifyAdmin, async (req: Request, res: Response) => {
    const configured = Boolean(getBotToken());
    const adminForwardingConfigured = Boolean(getAdminChatId());
    const appOrigin = resolvePublicOriginForRequest(req);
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
    const appOrigin = resolvePublicOriginForRequest(req);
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

  // Auto-start live polling in dev / preview mode so testing works immediately behind private preview URLs.
  // Defer slightly so it never contends with cold server / Vite startup.
  // In production (Google Cloud Run), stay in stateless webhook mode unless TELEGRAM_BOT_MODE=polling
  // or APP_URL is a private preview origin; on-demand self-healing also runs on /api/auth/telegram/start.
  const modeEnv = (process.env.TELEGRAM_BOT_MODE ?? '').trim().toLowerCase();
  const publicAppUrl = getPublicAppUrl();
  const isPreviewAppUrl = Boolean(publicAppUrl && isPrivatePreviewOrigin(publicAppUrl));
  const shouldAutoPoll =
    Boolean(getBotToken()) &&
    (modeEnv === 'polling' ||
      ((process.env.NODE_ENV !== 'production' || isPreviewAppUrl) &&
        modeEnv !== 'webhook' &&
        modeEnv !== 'off'));
  if (shouldAutoPoll) {
    autoStartTimer = setTimeout(() => {
      autoStartTimer = null;
      void startPollingLoop({ forceDeleteWebhook: modeEnv === 'polling' || isPreviewAppUrl })
        .then((res) => {
          if (res.ok) {
            console.log('[telegram-bot] Live polling ready and support commands synced.');
          }
        })
        .catch((err) => {
          console.warn(
            '[telegram-bot] Live polling skipped:',
            err instanceof Error ? err.message : String(err),
          );
        });
    }, 2_000);
    autoStartTimer.unref?.();
  }
}

export function stopTelegramBotPolling(): void {
  stopPollingLoop();
}
