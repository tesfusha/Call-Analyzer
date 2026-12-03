import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hash,
  Lock,
  Phone,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { BrandLogo } from '@/src/components/BrandLogo';
import { APP_NAME, APP_PRIVACY_NOTE, APP_VERSION } from '@/src/lib/appInfo';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';
import { useCalls } from '@/src/store/CallsContext';

type GuideStep = {
  id: string;
  eyebrow: string;
  eyebrowAm: string;
  title: string;
  titleAm: string;
  description: string;
  descriptionAm: string;
  highlights: string[];
  highlightsAm: string[];
  icon: typeof Phone;
};

const GUIDE_STEPS: GuideStep[] = [
  {
    id: 'calls',
    eyebrow: 'Step 1 of 4 · Calls',
    eyebrowAm: 'ደረጃ 1 ከ 4 · ጥሪዎች',
    title: 'Dual-SIM call timeline',
    titleAm: 'ባለሁለት SIM የጥሪ ታሪክ',
    description:
      'Auto-sync calls with EC/GC dates, ETB cost, and missed-callback filters.',
    descriptionAm:
      'ጥሪዎችን በኢትዮጵያ/ፈረንጅ ቀን፣ በብር ወጪ እና ያልተመለሱ ጥሪዎችን በማጣሪያ ይከታተሉ።',
    highlights: [
      'Instant search by name, number, or tag',
      '1-tap callback alerts & VIPs',
      'CSV / JSON / vCard import preview',
    ],
    highlightsAm: [
      'በስም፣ በቁጥር ወይም በመለያ ፈጣን ፍለጋ',
      'በ1 ንክኪ የመልሶ መደወያ ማንቂያ እና VIP',
      'CSV / JSON / vCard ፋይል ማስገቢያ',
    ],
    icon: Phone,
  },
  {
    id: 'sim-ussd',
    eyebrow: 'Step 2 of 4 · SIM & USSD',
    eyebrowAm: 'ደረጃ 2 ከ 4 · SIM እና USSD',
    title: 'Voice bundles & carrier USSD',
    titleAm: 'የድምጽ ጥቅሎች እና የኦፕሬተር USSD',
    description:
      'Compare ETC vs SFC talk-time, bundle balance, and dial shortcodes in 1 tap.',
    descriptionAm:
      'የኢትዮ ቴሌኮም እና ሳፋሪኮም የንግግር ጊዜን፣ የጥቅል ቀሪን ያወዳድሩ እና USSD በ1 ንክኪ ይደውሉ።',
    highlights: [
      'SIM 1 vs SIM 2 duration & ETB spend',
      'Bundle countdown & expiry alerts',
      'Quick USSD balance & bundle dialer',
    ],
    highlightsAm: [
      'SIM 1 እና SIM 2 የንግግር ጊዜ እና የብር ወጪ',
      'የጥቅል ቀሪ ቆጠራ እና የማብቂያ ማንቂያ',
      'ፈጣን የUSSD ቀሪ እና ጥቅል መደወያ',
    ],
    icon: Smartphone,
  },
  {
    id: 'analytics',
    eyebrow: 'Step 3 of 4 · Analytics',
    eyebrowAm: 'ደረጃ 3 ከ 4 · ትንታኔ',
    title: 'Charts & PDF reports',
    titleAm: 'ግራፎች እና የPDF ሪፖርቶች',
    description:
      'Tap charts for daily duration & ETB totals, or export PDF statements.',
    descriptionAm:
      'ዕለታዊ የንግግር ጊዜ እና የብር ድምርን በግራፍ ይመልከቱ ወይም የPDF ሪፖርት ያውርዱ።',
    highlights: [
      'Interactive volume & carrier charts',
      'Weekly & monthly airtime summaries',
      'Printable PDF & HTML statements',
    ],
    highlightsAm: [
      'በይነተገናኝ የጥሪ መጠን እና የኦፕሬተር ግራፎች',
      'ሳምንታዊ እና ወርሃዊ የንግግር ማጠቃለያዎች',
      'ሊታተሙ የሚችሉ የPDF እና HTML ሪፖርቶች',
    ],
    icon: BarChart3,
  },
  {
    id: 'calendar-privacy',
    eyebrow: 'Step 4 of 4 · Calendar & Lock',
    eyebrowAm: 'ደረጃ 4 ከ 4 · ቀን መቁጠሪያ እና ቁልፍ',
    title: 'Ethiopian holidays & local privacy',
    titleAm: 'የኢትዮጵያ በዓላት እና የስልክ ግላዊነት',
    description:
      'Send holiday & birthday wishes while keeping data private on your phone.',
    descriptionAm:
      'መረጃዎ በስልክዎ ላይ በግል እየተጠበቀ የበዓል እና የልደት መልካም ምኞቶችን ይላኩ።',
    highlights: [
      'Ethiopian & Gregorian dual calendar',
      'Quiet-contact & birthday reminders',
      'Fingerprint / 4-digit PIN app lock',
    ],
    highlightsAm: [
      'የኢትዮጵያ እና የፈረንጅ ጥምር ቀን መቁጠሪያ',
      'የረሳኋቸው እውቂያዎች እና የልደት ማስታወሻዎች',
      'በጣት አሻራ / 4-አሃዝ PIN መቆለፊያ',
    ],
    icon: Calendar,
  },
];

function StepPreview({ stepIndex, isAm }: { stepIndex: number; isAm: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  if (stepIndex === 0) {
    return (
      <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-1.5">
        {[
          {
            name: 'Abebe Bikila',
            sim: 'SIM 1 · ETC',
            meta: isAm ? 'ወጪ · 4m 12s · 2.15 ብር' : 'Outgoing · 4m 12s · 2.15 ETB',
            accent: '#FF6A00',
          },
          {
            name: 'Sara Tadesse',
            sim: 'SIM 2 · SFC',
            meta: isAm ? 'ያልተነሳ · ክትትል 15 ደቂቃ' : 'Missed · Follow-up 15m',
            accent: '#EF4444',
          },
        ].map((row, idx) => (
          <motion.div
            key={row.name}
            initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.14, delay: idx * 0.04 }}
            className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                {row.name}
              </p>
              <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug">
                {row.meta}
              </p>
            </div>
            <span
              className="text-[9.5px] font-semibold px-1.5 py-0.5 rounded bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] whitespace-nowrap shrink-0"
              style={{ color: row.accent }}
            >
              {row.sim}
            </span>
          </motion.div>
        ))}
        <div className="flex items-center justify-between px-1 pt-0.5 text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
          <span className="flex items-center gap-1 text-[#FF6A00] font-semibold">
            <Clock size={11} />
            {isAm ? 'ራስ-ሰር የጥሪ ማስመር' : 'Auto call log sync'}
          </span>
          <span>{isAm ? 'ዓ.ም እና ፈረንጅ' : 'EC & GC'}</span>
        </div>
      </div>
    );
  }

  if (stepIndex === 1) {
    return (
      <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-2">
        <div className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[#08246B] dark:text-white">
              {isAm ? 'SIM 1 ወርሃዊ ጥቅል' : 'SIM 1 Monthly Bundle'}
            </span>
            <span className="font-mono tabular-nums text-[#FF6A00]">
              {isAm ? '136 / 200 ደቂቃ' : '136 / 200 min'}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? { width: '68%' } : { width: '12%' }}
              animate={{ width: '68%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-[#FF6A00]"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { code: '*804#', label: isAm ? 'ETC ቀሪ' : 'ETC Balance' },
            { code: '*999#', label: isAm ? 'ETC ጥቅሎች' : 'ETC Bundles' },
            { code: '*707#', label: 'SFC' },
          ].map((item, idx) => (
            <motion.div
              key={item.code}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, delay: idx * 0.03 }}
              className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2 py-1.5 text-center"
            >
              <p className="text-[11px] font-mono font-bold text-[#08246B] dark:text-white flex items-center justify-center gap-0.5">
                <Hash size={10} className="text-[#FF6A00]" />
                {item.code.replace('#', '')}#
              </p>
              <p className="text-[9.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (stepIndex === 2) {
    const bars = [
      { day: 'Mon', h: 34 },
      { day: 'Tue', h: 52 },
      { day: 'Wed', h: 42 },
      { day: 'Thu', h: 68 },
      { day: 'Fri', h: 58 },
      { day: 'Sat', h: 28 },
      { day: 'Sun', h: 46 },
    ];
    return (
      <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#08246B] dark:text-white">
            {isAm ? 'ሳምንታዊ መጠን' : 'Weekly Volume'}
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#FF6A00] tabular-nums">
            {isAm ? 'ብር እና ደቂቃ ለማየት ይንኩ' : 'Tap bars for ETB & mins'}
          </span>
        </div>
        <div className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 pt-3 pb-2">
          <div className="h-14 flex items-end justify-between gap-2">
            {bars.map((bar, idx) => (
              <div key={bar.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <motion.div
                  initial={prefersReducedMotion ? { height: `${bar.h}%` } : { height: '8%' }}
                  animate={{ height: `${bar.h}%` }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full max-w-[20px] rounded-t ${
                    idx === 3 ? 'bg-[#FF6A00]' : 'bg-[#08246B] dark:bg-[#4FA3F7]'
                  }`}
                />
                <span className="text-[9.5px] font-mono text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-1.5">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
        className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 flex items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
            <FlaticonIcon name="fi-rr-book-open-cover" className="text-[14px]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug">
              {isAm ? 'የኢትዮጵያ ቀን መቁጠሪያ እና ምኞቶች' : 'Ethiopian Calendar & Wishes'}
            </p>
            <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
              {isAm ? 'ልደቶች እና የአማርኛ/እንግሊዝኛ ሰላምታዎች' : 'Birthdays & Amharic/English greetings'}
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: 0.08 }}
        className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 flex items-center gap-2"
      >
        <div className="w-7 h-7 rounded-lg bg-[#10B981]/12 text-[#059669] dark:text-[#34D399] flex items-center justify-center shrink-0">
          <Lock size={13} />
        </div>
        <p className="text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
          {isAm
            ? 'የጥሪ ታሪክዎ እና እውቂያዎችዎ በስልክዎ ላይ በግል ይቀመጣሉ።'
            : APP_PRIVACY_NOTE}
        </p>
      </motion.div>
    </div>
  );
}

export function AppGuideModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useLockBodyScroll(open);
  useBackHandler({
    id: 'app-guide-modal',
    active: open,
    priority: 65,
    onBack: onClose,
  });
  const { uiLang } = useCalls();
  const isAm = uiLang === 'am';
  const prefersReducedMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (open) setStepIndex(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setStepIndex((prev) => Math.min(GUIDE_STEPS.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const step = GUIDE_STEPS[stepIndex];
  const StepIcon = step.icon;
  const isLast = stepIndex === GUIDE_STEPS.length - 1;

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="app-guide-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.08 : 0.12 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
        >
          <motion.div
            key="app-guide-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.14, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${APP_NAME} Interactive Guide`}
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col max-h-[90dvh] overflow-hidden shadow-xl"
          >
            {/* Header */}
            <div className="px-4 pt-3.5 pb-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2.5 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <BrandLogo size={30} />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h2 className="text-sm font-bold text-[#08246B] dark:text-white leading-snug">
                      {APP_NAME}
                    </h2>
                    <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] shrink-0">
                      v{APP_VERSION}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                    {isAm ? 'ፈጣን መመሪያ' : 'Quick walkthrough'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={isAm ? 'መመሪያውን ዝጋ' : 'Close app guide'}
                className="min-h-[38px] min-w-[38px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3.5 sm:p-4">
              <motion.div
                key={step.id}
                initial={prefersReducedMotion ? { opacity: 0.7 } : { opacity: 0.65, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.06 : 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2.5"
              >
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                      <StepIcon size={16} />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#FF6A00]">
                        {isAm ? step.eyebrowAm : step.eyebrow}
                      </p>
                      <h3 className="text-sm font-bold text-[#08246B] dark:text-white leading-snug">
                        {isAm ? step.titleAm : step.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-[10.5px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {isAm ? step.descriptionAm : step.description}
                  </p>

                  <StepPreview stepIndex={stepIndex} isAm={isAm} />

                  <ul className="space-y-1 pt-0.5">
                    {(isAm ? step.highlightsAm : step.highlights).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-1.5 text-[10.5px] leading-snug text-[#08246B] dark:text-white"
                      >
                        <ShieldCheck size={12} className="text-[#FF6A00] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
              </motion.div>
            </div>

            {/* Footer Navigation */}
            <div className="px-4 sm:px-5 pt-3 pb-[calc(0.875rem+var(--ca-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/80 dark:bg-[var(--dark-canvas)]/70 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-0.5" role="tablist" aria-label={isAm ? 'የመመሪያ ደረጃዎች' : 'Guide steps'}>
                {GUIDE_STEPS.map((s, idx) => {
                  const active = idx === stepIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={isAm ? `ወደ ደረጃ ${idx + 1} ሂድ` : `Go to step ${idx + 1}`}
                      onClick={() => setStepIndex(idx)}
                      className="min-h-[36px] min-w-[28px] px-1 flex items-center justify-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-2 rounded-full transition-[width,background-color] ${
                          active
                            ? 'w-6 bg-[#FF6A00]'
                            : 'w-2 bg-[#DDE4EA] dark:bg-[var(--dark-border)] hover:bg-[#8A93A0]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {stepIndex === 0 ? (
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"
                  >
                    {isAm ? 'ዝለል' : 'Skip'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1"
                  >
                    <ChevronLeft size={14} />
                    {isAm ? 'ተመለስ' : 'Back'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (isLast) {
                      onClose();
                    } else {
                      setStepIndex((prev) => Math.min(GUIDE_STEPS.length - 1, prev + 1));
                    }
                  }}
                  className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1 whitespace-nowrap transition-colors"
                >
                  {isLast ? (isAm ? 'ጀምር' : 'Get Started') : isAm ? 'ቀጣይ' : 'Next'}
                  {!isLast && <ChevronRight size={14} />}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
}
