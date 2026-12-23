import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  EyeOff,
  Send,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  buildCallWrappedCaption,
  buildMonthlyCallWrapped,
  drawCallWrappedCanvas,
  stepEthiopianMonth,
  type WrappedLang,
} from '@/src/lib/callWrapped';
import { toEthiopianDate } from '@/src/lib/ethiopianCalendar';
import { triggerHaptic } from '@/src/lib/haptics';
import {
  downloadMilestoneCardPng,
  shareMilestoneCardImage,
} from '@/src/lib/milestoneShare';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';


import { useNotice, useSettings, useCallsData, useContacts, useEngagement } from '@/src/store/callsSlices';
export function CallWrappedModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { showNotice } = useNotice();
  const { calendarPrefs } = useSettings();
  const { calls } = useCallsData();
  const { contacts } = useContacts();
  const { effectiveStreaks } = useEngagement();
  useLockBodyScroll(open);
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const todayEc = useMemo(() => toEthiopianDate(new Date()), []);
  const [ethYear, setEthYear] = useState(todayEc.year);
  const [ethMonth, setEthMonth] = useState(todayEc.month);
  const [lang, setLang] = useState<WrappedLang>(
    calendarPrefs.defaultLang === 'amharic' ? 'am' : 'en',
  );
  const [maskNames, setMaskNames] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    const ec = toEthiopianDate(new Date());
    setEthYear(ec.year);
    setEthMonth(ec.month);
    setLang(calendarPrefs.defaultLang === 'amharic' ? 'am' : 'en');
  }, [open, calendarPrefs.defaultLang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useBackHandler({
    id: 'call-wrapped-modal',
    active: open,
    priority: 56,
    onBack: onClose,
  });

  const wrapped = useMemo(
    () =>
      buildMonthlyCallWrapped(calls, contacts, effectiveStreaks, {
        ethYear,
        ethMonth,
        maskTopCaller: maskNames,
      }),
    [calls, contacts, effectiveStreaks, ethYear, ethMonth, maskNames],
  );

  useEffect(() => {
    if (!open || !canvasRef.current) return;
    drawCallWrappedCanvas(canvasRef.current, wrapped, lang);
  }, [open, wrapped, lang]);

  const isCurrentMonth =
    ethYear === todayEc.year && ethMonth === todayEc.month;

  const caption = useMemo(
    () => buildCallWrappedCaption(wrapped, lang),
    [wrapped, lang],
  );

  const filename = `call-wrapped-${wrapped.ethYear}-${String(wrapped.ethMonth).padStart(2, '0')}-${lang}.png`;

  const handleShare = async () => {
    if (!canvasRef.current || busy) return;
    setBusy(true);
    try {
      drawCallWrappedCanvas(canvasRef.current, wrapped, lang);
      const res = await shareMilestoneCardImage(canvasRef.current, {
        filename,
        title: `${wrapped.monthLabelEn} Call Wrapped`,
        text: caption,
      });
      if (res === 'downloaded') {
        showNotice('Call Wrapped image saved to your device.', 'success');
      } else if (res !== 'cancelled') {
        triggerHaptic('success');
        showNotice('Ready to share your Call Wrapped card!', 'success');
      }
    } catch {
      showNotice('Could not share Call Wrapped image.');
    } finally {
      setBusy(false);
    }
  };

  const handleDownload = async () => {
    if (!canvasRef.current || busy) return;
    setBusy(true);
    try {
      drawCallWrappedCanvas(canvasRef.current, wrapped, lang);
      await downloadMilestoneCardPng(canvasRef.current, filename);
      triggerHaptic('success');
      showNotice('Call Wrapped PNG saved.', 'success');
    } catch {
      showNotice('Could not save Call Wrapped image.');
    } finally {
      setBusy(false);
    }
  };

  const telegramShareHref = `https://t.me/share/url?url=&text=${encodeURIComponent(caption)}`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(caption)}`;

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="call-wrapped-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.14 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="call-wrapped-dialog"
            initial={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }
            }
            animate={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-5 space-y-4 max-h-[92dvh] overflow-y-auto overscroll-contain shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Monthly Call Wrapped Share Card"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Sparkles size={17} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-[#08246B] dark:text-white">
                    Monthly Call Wrapped
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Privacy-safe Ethiopian month recap · Zero phone numbers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Call Wrapped"
                className="min-h-[36px] min-w-[36px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Month switcher + EN/AM switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-1">
                <button
                  type="button"
                  aria-label="Previous Ethiopian month"
                  onClick={() => {
                    triggerHaptic('tap');
                    const prev = stepEthiopianMonth(ethYear, ethMonth, -1);
                    setEthYear(prev.ethYear);
                    setEthMonth(prev.ethMonth);
                  }}
                  className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#08246B] dark:text-white hover:bg-white dark:hover:bg-[var(--dark-surface)]"
                >
                  <ChevronLeft size={15} />
                </button>
                <span className="px-2 text-xs font-semibold text-[#08246B] dark:text-white tabular-nums whitespace-nowrap">
                  {lang === 'am' ? wrapped.monthLabelAm : wrapped.monthLabelEn}
                </span>
                <button
                  type="button"
                  disabled={isCurrentMonth}
                  aria-label="Next Ethiopian month"
                  onClick={() => {
                    triggerHaptic('tap');
                    const next = stepEthiopianMonth(ethYear, ethMonth, 1);
                    setEthYear(next.ethYear);
                    setEthMonth(next.ethMonth);
                  }}
                  className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#08246B] dark:text-white hover:bg-white dark:hover:bg-[var(--dark-surface)] disabled:opacity-35"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {(
                  [
                    { key: 'en' as const, label: 'EN' },
                    { key: 'am' as const, label: 'አማርኛ' },
                  ]
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      setLang(opt.key);
                    }}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors ${
                      lang === opt.key
                        ? 'bg-[#08246B] dark:bg-[#FF6A00] text-white'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Privacy Mask Toggle */}
            <label className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] cursor-pointer">
              <span className="flex items-center gap-2 text-xs font-semibold text-[#08246B] dark:text-white">
                <EyeOff size={14} className="text-[#FF6A00] shrink-0" />
                Mask top contact name (recommended)
              </span>
              <input
                type="checkbox"
                checked={maskNames}
                onChange={(e) => {
                  triggerHaptic('tap');
                  setMaskNames(e.target.checked);
                }}
                className="w-4 h-4 accent-[#FF6A00] rounded"
              />
            </label>

            {/* Live 4:5 Card Preview */}
            <div className="flex justify-center">
              <canvas
                ref={canvasRef}
                className="w-full max-w-[300px] aspect-[4/5] rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-md"
              />
            </div>

            {/* Share & Save Actions */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleShare()}
                className="min-h-[44px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
              >
                <Share2 size={14} />
                {busy ? 'Preparing...' : 'Share Card'}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleDownload()}
                className="min-h-[44px] px-3.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[#08246B] dark:text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
              >
                <Download size={14} className="text-[#FF6A00]" />
                Save PNG
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={telegramShareHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerHaptic('tap')}
                className="min-h-[40px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Send size={13} className="text-[#2563EB] dark:text-[#4FA3F7]" />
                Post to Telegram
              </a>
              <a
                href={whatsappShareHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerHaptic('tap')}
                className="min-h-[40px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Send size={13} className="text-[#16A34A]" />
                Share to WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
}
