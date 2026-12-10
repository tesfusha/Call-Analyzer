import { useMemo, useState } from 'react';
import { Bell, Play, Sparkles } from 'lucide-react';
import { NotificationPopToastCard } from '@/src/components/NotificationPopToast';
import { triggerHaptic } from '@/src/lib/haptics';
import type { InAppNotificationPop, PopToastStyle } from '@/src/types/call';

type SampleKey = 'holiday' | 'summary' | 'schedule' | 'support';

const SAMPLE_TABS: Array<{ key: SampleKey; label: string }> = [
  { key: 'holiday', label: 'Holiday' },
  { key: 'summary', label: 'Recap' },
  { key: 'schedule', label: '2 Actions' },
  { key: 'support', label: 'Support' },
];

const TOAST_OPTIONS: Array<{
  style: PopToastStyle;
  code: string;
  name: string;
  tag: string;
  note: string;
}> = [
  {
    style: 'compact-inline',
    code: 'Option A',
    name: 'Compact Inline Toast',
    tag: 'Active Default · ~64px',
    note: 'Single-row inline action + 2 clamped lines + bottom timer hairline. Swipe up to dismiss.',
  },
  {
    style: 'dynamic-pill',
    code: 'Option B',
    name: 'Dynamic Pill / Island',
    tag: 'Smallest · ~50px',
    note: 'Ultra-minimal centered floating pill with 1-line title and compact pill button. Swipe up to dismiss.',
  },
  {
    style: 'slim-expandable',
    code: 'Option C',
    name: 'Slim Expandable Card',
    tag: 'Tap to read · ~72px',
    note: 'Starts compact with bottom progress bar; tap text to expand full message without leaving the screen.',
  },
  {
    style: 'classic',
    code: 'Classic',
    name: 'Classic Card (Legacy)',
    tag: 'Legacy · ~170px',
    note: 'Previous 4-row card kept here for side-by-side comparison.',
  },
];

function buildSamplePop(sampleKey: SampleKey, style: PopToastStyle, live = false): InAppNotificationPop {
  const id = live
    ? `admin-toast-lab-${style}-${sampleKey}-${Date.now()}`
    : `preview-${style}-${sampleKey}`;
  const createdAtMs = Date.now();

  if (sampleKey === 'summary') {
    return {
      id,
      kind: 'morning-summary',
      badgeLabel: 'Morning Summary',
      title: "Yesterday's Call Summary",
      body: '25 calls · 11m talk time · ~2.00 ETB · 5 missed',
      actionLabel: 'Analytics',
      toastStyle: style,
      createdAtMs,
    };
  }

  if (sampleKey === 'schedule') {
    return {
      id,
      kind: 'schedule-reminder',
      badgeLabel: 'Scheduled Call',
      title: 'Call Reminder · Selam Tesfaye',
      body: 'Follow up on Addis delivery schedule',
      actionLabel: 'Call',
      secondaryActionLabel: '+15m',
      phoneNumber: '0911000000',
      toastStyle: style,
      createdAtMs,
    };
  }

  if (sampleKey === 'support') {
    return {
      id,
      kind: 'inbox-user',
      badgeLabel: 'Support Reply',
      title: 'Reply from Admin Support',
      body: 'Hi! Your sync issue is fixed in this build — tap to review details or reply inside Support Chat.',
      actionLabel: 'Reply',
      toastStyle: style,
      createdAtMs,
    };
  }

  return {
    id,
    kind: 'holiday',
    badgeLabel: 'Ethiopian Holiday',
    title: "Melkam Nations, Nationalities, and Peoples' Day, Tesfu!",
    body: 'Wishing you peace, health, and joy from Call Analyzer - ETH. Tap to send warm holiday wishes to your contacts.',
    actionLabel: 'Send Wishes',
    toastStyle: style,
    createdAtMs,
  };
}

export function AdminPopToastStyleLab({
  onPopLive,
  onPreviewNotice,
}: {
  onPopLive: (item: Omit<InAppNotificationPop, 'createdAtMs'>) => void;
  onPreviewNotice: (msg: string) => void;
}) {
  const [sampleKey, setSampleKey] = useState<SampleKey>('holiday');

  const previewItems = useMemo(() => {
    return TOAST_OPTIONS.map((opt) => ({
      option: opt,
      sample: buildSamplePop(sampleKey, opt.style, false),
    }));
  }, [sampleKey]);

  const handlePopLive = (style: PopToastStyle, label: string) => {
    triggerHaptic('tap');
    const livePop = buildSamplePop(sampleKey, style, true);
    const { createdAtMs: _ignore, ...payload } = livePop;
    onPopLive(payload);
    onPreviewNotice(`Popped live "${label}" at top of screen — try swiping up to dismiss.`);
  };

  return (
    <div className="space-y-3.5">
      {/* Sample alert selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#FF6A00] shrink-0" />
            <span>Sample Alert Content</span>
          </p>
          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            Compare all 3 modern designs inline, then tap <span className="font-semibold">Pop Live</span> to feel it on top of your screen.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Sample notification type"
          className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] w-full sm:w-auto"
        >
          {SAMPLE_TABS.map((t) => {
            const active = sampleKey === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  triggerHaptic('tap');
                  setSampleKey(t.key);
                }}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* All 3 Options + Current Classic Comparison */}
      <div className="space-y-3">
        {previewItems.map(({ option, sample }) => {
          const isRecommended = option.style === 'compact-inline';
          const isClassic = option.style === 'classic';
          return (
            <div
              key={option.style}
              className={`rounded-2xl border p-3.5 space-y-2.5 ${
                isRecommended
                  ? 'border-[#FF6A00]/45 bg-[#FFF0E6]/35 dark:bg-[#FF6A00]/5'
                  : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span className="text-xs font-bold text-[#08246B] dark:text-white">
                      {option.code}: {option.name}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        isRecommended
                          ? 'text-[#FF6A00]'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      · {option.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                    {option.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handlePopLive(option.style, `${option.code} (${option.name})`)}
                  className={`min-h-[34px] px-3 py-1 rounded-xl text-[11px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-[0.97] transition-[transform,background-color,border-color] duration-150 ${
                    isClassic
                      ? 'border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                      : 'bg-[#FF6A00] hover:bg-[#E65F00] text-white'
                  }`}
                >
                  {isClassic ? <Bell size={12} /> : <Play size={11} className="fill-current" />}
                  <span>Pop Live</span>
                </button>
              </div>

              {/* Inline live preview frame */}
              <div className="rounded-xl bg-[#EEF2F6]/80 dark:bg-black/35 border border-[#DDE4EA]/80 dark:border-[var(--dark-border)]/70 p-2.5 sm:p-3">
                <NotificationPopToastCard
                  item={sample}
                  styleVariant={option.style}
                  previewOnly
                  onAction={() => handlePopLive(option.style, `${option.code} (${option.name})`)}
                  onSecondaryAction={
                    sample.secondaryActionLabel
                      ? () => onPreviewNotice(`Secondary action "${sample.secondaryActionLabel}" tapped in ${option.code}.`)
                      : undefined
                  }
                  onDismiss={() => onPreviewNotice(`Dismiss tapped in ${option.code} preview.`)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
