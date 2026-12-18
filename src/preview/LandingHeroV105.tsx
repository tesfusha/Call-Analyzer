import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download, Loader2 } from 'lucide-react';
import { AuthForm } from '@/src/components/AuthForm';
import { isNativeCapacitor } from '@/src/lib/capacitor';
import { formatEthiopianShort } from '@/src/lib/ethiopianCalendar';

const LEDGER_PILLARS = [
  {
    index: '01',
    title: 'Dual-SIM airtime & Birr ledger',
    detail:
      'Break down Ethio Telecom and Safaricom call time, per-caller totals, and monthly voice spend.',
  },
  {
    index: '02',
    title: 'Ethiopian calendar & callbacks',
    detail:
      'Track 13-month holidays, contact birthdays, missed callbacks, and long-gap return calls.',
  },
  {
    index: '03',
    title: 'Private by architecture',
    detail:
      'Call logs and saved contacts stay on your device, with optional PIN lock and local backup.',
  },
] as const;

export function LandingHeroV105({
  onOpenGuide: _onOpenGuide,
  onDownloadAndroidApp,
}: {
  onOpenGuide: () => void;
  onDownloadAndroidApp?: () => Promise<void>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [downloadingApp, setDownloadingApp] = useState(false);
  const showWebApkButton = !isNativeCapacitor() && Boolean(onDownloadAndroidApp);
  const now = new Date();
  const todayEc = formatEthiopianShort(now);
  const todayGc = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-2 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-14 items-center">
        {/* Left editorial column */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-1 lg:space-y-6 text-center lg:text-left"
        >
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-[11px] sm:text-xs font-mono tabular-nums text-[#5D626E] dark:text-[#989DA8]">
            <span className="font-semibold text-[#D95B16] dark:text-[#F0742B]">
              {todayEc} EC
            </span>
            <span aria-hidden="true">·</span>
            <span>{todayGc}</span>
            <span aria-hidden="true" className="hidden lg:inline">·</span>
            <span className="hidden lg:inline">Ethiopian Call Ledger</span>
          </div>

          <div className="space-y-1.5 lg:space-y-3.5">
            <h1 className="v105-display text-[19px] sm:text-3xl lg:text-[2.85rem] font-bold tracking-[-0.03em] leading-[1.12] lg:leading-[1.08] text-[#16181D] dark:text-[#F3F2EE] [text-wrap:balance]">
              Every call and Birr spent, accounted for privately.
            </h1>
            <p className="hidden lg:block text-sm sm:text-[15px] text-[#5D626E] dark:text-[#989DA8] max-w-lg leading-relaxed">
              A quiet personal ledger for dual-SIM call analytics, Ethiopian calendar wishes, and missed-call follow-ups—kept strictly on your device.
            </p>
          </div>

          {/* Desktop editorial hairline ledger */}
          <ol className="hidden lg:block pt-2 border-t border-[#E6E3DC] dark:border-white/[0.08] divide-y divide-[#E6E3DC] dark:divide-white/[0.08] max-w-lg">
            {LEDGER_PILLARS.map((item) => (
              <li
                key={item.index}
                className="py-3.5 first:pt-4 last:pb-0 grid grid-cols-[2rem_1fr] gap-3 items-baseline"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-[#8B8F99] dark:text-[#6E7480]">
                  {item.index}
                </span>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-semibold text-[#16181D] dark:text-[#F3F2EE] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[13px] text-[#5D626E] dark:text-[#989DA8] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {showWebApkButton && (
            <div className="pt-2 flex justify-center lg:justify-start">
              <button
                type="button"
                disabled={downloadingApp}
                onClick={async () => {
                  if (!onDownloadAndroidApp || downloadingApp) return;
                  setDownloadingApp(true);
                  try {
                    await onDownloadAndroidApp();
                  } finally {
                    setDownloadingApp(false);
                  }
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-[#D95B16]/40 bg-[#D95B16]/10 hover:bg-[#D95B16] text-xs font-semibold text-[#16181D] dark:text-[#F3F2EE] hover:text-white inline-flex items-center gap-2 transition-colors disabled:opacity-60"
              >
                {downloadingApp ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Download size={14} className="text-[#D95B16]" />
                )}
                <span>{downloadingApp ? 'Checking APK...' : 'Get Android App (APK)'}</span>
              </button>
            </div>
          )}
        </motion.section>

        {/* Right focal anchor: Sign-in card */}
        <motion.div
          id="hero-auth-card"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.03, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex justify-center lg:justify-end"
        >
          <AuthForm allowGuest />
        </motion.div>
      </div>
    </div>
  );
}
