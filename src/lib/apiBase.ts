import { isNativeCapacitor } from '@/src/lib/capacitor';

const API_BASE_STORAGE_KEY = 'callanalyzer.apiBaseUrl.v1';

export type ApiServerHealthResult = {
  ok: boolean;
  origin: string;
  error?: string;
  telegramConfigured?: boolean;
  ttsConfigured?: {
    gemini: boolean;
    elevenlabs: boolean;
    easyvoice: boolean;
    addis: boolean;
  };
};

/**
 * Validates and normalizes a remote backend origin URL.
 * Strictly permits HTTPS origins only (no javascript:, data:, or cleartext http:).
 */
export function normalizeApiBaseUrl(raw: string | null | undefined): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return '';
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:') return '';
    if (!parsed.hostname || parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      return '';
    }
    return parsed.origin;
  } catch {
    return '';
  }
}

/**
 * Returns true when running inside the Capacitor Android APK or a static-only
 * hosting origin (e.g. Firebase Hosting) that does not run Express `/api/*` routes.
 */
export function isStaticOnlyClient(): boolean {
  if (isNativeCapacitor()) return true;
  if (typeof window === 'undefined') return false;
  const host = (window.location.hostname || '').toLowerCase();
  return host.endsWith('.web.app') || host.endsWith('.firebaseapp.com');
}

export function getEnvApiBaseUrl(): string {
  try {
    const envVal = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_API_BASE_URL;
    return normalizeApiBaseUrl(envVal);
  } catch {
    return '';
  }
}

export function getSavedApiBaseUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    return normalizeApiBaseUrl(window.localStorage.getItem(API_BASE_STORAGE_KEY));
  } catch {
    return '';
  }
}

export function getConfiguredApiBaseUrl(): string {
  return getSavedApiBaseUrl() || getEnvApiBaseUrl();
}

export function setConfiguredApiBaseUrl(raw: string): string {
  const normalized = normalizeApiBaseUrl(raw);
  if (!normalized) {
    throw new Error('Enter a valid HTTPS server URL (for example: https://your-service.run.app).');
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(API_BASE_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage quota errors
    }
  }
  return normalized;
}

export function clearConfiguredApiBaseUrl(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(API_BASE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Resolves a backend `/api/...` path against the configured HTTPS backend origin
 * (when set, such as inside the Android APK or static hosting), or leaves it
 * relative on full-stack web deployments.
 */
export function resolveApiUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const base = getConfiguredApiBaseUrl();
  if (!base) return cleanPath;
  return `${base}${cleanPath}`;
}

export async function testApiServerHealth(rawUrl: string): Promise<ApiServerHealthResult> {
  const origin = normalizeApiBaseUrl(rawUrl);
  if (!origin) {
    return {
      ok: false,
      origin: '',
      error: 'Enter a valid HTTPS server URL (for example: https://your-service.run.app).',
    };
  }
  try {
    const res = await fetch(`${origin}/api/health`, {
      method: 'GET',
      cache: 'no-store',
    });
    const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        origin,
        error: `Server at ${origin} returned HTML/non-JSON (${res.status}). Make sure it runs the Node backend (server.ts), not static hosting.`,
      };
    }
    const data = (await res.json()) as {
      ok?: boolean;
      telegramConfigured?: boolean;
      ttsConfigured?: {
        gemini?: boolean;
        elevenlabs?: boolean;
        easyvoice?: boolean;
        addis?: boolean;
      };
    };
    if (!res.ok || data.ok !== true) {
      return {
        ok: false,
        origin,
        error: `Server health check failed (${res.status}).`,
      };
    }
    return {
      ok: true,
      origin,
      telegramConfigured: Boolean(data.telegramConfigured),
      ttsConfigured: {
        gemini: Boolean(data.ttsConfigured?.gemini),
        elevenlabs: Boolean(data.ttsConfigured?.elevenlabs),
        easyvoice: Boolean(data.ttsConfigured?.easyvoice),
        addis: Boolean(data.ttsConfigured?.addis),
      },
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Network error';
    return {
      ok: false,
      origin,
      error: `Could not reach ${origin}/api/health (${msg}). Verify the URL is live and allows HTTPS requests.`,
    };
  }
}
