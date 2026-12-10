import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import {
  AlertTriangle,
  BarChart3,
  Briefcase,
  ChevronDown,
  Clock,
  Lightbulb,
  Megaphone,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { triggerHaptic } from '@/src/lib/haptics';
import { playUiSound } from '@/src/lib/uiSounds';
import type { InAppNotificationPop, PopToastStyle } from '@/src/types/call';

const AUTO_DISMISS_MS = 7500;
export const DEFAULT_POP_TOAST_STYLE: PopToastStyle = 'compact-inline';

function PopLeadingBadge({
  item,
  size = 'md',
  round = false,
}: {
  item: InAppNotificationPop;
  size?: 'xs' | 'sm' | 'md';
  round?: boolean;
}) {
  const boxCls =
    size === 'xs'
      ? 'w-7 h-7'
      : size === 'sm'
        ? 'w-8 h-8'
        : 'w-10 h-10';
  const radiusCls = round ? 'rounded-full' : size === 'md' ? 'rounded-xl' : 'rounded-lg';
  const iconSize = size === 'xs' ? 14 : size === 'sm' ? 15 : 18;

  if (item.senderPhotoUrl) {
    return (
      <img
        src={item.senderPhotoUrl}
        alt={item.title}
        referrerPolicy="no-referrer"
        className={`${boxCls} rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0`}
      />
    );
  }

  if (item.kind === 'inbox-user') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0`}>
        <ShieldCheck size={iconSize} />
      </div>
    );
  }

  if (item.kind === 'inbox-admin') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0`}>
        <MessageSquare size={iconSize} />
      </div>
    );
  }

  if (item.kind === 'career-message') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0`}>
        <Briefcase size={iconSize} />
      </div>
    );
  }

  if (item.kind === 'holiday') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#FEF3C7] dark:bg-[#F59E0B]/15 text-[#D97706] dark:text-[#FBBF24] flex items-center justify-center shrink-0`}>
        <Sparkles size={iconSize} />
      </div>
    );
  }

  if (item.kind === 'morning-summary') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0`}>
        <BarChart3 size={iconSize} />
      </div>
    );
  }

  if (item.kind === 'schedule-reminder') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0`}>
        <Clock size={iconSize} />
      </div>
    );
  }

  if (item.broadcastKind === 'update') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0`}>
        <FlaticonIcon
          name="fi-rr-rocket-lunch"
          className={size === 'xs' ? 'text-[14px]' : size === 'sm' ? 'text-[15px]' : 'text-[19px]'}
        />
      </div>
    );
  }

  if (item.broadcastKind === 'tip') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0`}>
        <Lightbulb size={iconSize} />
      </div>
    );
  }

  if (item.broadcastKind === 'urgent') {
    return (
      <div className={`${boxCls} ${radiusCls} bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#EF4444] flex items-center justify-center shrink-0`}>
        <AlertTriangle size={iconSize} />
      </div>
    );
  }

  return (
    <div className={`${boxCls} ${radiusCls} bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0`}>
      <Megaphone size={iconSize} />
    </div>
  );
}

function accentBarColor(item: InAppNotificationPop): string {
  if (item.kind === 'holiday') return 'bg-[#F59E0B]';
  if (item.broadcastKind === 'urgent') return 'bg-[#EF4444]';
  if (item.broadcastKind === 'tip') return 'bg-[#10B981]';
  if (item.kind === 'inbox-admin') return 'bg-[#4FA3F7]';
  return 'bg-[#FF6A00]';
}

export function NotificationPopToastCard({
  item,
  styleVariant,
  onAction,
  onSecondaryAction,
  onDismiss,
  paused = false,
  durationMs = AUTO_DISMISS_MS,
  previewOnly = false,
  expanded,
  onToggleExpand,
}: {
  item: InAppNotificationPop;
  styleVariant: PopToastStyle;
  onAction: (item: InAppNotificationPop) => void;
  onSecondaryAction?: (item: InAppNotificationPop) => void;
  onDismiss: (id: string) => void;
  paused?: boolean;
  durationMs?: number;
  previewOnly?: boolean;
  expanded?: boolean;
  onToggleExpand?: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [localExpanded, setLocalExpanded] = useState(false);
  const isExpanded = expanded ?? localExpanded;
  const toggleExpand = () => {
    triggerHaptic('tap');
    if (onToggleExpand) onToggleExpand();
    else setLocalExpanded((prev) => !prev);
  };

  // Option A: Compact Inline Toast (~64px tall)
  if (styleVariant === 'compact-inline') {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl px-3 py-2.5 flex items-center gap-2.5">
        <PopLeadingBadge item={item} size="sm" />

        <button
          type="button"
          onClick={() => {
            triggerHaptic('tap');
            onAction(item);
          }}
          className="min-w-0 flex-1 text-left focus-visible:outline-none"
        >
          <p className="text-xs font-bold text-[#08246B] dark:text-white leading-tight truncate">
            {item.title}
          </p>
          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-tight truncate mt-0.5">
            <span className="font-semibold text-[#FF6A00]">{item.badgeLabel}</span>
            <span className="mx-1 opacity-55" aria-hidden="true">·</span>
            <span>{item.body.replace(/\s+/g, ' ')}</span>
          </p>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          {item.secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={() => {
                triggerHaptic('tap');
                onSecondaryAction(item);
              }}
              className="min-h-[30px] px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] active:scale-[0.97] whitespace-nowrap transition-[transform,border-color] duration-150"
            >
              {item.secondaryActionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              onAction(item);
            }}
            className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white active:scale-[0.97] whitespace-nowrap transition-[transform,background-color] duration-150"
          >
            {item.actionLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              onDismiss(item.id);
            }}
            aria-label="Dismiss notification"
            className="w-7 h-7 -mr-1 rounded-lg text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors shrink-0"
          >
            <X size={13} />
          </button>
        </div>

        {!previewOnly && !prefersReducedMotion && (
          <motion.div
            key={`bar-${item.id}-${paused ? 'p' : 'r'}`}
            initial={{ scaleX: 1 }}
            animate={{ scaleX: paused ? 1 : 0 }}
            transition={{ duration: paused ? 0 : durationMs / 1000, ease: 'linear' }}
            className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left ${accentBarColor(item)} opacity-80 pointer-events-none`}
          />
        )}
      </div>
    );
  }

  // Option B: Dynamic Pill / Floating Island (~50px tall)
  if (styleVariant === 'dynamic-pill') {
    return (
      <div className="mx-auto w-full max-w-[380px] rounded-full bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl pl-2 pr-1.5 py-1.5 flex items-center gap-2">
        <PopLeadingBadge item={item} size="xs" round />

        <button
          type="button"
          onClick={() => {
            triggerHaptic('tap');
            onAction(item);
          }}
          className="min-w-0 flex-1 text-left focus-visible:outline-none"
        >
          <p className="text-xs font-bold text-[#08246B] dark:text-white leading-tight truncate">
            {item.title}
          </p>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          {item.secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={() => {
                triggerHaptic('tap');
                onSecondaryAction(item);
              }}
              className="min-h-[28px] px-2 py-0.5 rounded-full border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[10px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] active:scale-[0.97] whitespace-nowrap transition-[transform,border-color] duration-150"
            >
              {item.secondaryActionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              onAction(item);
            }}
            className="min-h-[28px] px-2.5 py-0.5 rounded-full bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white active:scale-[0.97] whitespace-nowrap transition-[transform,background-color] duration-150"
          >
            {item.actionLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              onDismiss(item.id);
            }}
            aria-label="Dismiss notification"
            className="w-7 h-7 rounded-full text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors shrink-0"
          >
            <X size={13} />
          </button>
        </div>
      </div>
    );
  }

  // Option C: Slim Card with Tap-to-Expand + Bottom Progress Line
  if (styleVariant === 'slim-expandable') {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl px-3 py-2.5">
        <div className="flex items-start gap-2.5">
          <PopLeadingBadge item={item} size="sm" />

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={toggleExpand}
                aria-expanded={isExpanded}
                className="min-w-0 flex items-center gap-1 text-left"
              >
                <span className="text-[10px] font-semibold text-[#FF6A00] truncate">
                  {item.badgeLabel}
                </span>
                <ChevronDown
                  size={12}
                  className={`text-[#8A93A0] shrink-0 transition-transform duration-150 ${
                    isExpanded ? 'rotate-180 text-[#FF6A00]' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  onDismiss(item.id);
                }}
                aria-label="Dismiss notification"
                className="w-6 h-6 -mr-1 -mt-0.5 rounded-lg text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors shrink-0"
              >
                <X size={13} />
              </button>
            </div>

            <div className="flex items-end justify-between gap-2 mt-0.5">
              <button
                type="button"
                onClick={toggleExpand}
                className="min-w-0 flex-1 text-left focus-visible:outline-none"
              >
                <p
                  className={`text-xs font-bold text-[#08246B] dark:text-white leading-snug ${
                    isExpanded ? 'break-words' : 'truncate'
                  }`}
                >
                  {item.title}
                </p>
                <p
                  className={`text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug mt-0.5 ${
                    isExpanded ? 'whitespace-pre-line break-words' : 'truncate'
                  }`}
                >
                  {item.body}
                </p>
              </button>

              {!isExpanded && (
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap');
                    onAction(item);
                  }}
                  className="min-h-[28px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white active:scale-[0.97] whitespace-nowrap shrink-0 transition-[transform,background-color] duration-150"
                >
                  {item.actionLabel}
                </button>
              )}
            </div>

            {isExpanded && (
              <div className="pt-2 flex items-center justify-end gap-1.5">
                {item.secondaryActionLabel && onSecondaryAction && (
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      onSecondaryAction(item);
                    }}
                    className="min-h-[30px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] active:scale-[0.97] whitespace-nowrap transition-[transform,border-color] duration-150"
                  >
                    {item.secondaryActionLabel}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap');
                    onAction(item);
                  }}
                  className="min-h-[30px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white active:scale-[0.97] whitespace-nowrap transition-[transform,background-color] duration-150"
                >
                  {item.actionLabel}
                </button>
              </div>
            )}
          </div>
        </div>

        {!previewOnly && !prefersReducedMotion ? (
          <motion.div
            key={`bar-${item.id}-${paused || isExpanded ? 'p' : 'r'}`}
            initial={{ scaleX: 1 }}
            animate={{ scaleX: paused || isExpanded ? 1 : 0 }}
            transition={{
              duration: paused || isExpanded ? 0 : durationMs / 1000,
              ease: 'linear',
            }}
            className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left ${accentBarColor(item)} opacity-85 pointer-events-none`}
          />
        ) : previewOnly ? (
          <div
            className={`absolute bottom-0 left-0 w-2/3 h-[2px] ${accentBarColor(item)} opacity-80 pointer-events-none`}
          />
        ) : null}
      </div>
    );
  }

  // Classic (Current production card)
  return (
    <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl p-3.5 flex items-start gap-3">
      <PopLeadingBadge item={item} size="md" />

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6A00]">
            {item.badgeLabel}
          </span>
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              onDismiss(item.id);
            }}
            aria-label="Dismiss notification"
            className="w-6 h-6 -mr-1 -mt-0.5 rounded-lg text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors shrink-0"
          >
            <X size={14} />
          </button>
        </div>

        <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
          {item.title}
        </p>

        <p className="text-xs leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-pre-line break-words">
          {item.body}
        </p>

        <div className="pt-1 flex items-center justify-end gap-2">
          {item.secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={() => {
                triggerHaptic('tap');
                onSecondaryAction(item);
              }}
              className="min-h-[32px] px-3 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
            >
              {item.secondaryActionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              onAction(item);
            }}
            className="min-h-[32px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white transition-colors"
          >
            {item.actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function NotificationPopToast({
  item,
  onAction,
  onSecondaryAction,
  onDismiss,
}: {
  item: InAppNotificationPop | null;
  onAction: (item: InAppNotificationPop) => void;
  onSecondaryAction?: (item: InAppNotificationPop) => void;
  onDismiss: (id: string) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const lastSoundIdRef = useRef<string | null>(null);

  const styleVariant: PopToastStyle = item?.toastStyle ?? DEFAULT_POP_TOAST_STYLE;
  const isModern = styleVariant !== 'classic';

  useEffect(() => {
    setExpanded(false);
    setPaused(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    if (lastSoundIdRef.current !== item.id) {
      lastSoundIdRef.current = item.id;
      playUiSound(item.broadcastKind === 'urgent' ? 'warning' : 'pop');
    }
    if (paused || expanded) return;
    const timer = window.setTimeout(() => {
      onDismiss(item.id);
    }, AUTO_DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, [item, paused, expanded, onDismiss]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!item) return;
    if (info.offset.y < -28 || info.velocity.y < -180) {
      triggerHaptic('tap');
      onDismiss(item.id);
    }
  };

  return (
    <div className="fixed top-[calc(0.65rem+var(--ca-inset-top))] left-1/2 -translate-x-1/2 z-[65] w-[calc(100vw-1.25rem)] max-w-md pointer-events-none">
      <AnimatePresence mode="wait">
        {item && (
          <motion.div
            key={item.id}
            role="status"
            aria-live="polite"
            drag={isModern && !prefersReducedMotion ? 'y' : false}
            dragConstraints={{ top: -90, bottom: 10 }}
            dragElastic={{ top: 0.35, bottom: 0.1 }}
            dragSnapToOrigin
            onDragEnd={handleDragEnd}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto touch-pan-x"
          >
            <NotificationPopToastCard
              item={item}
              styleVariant={styleVariant}
              onAction={onAction}
              onSecondaryAction={onSecondaryAction}
              onDismiss={onDismiss}
              paused={paused}
              durationMs={AUTO_DISMISS_MS}
              expanded={expanded}
              onToggleExpand={() => setExpanded((prev) => !prev)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
