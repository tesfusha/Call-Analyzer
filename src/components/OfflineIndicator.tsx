import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, RefreshCw, WifiOff, X } from 'lucide-react';
import { useOnlineStatus } from '@/src/hooks/usePWAInstall';

export function OfflineIndicator({
  onRetry,
  reconnecting = false,
  isOfflineOverride = false,
}: {
  onRetry?: () => void;
  reconnecting?: boolean;
  isOfflineOverride?: boolean;
}) {
  const navigatorOnline = useOnlineStatus();
  const isOnline = navigatorOnline && !isOfflineOverride;
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const [backOnlinePhase, setBackOnlinePhase] = useState<'idle' | 'syncing' | 'synced'>('idle');
  const wasOfflineRef = useRef(!isOnline);

  useEffect(() => {
    if (!isOnline) {
      wasOfflineRef.current = true;
      setDismissed(false);
      setBackOnlinePhase('idle');
      return;
    }

    if (wasOfflineRef.current) {
      wasOfflineRef.current = false;
      setDismissed(false);
      setBackOnlinePhase('syncing');
      const toSynced = window.setTimeout(() => {
        setBackOnlinePhase('synced');
      }, 900);
      const toHide = window.setTimeout(() => {
        setBackOnlinePhase('idle');
      }, 2800);
      return () => {
        window.clearTimeout(toSynced);
        window.clearTimeout(toHide);
      };
    }
  }, [isOnline]);

  const showOfflineCard = !isOnline && !dismissed;
  const showBackOnlineCard = isOnline && backOnlinePhase !== 'idle';

  return (
    <AnimatePresence>
      {(showOfflineCard || showBackOnlineCard) && (
        <motion.div
          key={showOfflineCard ? 'offline-bottom-card' : 'online-recovered-card'}
          role="status"
          aria-live="polite"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: prefersReducedMotion ? 0.08 : 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-[calc(4.75rem+var(--ca-inset-bottom))] md:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md"
        >
          {showOfflineCard ? (
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-lg px-3.5 py-2.5 flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                <WifiOff size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug">
                  You&apos;re offline
                </p>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  Saved calls &amp; contacts are ready. Connect to sync.
                </p>
              </div>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  disabled={reconnecting}
                  className="min-h-[34px] px-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-[11px] font-semibold text-white inline-flex items-center gap-1 shrink-0 transition-colors"
                >
                  <RefreshCw size={12} className={reconnecting ? 'animate-spin' : ''} />
                  Retry
                </button>
              )}
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss offline notice"
                className="w-8 h-8 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#10B981]/40 shadow-lg px-3.5 py-2.5 flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0">
                {backOnlinePhase === 'syncing' || reconnecting ? (
                  <RefreshCw size={15} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={16} />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug">
                  {backOnlinePhase === 'syncing' || reconnecting
                    ? 'Back online · Syncing...'
                    : 'Back online · Synced'}
                </p>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  Connection restored. Checking latest data &amp; updates.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
