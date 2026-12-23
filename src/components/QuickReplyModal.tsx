import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Copy, MessageSquare, Send, X } from 'lucide-react';
import { getContactKey } from '@/src/lib/contacts';
import { triggerHaptic } from '@/src/lib/haptics';
import {
  CALLBACK_QUICK_REPLY_TEMPLATES,
  buildSmsReplyHref,
  buildTelegramReplyHref,
  buildWhatsAppReplyHref,
  getQuickReplyText,
  type QuickReplyLang,
} from '@/src/lib/quickReply';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';


import { useNotice, useSettings, useContacts } from '@/src/store/callsSlices';
export type QuickReplyTarget = {
  number: string;
  name?: string | null;
};

export function QuickReplyModal({
  target,
  onClose,
}: {
  target: QuickReplyTarget | null;
  onClose: () => void;
}) {
  const { showNotice } = useNotice();
  const { calendarPrefs } = useSettings();
  const { contacts } = useContacts();
  const open = Boolean(target);
  useLockBodyScroll(open);
  const prefersReducedMotion = useReducedMotion();

  const defaultLang: QuickReplyLang =
    calendarPrefs.defaultLang === 'amharic' ? 'am' : 'en';
  const [lang, setLang] = useState<QuickReplyLang>(defaultLang);
  const [selectedTemplateId, setSelectedTemplateId] = useState(
    CALLBACK_QUICK_REPLY_TEMPLATES[0].id,
  );
  const [message, setMessage] = useState(
    getQuickReplyText(CALLBACK_QUICK_REPLY_TEMPLATES[0], defaultLang),
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!target) return;
    const initLang: QuickReplyLang =
      calendarPrefs.defaultLang === 'amharic' ? 'am' : 'en';
    const first = CALLBACK_QUICK_REPLY_TEMPLATES[0];
    setLang(initLang);
    setSelectedTemplateId(first.id);
    setMessage(getQuickReplyText(first, initLang));
    setCopied(false);
  }, [target, calendarPrefs.defaultLang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useBackHandler({
    id: 'quick-reply-modal',
    active: open,
    priority: 58,
    onBack: onClose,
  });

  const savedProfile = target ? contacts[getContactKey(target.number)] : undefined;
  const displayName = target
    ? formatDisplayNameOrPhone(savedProfile?.name || target.name, target.number)
    : '';
  const cleanMessage = message.trim();

  const handleSelectLang = (nextLang: QuickReplyLang) => {
    triggerHaptic('tap');
    setLang(nextLang);
    const tpl =
      CALLBACK_QUICK_REPLY_TEMPLATES.find((t) => t.id === selectedTemplateId) ??
      CALLBACK_QUICK_REPLY_TEMPLATES[0];
    setMessage(getQuickReplyText(tpl, nextLang));
  };

  const handleSelectTemplate = (templateId: string) => {
    triggerHaptic('tap');
    setSelectedTemplateId(templateId);
    const tpl = CALLBACK_QUICK_REPLY_TEMPLATES.find((t) => t.id === templateId);
    if (tpl) setMessage(getQuickReplyText(tpl, lang));
  };

  const handleCopy = async () => {
    if (!cleanMessage) return;
    try {
      await navigator.clipboard.writeText(cleanMessage);
      triggerHaptic('success');
      setCopied(true);
      showNotice('Quick reply copied to clipboard.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showNotice('Could not copy message.');
    }
  };

  const modalContent = (
    <AnimatePresence>
      {target && (
        <motion.div
          key="quick-reply-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.14 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="quick-reply-dialog"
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
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-5 space-y-4 max-h-[90dvh] overflow-y-auto overscroll-contain shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Callback quick reply"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <MessageSquare size={17} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-[#08246B] dark:text-white truncate">
                    Quick reply to {displayName}
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums truncate">
                    {target.number}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick reply"
                className="min-h-[36px] min-w-[36px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Language segmented switch */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
              {(
                [
                  { key: 'en' as const, label: 'English' },
                  { key: 'am' as const, label: 'አማርኛ' },
                ]
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelectLang(opt.key)}
                  className={`min-h-[36px] rounded-lg text-xs font-semibold transition-colors ${
                    lang === opt.key
                      ? 'bg-[#08246B] dark:bg-[#FF6A00] text-white'
                      : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* One-tap templates */}
            <div className="grid grid-cols-2 gap-2">
              {CALLBACK_QUICK_REPLY_TEMPLATES.map((tpl) => {
                const active = selectedTemplateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs font-semibold leading-snug active:scale-[0.98] transition-transform duration-150 ${
                      active
                        ? 'border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#08246B] dark:text-white'
                        : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
                    }`}
                  >
                    {lang === 'am' ? tpl.labelAm : tpl.labelEn}
                  </button>
                );
              })}
            </div>

            {/* Editable message preview */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="quick-reply-message"
                  className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                >
                  Message
                </label>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00] hover:underline"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <textarea
                id="quick-reply-message"
                rows={3}
                maxLength={320}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
              />
            </div>

            {/* Channel launch buttons */}
            <div className="grid grid-cols-3 gap-2">
              <a
                href={buildSmsReplyHref(target.number, cleanMessage)}
                onClick={() => {
                  triggerHaptic('tap');
                  onClose();
                }}
                className="min-h-[44px] px-2.5 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#1E3A8A] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
              >
                <MessageSquare size={14} />
                SMS
              </a>
              <a
                href={buildWhatsAppReplyHref(target.number, cleanMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  triggerHaptic('tap');
                  if (cleanMessage) void navigator.clipboard?.writeText(cleanMessage).catch(() => {});
                  onClose();
                }}
                className="min-h-[44px] px-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
              >
                <Send size={14} />
                WhatsApp
              </a>
              <a
                href={buildTelegramReplyHref(
                  target.number,
                  cleanMessage,
                  savedProfile?.telegramUsername,
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  triggerHaptic('tap');
                  if (cleanMessage) void navigator.clipboard?.writeText(cleanMessage).catch(() => {});
                  onClose();
                }}
                className="min-h-[44px] px-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
              >
                <Send size={14} />
                Telegram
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
