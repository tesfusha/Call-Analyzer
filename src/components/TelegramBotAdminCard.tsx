import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Radio,
  RefreshCw,
  Send,
  Square,
  Webhook,
} from 'lucide-react';
import { resolveApiUrl } from '@/src/lib/apiBase';
import { auth } from '@/src/lib/firebase';
import { triggerHaptic } from '@/src/lib/haptics';

type TelegramStatusResponse = {
  configured: boolean;
  adminForwardingConfigured?: boolean;
  bot?: {
    id: number | null;
    username: string | null;
    firstName: string | null;
  } | null;
  webhook?: {
    url: string;
    pendingUpdateCount: number;
    lastErrorMessage: string | null;
  } | null;
  pollingActive: boolean;
  recommendedWebhookUrl: string;
  error?: string | null;
};

const CLOUD_RUN_CMD =
  'gcloud run deploy call-analyzer-eth --project call-analyzer---eth --source . --region europe-west1 --allow-unauthenticated --set-env-vars "TELEGRAM_BOT_MODE=webhook,TELEGRAM_ADMIN_CHAT_ID=YOUR_CHAT_ID" --set-secrets "TELEGRAM_BOT_TOKEN=TELEGRAM_BOT_TOKEN:latest"';

export function TelegramBotAdminCard({
  onNotice,
}: {
  onNotice?: (message: string, kind?: 'info' | 'success' | 'error') => void;
}) {
  const [status, setStatus] = useState<TelegramStatusResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [busyAction, setBusyAction] = useState<'webhook' | 'polling' | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const authedFetch = useCallback(async (path: string, init?: RequestInit) => {
    const token = await auth.currentUser?.getIdToken();
    if (!token) {
      throw new Error('Admin sign-in is required.');
    }
    const res = await fetch(resolveApiUrl(path), {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(init?.headers ?? {}),
      },
    });
    const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
    if (!contentType.includes('application/json')) {
      throw new Error(
        'Backend server not connected. Open Promo Studio → Voice Server or deploy your Cloud Run backend URL.',
      );
    }
    const data = (await res.json()) as Record<string, unknown>;
    if (!res.ok) {
      throw new Error(typeof data.error === 'string' ? data.error : `Request failed (${res.status})`);
    }
    return data;
  }, []);

  const refreshStatus = useCallback(async () => {
    setLoading(true);
    try {
      const data = (await authedFetch('/api/telegram/status')) as unknown as TelegramStatusResponse;
      setStatus(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not check Telegram bot status.';
      onNotice?.(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [authedFetch, onNotice]);

  useEffect(() => {
    void refreshStatus();
  }, [refreshStatus]);

  const handleActivateWebhook = async () => {
    triggerHaptic('tap');
    setBusyAction('webhook');
    try {
      const data = await authedFetch('/api/telegram/webhook/setup', {
        method: 'POST',
        body: JSON.stringify({}),
      });
      onNotice?.(
        `Telegram webhook activated (${Number(data.commandsRegistered ?? 8)} commands synced).`,
        'success',
      );
      await refreshStatus();
    } catch (err) {
      onNotice?.(err instanceof Error ? err.message : 'Could not set up webhook.', 'error');
    } finally {
      setBusyAction(null);
    }
  };

  const handleTogglePolling = async () => {
    triggerHaptic('tap');
    setBusyAction('polling');
    const enable = !status?.pollingActive;
    try {
      await authedFetch('/api/telegram/polling/toggle', {
        method: 'POST',
        body: JSON.stringify({ enable }),
      });
      onNotice?.(
        enable ? 'Telegram bot live polling started.' : 'Telegram bot polling stopped.',
        'success',
      );
      await refreshStatus();
    } catch (err) {
      onNotice?.(err instanceof Error ? err.message : 'Could not toggle polling.', 'error');
    } finally {
      setBusyAction(null);
    }
  };

  const handleCopyCloudRunCmd = async () => {
    triggerHaptic('tap');
    try {
      await navigator.clipboard.writeText(CLOUD_RUN_CMD);
      setCopiedCmd(true);
      onNotice?.('Cloud Run deploy command copied.', 'success');
      window.setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      onNotice?.('Could not copy command.', 'error');
    }
  };

  const rawUsername = status?.bot?.username?.trim() ?? '';
  const botUsername = /^[a-zA-Z0-9_]{3,64}$/.test(rawUsername) ? rawUsername : null;
  const activeWebhookUrl = status?.webhook?.url?.trim() ?? '';

  return (
    <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0">
            <Send size={17} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#08246B] dark:text-white leading-tight">
              Telegram Support, Guide &amp; Feedback Bot
            </h3>
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              Bilingual setup guides, smart FAQ, live APK info &amp; two-way user feedback forwarding
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={loading}
          onClick={() => void refreshStatus()}
          aria-label="Refresh Telegram bot status"
          className="min-h-[34px] w-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white flex items-center justify-center shrink-0 transition-colors"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {!status?.configured ? (
        <div className="rounded-xl bg-[#FFF7ED] dark:bg-[#FF6A00]/10 border border-[#FED7AA] dark:border-[#FF6A00]/30 p-3 space-y-1.5">
          <p className="text-xs font-semibold text-[#9A3412] dark:text-[#FDBA74]">
            Add <code className="font-mono">TELEGRAM_BOT_TOKEN</code> in Settings → Secrets
          </p>
          <p className="text-[11px] text-[#7C2D12] dark:text-[var(--dark-text-secondary)] leading-relaxed">
            Keep your bot token strictly in server secrets (never in code). Once saved, refresh here
            to activate Webhook mode or start Live Polling for instant testing.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#08246B] dark:text-white">
                <CheckCircle2
                  size={14}
                  className={status.bot ? 'text-[#10B981] shrink-0' : 'text-[#F59E0B] shrink-0'}
                />
                <span>
                  {botUsername
                    ? `@${botUsername}`
                    : status.bot?.firstName ?? (status.error ? 'Token check failed' : 'Bot connected')}
                </span>
              </div>
              {status.error && (
                <p className="text-[11px] font-medium text-[#EF4444] break-words">
                  Telegram API: {status.error} — verify your active token in Settings → Secrets.
                </p>
              )}
              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all">
                {status.pollingActive
                  ? 'Mode: Live Polling (Dev testing active)'
                  : activeWebhookUrl
                    ? `Mode: Webhook (${activeWebhookUrl})`
                    : 'Mode: Idle — activate Webhook or Live Polling below'}
              </p>
              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                {status.adminForwardingConfigured
                  ? 'Admin feedback inbox: Connected (reply in Telegram to answer users)'
                  : 'Admin feedback inbox: Send /myid to your bot & add TELEGRAM_ADMIN_CHAT_ID in Secrets'}
              </p>
              {status.webhook?.lastErrorMessage && (
                <p className="text-[11px] text-[#EF4444]">
                  Last webhook note: {status.webhook.lastErrorMessage}
                </p>
              )}
            </div>

            {botUsername && (
              <a
                href={`https://t.me/${botUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[34px] px-3 rounded-lg bg-[#08246B] hover:bg-[#0B308F] text-[11px] font-semibold text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <span>Open @{botUsername}</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busyAction !== null || !status.recommendedWebhookUrl}
              onClick={() => void handleActivateWebhook()}
              className="min-h-[36px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
            >
              {busyAction === 'webhook' ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <Webhook size={13} />
              )}
              <span>Activate Webhook</span>
            </button>

            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => void handleTogglePolling()}
              className={`min-h-[36px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors disabled:opacity-50 ${
                status.pollingActive
                  ? 'border-[#EF4444] bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#DC2626] dark:text-[#FCA5A5]'
                  : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[#08246B] dark:text-white'
              }`}
            >
              {busyAction === 'polling' ? (
                <Loader2 size={13} className="animate-spin" />
              ) : status.pollingActive ? (
                <Square size={12} />
              ) : (
                <Radio size={13} />
              )}
              <span>{status.pollingActive ? 'Stop Polling' : 'Start Live Polling'}</span>
            </button>
          </div>
        </div>
      )}

      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#08246B] dark:text-white">
            Google Cloud Run Deploy Command
          </span>
          <button
            type="button"
            onClick={() => void handleCopyCloudRunCmd()}
            className="min-h-[28px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1"
          >
            <Copy size={11} />
            <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <code className="block text-[10px] font-mono text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-relaxed">
          {CLOUD_RUN_CMD}
        </code>
      </div>
    </div>
  );
}
