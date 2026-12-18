import express from 'express';
import type { GoogleGenAI } from '@google/genai';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';
import { APP_CONTACT_EMAIL } from './src/lib/appInfo.ts';
import { registerApkHostingRoutes } from './server/apkHosting.ts';
import { registerPromoReferenceRoutes } from './server/promoReferenceAnalyzer.ts';
import { registerTelegramBotRoutes, stopTelegramBotPolling } from './server/telegramBot.ts';

function parseCliFlag(flag: string): string | undefined {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === flag && args[i + 1]) return args[i + 1];
    if (arg.startsWith(`${flag}=`)) return arg.slice(flag.length + 1);
  }
  return undefined;
}

const PORT = Number(parseCliFlag('--port') ?? process.env.PORT) || 3000;
const HOST = parseCliFlag('--host') || '0.0.0.0';
const ADDIS_API_BASE = 'https://api.addisassistant.com';

const ALLOWED_LANGUAGES = new Set(['am', 'om', 'ti', 'sw', 'ha', 'sid', 'wal']);
const VOICE_ID_PATTERN = /^[a-z0-9_-]{2,64}$/i;
const MAX_TTS_TEXT_LENGTH = 2500;
const MAX_AUDIO_BYTES = 20 * 1024 * 1024;
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 80;

const ALLOWED_AUDIO_HOSTS = [
  'api.addisassistant.com',
  '.addisassistant.com',
  'storage.googleapis.com',
  '.storage.googleapis.com',
  '.cloudfront.net',
  '.amazonaws.com',
  '.r2.cloudflarestorage.com',
  '.r2.dev',
  '.supabase.co',
  '.digitaloceanspaces.com',
  '.blob.core.windows.net',
];

const FALLBACK_VOICES_BY_LANG: Record<string, Array<{ id: string; name: string; language: string; gender?: string }>> = {
  am: [
    { id: 'am-hamen', name: 'Hamen (Amharic)', language: 'am' },
  ],
  om: [
    { id: 'om-bikila', name: 'Bikila (Afaan Oromo)', language: 'om' },
  ],
  ti: [
    { id: 'ti-berhane', name: 'Berhane (Tigrinya)', language: 'ti' },
  ],
  sw: [
    { id: 'sw-rashid', name: 'Rashid (Swahili)', language: 'sw' },
  ],
  ha: [
    { id: 'ha-mustapha', name: 'Mustapha (Hausa)', language: 'ha' },
  ],
  sid: [
    { id: 'sid-tigist', name: 'Tigist (Sidama)', language: 'sid' },
  ],
  wal: [
    { id: 'wal-tona', name: 'Tona (Wolaytta)', language: 'wal' },
  ],
};

function loadLocalEnvIfPresent(): void {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      if (!key || process.env[key] !== undefined) continue;
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    }
  } catch {
    // Ignore optional local .env read errors
  }
}

loadLocalEnvIfPresent();

type FirebaseAppletConfig = {
  apiKey: string;
  projectId: string;
  firestoreDatabaseId: string;
};

function readFirebaseConfig(): FirebaseAppletConfig | null {
  try {
    const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (!fs.existsSync(cfgPath)) return null;
    const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as Record<string, unknown>;
    const apiKey = typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '';
    const projectId = typeof parsed.projectId === 'string' ? parsed.projectId.trim() : '';
    const firestoreDatabaseId =
      typeof parsed.firestoreDatabaseId === 'string' && parsed.firestoreDatabaseId.trim()
        ? parsed.firestoreDatabaseId.trim()
        : '(default)';
    if (!apiKey || !projectId) return null;
    return { apiKey, projectId, firestoreDatabaseId };
  } catch {
    return null;
  }
}

const FIREBASE_CONFIG = readFirebaseConfig();

type AuthenticatedUser = {
  uid: string;
  email: string;
};

type AuthedRequest = Request & {
  authUser?: AuthenticatedUser;
};

const tokenVerifyCache = new Map<string, { user: AuthenticatedUser; expiresAt: number }>();
const ttsRateWindow = new Map<string, number[]>();

async function verifyAdminDoc(uid: string, idToken: string): Promise<boolean> {
  if (!FIREBASE_CONFIG) return false;
  const docUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIREBASE_CONFIG.projectId)}/databases/${encodeURIComponent(FIREBASE_CONFIG.firestoreDatabaseId)}/documents/admins/${encodeURIComponent(uid)}`;
  try {
    const res = await fetch(docUrl, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function verifyFirebaseBearer(req: AuthedRequest, res: Response, next: NextFunction): Promise<void> {
  const header = req.header('authorization') ?? '';
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  const idToken = match?.[1]?.trim() ?? '';

  if (!idToken || idToken.length > 8192) {
    res.status(401).json({ error: 'Sign in is required to use voice generation.' });
    return;
  }

  if (!FIREBASE_CONFIG) {
    res.status(500).json({ error: 'Authentication verification is unavailable on this server.' });
    return;
  }

  const cached = tokenVerifyCache.get(idToken);
  if (cached && cached.expiresAt > Date.now()) {
    req.authUser = cached.user;
    next();
    return;
  }

  try {
    const verifyRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!verifyRes.ok) {
      res.status(401).json({ error: 'Invalid or expired sign-in session. Please refresh and try again.' });
      return;
    }

    const payload = (await verifyRes.json()) as {
      users?: Array<{ localId?: string; email?: string; emailVerified?: boolean; disabled?: boolean }>;
    };
    const account = payload.users?.[0];
    if (!account?.localId || account.disabled) {
      res.status(401).json({ error: 'Invalid user session.' });
      return;
    }
    if (!account.emailVerified) {
      res.status(401).json({ error: 'Verified admin account is required for voice generation.' });
      return;
    }

    const normalizedEmail = (account.email ?? '').trim().toLowerCase();
    const isBootstrappedAdmin =
      normalizedEmail.length > 0 && normalizedEmail === APP_CONTACT_EMAIL.toLowerCase();
    const isAdmin = isBootstrappedAdmin || (await verifyAdminDoc(account.localId, idToken));
    if (!isAdmin) {
      res.status(401).json({ error: 'Admin access is required for this action.' });
      return;
    }

    const user: AuthenticatedUser = {
      uid: account.localId,
      email: (account.email ?? '').toLowerCase(),
    };
    tokenVerifyCache.set(idToken, { user, expiresAt: Date.now() + 2 * 60 * 1000 });
    if (tokenVerifyCache.size > 200) {
      const now = Date.now();
      for (const [k, v] of tokenVerifyCache.entries()) {
        if (v.expiresAt <= now) tokenVerifyCache.delete(k);
      }
    }
    req.authUser = user;
    next();
  } catch {
    res.status(500).json({ error: 'Could not verify your session right now. Please retry.' });
  }
}

function checkRateLimit(uid: string): boolean {
  const now = Date.now();
  const recent = (ttsRateWindow.get(uid) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ttsRateWindow.set(uid, recent);
    return false;
  }
  recent.push(now);
  ttsRateWindow.set(uid, recent);
  return true;
}

function getAddisApiKey(): string {
  return (process.env.ADDIS_API_KEY ?? '').trim();
}

function isTrustedAudioDownloadUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return ALLOWED_AUDIO_HOSTS.some((allowed) =>
      allowed.startsWith('.') ? host.endsWith(allowed) : host === allowed,
    );
  } catch {
    return false;
  }
}

function detectAudioMimeStrict(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WAVE') {
    return 'audio/wav';
  }
  if (buf.subarray(0, 4).toString('ascii') === 'OggS') {
    return 'audio/ogg';
  }
  if (buf.subarray(0, 4).toString('ascii') === 'fLaC') {
    return 'audio/flac';
  }
  if (buf.subarray(4, 8).toString('ascii') === 'ftyp') {
    return 'audio/mp4';
  }
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) {
    return 'audio/webm';
  }
  if (buf.subarray(0, 3).toString('ascii') === 'ID3') {
    return 'audio/mpeg';
  }
  // Check for MPEG audio frame sync (allowing up to 64 leading zero/padding bytes)
  const scanLimit = Math.min(buf.length - 2, 64);
  for (let i = 0; i < scanLimit; i++) {
    const b0 = buf[i];
    const b1 = buf[i + 1];
    if (b0 === 0xff && (b1 & 0xe0) === 0xe0 && (b1 & 0x18) !== 0x08 && (b1 & 0x06) !== 0x00) {
      return 'audio/mpeg';
    }
    if (b0 !== 0x00) break;
  }
  return null;
}

function decodeInlineAudioBuffer(raw: string): { buffer: Buffer; mime: string } | null {
  const trimmed = raw.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed)) return null;
  let b64 = trimmed;
  if (/^data:/i.test(trimmed)) {
    const commaIdx = trimmed.indexOf(',');
    if (commaIdx <= 0) return null;
    const meta = trimmed.slice(0, commaIdx).toLowerCase();
    if (!meta.includes(';base64')) return null;
    b64 = trimmed.slice(commaIdx + 1);
  }
  const compact = b64.replace(/\s+/g, '');
  if (compact.length < 32 || !/^[A-Za-z0-9+/=_-]+$/.test(compact)) {
    return null;
  }
  const normalized = compact.replace(/-/g, '+').replace(/_/g, '/');
  const buf = Buffer.from(normalized, 'base64');
  if (buf.byteLength === 0 || buf.byteLength > MAX_AUDIO_BYTES) return null;
  const mime = detectAudioMimeStrict(buf);
  if (!mime) return null;
  return { buffer: buf, mime };
}

function summarizeBufferHeader(buf: Buffer): { byteLength: number; firstBytesHex: string; firstBytesAscii: string } {
  const slice = buf.subarray(0, Math.min(buf.length, 48));
  const ascii = slice
    .toString('utf8')
    .replace(/[^\x20-\x7E]/g, '.')
    .slice(0, 64);
  return {
    byteLength: buf.byteLength,
    firstBytesHex: slice.subarray(0, 16).toString('hex'),
    firstBytesAscii: ascii,
  };
}

function extractStringField(obj: Record<string, unknown>, keys: string[]): string | null {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === 'string' && val.trim()) return val.trim();
  }
  const nested = obj.data;
  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    const nestedRec = nested as Record<string, unknown>;
    for (const key of keys) {
      const val = nestedRec[key];
      if (typeof val === 'string' && val.trim()) return val.trim();
    }
  }
  return null;
}

function extractUpstreamErrorSummary(parsedBody: unknown, rawBodyText: string): string | null {
  if (parsedBody && typeof parsedBody === 'object' && !Array.isArray(parsedBody)) {
    const rec = parsedBody as Record<string, unknown>;
    const topStr = extractStringField(rec, ['message', 'detail', 'error', 'reason']);
    if (topStr) return topStr;

    // Nested { error: { code, message } }
    if (rec.error && typeof rec.error === 'object' && !Array.isArray(rec.error)) {
      const errObj = rec.error as Record<string, unknown>;
      const code = typeof errObj.code === 'string' ? errObj.code.trim() : '';
      const msg = extractStringField(errObj, ['message', 'detail', 'reason']);
      if (code && msg) return `${code}: ${msg}`;
      if (msg) return msg;
      if (code) return code;
    }

    // Validation arrays such as FastAPI/Pydantic { detail: [{ loc, msg, type }] } or { errors: [...] }
    const listCandidate = Array.isArray(rec.detail)
      ? rec.detail
      : Array.isArray(rec.errors)
        ? rec.errors
        : null;
    if (listCandidate && listCandidate.length > 0) {
      const parts = listCandidate
        .slice(0, 4)
        .map((item) => {
          if (typeof item === 'string') return item;
          if (!item || typeof item !== 'object') return '';
          const entry = item as Record<string, unknown>;
          const loc = Array.isArray(entry.loc) ? entry.loc.map(String).join('.') : '';
          const msg =
            (typeof entry.msg === 'string' && entry.msg) ||
            (typeof entry.message === 'string' && entry.message) ||
            '';
          return loc && msg ? `${loc}: ${msg}` : msg || loc;
        })
        .filter(Boolean);
      if (parts.length > 0) return parts.join('; ');
    }
  }
  return rawBodyText ? rawBodyText.slice(0, 320) : null;
}

function normalizeVoicesResponse(payload: unknown, language: string): Array<{ id: string; name: string; language: string; gender?: string }> {
  let rawList: unknown[] = [];
  if (Array.isArray(payload)) {
    rawList = payload;
  } else if (payload && typeof payload === 'object') {
    const rec = payload as Record<string, unknown>;
    if (Array.isArray(rec.voices)) rawList = rec.voices;
    else if (Array.isArray(rec.data)) rawList = rec.data;
    else if (rec.data && typeof rec.data === 'object' && Array.isArray((rec.data as Record<string, unknown>).voices)) {
      rawList = (rec.data as Record<string, unknown>).voices as unknown[];
    }
  }

  const parsed: Array<{ id: string; name: string; language: string; gender?: string }> = [];
  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const idRaw = rec.voice_id ?? rec.id ?? rec.voiceId ?? rec.slug;
    if (typeof idRaw !== 'string' || !VOICE_ID_PATTERN.test(idRaw.trim())) continue;
    const id = idRaw.trim();
    const nameRaw = rec.name ?? rec.display_name ?? rec.label ?? id;
    const name = typeof nameRaw === 'string' && nameRaw.trim() ? nameRaw.trim().slice(0, 80) : id;
    const langRaw = rec.language ?? rec.lang ?? language;
    const lang = typeof langRaw === 'string' && langRaw.trim() ? langRaw.trim().slice(0, 12) : language;
    const genderRaw = rec.gender;
    const gender = typeof genderRaw === 'string' && genderRaw.trim() ? genderRaw.trim().slice(0, 24) : undefined;
    parsed.push({ id, name, language: lang, gender });
  }

  return parsed.length > 0 ? parsed : (FALLBACK_VOICES_BY_LANG[language] ?? FALLBACK_VOICES_BY_LANG.am);
}

async function startServer(): Promise<void> {
  const app = express();
  const httpServer = http.createServer(app);
  httpServer.on('error', (err) => {
    console.error('[server] HTTP listen error:', err);
    process.exit(1);
  });

  let viteServerInstance: { close: () => Promise<void> } | null = null;
  let viteMiddleware: express.RequestHandler | null = null;
  let viteInitError: unknown = null;

  const viteReady =
    process.env.NODE_ENV !== 'production'
      ? (async () => {
          try {
            const { createServer: createViteServer } = await import('vite');
            const disableHmr = process.env.DISABLE_HMR === 'true';
            const vite = await createViteServer({
              server: {
                middlewareMode: true,
                allowedHosts: ['.run.app'],
                hmr: disableHmr ? false : { server: httpServer },
                ...(disableHmr ? { ws: false as const } : {}),
              },
              appType: 'spa',
            });
            viteServerInstance = vite;
            viteMiddleware = vite.middlewares as unknown as express.RequestHandler;
          } catch (err) {
            viteInitError = err;
            console.error('[server] Failed to initialize Vite dev middleware:', err);
          }
        })()
      : Promise.resolve();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), geolocation=(), payment=(), usb()');
    next();
  });
  const defaultJsonParser = express.json({ limit: '64kb' });
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.path === '/api/admin/promo/analyze-reference') {
      next();
      return;
    }
    defaultJsonParser(req, res, next);
  });

  const allowedCorsOrigins = new Set<string>([
    'https://localhost',
    'http://localhost',
    'capacitor://localhost',
    'https://call-analyzer---eth.web.app',
    'https://call-analyzer---eth.firebaseapp.com',
    'https://youthful-limiter-kjk7s.web.app',
    'https://youthful-limiter-kjk7s.firebaseapp.com',
  ]);
  const addOriginIfValid = (raw: string | undefined) => {
    const trimmed = (raw ?? '').trim();
    if (!trimmed) return;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.hostname === 'localhost') {
        allowedCorsOrigins.add(parsed.origin);
      }
    } catch {
      // Ignore malformed origin entries
    }
  };
  addOriginIfValid(process.env.APP_URL);
  for (const extra of (process.env.CORS_ALLOWED_ORIGINS ?? '').split(',')) {
    addOriginIfValid(extra);
  }

  app.use('/api', (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Frame-Options', 'DENY');
    const origin = (req.header('origin') ?? '').trim();
    if (origin && allowedCorsOrigins.has(origin)) {
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
      res.setHeader('Access-Control-Max-Age', '86400');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      service: 'call-analyzer-eth',
      telegramConfigured: Boolean((process.env.TELEGRAM_BOT_TOKEN ?? '').trim()),
      ttsConfigured: {
        gemini: Boolean((process.env.GEMINI_API_KEY ?? '').trim()),
        elevenlabs: Boolean((process.env.ELEVENLABS_API_KEY ?? '').trim()),
        easyvoice: Boolean((process.env.EASYVOICE_API_KEY ?? '').trim()),
        addis: Boolean(getAddisApiKey()),
      },
    });
  });

  app.get('/api/tts/addis/status', verifyFirebaseBearer, (_req, res) => {
    res.json({
      configured: Boolean(getAddisApiKey()),
      provider: 'Addis AI',
    });
  });

  app.get('/api/tts/addis/voices', verifyFirebaseBearer, async (req, res) => {
    const langParam = typeof req.query.language === 'string' ? req.query.language.trim().toLowerCase() : 'am';
    const language = ALLOWED_LANGUAGES.has(langParam) ? langParam : 'am';
    const apiKey = getAddisApiKey();

    if (!apiKey) {
      res.json({
        configured: false,
        voices: FALLBACK_VOICES_BY_LANG[language] ?? FALLBACK_VOICES_BY_LANG.am,
      });
      return;
    }

    try {
      const upstream = await fetch(
        `${ADDIS_API_BASE}/api/v1/voice/voices?language=${encodeURIComponent(language)}`,
        {
          method: 'GET',
          headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
          },
          signal: AbortSignal.timeout(12000),
        },
      );

      if (!upstream.ok) {
        res.json({
          configured: true,
          voices: FALLBACK_VOICES_BY_LANG[language] ?? FALLBACK_VOICES_BY_LANG.am,
          fallback: true,
        });
        return;
      }

      const payload: unknown = await upstream.json();
      res.json({
        configured: true,
        voices: normalizeVoicesResponse(payload, language),
      });
    } catch {
      res.json({
        configured: true,
        voices: FALLBACK_VOICES_BY_LANG[language] ?? FALLBACK_VOICES_BY_LANG.am,
        fallback: true,
      });
    }
  });

  type AddisGenerationOutcome =
    | { ok: true; audioBuffer: Buffer; mime: string }
    | { ok: false; status: number; error: string; diagnostics?: Record<string, unknown> };

  type AddisJobRecord = {
    id: string;
    uid: string;
    status: 'pending' | 'ready' | 'error';
    createdAt: number;
    audioBuffer?: Buffer;
    mime?: string;
    errorStatus?: number;
    error?: string;
    diagnostics?: Record<string, unknown>;
  };

  const JOB_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const JOB_TTL_MS = 5 * 60 * 1000;
  const MAX_ACTIVE_JOBS = 20;
  const addisJobs = new Map<string, AddisJobRecord>();

  const pruneAddisJobs = () => {
    const now = Date.now();
    for (const [id, job] of addisJobs.entries()) {
      if (now - job.createdAt > JOB_TTL_MS) {
        addisJobs.delete(id);
      }
    }
    while (addisJobs.size >= MAX_ACTIVE_JOBS) {
      const oldestKey = addisJobs.keys().next().value;
      if (!oldestKey) break;
      addisJobs.delete(oldestKey);
    }
  };

  const callAddisTtsEndpoint = async (
    endpointPath: '/api/v1/voice/generations' | '/api/v1/audio',
    requestPayload: Record<string, unknown>,
    apiKey: string,
    timeoutMs: number,
  ): Promise<AddisGenerationOutcome> => {
    const endpointUrl = `${ADDIS_API_BASE}${endpointPath}`;
    const textVal = typeof requestPayload.text === 'string' ? requestPayload.text : '';
    const clientRequestId =
      typeof requestPayload.client_request_id === 'string' ? requestPayload.client_request_id : undefined;

    try {
      const upstream = await fetch(endpointUrl, {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/*, application/json',
        },
        body: JSON.stringify(requestPayload),
        signal: AbortSignal.timeout(timeoutMs),
      });

      const contentType = (upstream.headers.get('content-type') ?? '').toLowerCase();

      if (!upstream.ok) {
        let detail = `Addis AI returned status ${upstream.status}${upstream.statusText ? ` (${upstream.statusText})` : ''}.`;
        let rawBodyText = '';
        let parsedBody: unknown = null;
        try {
          rawBodyText = (await upstream.text()).trim();
          if (apiKey && rawBodyText.includes(apiKey)) {
            rawBodyText = rawBodyText.split(apiKey).join('[REDACTED]');
          }
          if (rawBodyText) {
            if (contentType.includes('application/json') || rawBodyText.startsWith('{') || rawBodyText.startsWith('[')) {
              try {
                parsedBody = JSON.parse(rawBodyText) as unknown;
              } catch {
                parsedBody = null;
              }
            }
            const extracted = extractUpstreamErrorSummary(parsedBody, rawBodyText);
            if (extracted) {
              detail = `Addis AI (${upstream.status}): ${extracted.slice(0, 320)}`;
            }
          }
        } catch {
          // keep default message
        }

        const safeHeaders: Record<string, string> = {};
        for (const hName of ['content-type', 'x-request-id', 'x-correlation-id', 'x-trace-id', 'cf-ray', 'date']) {
          const hVal = upstream.headers.get(hName);
          if (hVal) safeHeaders[hName] = hVal;
        }

        const diagnostics = {
          provider: 'Addis AI',
          endpoint: `POST ${endpointUrl}`,
          timestamp: new Date().toISOString(),
          httpStatus: upstream.status,
          httpStatusText: upstream.statusText || undefined,
          request: {
            language: requestPayload.language,
            voice_id: requestPayload.voice_id,
            output_format: requestPayload.output_format,
            client_request_id: clientRequestId,
            textLength: textVal.length,
            textPreview: textVal.slice(0, 120),
          },
          responseHeaders: safeHeaders,
          responseBody: parsedBody ?? (rawBodyText ? rawBodyText.slice(0, 2000) : null),
        };

        const statusOut = upstream.status === 401 || upstream.status === 403 ? 502 : upstream.status;
        return { ok: false, status: statusOut, error: detail, diagnostics };
      }

      // Case 1: Direct binary audio stream
      if (contentType.startsWith('audio/') || contentType.includes('application/octet-stream')) {
        const arrayBuf = await upstream.arrayBuffer();
        if (arrayBuf.byteLength === 0 || arrayBuf.byteLength > MAX_AUDIO_BYTES) {
          return { ok: false, status: 502, error: 'Received an invalid audio payload from Addis AI.' };
        }
        const audioBuffer = Buffer.from(arrayBuf);
        const detectedMime = detectAudioMimeStrict(audioBuffer);
        if (!detectedMime) {
          return {
            ok: false,
            status: 502,
            error: 'Addis AI returned binary data that is not a playable MP3/WAV audio stream.',
            diagnostics: {
              provider: 'Addis AI',
              endpoint: `POST ${endpointUrl}`,
              stage: 'direct_binary_validate',
              client_request_id: clientRequestId,
              upstreamContentType: contentType,
              ...summarizeBufferHeader(audioBuffer),
            },
          };
        }
        return { ok: true, audioBuffer, mime: detectedMime };
      }

      // Case 2: JSON payload with signed audio_url or inline data URL / base64
      const jsonPayload = (await upstream.json()) as Record<string, unknown>;
      const rawAudioUrl = extractStringField(jsonPayload, [
        'audio_url',
        'audioUrl',
        'download_url',
        'downloadUrl',
        'url',
        'file_url',
      ]);
      const rawInlineAudio = extractStringField(jsonPayload, [
        'audio_data_url',
        'audioDataUrl',
        'audio_base64',
        'audioContent',
        'audio_content',
        'audio',
        'base64',
      ]);

      const candidateUrl =
        rawAudioUrl ??
        (rawInlineAudio && /^https?:\/\//i.test(rawInlineAudio) ? rawInlineAudio : null);
      const resolvedUrl =
        candidateUrl && candidateUrl.startsWith('/')
          ? `${ADDIS_API_BASE}${candidateUrl}`
          : candidateUrl;

      let downloadDiag: Record<string, unknown> | undefined;

      if (resolvedUrl) {
        let parsedAudioUrl: URL | null = null;
        try {
          parsedAudioUrl = new URL(resolvedUrl);
        } catch {
          parsedAudioUrl = null;
        }

        if (!parsedAudioUrl || !isTrustedAudioDownloadUrl(resolvedUrl)) {
          downloadDiag = {
            stage: 'audio_url_host_check',
            audioHost: parsedAudioUrl?.hostname ?? 'invalid-url',
          };
        } else {
          const fetchAudioSafely = async (targetUrl: string): Promise<globalThis.Response | { blockedHost: string }> => {
            let currentUrl = targetUrl;
            for (let hops = 0; hops < 4; hops++) {
              const parsed = new URL(currentUrl);
              if (!isTrustedAudioDownloadUrl(currentUrl)) {
                return { blockedHost: parsed.hostname };
              }
              const isAddisOrigin = parsed.hostname.toLowerCase() === 'api.addisassistant.com';
              const resHop = await fetch(currentUrl, {
                method: 'GET',
                redirect: 'manual',
                headers: isAddisOrigin
                  ? { 'x-api-key': apiKey, Accept: 'audio/*, */*' }
                  : { Accept: 'audio/*, */*' },
                signal: AbortSignal.timeout(25000),
              });
              if (resHop.status >= 300 && resHop.status < 400) {
                const loc = resHop.headers.get('location');
                if (!loc) return resHop;
                currentUrl = new URL(loc, currentUrl).toString();
                continue;
              }
              return resHop;
            }
            return { blockedHost: 'too-many-redirects' };
          };

          const downloadOutcome = await fetchAudioSafely(resolvedUrl);
          if ('blockedHost' in downloadOutcome) {
            downloadDiag = {
              stage: 'audio_redirect_host_check',
              audioHost: downloadOutcome.blockedHost,
            };
          } else {
            const downloadRes = downloadOutcome;
            const dlType = (downloadRes.headers.get('content-type') ?? '').toLowerCase();
            if (downloadRes.ok) {
              const arrayBuf = await downloadRes.arrayBuffer();
              if (arrayBuf.byteLength > 0 && arrayBuf.byteLength <= MAX_AUDIO_BYTES) {
                const audioBuffer = Buffer.from(arrayBuf);
                const detectedMime = detectAudioMimeStrict(audioBuffer);
                if (detectedMime) {
                  return { ok: true, audioBuffer, mime: detectedMime };
                }
                downloadDiag = {
                  stage: 'audio_download_magic_check',
                  audioHost: parsedAudioUrl.hostname,
                  downloadStatus: downloadRes.status,
                  downloadContentType: dlType,
                  ...summarizeBufferHeader(audioBuffer),
                };
              } else {
                downloadDiag = {
                  stage: 'audio_download_size_check',
                  audioHost: parsedAudioUrl.hostname,
                  downloadStatus: downloadRes.status,
                  downloadContentType: dlType,
                  byteLength: arrayBuf.byteLength,
                };
              }
            } else {
              downloadDiag = {
                stage: 'audio_download_http_error',
                audioHost: parsedAudioUrl.hostname,
                downloadStatus: downloadRes.status,
                downloadContentType: dlType,
              };
            }
          }
        }
      }

      // Fallback: Inline data URL or base64 audio payload
      if (rawInlineAudio) {
        const decodedInline = decodeInlineAudioBuffer(rawInlineAudio);
        if (decodedInline) {
          return { ok: true, audioBuffer: decodedInline.buffer, mime: decodedInline.mime };
        }
      }

      return {
        ok: false,
        status: 502,
        error: 'Addis AI responded without a playable MP3/WAV audio file. See details below.',
        diagnostics: {
          provider: 'Addis AI',
          endpoint: `POST ${endpointUrl}`,
          stage: downloadDiag?.stage ?? 'response_parse',
          client_request_id: clientRequestId,
          upstreamContentType: contentType,
          responseKeys: Object.keys(jsonPayload),
          dataKeys:
            jsonPayload.data && typeof jsonPayload.data === 'object' && !Array.isArray(jsonPayload.data)
              ? Object.keys(jsonPayload.data as Record<string, unknown>)
              : undefined,
          hasAudioUrl: Boolean(resolvedUrl),
          hasInlineAudio: Boolean(rawInlineAudio),
          inlineAudioPrefix: rawInlineAudio ? rawInlineAudio.slice(0, 48) : undefined,
          download: downloadDiag,
        },
      };
    } catch (err) {
      const isTimeout = err instanceof Error && err.name === 'TimeoutError';
      return {
        ok: false,
        status: 504,
        error: isTimeout
          ? `Addis AI timed out after ${Math.round(timeoutMs / 1000)}s on ${endpointPath}.`
          : 'Could not reach Addis AI right now. Please try again shortly.',
        diagnostics: {
          provider: 'Addis AI',
          endpoint: `POST ${endpointUrl}`,
          stage: isTimeout ? 'upstream_timeout' : 'upstream_network_error',
          timeoutMs,
          client_request_id: clientRequestId,
          message: err instanceof Error ? err.message : String(err),
        },
      };
    }
  };

  const executeAddisVoiceGeneration = async (
    params: { text: string; language: string; voiceId: string },
    apiKey: string,
  ): Promise<AddisGenerationOutcome> => {
    const primary = await callAddisTtsEndpoint(
      '/api/v1/voice/generations',
      {
        text: params.text,
        voice_id: params.voiceId,
        language: params.language,
        output_format: 'mp3_44100',
        client_request_id: `ca-${crypto.randomUUID()}`,
      },
      apiKey,
      28000,
    );

    if (primary.ok) return primary;

    // If Addis Voices 2 (/api/v1/voice/generations) fails with 502/503/504, try Addis AI's /api/v1/audio endpoint
    if (primary.status === 502 || primary.status === 503 || primary.status === 504) {
      const fallback = await callAddisTtsEndpoint(
        '/api/v1/audio',
        {
          text: params.text,
          language: params.language,
          stream: false,
        },
        apiKey,
        25000,
      );
      if (fallback.ok) return fallback;

      return {
        ok: false,
        status: primary.status,
        error: `${primary.error} Fallback (/api/v1/audio) also failed (${fallback.status}).`,
        diagnostics: {
          ...(primary.diagnostics ?? {}),
          fallbackEndpoint: fallback.diagnostics ?? { status: fallback.status, error: fallback.error },
        },
      };
    }

    return primary;
  };

  const validateAddisGenerateInput = (
    req: AuthedRequest,
    res: Response,
  ): { apiKey: string; uid: string; text: string; language: string; voiceId: string } | null => {
    const apiKey = getAddisApiKey();
    if (!apiKey) {
      res.status(503).json({
        error: 'ADDIS_API_KEY is not configured yet. Add ADDIS_API_KEY in AI Studio Settings -> Secrets, then retry.',
        code: 'KEY_NOT_CONFIGURED',
      });
      return null;
    }

    const uid = req.authUser?.uid ?? 'unknown';
    if (!checkRateLimit(uid)) {
      res.status(429).json({
        error: 'Too many voice generations in a short time. Please wait a minute and try again.',
      });
      return null;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const text = typeof body.text === 'string' ? body.text.trim() : '';
    const langInput = typeof body.language === 'string' ? body.language.trim().toLowerCase() : 'am';
    const voiceInput = typeof body.voiceId === 'string' ? body.voiceId.trim() : '';

    if (!text) {
      res.status(400).json({ error: 'Enter a narration script before generating voice.' });
      return null;
    }
    if (text.length > MAX_TTS_TEXT_LENGTH) {
      res.status(400).json({ error: `Narration script is too long (max ${MAX_TTS_TEXT_LENGTH} characters).` });
      return null;
    }
    if (!ALLOWED_LANGUAGES.has(langInput)) {
      res.status(400).json({ error: 'Unsupported language selected for Addis AI voice.' });
      return null;
    }

    const defaultVoice = (FALLBACK_VOICES_BY_LANG[langInput]?.[0]?.id) ?? 'am-hamen';
    const voiceId = voiceInput && VOICE_ID_PATTERN.test(voiceInput) ? voiceInput : defaultVoice;
    return { apiKey, uid, text, language: langInput, voiceId };
  };

  // Async job flow: prevents reverse-proxy HTTP timeouts on longer TTS generations
  app.post('/api/tts/addis/jobs', verifyFirebaseBearer, (req: AuthedRequest, res) => {
    const validated = validateAddisGenerateInput(req, res);
    if (!validated) return;

    pruneAddisJobs();
    const jobId = crypto.randomUUID();
    const job: AddisJobRecord = {
      id: jobId,
      uid: validated.uid,
      status: 'pending',
      createdAt: Date.now(),
    };
    addisJobs.set(jobId, job);

    void executeAddisVoiceGeneration(
      { text: validated.text, language: validated.language, voiceId: validated.voiceId },
      validated.apiKey,
    ).then((outcome) => {
      if (!addisJobs.has(jobId)) return;
      if (outcome.ok) {
        job.status = 'ready';
        job.audioBuffer = outcome.audioBuffer;
        job.mime = outcome.mime;
      } else {
        job.status = 'error';
        job.errorStatus = outcome.status;
        job.error = outcome.error;
        job.diagnostics = outcome.diagnostics;
      }
    });

    res.status(202).json({ jobId, status: 'pending' });
  });

  app.get('/api/tts/addis/jobs/:jobId', verifyFirebaseBearer, (req: AuthedRequest, res) => {
    const jobId = typeof req.params.jobId === 'string' ? req.params.jobId.trim() : '';
    if (!JOB_ID_PATTERN.test(jobId)) {
      res.status(400).json({ error: 'Invalid voice job ID.' });
      return;
    }
    const job = addisJobs.get(jobId);
    if (!job || job.uid !== req.authUser?.uid) {
      res.status(404).json({ error: 'Voice generation job expired or was not found. Please retry.' });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    if (job.status === 'pending') {
      res.json({ status: 'pending' });
      return;
    }
    if (job.status === 'ready') {
      res.json({ status: 'ready', mime: job.mime, byteLength: job.audioBuffer?.byteLength ?? 0 });
      return;
    }
    res.json({
      status: 'error',
      errorStatus: job.errorStatus ?? 502,
      error: job.error ?? 'Voice generation failed.',
      diagnostics: job.diagnostics,
    });
  });

  app.get('/api/tts/addis/jobs/:jobId/audio', verifyFirebaseBearer, (req: AuthedRequest, res) => {
    const jobId = typeof req.params.jobId === 'string' ? req.params.jobId.trim() : '';
    if (!JOB_ID_PATTERN.test(jobId)) {
      res.status(400).json({ error: 'Invalid voice job ID.' });
      return;
    }
    const job = addisJobs.get(jobId);
    if (!job || job.uid !== req.authUser?.uid || job.status !== 'ready' || !job.audioBuffer) {
      res.status(404).json({ error: 'Generated audio is no longer available. Please generate again.' });
      return;
    }
    const buf = job.audioBuffer;
    const mime = job.mime || 'audio/mpeg';
    addisJobs.delete(jobId);
    res.setHeader('Content-Type', mime);
    res.setHeader('Cache-Control', 'no-store');
    res.send(buf);
  });

  app.post('/api/tts/addis/generate', verifyFirebaseBearer, async (req: AuthedRequest, res) => {
    const validated = validateAddisGenerateInput(req, res);
    if (!validated) return;

    const outcome = await executeAddisVoiceGeneration(
      { text: validated.text, language: validated.language, voiceId: validated.voiceId },
      validated.apiKey,
    );
    if (outcome.ok) {
      res.setHeader('Content-Type', outcome.mime);
      res.setHeader('Cache-Control', 'no-store');
      res.send(outcome.audioBuffer);
      return;
    }
    res.status(outcome.status).json({ error: outcome.error, diagnostics: outcome.diagnostics });
  });

  // =========================================================================
  // FREE INTERACTIVE ENGLISH NARRATION (Gemini 3.8 TTS · Solo & Dual-Speaker)
  // =========================================================================
  const ALLOWED_GEMINI_VOICES = new Set(['Kore', 'Puck', 'Zephyr', 'Fenrir', 'Charon']);
  const GEMINI_STYLE_MAP: Record<string, { host: string; coHost: string }> = {
    conversational: {
      host: 'Warm, engaging, natural storytelling host with lively rhythm',
      coHost: 'Curious, expressive, friendly co-host who reacts naturally',
    },
    energetic: {
      host: 'Upbeat, enthusiastic modern tech presenter with crisp energy',
      coHost: 'Excited, quick-witted co-host adding punchy reactions',
    },
    dramatic: {
      host: 'Cinematic storyteller with expressive emotional pacing and tension',
      coHost: 'Empathetic, responsive partner reacting genuinely in real time',
    },
    warm: {
      host: 'Gentle, heartfelt, comforting storyteller with a smile',
      coHost: 'Warm, thoughtful friend sharing genuine appreciation',
    },
    clear: {
      host: 'Crisp, confident, studio-grade product narrator',
      coHost: 'Articulate, helpful product specialist explaining clearly',
    },
  };

  let cachedGeminiClient: GoogleGenAI | null = null;
  let cachedGeminiKey = '';
  const getGeminiClient = async (): Promise<GoogleGenAI | null> => {
    const apiKey = (process.env.GEMINI_API_KEY ?? '').trim();
    if (!apiKey) return null;
    if (!cachedGeminiClient || cachedGeminiKey !== apiKey) {
      const { GoogleGenAI: GoogleGenAICtor } = await import('@google/genai');
      cachedGeminiKey = apiKey;
      cachedGeminiClient = new GoogleGenAICtor({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return cachedGeminiClient;
  };

  const parseInteractiveTurns = (
    rawText: string,
  ): Array<{ speaker: 'Host' | 'CoHost'; text: string }> => {
    const segments = rawText
      .split(/\s*\|\|\s*|\r?\n+/)
      .map((seg) => seg.trim())
      .filter(Boolean)
      .slice(0, 8);

    const turns: Array<{ speaker: 'Host' | 'CoHost'; text: string }> = [];
    let autoIdx = 0;

    for (const seg of segments) {
      const hostMatch = /^(?:host|narrator|speaker\s*1|a)\s*:\s*(.+)$/i.exec(seg);
      const coHostMatch = /^(?:co[\s-]?host|friend|partner|speaker\s*2|b)\s*:\s*(.+)$/i.exec(seg);
      if (hostMatch) {
        turns.push({ speaker: 'Host', text: hostMatch[1].trim() });
      } else if (coHostMatch) {
        turns.push({ speaker: 'CoHost', text: coHostMatch[1].trim() });
      } else {
        turns.push({ speaker: autoIdx % 2 === 0 ? 'Host' : 'CoHost', text: seg });
        autoIdx += 1;
      }
    }

    // If user entered a single plain paragraph with 2+ sentences in Duo mode, split cleanly across both hosts
    if (turns.length === 1) {
      const sentenceSplit = turns[0].text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
      if (sentenceSplit.length >= 2) {
        const mid = Math.ceil(sentenceSplit.length / 2);
        return [
          { speaker: 'Host', text: sentenceSplit.slice(0, mid).join(' ') },
          { speaker: 'CoHost', text: sentenceSplit.slice(mid).join(' ') },
        ];
      }
    }

    return turns;
  };

  const ensureWavBuffer = (rawBuf: Buffer, sampleRate = 24000): Buffer => {
    if (
      rawBuf.length >= 12 &&
      rawBuf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      rawBuf.subarray(8, 12).toString('ascii') === 'WAVE'
    ) {
      return rawBuf;
    }
    // Wrap headerless 24kHz mono 16-bit little-endian PCM in a standard 44-byte WAV header
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const header = Buffer.alloc(44);
    header.write('RIFF', 0, 4, 'ascii');
    header.writeUInt32LE(36 + rawBuf.length, 4);
    header.write('WAVE', 8, 4, 'ascii');
    header.write('fmt ', 12, 4, 'ascii');
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20); // PCM
    header.writeUInt16LE(numChannels, 22);
    header.writeUInt32LE(sampleRate, 24);
    header.writeUInt32LE(byteRate, 28);
    header.writeUInt16LE(blockAlign, 32);
    header.writeUInt16LE(bitsPerSample, 34);
    header.write('data', 36, 4, 'ascii');
    header.writeUInt32LE(rawBuf.length, 40);
    return Buffer.concat([header, rawBuf]);
  };

  const extractGeminiAudioBuffer = (
    response: {
      candidates?: Array<{
        content?: {
          parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }>;
        };
      }>;
    },
  ): { buffer: Buffer; mimeType: string } | null => {
    for (const candidate of response.candidates ?? []) {
      for (const part of candidate.content?.parts ?? []) {
        const b64 = part.inlineData?.data;
        if (!b64) continue;
        const raw = Buffer.from(b64, 'base64');
        if (raw.length === 0 || raw.length > MAX_AUDIO_BYTES) continue;
        const mime = (part.inlineData?.mimeType ?? '').toLowerCase();
        const detected = detectAudioMimeStrict(raw);
        if (detected) {
          return { buffer: raw, mimeType: detected };
        }
        // Raw PCM fallback (parse rate=... if provided, default 24000 Hz)
        const rateMatch = /rate=(\d{4,6})/i.exec(mime);
        const rate = rateMatch ? Number(rateMatch[1]) : 24000;
        return {
          buffer: ensureWavBuffer(raw, Number.isFinite(rate) && rate >= 8000 ? rate : 24000),
          mimeType: 'audio/wav',
        };
      }
    }
    return null;
  };

  const isAuthOrQuotaError = (msg: string): boolean => {
    const lower = msg.toLowerCase();
    return (
      lower.includes('api_key_invalid') ||
      lower.includes('permission_denied') ||
      lower.includes('resource_exhausted') ||
      lower.includes('403') ||
      lower.includes('429')
    );
  };

  app.post('/api/tts/english/generate', verifyFirebaseBearer, async (req: AuthedRequest, res) => {
    const uid = req.authUser?.uid ?? 'unknown';
    if (!checkRateLimit(uid)) {
      res.status(429).json({
        ok: false,
        error: 'Too many voice generations in a short time. Please wait a minute and try again.',
      });
      return;
    }

    const ai = await getGeminiClient();
    if (!ai) {
      // Note: return 500 (not 503) so the container reverse proxy never intercepts it as /warmup.html
      res.status(500).json({
        ok: false,
        error: 'Free English AI narrator is unavailable because GEMINI_API_KEY is not configured in Settings → Secrets.',
        code: 'KEY_NOT_CONFIGURED',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ ok: false, error: 'Enter a narration line before generating voice.' });
      return;
    }
    if (rawText.length > 1200) {
      res.status(400).json({ ok: false, error: 'Scene narration line is too long (max 1,200 characters).' });
      return;
    }

    const mode = body.mode === 'duo' ? 'duo' : 'solo';
    const styleId =
      typeof body.styleId === 'string' && Object.prototype.hasOwnProperty.call(GEMINI_STYLE_MAP, body.styleId)
        ? body.styleId
        : 'conversational';
    const stylePair = GEMINI_STYLE_MAP[styleId];

    const voiceA =
      typeof body.voiceA === 'string' && ALLOWED_GEMINI_VOICES.has(body.voiceA)
        ? body.voiceA
        : 'Kore';
    const requestedVoiceB =
      typeof body.voiceB === 'string' && ALLOWED_GEMINI_VOICES.has(body.voiceB)
        ? body.voiceB
        : 'Puck';
    const voiceB =
      requestedVoiceB === voiceA
        ? (Array.from(ALLOWED_GEMINI_VOICES).find((v) => v !== voiceA) ?? 'Puck')
        : requestedVoiceB;

    const cleanSoloText = rawText
      .replace(/\s*\|\|\s*/g, ' ')
      .replace(/(?:^|\s)(?:host|co[\s-]?host)\s*:\s*/gi, ' ')
      .trim();
    const stripCues = (t: string): string =>
      t
        .replace(/<(?:laugh|gasp|breath|sigh)>/gi, '')
        .replace(/\|[^|]{1,24}\|/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();

    const hasExpressiveCues = /<(?:laugh|gasp|breath|sigh)>|\|[^|]{1,24}\|/i.test(rawText);
    const turns = mode === 'duo' ? parseInteractiveTurns(rawText) : [];
    const useDuo = mode === 'duo' && turns.length >= 2 && turns.some((t) => t.speaker === 'CoHost');

    const attempts: Array<{
      label: string;
      model: string;
      run: () => Promise<{ buffer: Buffer; mimeType: string } | null>;
    }> = [];

    if (useDuo) {
      attempts.push({
        label: 'duo-flash-tts-styled',
        model: 'gemini-3.8-flash-tts',
        run: async () => {
          const response = await ai.models.generateContent({
            model: 'gemini-3.8-flash-tts',
            contents: [
              {
                role: 'user',
                parts: turns.map((turn) => ({
                  text: `${turn.speaker}: ${turn.text}`,
                  speechMetadata: {
                    speaker: turn.speaker,
                    style: turn.speaker === 'Host' ? stylePair.host : stylePair.coHost,
                  },
                })),
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                multiSpeakerVoiceConfig: {
                  speakerVoiceConfigs: [
                    {
                      speaker: 'Host',
                      voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceA } },
                    },
                    {
                      speaker: 'CoHost',
                      voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceB } },
                    },
                  ],
                },
              },
            },
          });
          return extractGeminiAudioBuffer(response);
        },
      });

      attempts.push({
        label: 'duo-flash-tts-plain',
        model: 'gemini-3.8-flash-tts',
        run: async () => {
          const script = turns.map((t) => `${t.speaker}: ${stripCues(t.text)}`).join('\n');
          const response = await ai.models.generateContent({
            model: 'gemini-3.8-flash-tts',
            contents: [{ role: 'user', parts: [{ text: script }] }],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                multiSpeakerVoiceConfig: {
                  speakerVoiceConfigs: [
                    {
                      speaker: 'Host',
                      voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceA } },
                    },
                    {
                      speaker: 'CoHost',
                      voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceB } },
                    },
                  ],
                },
              },
            },
          });
          return extractGeminiAudioBuffer(response);
        },
      });

      attempts.push({
        label: 'solo-lite-tts-fallback',
        model: 'gemini-3.8-flash-lite-tts',
        run: async () => {
          const response = await ai.models.generateContent({
            model: 'gemini-3.8-flash-lite-tts',
            contents: [{ role: 'user', parts: [{ text: stripCues(cleanSoloText) }] }],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceA } },
              },
            },
          });
          return extractGeminiAudioBuffer(response);
        },
      });
    } else {
      const primaryModel = hasExpressiveCues ? 'gemini-3.8-flash-tts' : 'gemini-3.8-flash-lite-tts';
      attempts.push({
        label: 'solo-styled',
        model: primaryModel,
        run: async () => {
          const response = await ai.models.generateContent({
            model: primaryModel,
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: cleanSoloText,
                    speechMetadata: { style: stylePair.host },
                  },
                ],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceA } },
              },
            },
          });
          return extractGeminiAudioBuffer(response);
        },
      });

      attempts.push({
        label: 'solo-lite-plain',
        model: 'gemini-3.8-flash-lite-tts',
        run: async () => {
          const response = await ai.models.generateContent({
            model: 'gemini-3.8-flash-lite-tts',
            contents: [{ role: 'user', parts: [{ text: stripCues(cleanSoloText) }] }],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceA } },
              },
            },
          });
          return extractGeminiAudioBuffer(response);
        },
      });
    }

    const attemptErrors: Array<{ attempt: string; model: string; message: string }> = [];

    for (let i = 0; i < attempts.length; i += 1) {
      const step = attempts[i];
      try {
        const audio = await step.run();
        if (audio) {
          res.setHeader('Cache-Control', 'no-store');
          res.json({
            ok: true,
            audioBase64: audio.buffer.toString('base64'),
            mimeType: audio.mimeType,
            model: step.model,
            fallbackUsed: i > 0,
          });
          return;
        }
        attemptErrors.push({
          attempt: step.label,
          model: step.model,
          message: 'Model returned no audio part.',
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error(`[tts/english] ${step.label} (${step.model}) failed:`, msg.slice(0, 300));
        attemptErrors.push({
          attempt: step.label,
          model: step.model,
          message: msg.slice(0, 260),
        });
        if (isAuthOrQuotaError(msg)) {
          break;
        }
      }
    }

    const lastMsg = attemptErrors[attemptErrors.length - 1]?.message ?? 'English narration failed.';
    const lower = lastMsg.toLowerCase();
    // Never return HTTP 403/502/503/504 because the container nginx proxy rewrites those to 200 HTML
    if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
      res.status(400).json({
        ok: false,
        code: 'API_KEY_INVALID',
        error: 'Gemini API key permission issue. Check GEMINI_API_KEY in Settings → Secrets.',
        diagnostics: { mode, styleId, voiceA, voiceB, attempts: attemptErrors },
      });
      return;
    }
    if (lower.includes('resource_exhausted') || lower.includes('429')) {
      res.status(429).json({
        ok: false,
        code: 'RESOURCE_EXHAUSTED',
        error: 'Free voice quota temporarily reached. Please wait a moment and try again.',
        diagnostics: { mode, styleId, voiceA, voiceB, attempts: attemptErrors },
      });
      return;
    }

    res.status(500).json({
      ok: false,
      code: 'TTS_FAILED',
      error: `English narration failed: ${lastMsg.slice(0, 220)}`,
      diagnostics: { mode, styleId, voiceA, voiceB, attempts: attemptErrors },
    });
  });

  // =========================================================================
  // EASYVOICE (easyvoice.ae · Kokoro-82M) ENGLISH NARRATION (Solo & 2-Voice Duo)
  // =========================================================================
  const EASYVOICE_SPEECH_URL = 'https://easyvoice.ae/api/v1/audio/speech';
  const ALLOWED_EASYVOICE_VOICES = new Set([
    'af_aoede',
    'af_bella',
    'af_heart',
    'af_nova',
    'af_sarah',
    'af_sky',
    'am_adam',
    'am_michael',
    'am_echo',
    'am_fenrir',
    'bf_emma',
    'bm_george',
    'alloy',
    'echo',
    'fable',
    'onyx',
    'nova',
    'shimmer',
  ]);

  const getEasyVoiceApiKey = (): string => (process.env.EASYVOICE_API_KEY ?? '').trim();

  const cleanEasyVoiceText = (raw: string): string =>
    raw
      .replace(/<(?:laugh|gasp|breath|sigh)>/gi, '')
      .replace(/\|([^|]{1,24})\|/g, '$1,')
      .replace(/\s{2,}/g, ' ')
      .trim();

  const callEasyVoiceSingle = async (
    apiKey: string,
    input: string,
    voice: string,
    speed: number,
  ): Promise<
    | { ok: true; buffer: Buffer; mimeType: string; voiceUsed: string }
    | { ok: false; status: number; error: string }
  > => {
    const attemptCall = async (targetVoice: string) => {
      const upstream = await fetch(EASYVOICE_SPEECH_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg, audio/wav, audio/*, application/json',
        },
        body: JSON.stringify({
          model: 'kokoro-82m',
          input,
          voice: targetVoice,
          speed,
          response_format: 'mp3',
        }),
        signal: AbortSignal.timeout(30000),
      });

      const contentType = (upstream.headers.get('content-type') ?? '').toLowerCase();
      if (!upstream.ok) {
        let errText = '';
        try {
          const raw = await upstream.text();
          if (contentType.includes('application/json')) {
            errText = extractUpstreamErrorSummary(JSON.parse(raw), raw) ?? raw;
          } else {
            errText = raw;
          }
        } catch {
          errText = '';
        }
        return {
          ok: false as const,
          status: upstream.status,
          error: errText.slice(0, 260) || `EasyVoice returned HTTP ${upstream.status}.`,
        };
      }

      const arr = new Uint8Array(await upstream.arrayBuffer());
      const buf = Buffer.from(arr);
      if (buf.length === 0 || buf.length > MAX_AUDIO_BYTES) {
        return { ok: false as const, status: 500, error: 'EasyVoice returned an empty or oversized audio file.' };
      }
      const detected = detectAudioMimeStrict(buf);
      if (!detected) {
        return {
          ok: false as const,
          status: 500,
          error: 'EasyVoice returned non-audio data. Check your API key or plan quota.',
        };
      }
      return { ok: true as const, buffer: buf, mimeType: detected, voiceUsed: targetVoice };
    };

    const first = await attemptCall(voice);
    if (first.ok) return first;

    // If a non-default voice is restricted on the account's plan, fall back gracefully to free default af_aoede
    if (
      voice !== 'af_aoede' &&
      (first.status === 400 || first.status === 403 || first.status === 404 || first.status === 422)
    ) {
      const fallback = await attemptCall('af_aoede');
      if (fallback.ok) return fallback;
    }

    return first;
  };

  app.get('/api/tts/easyvoice/status', verifyFirebaseBearer, (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: Boolean(getEasyVoiceApiKey()),
      provider: 'EasyVoice',
    });
  });

  app.post('/api/tts/easyvoice/generate', verifyFirebaseBearer, async (req: AuthedRequest, res) => {
    const uid = req.authUser?.uid ?? 'unknown';
    if (!checkRateLimit(uid)) {
      res.status(429).json({
        ok: false,
        error: 'Too many voice generations in a short time. Please wait a minute and try again.',
      });
      return;
    }

    const apiKey = getEasyVoiceApiKey();
    if (!apiKey) {
      res.status(500).json({
        ok: false,
        code: 'KEY_NOT_CONFIGURED',
        error: 'EASYVOICE_API_KEY is not configured yet. Add EASYVOICE_API_KEY in Settings → Secrets, then retry.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ ok: false, error: 'Enter a narration line before generating voice.' });
      return;
    }
    if (rawText.length > 1200) {
      res.status(400).json({ ok: false, error: 'Scene narration line is too long (max 1,200 characters).' });
      return;
    }

    const mode = body.mode === 'duo' ? 'duo' : 'solo';
    const voiceA =
      typeof body.voiceA === 'string' && ALLOWED_EASYVOICE_VOICES.has(body.voiceA)
        ? body.voiceA
        : 'af_aoede';
    const voiceB =
      typeof body.voiceB === 'string' && ALLOWED_EASYVOICE_VOICES.has(body.voiceB)
        ? body.voiceB
        : 'am_adam';
    const rawSpeed = typeof body.speed === 'number' ? body.speed : Number(body.speed);
    const speed = Number.isFinite(rawSpeed) ? Math.min(1.35, Math.max(0.75, rawSpeed)) : 1.0;

    try {
      const turns = mode === 'duo' ? parseInteractiveTurns(rawText).slice(0, 6) : [];
      const useDuo = mode === 'duo' && turns.length >= 2 && turns.some((t) => t.speaker === 'CoHost');

      if (useDuo) {
        const turnOutputs: Array<{ speaker: string; audioBase64: string; mimeType: string; voiceUsed: string }> = [];
        for (const turn of turns) {
          const spoken = cleanEasyVoiceText(turn.text);
          if (!spoken) continue;
          const targetVoice = turn.speaker === 'Host' ? voiceA : voiceB;
          const outcome = await callEasyVoiceSingle(apiKey, spoken, targetVoice, speed);
          if (!outcome.ok) {
            const clientStatus = outcome.status === 429 ? 429 : outcome.status === 401 ? 400 : 500;
            res.status(clientStatus).json({
              ok: false,
              code: outcome.status === 401 ? 'API_KEY_INVALID' : 'EASYVOICE_ERROR',
              error:
                outcome.status === 401
                  ? 'EasyVoice API key was rejected. Verify EASYVOICE_API_KEY in Settings → Secrets.'
                  : `EasyVoice error: ${outcome.error}`,
              diagnostics: { mode, voiceA, voiceB, speed, upstreamStatus: outcome.status },
            });
            return;
          }
          turnOutputs.push({
            speaker: turn.speaker,
            audioBase64: outcome.buffer.toString('base64'),
            mimeType: outcome.mimeType,
            voiceUsed: outcome.voiceUsed,
          });
        }
        if (turnOutputs.length === 0) {
          res.status(400).json({ ok: false, error: 'Narration line has no speakable text.' });
          return;
        }
        res.setHeader('Cache-Control', 'no-store');
        res.json({
          ok: true,
          provider: 'easyvoice',
          turns: turnOutputs,
        });
        return;
      }

      const soloClean = cleanEasyVoiceText(
        rawText
          .replace(/\s*\|\|\s*/g, ' ')
          .replace(/(?:^|\s)(?:host|co[\s-]?host)\s*:\s*/gi, ' ')
          .trim(),
      );
      if (!soloClean) {
        res.status(400).json({ ok: false, error: 'Narration line has no speakable text.' });
        return;
      }

      const outcome = await callEasyVoiceSingle(apiKey, soloClean, voiceA, speed);
      if (!outcome.ok) {
        const clientStatus = outcome.status === 429 ? 429 : outcome.status === 401 ? 400 : 500;
        res.status(clientStatus).json({
          ok: false,
          code: outcome.status === 401 ? 'API_KEY_INVALID' : 'EASYVOICE_ERROR',
          error:
            outcome.status === 401
              ? 'EasyVoice API key was rejected. Verify EASYVOICE_API_KEY in Settings → Secrets.'
              : `EasyVoice error: ${outcome.error}`,
          diagnostics: { mode, voiceA, speed, upstreamStatus: outcome.status },
        });
        return;
      }

      res.setHeader('Cache-Control', 'no-store');
      res.json({
        ok: true,
        provider: 'easyvoice',
        audioBase64: outcome.buffer.toString('base64'),
        mimeType: outcome.mimeType,
        voiceUsed: outcome.voiceUsed,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'EasyVoice generation failed.';
      console.error('[tts/easyvoice] failed:', msg.slice(0, 260));
      res.status(500).json({
        ok: false,
        code: 'EASYVOICE_FAILED',
        error: 'EasyVoice narration failed. Please try again.',
      });
    }
  });

  // =========================================================================
  // ELEVENLABS (api.elevenlabs.io) NATURAL VOICE NARRATION (Solo & 2-Voice Duo)
  // =========================================================================
  const ELEVENLABS_API_BASE = 'https://api.elevenlabs.io/v1';
  const ELEVENLABS_VOICE_ID_PATTERN = /^[A-Za-z0-9]{10,40}$/;
  const ALLOWED_ELEVENLABS_MODELS = new Set(['eleven_flash_v2_5', 'eleven_multilingual_v2']);
  const ELEVENLABS_FALLBACK_VOICES: Array<{ id: string; name: string; tone: string }> = [
    { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah', tone: 'Warm & reassuring female' },
    { id: 'JBFqnCBsd6RMkjVDRZzb', name: 'George', tone: 'Warm storyteller British male' },
    { id: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', tone: 'Upbeat & friendly female' },
    { id: 'IKne3meq5aSn9XLyUdCD', name: 'Charlie', tone: 'Natural conversational male' },
    { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', tone: 'Expressive & bright female' },
    { id: 'iP95p4xoKVk53GoZ742B', name: 'Chris', tone: 'Casual & relatable male' },
    { id: '9BWtsMINqrJLrRacOk9x', name: 'Aria', tone: 'Expressive social-media female' },
    { id: 'nPczCjzI2devNBz1zQrb', name: 'Brian', tone: 'Deep & calm narrator male' },
  ];

  const ELEVENLABS_STYLE_SETTINGS: Record<
    string,
    { stability: number; similarity_boost: number; style: number; use_speaker_boost: boolean }
  > = {
    conversational: { stability: 0.45, similarity_boost: 0.78, style: 0.25, use_speaker_boost: true },
    energetic: { stability: 0.35, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true },
    dramatic: { stability: 0.32, similarity_boost: 0.82, style: 0.55, use_speaker_boost: true },
    warm: { stability: 0.55, similarity_boost: 0.78, style: 0.2, use_speaker_boost: true },
    clear: { stability: 0.68, similarity_boost: 0.8, style: 0.08, use_speaker_boost: true },
  };

  const getElevenLabsApiKey = (): string => (process.env.ELEVENLABS_API_KEY ?? '').trim();

  const callElevenLabsSingle = async (
    apiKey: string,
    text: string,
    voiceId: string,
    modelId: string,
    styleId: string,
    stabilityOverride?: number,
  ): Promise<
    | { ok: true; buffer: Buffer; mimeType: string }
    | { ok: false; status: number; error: string }
  > => {
    const baseSettings = ELEVENLABS_STYLE_SETTINGS[styleId] ?? ELEVENLABS_STYLE_SETTINGS.conversational;
    const settings =
      typeof stabilityOverride === 'number' && Number.isFinite(stabilityOverride)
        ? {
            ...baseSettings,
            stability: Number(Math.max(0.2, Math.min(0.85, stabilityOverride)).toFixed(2)),
          }
        : baseSettings;
    const upstream = await fetch(
      `${ELEVENLABS_API_BASE}/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text,
          model_id: modelId,
          voice_settings: settings,
        }),
        signal: AbortSignal.timeout(30000),
      },
    );

    const contentType = (upstream.headers.get('content-type') ?? '').toLowerCase();
    if (!upstream.ok) {
      let errText = '';
      try {
        const raw = await upstream.text();
        if (contentType.includes('application/json')) {
          errText = extractUpstreamErrorSummary(JSON.parse(raw), raw) ?? raw;
        } else {
          errText = raw;
        }
      } catch {
        errText = '';
      }
      return {
        ok: false,
        status: upstream.status,
        error: errText.slice(0, 260) || `ElevenLabs returned HTTP ${upstream.status}.`,
      };
    }

    const arr = new Uint8Array(await upstream.arrayBuffer());
    const buf = Buffer.from(arr);
    if (buf.length === 0 || buf.length > MAX_AUDIO_BYTES) {
      return { ok: false, status: 500, error: 'ElevenLabs returned an empty or oversized audio file.' };
    }
    const detected = detectAudioMimeStrict(buf);
    if (!detected) {
      return { ok: false, status: 500, error: 'ElevenLabs returned unexpected non-audio data.' };
    }
    return { ok: true, buffer: buf, mimeType: detected };
  };

  app.get('/api/tts/elevenlabs/voices', verifyFirebaseBearer, async (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const apiKey = getElevenLabsApiKey();
    if (!apiKey) {
      res.json({
        configured: false,
        voices: ELEVENLABS_FALLBACK_VOICES,
      });
      return;
    }

    try {
      const upstream = await fetch(`${ELEVENLABS_API_BASE}/voices`, {
        method: 'GET',
        headers: {
          'xi-api-key': apiKey,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(12000),
      });
      if (!upstream.ok) {
        res.json({
          configured: true,
          voices: ELEVENLABS_FALLBACK_VOICES,
        });
        return;
      }
      const payload = (await upstream.json()) as {
        voices?: Array<{
          voice_id?: string;
          name?: string;
          labels?: Record<string, string>;
          category?: string;
        }>;
      };
      const parsed: Array<{ id: string; name: string; tone: string }> = [];
      for (const item of payload.voices ?? []) {
        const id = typeof item.voice_id === 'string' ? item.voice_id.trim() : '';
        if (!ELEVENLABS_VOICE_ID_PATTERN.test(id)) continue;
        const name =
          typeof item.name === 'string' && item.name.trim()
            ? item.name.trim().slice(0, 64)
            : id;
        const labels = item.labels ?? {};
        const toneParts = [labels.description, labels.accent, labels.gender]
          .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
          .slice(0, 2);
        const tone = toneParts.length > 0 ? toneParts.join(' · ').slice(0, 64) : (item.category ?? 'ElevenLabs voice');
        parsed.push({ id, name, tone });
      }
      res.json({
        configured: true,
        voices: parsed.length > 0 ? parsed.slice(0, 40) : ELEVENLABS_FALLBACK_VOICES,
      });
    } catch {
      res.json({
        configured: true,
        voices: ELEVENLABS_FALLBACK_VOICES,
      });
    }
  });

  app.post('/api/tts/elevenlabs/generate', verifyFirebaseBearer, async (req: AuthedRequest, res) => {
    const uid = req.authUser?.uid ?? 'unknown';
    if (!checkRateLimit(uid)) {
      res.status(429).json({
        ok: false,
        error: 'Too many voice generations in a short time. Please wait a minute and try again.',
      });
      return;
    }

    const apiKey = getElevenLabsApiKey();
    if (!apiKey) {
      res.status(500).json({
        ok: false,
        code: 'KEY_NOT_CONFIGURED',
        error: 'ELEVENLABS_API_KEY is not configured yet. Add ELEVENLABS_API_KEY in Settings → Secrets, then retry.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ ok: false, error: 'Enter a narration line before generating voice.' });
      return;
    }
    if (rawText.length > 1200) {
      res.status(400).json({ ok: false, error: 'Scene narration line is too long (max 1,200 characters).' });
      return;
    }

    const mode = body.mode === 'duo' ? 'duo' : 'solo';
    const modelId =
      typeof body.modelId === 'string' && ALLOWED_ELEVENLABS_MODELS.has(body.modelId)
        ? body.modelId
        : 'eleven_flash_v2_5';
    const styleId =
      typeof body.styleId === 'string' && Object.prototype.hasOwnProperty.call(ELEVENLABS_STYLE_SETTINGS, body.styleId)
        ? body.styleId
        : 'conversational';
    const voiceA =
      typeof body.voiceA === 'string' && ELEVENLABS_VOICE_ID_PATTERN.test(body.voiceA.trim())
        ? body.voiceA.trim()
        : ELEVENLABS_FALLBACK_VOICES[0].id;
    const voiceB =
      typeof body.voiceB === 'string' && ELEVENLABS_VOICE_ID_PATTERN.test(body.voiceB.trim())
        ? body.voiceB.trim()
        : ELEVENLABS_FALLBACK_VOICES[1].id;
    const stabilityOverride =
      typeof body.stability === 'number' && Number.isFinite(body.stability)
        ? Math.max(0.2, Math.min(0.85, body.stability))
        : undefined;

    try {
      const turns = mode === 'duo' ? parseInteractiveTurns(rawText).slice(0, 6) : [];
      const useDuo = mode === 'duo' && turns.length >= 2 && turns.some((t) => t.speaker === 'CoHost');

      if (useDuo) {
        const turnOutputs: Array<{ speaker: string; audioBase64: string; mimeType: string }> = [];
        for (const turn of turns) {
          const spoken = cleanEasyVoiceText(turn.text);
          if (!spoken) continue;
          const targetVoice = turn.speaker === 'Host' ? voiceA : voiceB;
          const outcome = await callElevenLabsSingle(
            apiKey,
            spoken,
            targetVoice,
            modelId,
            styleId,
            stabilityOverride,
          );
          if (!outcome.ok) {
            const clientStatus = outcome.status === 429 ? 429 : outcome.status === 401 ? 400 : 500;
            res.status(clientStatus).json({
              ok: false,
              code: outcome.status === 401 ? 'API_KEY_INVALID' : 'ELEVENLABS_ERROR',
              error:
                outcome.status === 401
                  ? 'ElevenLabs API key was rejected. Check ELEVENLABS_API_KEY in Settings → Secrets.'
                  : `ElevenLabs error: ${outcome.error}`,
              diagnostics: { mode, modelId, voiceA, voiceB, styleId, stabilityOverride, upstreamStatus: outcome.status },
            });
            return;
          }
          turnOutputs.push({
            speaker: turn.speaker,
            audioBase64: outcome.buffer.toString('base64'),
            mimeType: outcome.mimeType,
          });
        }
        if (turnOutputs.length === 0) {
          res.status(400).json({ ok: false, error: 'Narration line has no speakable text.' });
          return;
        }
        res.setHeader('Cache-Control', 'no-store');
        res.json({
          ok: true,
          provider: 'elevenlabs',
          turns: turnOutputs,
        });
        return;
      }

      const soloClean = cleanEasyVoiceText(
        rawText
          .replace(/\s*\|\|\s*/g, ' ')
          .replace(/(?:^|\s)(?:host|co[\s-]?host)\s*:\s*/gi, ' ')
          .trim(),
      );
      if (!soloClean) {
        res.status(400).json({ ok: false, error: 'Narration line has no speakable text.' });
        return;
      }

      const outcome = await callElevenLabsSingle(
        apiKey,
        soloClean,
        voiceA,
        modelId,
        styleId,
        stabilityOverride,
      );
      if (!outcome.ok) {
        const clientStatus = outcome.status === 429 ? 429 : outcome.status === 401 ? 400 : 500;
        res.status(clientStatus).json({
          ok: false,
          code: outcome.status === 401 ? 'API_KEY_INVALID' : 'ELEVENLABS_ERROR',
          error:
            outcome.status === 401
              ? 'ElevenLabs API key was rejected. Check ELEVENLABS_API_KEY in Settings → Secrets.'
              : `ElevenLabs error: ${outcome.error}`,
          diagnostics: { mode, modelId, voiceA, styleId, upstreamStatus: outcome.status },
        });
        return;
      }

      res.setHeader('Cache-Control', 'no-store');
      res.json({
        ok: true,
        provider: 'elevenlabs',
        audioBase64: outcome.buffer.toString('base64'),
        mimeType: outcome.mimeType,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'ElevenLabs generation failed.';
      console.error('[tts/elevenlabs] failed:', msg.slice(0, 260));
      res.status(500).json({
        ok: false,
        code: 'ELEVENLABS_FAILED',
        error: 'ElevenLabs narration failed. Please try again.',
      });
    }
  });

  // =========================================================================
  // ADMIN APK DISTRIBUTION HOSTING (Chunked Upload + Public Download)
  // =========================================================================
  registerApkHostingRoutes(app, verifyFirebaseBearer);

  // =========================================================================
  // ADMIN PROMO REFERENCE VIDEO ANALYZER (Gemini Multimodal Storyboard)
  // =========================================================================
  registerPromoReferenceRoutes(app, verifyFirebaseBearer, getGeminiClient);

  // =========================================================================
  // STANDALONE TELEGRAM BOT (Webhook + Admin Controls + Dev Polling)
  // =========================================================================
  registerTelegramBotRoutes(app, verifyFirebaseBearer);

  if (process.env.NODE_ENV !== 'production') {
    app.use((req, res, next) => {
      if (viteMiddleware) {
        viteMiddleware(req, res, next);
        return;
      }
      void viteReady.then(() => {
        if (viteMiddleware) {
          viteMiddleware(req, res, next);
          return;
        }
        res.status(503).send(
          viteInitError instanceof Error
            ? `Dev server failed to initialize Vite: ${viteInitError.message}`
            : 'Dev server is starting up…',
        );
      });
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  let shuttingDown = false;
  const shutdown = (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    stopTelegramBotPolling();
    const forceExit = setTimeout(() => process.exit(0), 2_000);
    forceExit.unref?.();
    httpServer.closeIdleConnections?.();
    Promise.allSettled([
      new Promise<void>((resolve) => {
        httpServer.close(() => resolve());
        httpServer.closeAllConnections?.();
      }),
      viteServerInstance ? viteServerInstance.close() : Promise.resolve(),
    ]).finally(() => {
      console.log(`[server] Shutdown complete (${signal}).`);
      process.exit(0);
    });
  };
  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));

  httpServer.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[server] Fatal startup error:', err);
  process.exit(1);
});
