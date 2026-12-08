import { useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  ExternalLink,
  Loader2,
  RotateCcw,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  clearConfiguredApiBaseUrl,
  getConfiguredApiBaseUrl,
  normalizeApiBaseUrl,
  setConfiguredApiBaseUrl,
  testApiServerHealth,
  type ApiServerHealthResult,
} from '@/src/lib/apiBase';
import { triggerHaptic } from '@/src/lib/haptics';

export function VercelBackendCard({
  onNotice,
}: {
  onNotice?: (message: string, kind?: 'info' | 'success' | 'error') => void;
}) {
  const [backendUrl, setBackendUrl] = useState(() => getConfiguredApiBaseUrl());
  const [savedUrl, setSavedUrl] = useState(() => getConfiguredApiBaseUrl());
  const [testing, setTesting] = useState(false);
  const [healthResult, setHealthResult] = useState<ApiServerHealthResult | null>(null);

  const safeOpenUrl = normalizeApiBaseUrl(backendUrl) || normalizeApiBaseUrl(savedUrl);

  const handleSaveAndTest = async () => {
    triggerHaptic('tap');
    const trimmed = backendUrl.trim();

    if (!trimmed) {
      // Test same-origin /api/health directly when using built-in Cloud Run host
      setTesting(true);
      setHealthResult(null);
      try {
        const res = await fetch('/api/health', { method: 'GET', cache: 'no-store' });
        const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
        if (!contentType.includes('application/json')) {
          const fallbackRes: ApiServerHealthResult = {
            ok: false,
            origin: window.location.origin,
            error:
              'Current host is static-only. Paste your Google Cloud Run https://...run.app URL above.',
          };
          setHealthResult(fallbackRes);
          onNotice?.(fallbackRes.error ?? 'Backend not reachable on this host.', 'error');
          return;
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
        const result: ApiServerHealthResult = {
          ok: res.ok && data.ok === true,
          origin: window.location.origin,
          telegramConfigured: Boolean(data.telegramConfigured),
          ttsConfigured: {
            gemini: Boolean(data.ttsConfigured?.gemini),
            elevenlabs: Boolean(data.ttsConfigured?.elevenlabs),
            easyvoice: Boolean(data.ttsConfigured?.easyvoice),
            addis: Boolean(data.ttsConfigured?.addis),
          },
          error: res.ok && data.ok === true ? undefined : `Health check failed (${res.status}).`,
        };
        setHealthResult(result);
        if (result.ok) {
          onNotice?.('Connected to current Google Cloud Run backend!', 'success');
        } else {
          onNotice?.(result.error ?? 'Backend health check failed.', 'error');
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Could not reach /api/health.';
        setHealthResult({ ok: false, origin: window.location.origin, error: msg });
        onNotice?.(msg, 'error');
      } finally {
        setTesting(false);
      }
      return;
    }

    const normalized = normalizeApiBaseUrl(trimmed);
    if (!normalized) {
      onNotice?.(
        'Enter a valid HTTPS Cloud Run URL (for example: https://call-analyzer-eth-xxxx.run.app).',
        'error',
      );
      return;
    }

    setTesting(true);
    setHealthResult(null);
    try {
      const result = await testApiServerHealth(normalized);
      setHealthResult(result);
      if (result.ok) {
        const persisted = setConfiguredApiBaseUrl(result.origin);
        setBackendUrl(persisted);
        setSavedUrl(persisted);
        onNotice?.('Google Cloud Run backend connected and saved.', 'success');
      } else {
        onNotice?.(result.error ?? 'Could not reach Cloud Run /api/health.', 'error');
      }
    } finally {
      setTesting(false);
    }
  };

  const handleResetSameOrigin = () => {
    triggerHaptic('tap');
    clearConfiguredApiBaseUrl();
    setBackendUrl('');
    setSavedUrl('');
    setHealthResult(null);
    onNotice?.('Cleared custom backend URL (using current host /api routes).', 'info');
  };

  const configuredProviders = healthResult?.ok
    ? [
        healthResult.telegramConfigured ? 'Telegram Bot' : null,
        healthResult.ttsConfigured?.gemini ? 'Gemini TTS' : null,
        healthResult.ttsConfigured?.addis ? 'Addis AI' : null,
        healthResult.ttsConfigured?.elevenlabs ? 'ElevenLabs' : null,
        healthResult.ttsConfigured?.easyvoice ? 'EasyVoice' : null,
      ].filter(Boolean)
    : [];

  return (
    <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0">
            <Cloud size={17} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#08246B] dark:text-white leading-tight">
              Google Cloud Run Backend
            </h3>
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              Connects Telegram Bot &amp; Promo TTS across Web and Android APK
            </p>
          </div>
        </div>
        {safeOpenUrl && (
          <a
            href={`${safeOpenUrl}/api/health`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[34px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors"
          >
            <span>Health</span>
            <ExternalLink size={12} />
          </a>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            Cloud Run Service URL (HTTPS)
          </label>
          <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            {savedUrl ? 'Custom URL active' : 'Using current host'}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="url"
            value={backendUrl}
            onChange={(e) => setBackendUrl(e.target.value)}
            placeholder="https://call-analyzer-eth-xxxxx-ew.a.run.app"
            className="flex-1 min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
          />
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={testing}
              onClick={() => void handleSaveAndTest()}
              className="flex-1 sm:flex-none min-h-[40px] px-4 rounded-xl bg-[#08246B] hover:bg-[#061847] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors whitespace-nowrap disabled:opacity-50"
            >
              {testing ? <Loader2 size={13} className="animate-spin" /> : <Wifi size={13} />}
              <span>{backendUrl.trim() ? 'Save & Test' : 'Test Current'}</span>
            </button>
            {savedUrl && (
              <button
                type="button"
                disabled={testing}
                onClick={handleResetSameOrigin}
                aria-label="Reset backend URL to current host"
                className="min-h-[40px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white inline-flex items-center justify-center gap-1 transition-colors"
              >
                <RotateCcw size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {healthResult && (
        <div
          className={`rounded-xl p-3 border text-xs space-y-1 ${
            healthResult.ok
              ? 'bg-[#ECFDF5] dark:bg-[#10B981]/15 border-[#A7F3D0] dark:border-[#10B981]/30 text-[#065F46] dark:text-[#34D399]'
              : 'bg-[#FEF2F2] dark:bg-red-500/15 border-[#FECACA] dark:border-red-500/30 text-[#991B1B] dark:text-[#F87171]'
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold">
            {healthResult.ok ? <CheckCircle2 size={14} /> : <WifiOff size={14} />}
            <span>
              {healthResult.ok
                ? `Connected to ${healthResult.origin}`
                : 'Backend Health Check Failed'}
            </span>
          </div>
          {healthResult.ok ? (
            <p className="text-[11px]">
              {configuredProviders.length > 0
                ? `Active services: ${configuredProviders.join(' · ')}`
                : 'Server is live (/api/health OK). Add TELEGRAM_BOT_TOKEN or TTS keys in Cloud Run Secrets.'}
            </p>
          ) : (
            healthResult.error && <p className="text-[11px]">{healthResult.error}</p>
          )}
        </div>
      )}
    </div>
  );
}
