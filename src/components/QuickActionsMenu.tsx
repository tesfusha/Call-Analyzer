import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import {
  Car,
  ChevronRight,
  Clock,
  Hash,
  ShieldAlert,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { useBackHandler } from '@/src/lib/backNavigation';
import { triggerHaptic } from '@/src/lib/haptics';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';
import type { QuickActionsStyle } from '@/src/types/call';

export interface QuickActionsHandlers {
  onScheduleCall: () => void;
  onOpenAnalytics: () => void;
  onOpenReminders: () => void;
  onOpenEmergency: () => void;
  onOpenUssd: () => void;
  onOpenRides?: () => void;
}

interface PrimaryActionItem {
  id: 'schedule' | 'ussd' | 'wishes' | 'analytics';
  label: string;
  shortLabel: string;
  subtitle: string;
  iconBg: string;
  iconColor: string;
  renderIcon: (size: number) => React.ReactNode;
  onClick: () => void;
}

function buildPrimaryItems(handlers: QuickActionsHandlers): PrimaryActionItem[] {
  return [
    {
      id: 'schedule',
      label: 'Schedule Call',
      shortLabel: 'Schedule',
      subtitle: 'Callback reminder',
      iconBg: 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15',
      iconColor: 'text-[#FF6A00]',
      renderIcon: (size) => <Clock size={size} />,
      onClick: handlers.onScheduleCall,
    },
    {
      id: 'ussd',
      label: 'Carrier USSD',
      shortLabel: 'USSD',
      subtitle: 'ETC & SFC codes',
      iconBg: 'bg-[#8B5CF6]/15',
      iconColor: 'text-[#8B5CF6]',
      renderIcon: (size) => <Hash size={size} />,
      onClick: handlers.onOpenUssd,
    },
    {
      id: 'wishes',
      label: 'Wishes & Alerts',
      shortLabel: 'Wishes',
      subtitle: 'Holidays & follow-ups',
      iconBg: 'bg-[#F59E0B]/15',
      iconColor: 'text-[#F59E0B]',
      renderIcon: () => <FlaticonIcon name="fi-rr-gift" className="text-[16px]" />,
      onClick: handlers.onOpenReminders,
    },
    {
      id: 'analytics',
      label: 'View Analytics',
      shortLabel: 'Analytics',
      subtitle: 'Stats & call trends',
      iconBg: 'bg-[#4FA3F7]/15',
      iconColor: 'text-[#4FA3F7]',
      renderIcon: (size) => <TrendingUp size={size} />,
      onClick: handlers.onOpenAnalytics,
    },
  ];
}

/**
 * Style 3: Zero-FAB Top Action Strip
 * Renders inline near the top of the Calls tab so nothing ever floats over call rows.
 */
export function QuickActionsTopStrip({ handlers }: { handlers: QuickActionsHandlers }) {
  const items = buildPrimaryItems(handlers);

  return (
    <div
      role="toolbar"
      aria-label="Quick actions"
      className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => {
            triggerHaptic('tap');
            item.onClick();
          }}
          className="min-h-[44px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00]/60 active:scale-[0.98] flex items-center gap-2 shrink-0 whitespace-nowrap transition-[border-color,transform]"
        >
          <span
            className={`w-7 h-7 rounded-lg ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`}
          >
            {item.renderIcon(14)}
          </span>
          <span className="text-xs font-semibold text-[#08246B] dark:text-white">
            {item.shortLabel}
          </span>
        </button>
      ))}

      {handlers.onOpenRides && (
        <button
          type="button"
          onClick={() => {
            triggerHaptic('tap');
            handlers.onOpenRides?.();
          }}
          className="min-h-[44px] px-3 py-2 rounded-xl border border-[#FF6A00]/35 bg-[#FFF0E6]/80 dark:bg-[#FF6A00]/15 hover:border-[#FF6A00]/75 active:scale-[0.98] flex items-center gap-2 shrink-0 whitespace-nowrap transition-[border-color,transform]"
        >
          <span className="w-7 h-7 rounded-lg bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
            <Car size={14} />
          </span>
          <span className="text-xs font-semibold text-[#C2410C] dark:text-[#FDBA74] tabular-nums">
            Ride &amp; Delivery
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={() => {
          triggerHaptic('tap');
          handlers.onOpenEmergency();
        }}
        className="min-h-[44px] px-3 py-2 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/8 dark:bg-[#EF4444]/15 hover:border-[#EF4444]/70 active:scale-[0.98] flex items-center gap-2 shrink-0 whitespace-nowrap transition-[border-color,transform]"
      >
        <span className="w-7 h-7 rounded-lg bg-[#EF4444]/15 text-[#EF4444] flex items-center justify-center shrink-0">
          <ShieldAlert size={14} />
        </span>
        <span className="text-xs font-semibold text-[#DC2626] dark:text-[#FCA5A5] tabular-nums">
          991 SOS
        </span>
      </button>
    </div>
  );
}

/**
 * Floating Quick Actions overlay supporting:
 * - 'sheet': Native swipe-to-dismiss Bottom Sheet with 2x2 tile grid + dedicated Emergency bar
 * - 'morph': Spring-expanding floating 2-column command card anchored to bottom-right
 * - 'speed-dial': Staggered floating labeled action stack above the FAB
 */
export const QuickActionsMenu = memo(function QuickActionsMenu({
  style,
  isActive = true,
  handlers,
}: {
  style: Exclude<QuickActionsStyle, 'top-strip'>;
  isActive?: boolean;
  handlers: QuickActionsHandlers;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef<number | null>(null);
  const lastScrollYRef = useRef<number>(typeof window !== 'undefined' ? window.scrollY : 0);

  const handleClose = useCallback(() => setOpen(false), []);
  const handleToggle = useCallback(() => setOpen((prev) => !prev), []);
  const handleClearScrolling = useCallback(() => setIsScrolling(false), []);

  useLockBodyScroll(open);
  useBackHandler({
    id: 'calls-quick-actions-drawer',
    active: open,
    priority: 40,
    onBack: handleClose,
  });

  useEffect(() => {
    if (!isActive) {
      setOpen(false);
      setIsScrolling(false);
      return;
    }
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastScrollYRef.current) <= 4) return;
      lastScrollYRef.current = currentY;
      setIsScrolling(true);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        scrollTimerRef.current = null;
      }, 650);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, [isActive]);

  useEffect(() => {
    if (!open) return;
    setIsScrolling(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const primaryItems = buildPrimaryItems(handlers);

  const runAction = (fn: () => void) => {
    triggerHaptic('tap');
    setOpen(false);
    fn();
  };

  const handleSheetDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 72 || info.velocity.y > 360) {
      triggerHaptic('tap');
      setOpen(false);
    }
  };

  return (
    <>
      {/* Shared backdrop scrim */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="quick-actions-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.06 : 0.1 }}
            className={`fixed inset-0 z-40 touch-none overscroll-contain ${
              style === 'sheet'
                ? 'bg-black/45 dark:bg-black/65'
                : 'bg-black/30 dark:bg-black/50'
            }`}
            aria-hidden="true"
            onClick={handleClose}
          />
        )}
      </AnimatePresence>

      {/* STYLE 1: Native Swipe-to-Dismiss Bottom Sheet */}
      {style === 'sheet' && (
        <AnimatePresence>
          {open && (
            <motion.div
              key="quick-actions-sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Quick actions"
              initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%', opacity: 0.96 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%', opacity: 0.96 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.08 }
                  : { duration: 0.14, ease: [0.16, 1, 0.3, 1] }
              }
              drag={prefersReducedMotion ? false : 'y'}
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.35 }}
              onDragEnd={handleSheetDragEnd}
              className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-lg rounded-t-3xl bg-white dark:bg-[var(--dark-surface)] border-t border-x border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl px-4 pt-2.5 pb-[calc(1.25rem+var(--ca-inset-bottom))] space-y-3.5"
            >
              {/* Drag affordance */}
              <div className="w-10 h-1.5 rounded-full bg-[#CBD5E1] dark:bg-[var(--dark-border)] mx-auto" />

              <div className="flex items-center justify-between gap-2 px-0.5">
                <div>
                  <h2 className="text-sm font-bold text-[#08246B] dark:text-white">
                    Quick Actions
                  </h2>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Shortcuts for calls, USSD codes, and alerts
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close Quick Actions"
                  className="w-10 h-10 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* 2x2 Thumb-Friendly Tile Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {primaryItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => runAction(item.onClick)}
                    className="min-h-[86px] p-3 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00]/60 active:scale-[0.98] text-left flex flex-col justify-between gap-2 transition-[border-color,transform]"
                  >
                    <span
                      className={`w-9 h-9 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`}
                    >
                      {item.renderIcon(17)}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                        {item.label}
                      </span>
                      <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                        {item.subtitle}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              {/* Dedicated Ride Short Calls Strip */}
              {handlers.onOpenRides && (
                <button
                  type="button"
                  onClick={() => runAction(handlers.onOpenRides!)}
                  className="w-full min-h-[54px] px-3.5 py-2.5 rounded-2xl border border-[#FF6A00]/35 bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/14 hover:border-[#FF6A00]/75 active:scale-[0.99] flex items-center justify-between gap-3 text-left transition-[border-color,transform]"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
                      <Car size={17} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold text-[#08246B] dark:text-white leading-snug">
                        Ride &amp; Delivery Short Calls
                      </span>
                      <span className="block text-[11px] font-mono tabular-nums text-[#9A3412] dark:text-[#FDBA74] leading-snug break-words">
                        8294 RIDE · 8610 Yango · 9533 beU · 664 Klik
                      </span>
                    </span>
                  </span>
                  <ChevronRight size={16} className="text-[#FF6A00] shrink-0" />
                </button>
              )}

              {/* Dedicated Emergency Hotlines Strip */}
              <button
                type="button"
                onClick={() => runAction(handlers.onOpenEmergency)}
                className="w-full min-h-[54px] px-3.5 py-2.5 rounded-2xl border border-[#EF4444]/35 bg-[#EF4444]/8 dark:bg-[#EF4444]/15 hover:border-[#EF4444]/70 active:scale-[0.99] flex items-center justify-between gap-3 text-left transition-[border-color,transform]"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-[#EF4444] text-white flex items-center justify-center shrink-0">
                    <ShieldAlert size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-[#DC2626] dark:text-[#FCA5A5] leading-snug">
                      Emergency Hotlines
                    </span>
                    <span className="block text-[11px] font-mono tabular-nums text-[#7F1D1D] dark:text-[#FECACA]/85 leading-snug break-words">
                      991 Police · 939 Fire · 907 Ambulance
                    </span>
                  </span>
                </span>
                <ChevronRight size={16} className="text-[#EF4444] shrink-0" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Bottom-Right Floating Anchor (FAB + Morph Card / Speed-Dial Stack) */}
      <div className="fixed bottom-[calc(5rem+var(--ca-inset-bottom))] right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2.5">
        {/* STYLE 2: Morphing Floating Card */}
        {style === 'morph' && (
          <AnimatePresence>
            {open && (
              <motion.div
                key="quick-actions-morph-card"
                role="menu"
                aria-label="Quick actions"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.86, y: 12 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.9, y: 8 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.08 }
                    : { duration: 0.12, ease: [0.16, 1, 0.3, 1] }
                }
                className="w-[292px] max-w-[calc(100vw-2rem)] rounded-[20px] bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl p-3 space-y-2.5 origin-bottom-right"
              >
                <div className="flex items-center justify-between gap-2 px-0.5">
                  <span className="text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5">
                    <Zap size={13} className="text-[#FF6A00]" />
                    Quick Actions
                  </span>
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close Quick Actions"
                    className="w-7 h-7 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {primaryItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => runAction(item.onClick)}
                      className="min-h-[68px] p-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00]/60 active:scale-[0.98] text-left flex flex-col justify-between gap-1.5 transition-[border-color,transform]"
                    >
                      <span
                        className={`w-7 h-7 rounded-lg ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`}
                      >
                        {item.renderIcon(14)}
                      </span>
                      <span className="text-[11.5px] font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>

                {handlers.onOpenRides && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => runAction(handlers.onOpenRides!)}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-xl border border-[#FF6A00]/35 bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/14 hover:border-[#FF6A00]/75 active:scale-[0.98] flex items-center justify-between gap-2 text-left transition-[border-color,transform]"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
                        <Car size={14} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11.5px] font-bold text-[#08246B] dark:text-white leading-snug">
                          Ride &amp; Delivery
                        </span>
                        <span className="block text-[10px] font-mono tabular-nums text-[#9A3412] dark:text-[#FDBA74] leading-snug">
                          8294 · 8610 · 9533 · 664
                        </span>
                      </span>
                    </span>
                    <ChevronRight size={14} className="text-[#FF6A00] shrink-0" />
                  </button>
                )}

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runAction(handlers.onOpenEmergency)}
                  className="w-full min-h-[44px] px-2.5 py-2 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/8 dark:bg-[#EF4444]/15 hover:border-[#EF4444]/70 active:scale-[0.98] flex items-center justify-between gap-2 text-left transition-[border-color,transform]"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-[#EF4444] text-white flex items-center justify-center shrink-0">
                      <ShieldAlert size={14} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11.5px] font-bold text-[#DC2626] dark:text-[#FCA5A5] leading-snug">
                        Emergency Hotlines
                      </span>
                      <span className="block text-[10px] font-mono tabular-nums text-[#7F1D1D] dark:text-[#FECACA]/85 leading-snug">
                        991 · 939 · 907
                      </span>
                    </span>
                  </span>
                  <ChevronRight size={14} className="text-[#EF4444] shrink-0" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* STYLE 4: Staggered Speed-Dial Stack */}
        {style === 'speed-dial' && (
          <AnimatePresence>
            {open && (
              <div
                role="menu"
                aria-label="Quick actions"
                className="flex flex-col items-end gap-2 mb-0.5"
              >
                {[
                  {
                    id: 'emergency',
                    label: 'Emergency 991 · 907',
                    iconBg: 'bg-[#EF4444]',
                    iconColor: 'text-white',
                    labelClass: 'text-[#DC2626] dark:text-[#FCA5A5] border-[#EF4444]/40',
                    renderIcon: () => <ShieldAlert size={16} />,
                    onClick: handlers.onOpenEmergency,
                  },
                  ...(handlers.onOpenRides
                    ? [
                        {
                          id: 'rides',
                          label: 'Ride & Delivery',
                          iconBg: 'bg-[#FF6A00]',
                          iconColor: 'text-white',
                          labelClass: 'text-[#C2410C] dark:text-[#FDBA74] border-[#FF6A00]/40',
                          renderIcon: () => <Car size={16} />,
                          onClick: handlers.onOpenRides,
                        },
                      ]
                    : []),
                  ...primaryItems.map((item) => ({
                    id: item.id,
                    label: item.label,
                    iconBg: `${item.iconBg} bg-white dark:bg-[var(--dark-surface)]`,
                    iconColor: item.iconColor,
                    labelClass: 'text-[#08246B] dark:text-white border-[#DDE4EA] dark:border-[var(--dark-border)]',
                    renderIcon: () => item.renderIcon(16),
                    onClick: item.onClick,
                  })),
                ]
                  .reverse()
                  .map((entry) => (
                      <motion.button
                        key={entry.id}
                        type="button"
                        role="menuitem"
                        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
                        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.06 }
                            : {
                                duration: 0.11,
                                ease: [0.16, 1, 0.3, 1],
                              }
                        }
                        onClick={() => runAction(entry.onClick)}
                        className="group flex items-center gap-2.5 min-h-[44px] touch-manipulation will-change-transform active:scale-[0.97] transition-transform"
                      >
                        <span
                          className={`px-3 py-2 rounded-xl bg-white dark:bg-[var(--dark-surface)] border shadow-md text-xs font-semibold whitespace-nowrap ${entry.labelClass}`}
                        >
                          {entry.label}
                        </span>
                        <span
                          className={`w-11 h-11 rounded-full border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-md flex items-center justify-center shrink-0 ${entry.iconBg} ${entry.iconColor}`}
                        >
                          {entry.renderIcon()}
                        </span>
                      </motion.button>
                    ))}
              </div>
            )}
          </AnimatePresence>
        )}

        {/* Floating Trigger Button (hidden while Morph Card is expanded so the card feels like the morphed button) */}
        {!(style === 'morph' && open) && (
          <motion.button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              handleClearScrolling();
              handleToggle();
            }}
            onMouseEnter={handleClearScrolling}
            onFocus={handleClearScrolling}
            animate={
              isScrolling && !open
                ? prefersReducedMotion
                  ? { opacity: 0.35 }
                  : { opacity: 0.3, scale: 0.88, y: 6 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.06 : 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            aria-expanded={open}
            aria-haspopup={style === 'sheet' ? 'dialog' : 'menu'}
            aria-label={open ? 'Close Quick Actions' : 'Open Quick Actions'}
            title="Quick Actions"
            className="w-12 h-12 rounded-full bg-[#FF6A00] hover:bg-[#E65F00] active:scale-95 text-white shadow-lg shadow-[#FF6A00]/25 flex items-center justify-center touch-manipulation will-change-transform transition-[background-color,transform]"
          >
            <motion.span
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center"
            >
              {open ? <X size={18} /> : <Zap size={18} />}
            </motion.span>
          </motion.button>
        )}
      </div>
    </>
  );
});
