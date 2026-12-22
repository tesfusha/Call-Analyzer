import { useReportRange } from './ReportRange';
import { Suspense, lazy, memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FileDown,
  FileText,
  Phone,
  PhoneCall,
  PhoneMissed,
  Sparkles,
  Timer,
  Users,
} from 'lucide-react';
import { CategoryPanel, CategoryTabs, type CategoryItem } from '@/src/components/CategoryTabs';
import {
  CarrierUsageChart,
  DirectionSplitChart,
  DurationTrendChart,
  FrequencyBarChart,
  HorizontalUsageBar,
  PeakHoursHeatmap,
} from '@/src/components/Charts';
import { CompactSegmentedPills } from '@/src/components/CompactSegmentedPills';
import { DateRangePicker } from '@/src/components/DateRangePicker';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';
import {
  formatEtb,
  formatSimCompact,
  formatSimDisplay,
  isHiddenCallerNumber,
} from '@/src/lib/ethiopia';
import { formatEthiopianShort } from '@/src/lib/ethiopianCalendar';
import { callsToHtmlReport, downloadTextFile } from '@/src/lib/export';
import { formatDateTime, formatDuration, formatTime } from '@/src/lib/format';
import { triggerHaptic } from '@/src/lib/haptics';
import { exportCallHistoryPdfReport } from '@/src/lib/pdfExport';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { useOutsideCollapse } from '@/src/lib/useOutsideCollapse';
import {
  busiestDay,
  carrierStats,
  computePeriodBreakdown,
  computeTotals,
  contactStats,
  dailyBuckets,
  durationTrends,
  filterByRange, previousPeriod,
  heatmapBuckets,
  topByDuration,
  totalSpendEtb,
} from '@/src/lib/stats';
import {
  computeWorkReport,
  loadWorkModeConfig,
  saveWorkModeConfig,
  type SimRole,
  type WorkModeConfig,
} from '@/src/lib/workMode';
import { useBackHandler } from '@/src/lib/backNavigation';
import { areActiveTabPropsEqual } from '@/src/lib/tabPerformance';
import type { CallsContextValue } from '@/src/store/CallsContext';
import { useNotice, useI18n, useSettings, useCallsData, useContacts } from '@/src/store/callsSlices';
import type { CallRecord, TimeRange } from '@/src/types/call';

const CallWrappedModal = lazy(() =>
  import('@/src/components/CallWrappedModal').then((m) => ({
    default: m.CallWrappedModal,
  })),
);

type SubTab = 'overview' | 'summary' | 'contacts';

export type AnalyticsLaunchRequest = {
  range: TimeRange;
  highlight?: boolean;
  nonce: number;
};

const SUB_TAB_META: Record<SubTab, { title: string; description: string }> = {
  overview: {
    title: 'Overview & Breakdown',
    description: 'Calls, top callers, longest call & missed',
  },
  summary: {
    title: 'Talk-Time Trends',
    description: 'Daily averages & longest calls',
  },
  contacts: {
    title: 'Top Callers',
    description: 'People you call and talk with most',
  },
};

type AnalyticsTabProps = {
  isActive?: boolean;
  onSelectContact: (number: string) => void;
  onSelectCall?: (call: CallRecord) => void;
  onCallBack?: (number: string) => void;
  launchRequest?: AnalyticsLaunchRequest | null;
};

type AnalyticsContextSlice = Pick<
  CallsContextValue,
  | 'calls'
  | 'contacts'
  | 'dismissedMissedIds'
  | 'favorites'
  | 'tariffs'
  | 'simLabels'
  | 'simSyncPrefs'
  | 'uiLang'
  | 't'
  | 'showNotice'
>;

export const AnalyticsTab = memo(function AnalyticsTab({
  isActive = true,
  onSelectContact,
  onSelectCall,
  onCallBack,
  launchRequest,
}: AnalyticsTabProps) {
  const { showNotice } = useNotice();
  const { uiLang, t } = useI18n();
  const { tariffs, simLabels, simSyncPrefs } = useSettings();
  const { calls, dismissedMissedIds, favorites } = useCallsData();
  const { contacts } = useContacts();

  return (
    <AnalyticsTabContent
      isActive={isActive}
      onSelectContact={onSelectContact}
      onSelectCall={onSelectCall}
      onCallBack={onCallBack}
      launchRequest={launchRequest}
      calls={calls}
      contacts={contacts}
      dismissedMissedIds={dismissedMissedIds}
      favorites={favorites}
      tariffs={tariffs}
      simLabels={simLabels}
      simSyncPrefs={simSyncPrefs}
      uiLang={uiLang}
      t={t}
      showNotice={showNotice}
    />
  );
});

const AnalyticsTabContent = memo(function AnalyticsTabContent({
  isActive,
  onSelectContact,
  onSelectCall,
  onCallBack,
  launchRequest,
  calls,
  contacts: contactProfiles,
  dismissedMissedIds,
  favorites,
  tariffs,
  simLabels,
  simSyncPrefs,
  uiLang,
  t,
  showNotice,
}: AnalyticsTabProps & { isActive: boolean } & AnalyticsContextSlice) {
  const { range, setRange, customRange, setCustomRange } = useReportRange();
  const [subTab, setSubTab] = useState<SubTab>('overview');
  const [openBreakdownSection, setOpenBreakdownSection] = useState<
    'most_callers' | 'missed_calls' | 'work_report' | null
  >(null);
  const [showAllMostCallers, setShowAllMostCallers] = useState(false);
  const [workConfig, setWorkConfig] = useState<WorkModeConfig>(() => loadWorkModeConfig());
  const [wrappedOpen, setWrappedOpen] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [chartsReady, setChartsReady] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const breakdownGroupRef = useRef<HTMLDivElement>(null);

  useOutsideCollapse(
    breakdownGroupRef,
    isActive && subTab === 'overview' && openBreakdownSection !== null,
    () => setOpenBreakdownSection(null),
  );

  useEffect(() => {
    if (!isActive) {
      setExportMenuOpen(false);
      return;
    }
    if (chartsReady) return;
    const raf = window.requestAnimationFrame(() => setChartsReady(true));
    return () => window.cancelAnimationFrame(raf);
  }, [isActive, chartsReady]);

  const updateWorkRole = (slot: 'sim1Role' | 'sim2Role', role: SimRole) => {
    triggerHaptic('tap');
    const next = { ...workConfig, [slot]: role };
    setWorkConfig(next);
    saveWorkModeConfig(next);
  };

  useBackHandler({
    id: 'analytics-export-menu',
    active: isActive && exportMenuOpen,
    priority: 35,
    onBack: () => setExportMenuOpen(false),
  });
  useBackHandler({
    id: 'analytics-subtab',
    active: isActive && subTab !== 'overview',
    priority: 15,
    onBack: () => setSubTab('overview'),
  });

  useEffect(() => {
    if (!exportMenuOpen) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (!exportMenuRef.current?.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExportMenuOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [exportMenuOpen]);

  const { scoped, previous } = useMemo(() => {
    const now = new Date();
    return {
      scoped: filterByRange(calls, range, now, customRange),
      previous: previousPeriod(calls, range, now, customRange),
    };
  }, [calls, range, customRange, isActive]);
  const breakdown = useMemo(
    () => computePeriodBreakdown(scoped, calls, contactProfiles),
    [scoped, calls, contactProfiles],
  );

  useEffect(() => {
    if (!launchRequest) return;
    setRange(launchRequest.range);
    setSubTab('overview');
    setShowAllMostCallers(false);
    if (launchRequest.highlight) {
      setOpenBreakdownSection(
        breakdown.unreturnedMissedCount > 0 ? 'missed_calls' : 'most_callers',
      );
    }
  }, [launchRequest?.nonce]);
  const totals = useMemo(() => computeTotals(scoped), [scoped]);
  const buckets = useMemo(() => dailyBuckets(scoped), [scoped]);
  const heatmap = useMemo(() => heatmapBuckets(scoped), [scoped]);
  const contacts = useMemo(
    () => contactStats(scoped, contactProfiles),
    [scoped, contactProfiles],
  );
  const trends = useMemo(() => durationTrends(scoped), [scoped]);
  const busiest = useMemo(() => busiestDay(scoped), [scoped]);
  const topTalker = useMemo(
    () => topByDuration(scoped, contactProfiles),
    [scoped, contactProfiles],
  );
  const carriers = useMemo(() => carrierStats(scoped, tariffs), [scoped, tariffs]);
  const previousSpend = useMemo(() => previous ? totalSpendEtb(previous, tariffs) : 0, [previous, tariffs]);
  const scopedSpend = useMemo(() => totalSpendEtb(scoped, tariffs), [scoped, tariffs]);
  const monthlySpend = useMemo(
    () => totalSpendEtb(filterByRange(calls, '30d'), tariffs),
    [calls, tariffs],
  );
  const workReport = useMemo(
    () =>
      computeWorkReport(
        scoped,
        calls,
        contactProfiles,
        tariffs,
        workConfig,
        dismissedMissedIds,
        favorites,
      ),
    [scoped, calls, contactProfiles, tariffs, workConfig, dismissedMissedIds, favorites],
  );

  const periodContextLabel = useMemo(() => {
    const now = new Date();
    if (range === 'today') {
      const gc = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
      return `Today · ${gc} (${formatEthiopianShort(now)} EC)`;
    }
    if (range === 'yesterday') {
      const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      const gc = yest.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
      return `Yesterday · ${gc} (${formatEthiopianShort(yest)} EC)`;
    }
    return null;
  }, [range]);

  const visibleMostCallers = showAllMostCallers
    ? breakdown.mostCallers
    : breakdown.mostCallers.slice(0, 6);
  const maxMostCallerCount = Math.max(1, breakdown.mostCallers[0]?.count ?? 1);

  const topByCount = useMemo(
    () => [...contacts].sort((a, b) => b.count - a.count).slice(0, 8),
    [contacts],
  );
  const topByDur = useMemo(
    () => [...contacts].sort((a, b) => b.duration - a.duration).slice(0, 8),
    [contacts],
  );

  const categoryItems: Array<CategoryItem<SubTab>> = useMemo(
    () => [
      { key: 'overview', label: t('analytics.tabOverview') },
      { key: 'summary', label: uiLang === 'am' ? t('analytics.tabInsights') : 'Trends' },
      { key: 'contacts', label: uiLang === 'am' ? t('analytics.tabContacts') : 'Top Callers', count: contacts.length },
    ],
    [contacts.length, t, uiLang],
  );

  const activeMeta = SUB_TAB_META[subTab];

  if (calls.length === 0) {
    return (
      <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
          <BarChart3 size={22} />
        </div>
        <div className="space-y-1 max-w-md mx-auto">
          <h2 className="text-base font-semibold text-[#08246B] dark:text-white">
            Nothing to analyse yet
          </h2>
          <p className="text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            Sync calls on Android or import a file in Calls to see your charts and busy hours.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-[#08246B] dark:text-white">
            {t('analytics.title')}
          </h1>
          <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
            {uiLang === 'am' ? t('analytics.subtitle') : activeMeta.description} ·{' '}
            {t('welcome.callsLabel', { count: scoped.length })} ·{' '}
            {formatEthiopianShort(new Date(), uiLang === 'am' ? 'amharic' : 'english')}{' '}
            {uiLang === 'am' ? 'ዓ.ም' : 'EC'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            disabled={calls.length === 0}
            onClick={() => {
              triggerHaptic('tap');
              setWrappedOpen(true);
            }}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#FF6A00]/45 bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-40 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
          >
            <Sparkles size={14} className="text-[#FF6A00]" />
            {t('analytics.wrapped')}
          </button>

          <div ref={exportMenuRef} className="relative shrink-0">
            <button
              type="button"
              disabled={scoped.length === 0 || exportingPdf}
              onClick={() => setExportMenuOpen((prev) => !prev)}
              aria-expanded={exportMenuOpen}
              aria-haspopup="menu"
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <FileDown size={14} />
              {exportingPdf ? 'Generating...' : t('common.export')}
              <ChevronDown size={13} className={`transition-transform ${exportMenuOpen ? 'rotate-180' : ''}`} />
            </button>

          {exportMenuOpen && (
            <div
              role="menu"
              aria-label="Export report options"
              className="absolute right-0 mt-1.5 w-52 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl p-1.5 space-y-0.5 z-40"
            >
              <button
                type="button"
                role="menuitem"
                disabled={exportingPdf}
                onClick={async () => {
                  setExportMenuOpen(false);
                  setExportingPdf(true);
                  try {
                    await exportCallHistoryPdfReport({
                      calls: scoped,
                      tariffs,
                      simLabels,
                      title: `Call History & Analytics Report (${range.toUpperCase()})`,
                      filename: `call-report-${range}.pdf`,
                    });
                    showNotice('Formatted PDF report with charts downloaded.');
                  } catch {
                    showNotice('Could not generate PDF report.');
                  } finally {
                    setExportingPdf(false);
                  }
                }}
                className="w-full min-h-[40px] px-3 py-2 rounded-xl flex items-center gap-2.5 text-left text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
              >
                <FileDown size={14} className="text-[#FF6A00] shrink-0" />
                <span>PDF Report (charts)</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={async () => {
                  setExportMenuOpen(false);
                  const html = callsToHtmlReport(
                    scoped,
                    tariffs,
                    simLabels,
                    `Call Analyzer - ETH Statement (${range})`,
                  );
                  const delivery = await downloadTextFile(
                    'call-statement.html',
                    html,
                    'text/html;charset=utf-8',
                    'Call Statement (.html)',
                  );
                  showNotice(
                    delivery === 'native'
                      ? 'Statement saved to Downloads & ready to share.'
                      : 'Printable statement (.html) exported.',
                  );
                }}
                className="w-full min-h-[40px] px-3 py-2 rounded-xl flex items-center gap-2.5 text-left text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
              >
                <FileText size={14} className="text-[#4FA3F7] shrink-0" />
                <span>HTML Statement</span>
              </button>
            </div>
          )}
          </div>
        </div>
      </div>

      <DateRangePicker
        range={range}
        customRange={customRange}
        onChangeRange={setRange}
        onChangeCustomRange={setCustomRange}
      />

      <CategoryTabs
        items={categoryItems}
        activeKey={subTab}
        onChange={setSubTab}
        ariaLabel="Analytics categories"
      />

      {scoped.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-2">
          <h2 className="text-base font-semibold text-[#08246B] dark:text-white">
            No calls in this timeframe
          </h2>
          <p className="text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            Expand the start/end date range or switch back to All to inspect your full call log.
          </p>
        </div>
      ) : (
        <CategoryPanel activeKey={subTab} label={activeMeta.title}>
          <div className="flex items-center justify-between gap-2 px-1">
            <h2 className="text-sm font-bold text-[#08246B] dark:text-white">
              {activeMeta.title}
            </h2>
          </div>
          {subTab === 'overview' && (
        <div className="space-y-4">
          {periodContextLabel && (
            <div className="rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/25 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Clock size={14} className="text-[#FF6A00] shrink-0" />
                <span className="text-xs font-semibold text-[#08246B] dark:text-white truncate">
                  {periodContextLabel}
                </span>
              </div>
              <span className="text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                {totals.incomingCount} in · {totals.outgoingCount} out · {totals.missedCount} missed
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: t('analytics.totalCalls'), value: String(totals.totalCalls) },
              { label: t('analytics.talkTime'), value: formatDuration(totals.totalDuration) },
              { label: t('analytics.estCost'), value: formatEtb(scopedSpend) },
              { label: t('calls.filterMissed'), value: String(totals.missedCount) },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1"
              >
                <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">{stat.label}</p>
                <p className="text-lg sm:text-2xl font-bold tabular-nums text-[#08246B] dark:text-white leading-tight break-words">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-slate-200 dark:border-white/10 p-4 space-y-2 text-sm">
              <h3 className="font-semibold">{uiLang === 'am' ? 'የወጪ ማነፃፀሪያ' : 'Spending comparison'}</h3>
              {previous === null ? <p>{uiLang === 'am' ? 'ለማነፃፀር ጊዜ ይምረጡ' : 'Choose a date range to compare with the previous period.'}</p>
                : !previous.length ? <p>{uiLang === 'am' ? 'ቀደም ያሉ ጥሪዎች የሉም' : 'No calls recorded in the previous period.'}</p>
                : <p className="tabular-nums">
                  {uiLang === 'am' ? 'ያለፈው ጊዜ' : 'Previous period'} · {formatEtb(previousSpend)} · {previous.length} {uiLang === 'am' ? t('nav.calls') : previous.length === 1 ? 'call' : 'calls'}
                  <br/>{uiLang === 'am' ? 'ልዩነት' : 'Change'} · {scopedSpend > previousSpend ? '+' : ''}{formatEtb(scopedSpend - previousSpend)} · {scoped.length > previous.length ? '+' : ''}{scoped.length - previous.length} {uiLang === 'am' ? t('nav.calls') : Math.abs(scoped.length - previous.length) === 1 ? 'call' : 'calls'}
                </p>}
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {uiLang === 'am' ? 'ግምታዊ ዋጋ' : 'Estimated at current rates'} · SIM 1 {tariffs.sim1RatePerMin} / SIM 2 {tariffs.sim2RatePerMin} ETB/min · {tariffs.billingMode}
              </p>
            </section>

            {/* Top Caller & Longest Single Call ("Long minute") Spotlight */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={!breakdown.topCaller || isHiddenCallerNumber(breakdown.topCaller.number)}
              onClick={() => {
                if (breakdown.topCaller && !isHiddenCallerNumber(breakdown.topCaller.number)) {
                  onSelectContact(breakdown.topCaller.number);
                }
              }}
              className="w-full text-left rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60 disabled:hover:border-[#DDE4EA] dark:disabled:hover:border-[var(--dark-border)] p-4 space-y-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <PhoneCall size={14} />
                  </div>
                  <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Top Caller (talk time)
                  </span>
                </div>
                {breakdown.topCaller && !isHiddenCallerNumber(breakdown.topCaller.number) && (
                  <ChevronRight size={14} className="text-[#8A93A0] shrink-0" />
                )}
              </div>
              {breakdown.topCaller ? (
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-bold text-[#08246B] dark:text-white truncate">
                    {formatDisplayNameOrPhone(breakdown.topCaller.name, breakdown.topCaller.number)}
                    {(breakdown.topCaller.numbers?.length ?? 1) > 1 && (
                      <span className="ml-1.5 text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        · {breakdown.topCaller.numbers!.length} numbers
                      </span>
                    )}
                  </p>
                  <p className="text-xs font-medium text-[#FF6A00] tabular-nums">
                    {formatDuration(breakdown.topCaller.duration)} · {breakdown.topCaller.count}{' '}
                    {breakdown.topCaller.count === 1 ? 'call' : 'calls'}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                  No answered talk time in this range
                </p>
              )}
            </button>

            <button
              type="button"
              disabled={!breakdown.longestCall}
              onClick={() => {
                if (!breakdown.longestCall) return;
                if (onSelectCall) {
                  onSelectCall(breakdown.longestCall);
                } else if (!isHiddenCallerNumber(breakdown.longestCall.number)) {
                  onSelectContact(breakdown.longestCall.number);
                }
              }}
              className="w-full text-left rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#4FA3F7]/70 disabled:hover:border-[#DDE4EA] dark:disabled:hover:border-[var(--dark-border)] p-4 space-y-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0">
                    <Timer size={14} />
                  </div>
                  <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Longest Call (single call)
                  </span>
                </div>
                {breakdown.longestCall && (
                  <ChevronRight size={14} className="text-[#8A93A0] shrink-0" />
                )}
              </div>
              {breakdown.longestCall ? (
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-bold text-[#08246B] dark:text-white truncate">
                    {formatDisplayNameOrPhone(
                      breakdown.longestCall.name,
                      breakdown.longestCall.number,
                    )}
                  </p>
                  <p className="text-xs font-medium text-[#2563EB] dark:text-[#4FA3F7] tabular-nums">
                    {formatDuration(breakdown.longestCall.duration)} ·{' '}
                    {range === 'today' || range === 'yesterday'
                      ? formatTime(breakdown.longestCall.timestamp)
                      : formatDateTime(breakdown.longestCall.timestamp)}
                    {breakdown.longestCall.sim
                      ? ` · ${formatSimCompact(breakdown.longestCall.sim, simLabels)}`
                      : ''}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                  No connected calls in this range
                </p>
              )}
            </button>
          </div>

          {/* Collapsible Breakdown Accordions (Single-Open + Outside-Tap Collapse) */}
          <div ref={breakdownGroupRef} className="space-y-4">
          {/* Collapsible Most Callers Leaderboard */}
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
            <button
              type="button"
              aria-expanded={openBreakdownSection === 'most_callers'}
              onClick={() => {
                triggerHaptic('tap');
                setOpenBreakdownSection((prev) =>
                  prev === 'most_callers' ? null : 'most_callers',
                );
              }}
              className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Users size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug">
                    Most Callers
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate tabular-nums">
                    {breakdown.mostCallers.length > 0
                      ? `#1 ${formatDisplayNameOrPhone(breakdown.mostCallers[0].name, breakdown.mostCallers[0].number)} (${breakdown.mostCallers[0].count} calls) · ${breakdown.mostCallers.length} contacts`
                      : 'No callers in this range'}
                  </p>
                </div>
              </div>
              <ChevronDown
                size={17}
                className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${
                  openBreakdownSection === 'most_callers' ? 'rotate-180 text-[#FF6A00]' : ''
                }`}
              />
            </button>

            <div
              data-open={openBreakdownSection === 'most_callers' ? 'true' : 'false'}
              aria-hidden={openBreakdownSection !== 'most_callers'}
              className="ca-accordion-grid"
            >
              <div className="ca-accordion-inner">
                <div className="px-4 pb-4 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5">
                {breakdown.mostCallers.length === 0 ? (
                  <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-2">
                    No caller activity recorded in this period.
                  </p>
                ) : (
                  <>
                    <div className="space-y-2">
                      {visibleMostCallers.map((caller, index) => {
                        const pct = Math.max(8, Math.round((caller.count / maxMostCallerCount) * 100));
                        const hidden = isHiddenCallerNumber(caller.number);
                        return (
                          <button
                            key={caller.key}
                            type="button"
                            disabled={hidden}
                            onClick={() => {
                              if (!hidden) onSelectContact(caller.number);
                            }}
                            className="w-full text-left rounded-xl p-2 -mx-1 hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated-70)] disabled:hover:bg-transparent transition-colors space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="w-5 text-[11px] font-bold text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums shrink-0">
                                  #{index + 1}
                                </span>
                                <span className="font-semibold text-[#08246B] dark:text-white truncate">
                                  {formatDisplayNameOrPhone(caller.name, caller.number)}
                                  {(caller.numbers?.length ?? 1) > 1 && (
                                    <span className="ml-1.5 text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                                      · {caller.numbers!.length} numbers
                                    </span>
                                  )}
                                </span>
                              </div>
                              <span className="font-mono tabular-nums text-[#08246B] dark:text-white font-semibold shrink-0">
                                {caller.count} {caller.count === 1 ? 'call' : 'calls'} ·{' '}
                                {formatDuration(caller.duration)}
                              </span>
                            </div>
                            <div className="pl-7">
                              <div className="h-1.5 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-canvas)] overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-[width] duration-200"
                                  style={{
                                    width: `${pct}%`,
                                    backgroundColor: index === 0 ? '#FF6A00' : '#4FA3F7',
                                  }}
                                />
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {breakdown.mostCallers.length > 6 && (
                      <button
                        type="button"
                        onClick={() => setShowAllMostCallers((prev) => !prev)}
                        className="w-full min-h-[36px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                      >
                        {showAllMostCallers
                          ? 'Show fewer'
                          : `Show all (${breakdown.mostCallers.length}) callers`}
                      </button>
                    )}
                  </>
                )}
                </div>
              </div>
            </div>
          </div>

          {/* Collapsible Missed Calls Breakdown */}
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
            <button
              type="button"
              aria-expanded={openBreakdownSection === 'missed_calls'}
              onClick={() => {
                triggerHaptic('tap');
                setOpenBreakdownSection((prev) =>
                  prev === 'missed_calls' ? null : 'missed_calls',
                );
              }}
              className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    breakdown.unreturnedMissedCount > 0
                      ? 'bg-[#FFE4E6] dark:bg-[#E11D48]/15 text-[#E11D48]'
                      : 'bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981]'
                  }`}
                >
                  <PhoneMissed size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug">
                    Missed Calls
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate tabular-nums">
                    {breakdown.missedCalls.length === 0
                      ? 'No missed calls in this range'
                      : breakdown.unreturnedMissedCount > 0
                        ? `${breakdown.missedCalls.length} missed · ${breakdown.unreturnedMissedCount} still unreturned`
                        : `${breakdown.missedCalls.length} missed · all returned`}
                  </p>
                </div>
              </div>
              <ChevronDown
                size={17}
                className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${
                  openBreakdownSection === 'missed_calls' ? 'rotate-180 text-[#E11D48]' : ''
                }`}
              />
            </button>

            <div
              data-open={openBreakdownSection === 'missed_calls' ? 'true' : 'false'}
              aria-hidden={openBreakdownSection !== 'missed_calls'}
              className="ca-accordion-grid"
            >
              <div className="ca-accordion-inner">
                <div className="px-4 pb-4 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2">
                {breakdown.missedCalls.length === 0 ? (
                  <p className="text-xs text-[#10B981] font-medium py-2">
                    Great! Zero missed calls in this period.
                  </p>
                ) : (
                  <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
                    {breakdown.missedCalls.map(({ call, returned }) => {
                      const hidden = isHiddenCallerNumber(call.number);
                      const label = formatDisplayNameOrPhone(call.name, call.number);
                      return (
                        <div
                          key={call.id}
                          className="py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              if (onSelectCall) {
                                onSelectCall(call);
                              } else if (!hidden) {
                                onSelectContact(call.number);
                              }
                            }}
                            className="min-w-0 flex-1 text-left space-y-0.5 hover:opacity-85 transition-opacity"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-xs font-semibold text-[#08246B] dark:text-white truncate">
                                {label}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 text-[11px] font-semibold shrink-0 ${
                                  returned
                                    ? 'text-[#10B981]'
                                    : 'text-[#E11D48]'
                                }`}
                              >
                                {returned && <CheckCircle2 size={11} className="shrink-0" />}
                                {returned ? 'Returned' : 'Not returned'}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                              {range === 'today' || range === 'yesterday'
                                ? formatTime(call.timestamp)
                                : formatDateTime(call.timestamp)}
                              {call.sim ? ` · ${formatSimCompact(call.sim, simLabels)}` : ''}
                            </p>
                          </button>

                          {onCallBack && !hidden && (
                            <button
                              type="button"
                              onClick={() => onCallBack(call.number)}
                              aria-label={`Call back ${label}`}
                              className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                            >
                              <Phone size={12} />
                              Call
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                </div>
              </div>
            </div>
          </div>

          {/* Collapsible Work Mode Report & Monthly Expense PDF */}
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
            <button
              type="button"
              aria-expanded={openBreakdownSection === 'work_report'}
              onClick={() => {
                triggerHaptic('tap');
                setOpenBreakdownSection((prev) =>
                  prev === 'work_report' ? null : 'work_report',
                );
              }}
              className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Briefcase size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug">
                    {t('analytics.workReportTitle')}
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate tabular-nums">
                    {workReport.totalWorkCalls} work calls · {workReport.businessHoursAnswerRate}% biz-hours answered · {formatEtb(workReport.workSpendEtb)}
                  </p>
                </div>
              </div>
              <ChevronDown
                size={17}
                className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${
                  openBreakdownSection === 'work_report' ? 'rotate-180 text-[#FF6A00]' : ''
                }`}
              />
            </button>

            <div
              data-open={openBreakdownSection === 'work_report' ? 'true' : 'false'}
              aria-hidden={openBreakdownSection !== 'work_report'}
              className="ca-accordion-grid"
            >
              <div className="ca-accordion-inner">
                <div className="px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5">
                {/* Inline SIM Role Assigner */}
                <div className="rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3">
                  {(
                    [
                      ...(simSyncPrefs.sim1Enabled
                        ? [{ key: 'sim1Role' as const, sim: 'SIM 1' as const }]
                        : []),
                      ...(simSyncPrefs.sim2Enabled
                        ? [{ key: 'sim2Role' as const, sim: 'SIM 2' as const }]
                        : []),
                    ]
                  ).map(({ key, sim }) => (
                    <InlineSettingRow key={key} label={formatSimDisplay(sim, simLabels)}>
                      <CompactSegmentedPills
                        ariaLabel={`${formatSimDisplay(sim, simLabels)} role`}
                        value={workConfig[key]}
                        onChange={(role) => updateWorkRole(key, role)}
                        options={[
                          { value: 'personal', label: 'Personal' },
                          { value: 'work', label: 'Work' },
                          { value: 'mixed', label: 'Mixed' },
                        ]}
                      />
                    </InlineSettingRow>
                  ))}
                </div>

                {/* Work KPI Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5">
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Biz-hours answer
                    </p>
                    <p className="text-base font-bold text-[#08246B] dark:text-white tabular-nums">
                      {workReport.businessHoursAnswerRate}%
                    </p>
                    <p className="text-[10.5px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums">
                      {workConfig.businessStartHour}:00–{workConfig.businessEndHour}:00
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5">
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Work spend
                    </p>
                    <p className="text-base font-bold text-[#FF6A00] tabular-nums">
                      {formatEtb(workReport.workSpendEtb)}
                    </p>
                    <p className="text-[10.5px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums">
                      Personal {formatEtb(workReport.personalSpendEtb)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5">
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Work talk time
                    </p>
                    <p className="text-base font-bold text-[#08246B] dark:text-white tabular-nums">
                      {formatDuration(workReport.totalWorkDuration)}
                    </p>
                    <p className="text-[10.5px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums">
                      {workReport.afterHoursWorkCalls} after-hours
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5">
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Missed work leads
                    </p>
                    <p
                      className={`text-base font-bold tabular-nums ${
                        workReport.missedWorkLeads.length > 0
                          ? 'text-[#DC2626] dark:text-[#F87171]'
                          : 'text-[#10B981]'
                      }`}
                    >
                      {workReport.missedWorkLeads.length}
                    </p>
                    <p className="text-[10.5px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                      Unreturned (14d)
                    </p>
                  </div>
                </div>

                {/* Unreturned Work Leads List */}
                {workReport.missedWorkLeads.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Unreturned work leads
                    </p>
                    <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3">
                      {workReport.missedWorkLeads.slice(0, 5).map((lead) => {
                        const label = formatDisplayNameOrPhone(
                          lead.latest.name,
                          lead.latest.number,
                        );
                        return (
                          <div
                            key={lead.contactKey}
                            className="py-2 flex items-center justify-between gap-2"
                          >
                            <button
                              type="button"
                              onClick={() => onSelectContact(lead.latest.number)}
                              className="min-w-0 text-left flex-1"
                            >
                              <p className="text-xs font-semibold text-[#08246B] dark:text-white truncate">
                                {label}
                                {lead.attemptCount >= 2 && (
                                  <span className="ml-1.5 text-[11px] text-[#DC2626] dark:text-[#F87171] tabular-nums">
                                    · {lead.attemptCount}× missed
                                  </span>
                                )}
                              </p>
                              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                                {formatDateTime(lead.latest.timestamp)} · {lead.patternLabel}
                              </p>
                            </button>
                            {onCallBack && (
                              <button
                                type="button"
                                onClick={() => onCallBack(lead.latest.number)}
                                className="min-h-[34px] px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                              >
                                <Phone size={12} />
                                Call
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Export Work Expense PDF */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Includes Work SIM calls and Client / Coworkers / Business tags
                  </p>
                  <button
                    type="button"
                    disabled={workReport.workCalls.length === 0 || exportingPdf}
                    onClick={async () => {
                      setExportingPdf(true);
                      try {
                        await exportCallHistoryPdfReport({
                          calls: workReport.workCalls,
                          tariffs,
                          simLabels,
                          title: `Work Call Expense Report (${range.toUpperCase()})`,
                          filename: `work-expense-report-${range}.pdf`,
                        });
                        showNotice('Work Call Expense PDF downloaded.', 'success');
                      } catch {
                        showNotice('Could not generate Work Expense PDF.');
                      } finally {
                        setExportingPdf(false);
                      }
                    }}
                    className="min-h-[38px] px-3 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                  >
                    <FileDown size={13} />
                    {t('analytics.workPdf')} ({workReport.workCalls.length})
                  </button>
                </div>
                </div>
              </div>
            </div>
          </div>
          </div>

          {tariffs.monthlyBudgetEtb > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#08246B] dark:text-white">
                  30-day airtime budget
                </span>
                <span className="font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {formatEtb(monthlySpend)} / {formatEtb(tariffs.monthlyBudgetEtb)}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-canvas)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((monthlySpend / tariffs.monthlyBudgetEtb) * 100))}%`,
                    backgroundColor:
                      monthlySpend > tariffs.monthlyBudgetEtb ? '#EF4444' : '#FF6A00',
                  }}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                Direction split
              </h2>
              {chartsReady ? (
                <DirectionSplitChart
                  incoming={totals.incomingCount}
                  outgoing={totals.outgoingCount}
                  missed={totals.missedCount}
                  incomingDuration={totals.incomingDuration}
                  outgoingDuration={totals.outgoingDuration}
                />
              ) : (
                <div className="h-[220px] rounded-xl bg-[#F3F6FA] dark:bg-[var(--dark-canvas)] animate-pulse" />
              )}
            </div>

            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                Call frequency (recent days)
              </h2>
              {chartsReady ? (
                <FrequencyBarChart buckets={buckets} />
              ) : (
                <div className="h-[220px] rounded-xl bg-[#F3F6FA] dark:bg-[var(--dark-canvas)] animate-pulse" />
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                Network / carrier split
              </h2>
              {chartsReady ? (
                <CarrierUsageChart carriers={carriers} formatCurrency={formatEtb} />
              ) : (
                <div className="h-[220px] rounded-xl bg-[#F3F6FA] dark:bg-[var(--dark-canvas)] animate-pulse" />
              )}
            </div>

            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                Peak hours heatmap
              </h2>
              {chartsReady ? (
                <PeakHoursHeatmap cells={heatmap} />
              ) : (
                <div className="h-[220px] rounded-xl bg-[#F3F6FA] dark:bg-[var(--dark-canvas)] animate-pulse" />
              )}
            </div>
          </div>
        </div>
      )}

      {subTab === 'summary' && (
        <div className="space-y-4">
          {buckets.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                Daily talk-time trend
              </h2>
              {chartsReady ? (
                <DurationTrendChart buckets={buckets} />
              ) : (
                <div className="h-[220px] rounded-xl bg-[#F3F6FA] dark:bg-[var(--dark-canvas)] animate-pulse" />
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-3">
            <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
              Highlights
            </h2>
            <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] text-sm">
              {[
                { label: 'Unique contacts', value: String(totals.uniqueContacts) },
                {
                  label: 'Incoming talk time',
                  value: formatDuration(totals.incomingDuration),
                },
                {
                  label: 'Outgoing talk time',
                  value: formatDuration(totals.outgoingDuration),
                },
                {
                  label: 'Busiest day',
                  value: busiest ? `${busiest.label} (${busiest.count} calls)` : '–',
                },
                {
                  label: 'Top talker',
                  value: topTalker
                    ? `${formatDisplayNameOrPhone(topTalker.name, topTalker.number)} (${formatDuration(topTalker.duration)})`
                    : '–',
                },
              ].map((row) => (
                <div key={row.label} className="py-2.5 flex items-center justify-between gap-3">
                  <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)]">{row.label}</span>
                  <span className="font-semibold tabular-nums text-[#08246B] dark:text-white text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-3">
            <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
              Duration trends
            </h2>
            <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] text-sm">
              {[
                { label: 'Overall average', value: formatDuration(trends.avgAll) },
                { label: 'Last 7 days average', value: formatDuration(trends.avg7d) },
                { label: 'Last 30 days average', value: formatDuration(trends.avg30d) },
                {
                  label: 'Longest single call',
                  value: trends.longest
                    ? `${formatDisplayNameOrPhone(trends.longest.name, trends.longest.number)} (${formatDuration(trends.longest.duration)})`
                    : '–',
                },
              ].map((row) => (
                <div key={row.label} className="py-2.5 flex items-center justify-between gap-3">
                  <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)]">{row.label}</span>
                  <span className="font-semibold tabular-nums text-[#08246B] dark:text-white text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      )}

      {subTab === 'contacts' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                Most called (by count)
              </h2>
              <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">Tap contact for details</span>
            </div>
            <div className="space-y-3">
              {topByCount.map((contact) => {
                const max = Math.max(1, topByCount[0]?.count ?? 1);
                const multiCount = contact.numbers?.length ?? 1;
                return (
                  <button
                    key={multiCount > 1 ? `person:${contact.name.toLowerCase()}` : contact.number}
                    type="button"
                    onClick={() => onSelectContact(contact.number)}
                    className="w-full text-left rounded-xl p-2 -mx-2 hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated-70)] transition-colors"
                  >
                    <HorizontalUsageBar
                      label={formatDisplayNameOrPhone(contact.name, contact.number)}
                      valueLabel={`${contact.count} calls`}
                      subLabel={`${multiCount > 1 ? `${multiCount} numbers · ` : ''}${formatDuration(contact.duration)} total`}
                      percent={(contact.count / max) * 100}
                      color="#4FA3F7"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                Longest talkers (by duration)
              </h2>
              <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">Tap contact for details</span>
            </div>
            <div className="space-y-3">
              {topByDur.map((contact) => {
                const max = Math.max(1, topByDur[0]?.duration ?? 1);
                const multiCount = contact.numbers?.length ?? 1;
                return (
                  <button
                    key={multiCount > 1 ? `person:${contact.name.toLowerCase()}` : contact.number}
                    type="button"
                    onClick={() => onSelectContact(contact.number)}
                    className="w-full text-left rounded-xl p-2 -mx-2 hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated-70)] transition-colors"
                  >
                    <HorizontalUsageBar
                      label={formatDisplayNameOrPhone(contact.name, contact.number)}
                      valueLabel={formatDuration(contact.duration)}
                      subLabel={`${multiCount > 1 ? `${multiCount} numbers · ` : ''}${contact.count} calls`}
                      percent={(contact.duration / max) * 100}
                      color="#FF6A00"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
        </CategoryPanel>
      )}

      {wrappedOpen && (
        <Suspense fallback={null}>
          <CallWrappedModal
            open={wrappedOpen}
            onClose={() => setWrappedOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}, areActiveTabPropsEqual);
