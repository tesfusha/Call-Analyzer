import { motion, useReducedMotion } from 'motion/react';
import { Calendar, Globe, ShieldCheck, Wallet } from 'lucide-react';
import { AuthForm } from '@/src/components/AuthForm';
import { formatEthiopianShort } from '@/src/lib/ethiopianCalendar';
import { uiLangToCalendarLang } from '@/src/lib/i18n';
import { useCalls } from '@/src/store/CallsContext';

const COMPACT_HIGHLIGHTS = [
  {
    icon: Wallet,
    titleEn: 'Dual-SIM Spend & Analytics',
    detailEn: 'Track Ethio Telecom & Safaricom talk time and Birr costs.',
    titleAm: 'ባለሁለት SIM ወጪ እና ትንታኔ',
    detailAm: 'የኢትዮ ቴሌኮም እና ሳፋሪኮም የንግግር ጊዜ እና የብር ወጪን ይከታተሉ።',
  },
  {
    icon: Calendar,
    titleEn: 'Ethiopian Calendar & Reminders',
    detailEn: 'Holidays, birthdays, missed callbacks, and return-call alerts.',
    titleAm: 'የኢትዮጵያ ቀን መቁጠሪያ እና ማስታወሻዎች',
    detailAm: 'በዓላት፣ ልደቶች፣ ያልተመለሱ ጥሪዎች እና የመልሶ መደወያ ማንቂያዎች።',
  },
  {
    icon: ShieldCheck,
    titleEn: 'Private On-Device Storage',
    detailEn: 'Your call logs and contacts stay strictly on your phone.',
    titleAm: 'ግላዊ በስልክ ላይ ማከማቻ',
    detailAm: 'የጥሪ ታሪክዎ እና እውቂያዎችዎ ሙሉ በሙሉ በስልክዎ ላይ ይቀመጣሉ።',
  },
] as const;

export function LandingHero({
  onOpenGuide: _onOpenGuide,
}: {
  onOpenGuide: () => void;
}) {
  const { uiLang, setUiLang } = useCalls();
  const prefersReducedMotion = useReducedMotion();
  const isAm = uiLang === 'am';
  const todayEc = formatEthiopianShort(new Date(), uiLangToCalendarLang(uiLang));

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-2 sm:py-6">
      <div className="flex justify-center lg:justify-start mb-3">
        <div
          role="group"
          aria-label={isAm ? 'የመተግበሪያ ቋንቋ' : 'App language'}
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"
        >
          <Globe size={13} className="text-[#FF6A00] ml-1.5 mr-0.5 shrink-0" />
          <button
            type="button"
            onClick={() => setUiLang('en')}
            className={`min-h-[28px] px-2.5 py-0.5 rounded-lg text-[11px] font-semibold transition-colors ${
              !isAm
                ? 'bg-[#FF6A00] text-white'
                : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setUiLang('am')}
            className={`min-h-[28px] px-2.5 py-0.5 rounded-lg text-[11px] font-semibold transition-colors ${
              isAm
                ? 'bg-[#FF6A00] text-white'
                : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
            }`}
          >
            አማርኛ
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-10 items-center">
        {/* Compact, calm intro */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-1 lg:space-y-4 text-center lg:text-left"
        >
          <p className="text-[11px] sm:text-xs font-semibold text-[#FF6A00] tabular-nums">
            {isAm
              ? `${todayEc} ዓ.ም · የኢትዮጵያ የጥሪ ረዳት`
              : `${todayEc} EC · Ethiopian Call Companion`}
          </p>

          <div className="space-y-1.5 lg:space-y-2.5">
            <h1 className="text-[19px] sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-tight leading-[1.15] text-[#08246B] dark:text-white [text-wrap:balance]">
              {isAm ? (
                <>
                  እያንዳንዱን ጥሪ እና{' '}
                  <span className="text-[#FF6A00]">የብር ወጪ</span> በግል ይረዱ።
                </>
              ) : (
                <>
                  Understand every call &amp;{' '}
                  <span className="text-[#FF6A00]">Birr spent</span>, privately.
                </>
              )}
            </h1>
            <p className="hidden lg:block text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-md leading-relaxed">
              {isAm
                ? 'ባለሁለት SIM የጥሪ ትንታኔ፣ የኢትዮጵያ ቀን መቁጠሪያ መልካም ምኞቶች እና ብልጥ የመልሶ መደወያ ማስታወሻዎች — ሙሉ በሙሉ በስልክዎ ላይ።'
                : 'Dual-SIM call analytics, Ethiopian calendar wishes, and smart follow-up reminders — stored safely on your device.'}
            </p>
          </div>

          {/* Desktop: clean unboxed hairline list (no heavy cards or clutter) */}
          <div className="hidden lg:block pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3 max-w-md">
            {COMPACT_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.titleEn} className="flex items-start gap-3">
                  <Icon size={17} className="text-[#FF6A00] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug">
                      {isAm ? item.titleAm : item.titleEn}
                    </p>
                    <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                      {isAm ? item.detailAm : item.detailEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Primary Focal Anchor: Compact, Organized Sign-In Card */}
        <motion.div
          id="hero-auth-card"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.03, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex justify-center lg:justify-end"
        >
          <AuthForm allowGuest />
        </motion.div>
      </div>
    </div>
  );
}
