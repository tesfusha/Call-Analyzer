import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  ExternalLink,
  Lightbulb,
  Megaphone,
  X,
} from 'lucide-react';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { useBackHandler } from '@/src/lib/backNavigation';
import { triggerHaptic } from '@/src/lib/haptics';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';

import type { BroadcastKind, BroadcastMessage } from '@/src/types/call';

import { useBroadcasts } from '@/src/store/callsSlices';
function isSafeHttpsUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  return /^https:\/\/[^\s]+$/i.test(url.trim());
}

function getKindMeta(kind: BroadcastKind) {
  switch (kind) {
    case 'update':
      return {
        label: 'App Update',
        icon: null,
        flaticon: 'fi-rr-rocket-lunch',
        accentBg: 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15',
        accentBorder: 'border-[#FF6A00]/35',
        accentText: 'text-[#FF6A00]',
        buttonBg: 'bg-[#FF6A00] hover:bg-[#E65F00]',
      };
    case 'tip':
      return {
        label: 'Tip',
        icon: Lightbulb,
        flaticon: null,
        accentBg: 'bg-[#ECFDF5] dark:bg-[#10B981]/15',
        accentBorder: 'border-[#10B981]/35',
        accentText: 'text-[#10B981]',
        buttonBg: 'bg-[#10B981] hover:bg-[#059669]',
      };
    case 'urgent':
      return {
        label: 'Important',
        icon: AlertTriangle,
        flaticon: null,
        accentBg: 'bg-[#FEF2F2] dark:bg-[#EF4444]/15',
        accentBorder: 'border-[#EF4444]/40',
        accentText: 'text-[#EF4444]',
        buttonBg: 'bg-[#EF4444] hover:bg-[#DC2626]',
      };
    default:
      return {
        label: 'Announcement',
        icon: Megaphone,
        flaticon: null,
        accentBg: 'bg-[#EFF6FF] dark:bg-[#4FA3F7]/15',
        accentBorder: 'border-[#4FA3F7]/40',
        accentText: 'text-[#2563EB] dark:text-[#4FA3F7]',
        buttonBg: 'bg-[#08246B] hover:bg-[#0B318F] dark:bg-[#4FA3F7] dark:hover:bg-[#3B8CE0] dark:text-[#08246B]',
      };
  }
}

export function BroadcastBanners() {
  const { activeBroadcasts, dismissedBroadcastIds, dismissBroadcast } = useBroadcasts();

  const items = activeBroadcasts
    .filter(
      (b) =>
        (b.displayMode === 'banner' ||
          b.displayMode === 'ticker' ||
          b.displayMode === 'ribbon') &&
        !dismissedBroadcastIds.includes(b.id),
    )
    .slice(0, 2);

  if (items.length === 0) return null;

  return (
    <div className="mb-3 space-y-1.5" role="region" aria-label="Updates and announcements">
      {items.map((item) => {
        const handleDismiss = () => {
          triggerHaptic('tap');
          dismissBroadcast(item.id);
        };
        if (item.displayMode === 'ticker') {
          return (
            <BroadcastTickerCard key={item.id} item={item} onDismiss={handleDismiss} />
          );
        }
        if (item.displayMode === 'ribbon') {
          return (
            <BroadcastRibbonCard key={item.id} item={item} onDismiss={handleDismiss} />
          );
        }
        return <BroadcastBannerCard key={item.id} item={item} onDismiss={handleDismiss} />;
      })}
    </div>
  );
}

export function BroadcastTickerCard({
  item,
  onDismiss,
}: {
  item: BroadcastMessage;
  onDismiss?: () => void;
}) {
  const meta = getKindMeta(item.kind);
  const Icon = meta.icon;
  const safeUrl = isSafeHttpsUrl(item.actionUrl) ? item.actionUrl.trim() : null;
  const titleText = item.title.trim();
  const bodyText = item.message.trim().replace(/\s+/g, ' ');
  const combinedText = bodyText
    ? `${titleText}  •  ${bodyText}`
    : titleText;
  const durationSeconds = Math.min(34, Math.max(14, Math.round(combinedText.length * 0.24)));

  const tickerText = (
    <span className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap pl-2 pr-14">
      <span>{combinedText}</span>
      {safeUrl && (
        <span className="inline-flex items-center gap-1 text-[#FF8A33] font-bold underline underline-offset-2">
          {item.actionLabel?.trim() || 'Open'}
          <ExternalLink size={11} />
        </span>
      )}
    </span>
  );

  return (
    <div
      className="ca-ticker-wrap relative rounded-2xl border-[1.5px] border-[#FF6A00] bg-[#161920] text-white px-3.5 py-2.5 flex items-center gap-2 shadow-sm overflow-hidden"
      style={{ '--ca-ticker-duration': `${durationSeconds}s` } as React.CSSProperties}
    >
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[#FF6A00]"
        aria-hidden="true"
      >
        {meta.flaticon ? (
          <FlaticonIcon name={meta.flaticon} className="text-[19px]" />
        ) : Icon ? (
          <Icon size={19} strokeWidth={2.2} />
        ) : (
          <Megaphone size={19} strokeWidth={2.2} />
        )}
      </div>

      {safeUrl ? (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ca-ticker-mask flex-1 min-w-0 overflow-hidden py-0.5 block focus:outline-none"
          aria-label={`${combinedText} — ${item.actionLabel?.trim() || 'Open link'}`}
        >
          <div className="ca-ticker-track">
            {tickerText}
            <span className="ca-ticker-clone" aria-hidden="true">
              {tickerText}
            </span>
          </div>
        </a>
      ) : (
        <div className="ca-ticker-mask flex-1 min-w-0 overflow-hidden py-0.5">
          <div className="ca-ticker-track">
            {tickerText}
            <span className="ca-ticker-clone" aria-hidden="true">
              {tickerText}
            </span>
          </div>
        </div>
      )}

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={`Dismiss ${item.title}`}
          className="w-7 h-7 rounded-lg text-white/65 hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}

export function BroadcastRibbonCard({
  item,
  onDismiss,
}: {
  item: BroadcastMessage;
  onDismiss?: () => void;
}) {
  const meta = getKindMeta(item.kind);
  const Icon = meta.icon;
  const safeUrl = isSafeHttpsUrl(item.actionUrl) ? item.actionUrl.trim() : null;
  const singleLineBody = item.message.trim().replace(/\s+/g, ' ');

  return (
    <div
      className={`rounded-xl border ${meta.accentBorder} ${meta.accentBg} px-3.5 py-2 flex items-center justify-between gap-2.5`}
    >
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <span className={`shrink-0 ${meta.accentText}`} aria-hidden="true">
          {meta.flaticon ? (
            <FlaticonIcon name={meta.flaticon} className="text-[16px]" />
          ) : (
            Icon && <Icon size={16} />
          )}
        </span>
        <p className="min-w-0 flex-1 text-xs leading-snug text-[#08246B] dark:text-white break-words">
          <span className={`font-bold uppercase tracking-wider text-[10px] mr-1.5 ${meta.accentText}`}>
            {meta.label}
          </span>
          <span className="font-bold mr-1.5">{item.title}</span>
          <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            {singleLineBody}
          </span>
        </p>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {safeUrl && (
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white transition-colors ${meta.buttonBg}`}
          >
            <span>{item.actionLabel?.trim() || 'Open'}</span>
            <ExternalLink size={11} />
          </a>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label={`Dismiss ${item.title}`}
            className="w-7 h-7 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

export function BroadcastBannerCard({
  item,
  onDismiss,
}: {
  item: BroadcastMessage;
  onDismiss?: () => void;
}) {
  const meta = getKindMeta(item.kind);
  const Icon = meta.icon;
  const safeUrl = isSafeHttpsUrl(item.actionUrl) ? item.actionUrl.trim() : null;

  return (
    <div
      className={`rounded-xl border ${meta.accentBorder} ${meta.accentBg} px-3 py-2 flex items-start gap-2.5`}
    >
      <div
        className={`w-7 h-7 rounded-lg bg-white dark:bg-[var(--dark-surface)] border ${meta.accentBorder} flex items-center justify-center shrink-0 mt-0.5 ${meta.accentText}`}
      >
        {meta.flaticon ? (
          <FlaticonIcon name={meta.flaticon} className="text-[15px]" />
        ) : (
          Icon && <Icon size={15} />
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold text-[#08246B] dark:text-white leading-tight truncate">
            {item.title}
          </p>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label={`Dismiss ${item.title}`}
              className="w-6 h-6 -mr-1 -my-0.5 rounded-md text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {(item.message.trim() || safeUrl) && (
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] leading-snug text-[#374151] dark:text-[var(--dark-text-secondary)] line-clamp-2 min-w-0 flex-1 break-words">
              {item.message}
            </p>
            {safeUrl && (
              <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 min-h-[28px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors ${meta.buttonBg}`}
              >
                <span>{item.actionLabel?.trim() || 'Open'}</span>
                <ExternalLink size={11} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function BroadcastPopupModal() {
  const { activeBroadcasts, dismissedBroadcastIds, dismissBroadcast } = useBroadcasts();
  const prefersReducedMotion = useReducedMotion();

  const popup =
    activeBroadcasts.find(
      (b) => b.displayMode === 'popup' && !dismissedBroadcastIds.includes(b.id),
    ) ?? null;

  const handleDismiss = () => {
    if (!popup) return;
    triggerHaptic('tap');
    dismissBroadcast(popup.id);
  };

  useLockBodyScroll(Boolean(popup));

  useBackHandler({
    id: 'broadcast-popup-modal',
    active: Boolean(popup),
    priority: 55,
    onBack: handleDismiss,
  });

  useEffect(() => {
    if (!popup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [popup]);

  if (!popup) return null;

  const meta = getKindMeta(popup.kind);
  const Icon = meta.icon;
  const safeUrl = isSafeHttpsUrl(popup.actionUrl) ? popup.actionUrl.trim() : null;

  return (
    <AnimatePresence>
      <motion.div
        key={popup.id}
        role="dialog"
        aria-modal="true"
        aria-labelledby="broadcast-popup-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.1 : 0.16 }}
        onClick={handleDismiss}
        className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto overscroll-contain"
      >
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl overflow-hidden"
        >
          <div className={`px-5 py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-start justify-between gap-3 ${meta.accentBg}`}>
            <div className="flex items-center gap-3 min-w-0">
              <div className={`w-10 h-10 rounded-xl bg-white dark:bg-[var(--dark-surface)] border ${meta.accentBorder} flex items-center justify-center shrink-0 ${meta.accentText}`}>
                {meta.flaticon ? (
                  <FlaticonIcon name={meta.flaticon} className="text-[20px]" />
                ) : (
                  Icon && <Icon size={20} />
                )}
              </div>
              <div className="min-w-0">
                <p className={`text-[10px] font-bold uppercase tracking-wider ${meta.accentText}`}>
                  {meta.label}
                </p>
                <h2
                  id="broadcast-popup-title"
                  className="text-base font-bold text-[#08246B] dark:text-white leading-snug break-words"
                >
                  {popup.title}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close message"
              className="w-8 h-8 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-5 space-y-4">
            <p className="text-sm leading-relaxed text-[#374151] dark:text-[var(--dark-text-secondary)] whitespace-pre-line break-words">
              {popup.message}
            </p>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              {safeUrl && (
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleDismiss}
                  className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors ${meta.buttonBg}`}
                >
                  <span>{popup.actionLabel?.trim() || 'Open link'}</span>
                  <ExternalLink size={14} />
                </a>
              )}
              <button
                type="button"
                onClick={handleDismiss}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  safeUrl
                    ? 'border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                    : 'bg-[#FF6A00] hover:bg-[#E65F00] text-white'
                }`}
              >
                Got it
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
