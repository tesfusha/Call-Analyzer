import { useMemo, useState } from 'react';
import { Bell, Play, Sparkles } from 'lucide-react';
import { CompactSegmentedPills } from '@/src/components/CompactSegmentedPills';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';
import { NotificationPopToastCard } from '@/src/components/NotificationPopToast';
import { SingleOpenAccordionGroup } from '@/src/components/SingleOpenAccordionGroup';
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
    <div className="space-y-3">
      {/* Sample alert selector */}
      <InlineSettingRow
        label="Sample Alert"
        icon={Sparkles}
        infoTooltip="Compare all 3 modern designs inline, then tap Pop Live to feel it at the top of your screen."
        noBorder
      >
        <CompactSegmentedPills<SampleKey>
          ariaLabel="Sample notification type"
          value={sampleKey}
          onChange={setSampleKey}
          options={SAMPLE_TABS.map((t) => ({ value: t.key, label: t.label }))}
        />
      </InlineSettingRow>

      {/* Single-open accordion for all toast style previews */}
      <SingleOpenAccordionGroup
        defaultOpenId={null}
        items={previewItems.map(({ option, sample }) => {
          const isClassic = option.style === 'classic';
          return {
            id: option.style,
            title: `${option.code}: ${option.name}`,
            summary: option.tag,
            icon: isClassic ? Bell : Sparkles,
            contentClassName: 'px-3.5 pb-3.5 pt-2.5 space-y-2.5',
            content: () => (
              <>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug min-w-0">
                    {option.note}
                  </p>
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
                        ? () =>
                            onPreviewNotice(
                              `Secondary action "${sample.secondaryActionLabel}" tapped in ${option.code}.`,
                            )
                        : undefined
                    }
                    onDismiss={() => onPreviewNotice(`Dismiss tapped in ${option.code} preview.`)}
                  />
                </div>
              </>
            ),
          };
        })}
      />
    </div>
  );
}
