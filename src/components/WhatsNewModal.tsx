import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BarChart3,
  BellRing,
  Briefcase,
  Car,
  CheckCircle2,
  Clock,
  Cloud,
  Film,
  Fingerprint,
  Flame,
  FlaskConical,
  HeartHandshake,
  LayoutGrid,
  LogIn,
  Megaphone,
  MessageSquare,
  Package,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Type,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import {
  ADMIN_RELEASE_NOTES,
  APP_NAME,
  APP_RELEASE_LABEL,
  APP_VERSION,
  APP_VERSION_CODE,
  LATEST_RELEASE_NOTES,
} from '@/src/lib/appInfo';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';
import { useCalls } from '@/src/store/CallsContext';

const NOTE_ICONS = {
  'quick-action-styles': LayoutGrid,
  'collapsible-clean-ui': SlidersHorizontal,
  'clearer-heatmap': BarChart3,
  'promo-studio-scenes': Film,
  'offline-sync-reliability': ShieldCheck,
  'biometric-autolock': Fingerprint,
  'modern-fonts': Type,
  'interactive-faq-bot': MessageSquare,
  'broadcast-samples-edit': Megaphone,
  'startup-sync-reliability': ShieldCheck,
  'fingerprint-app-lock': Fingerprint,
  'broadcast-ticker': Megaphone,
  'fingerprint-auth': Fingerprint,
  'inbox-pops': MessageSquare,
  'live-broadcasts': Megaphone,
  'native-google-auth': LogIn,
  'no-zoom-polish': Smartphone,
  'exact-alarms-clean-header': null,
  'streak-counting': Flame,
  'mobile-modals': Smartphone,
  'brand-launcher': ShieldCheck,
  'clean-call-logs': Phone,
  'reminder-health': BellRing,
  'calls-navigation': BellRing,
  'background-reminders': BellRing,
  'notification-actions': BellRing,
  'smart-rules': HeartHandshake,
  'profile-avatars': UserCog,
  'paginated-cloud-sync': Cloud,
  'reliable-voice-bundles': Package,
  'admin-test-lab': FlaskConical,
  'multi-number-contacts': Phone,
  'duplicate-contact-merger': Users,
  'best-time-and-savings': Clock,
  'spam-flash-guard': ShieldCheck,
  'ethiopian-talent-hub': Briefcase,
  'ride-delivery-short-calls': Car,
  'usage-packages-budgets': Package,
  'focused-wishes-social-prefill': BellRing,
  'multi-number-duplicate-merger': Users,
  'admin-6-task-grid': LayoutGrid,
  'cloud-run-backend': Cloud,
  'promo-studio-test-lab': Film,
  'unanswered-checkins-and-holiday-alerts': BellRing,
  'dual-streaks-and-talk-milestones': Flame,
} as const;

export function WhatsNewModal({
  open,
  onClose,
  onOpenGuide,
}: {
  open: boolean;
  onClose: () => void;
  onOpenGuide?: () => void;
}) {
  useLockBodyScroll(open);
  const prefersReducedMotion = useReducedMotion();
  const { isAdmin } = useCalls();
  const visibleReleaseNotes = isAdmin
    ? [...LATEST_RELEASE_NOTES, ...ADMIN_RELEASE_NOTES]
    : [...LATEST_RELEASE_NOTES];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useBackHandler({
    id: 'whats-new-modal',
    active: open,
    priority: 70,
    onBack: onClose,
  });

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="whats-new-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 pb-[calc(0.75rem+var(--ca-inset-bottom))] sm:p-4 overscroll-contain"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="whats-new-title"
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl overflow-hidden flex flex-col max-h-[88dvh]"
          >
            {/* Pinned Header */}
            <div className="px-4 py-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2.5 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandLogo size={34} />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h2
                      id="whats-new-title"
                      className="text-sm font-bold text-[#08246B] dark:text-white leading-snug"
                    >
                      What&apos;s New
                    </h2>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] text-[10px] font-mono font-bold">
                      <FlaticonIcon name="fi-rr-badge-check" className="text-[10px]" />
                      v{APP_VERSION} · B{APP_VERSION_CODE}
                    </span>
                  </div>
                  <p className="text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words">
                    {APP_NAME} · {APP_RELEASE_LABEL}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close What's New"
                className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-4 overflow-y-auto overscroll-contain space-y-2 flex-1 min-h-0">
              <div className="rounded-xl bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/10 border border-[#FF6A00]/25 px-3 py-2 flex items-center gap-2">
                <CheckCircle2 size={14} className="text-[#FF6A00] shrink-0" />
                <p className="text-[10.5px] font-medium text-[#08246B] dark:text-white leading-tight">
                  Updated to <span className="font-mono font-bold">v{APP_VERSION} (Build {APP_VERSION_CODE})</span>
                </p>
              </div>

              <div className="space-y-1.5">
                {visibleReleaseNotes.map((item) => {
                  const Icon = NOTE_ICONS[item.id];
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 flex items-start gap-2.5"
                    >
                      <div className="w-7 h-7 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#FF6A00] flex items-center justify-center shrink-0">
                        {Icon ? (
                          <Icon size={14} />
                        ) : (
                          <FlaticonIcon name="fi-rr-rocket-lunch" className="text-[14px]" />
                        )}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <h3 className="text-[11px] font-bold text-[#08246B] dark:text-white leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pinned Footer */}
            <div className="px-5 py-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/70 dark:bg-[var(--dark-canvas)]/50 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              {onOpenGuide ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenGuide();
                  }}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap transition-colors"
                >
                  Open App Guide
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap transition-colors ml-auto"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
}
