import { memo, useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  Briefcase,
  Car,
  ChevronDown,
  ChevronRight,
  Hash,
  Package,
  RotateCcw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Smartphone,
  Tag,
  TrendingDown,
  X,
} from 'lucide-react';
import { CarrierUssdModal, type UssdCategory } from '@/src/components/CarrierUssdModal';
import { RideDeliveryModal } from '@/src/components/RideDeliveryModal';
import { CategoryPanel, CategoryTabs, type CategoryItem } from '@/src/components/CategoryTabs';
import { CompactSegmentedPills } from '@/src/components/CompactSegmentedPills';
import { HorizontalUsageBar } from '@/src/components/Charts';
import { DateRangePicker } from '@/src/components/DateRangePicker';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';
import { SavedContactsSection } from '@/src/components/SavedContactsSection';
import { getContactKey } from '@/src/lib/contacts';
import {
  VOICE_BUNDLE_PRESETS,
  computeBundleSavingsAdvice,
  computeBundleStatus,
  computePrefixCarrierSplit,
  detectCarrier,
  estimateCallCostEtb,
  formatEtb,
  formatSimDisplay,
  getActiveBundleAlerts,
  resolveSimSlotCarrier,
} from '@/src/lib/ethiopia';
import { formatEthiopianShort } from '@/src/lib/ethiopianCalendar';
import { formatDateTime, formatDuration } from '@/src/lib/format';
import { triggerHaptic } from '@/src/lib/haptics';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { useOutsideCollapse } from '@/src/lib/useOutsideCollapse';
import { contactStats, filterByRange, simStats, totalSpendEtb } from '@/src/lib/stats';
import {
  computeWorkReport,
  loadWorkModeConfig,
  saveWorkModeConfig,
  type SimRole,
  type WorkModeConfig,
} from '@/src/lib/workMode';
import { useBackHandler } from '@/src/lib/backNavigation';
import { areActiveTabPropsEqual } from '@/src/lib/tabPerformance';
import { useCalls } from '@/src/store/CallsContext';
import type { CallDirection, CallRecord, DateRangeFilter, TimeRange } from '@/src/types/call';

type SimFilter = 'all' | 'SIM 1' | 'SIM 2';
type DirectionFilter = 'all' | CallDirection;
type UsageCategory = 'sim' | 'bundles' | 'contacts' | 'tools';

const USAGE_META: Record<
  UsageCategory,
  { title: string; titleAm: string; description: string; descriptionAm: string }
> = {
  sim: {
    title: 'Dual-SIM Usage & Caller Breakdown',
    titleAm: 'ባለሁለት SIM አጠቃቀም እና ዝርዝር',
    description: 'SIM 1 vs SIM 2 talk time & spend',
    descriptionAm: 'SIM 1 እና SIM 2 የንግግር ጊዜ እና ወጪ',
  },
  bundles: {
    title: 'Voice Packages & SIM Budgets',
    titleAm: 'የድምጽ ፓኬጆች እና የSIM በጀት',
    description: 'Track SIM voice packages & budgets',
    descriptionAm: 'የSIM የድምጽ ፓኬጆችን እና በጀቶችን ይከታተሉ',
  },
  contacts: {
    title: 'Saved Contacts',
    titleAm: 'የተቀመጡ እውቂያዎች',
    description: 'Birthdays, tags & duplicate cleanup',
    descriptionAm: 'ልደቶች፣ መለያዎች እና እውቂያ ማዋሃድ',
  },
  tools: {
    title: 'Carrier & Quick Services',
    titleAm: 'ኦፕሬተር እና ፈጣን አገልግሎቶች',
    description: 'Emergency, USSD & Ride Delivery',
    descriptionAm: 'የአደጋ፣ USSD እና የትራንስፖርት/ዴሊቨሪ ኮዶች',
  },
};

type UsageTabProps = {
  isActive?: boolean;
  onSelectCall: (call: CallRecord) => void;
  onSelectContact: (number: string) => void;
};

type UsageContextSlice = Pick<
  ReturnType<typeof useCalls>,
  | 'calls'
  | 'contacts'
  | 'tariffs'
  | 'simLabels'
  | 'simCarriers'
  | 'simSyncPrefs'
  | 'voiceBundles'
  | 'setVoiceBundles'
  | 'uiLang'
  | 't'
  | 'showNotice'
>;

export const UsageTab = memo(function UsageTab({
  isActive = true,
  onSelectCall,
  onSelectContact,
}: UsageTabProps) {
  const {
    calls,
    contacts,
    tariffs,
    simLabels,
    simCarriers,
    simSyncPrefs,
    voiceBundles,
    setVoiceBundles,
    uiLang,
    t,
    showNotice,
  } = useCalls();

  return (
    <UsageTabContent
      isActive={isActive}
      onSelectCall={onSelectCall}
      onSelectContact={onSelectContact}
      calls={calls}
      contacts={contacts}
      tariffs={tariffs}
      simLabels={simLabels}
      simCarriers={simCarriers}
      simSyncPrefs={simSyncPrefs}
      voiceBundles={voiceBundles}
      setVoiceBundles={setVoiceBundles}
      uiLang={uiLang}
      t={t}
      showNotice={showNotice}
    />
  );
});

const UsageTabContent = memo(function UsageTabContent({
  isActive,
  onSelectCall,
  onSelectContact,
  calls,
  contacts: contactProfiles,
  tariffs,
  simLabels,
  simCarriers,
  simSyncPrefs,
  voiceBundles,
  setVoiceBundles,
  uiLang,
  t,
  showNotice,
}: UsageTabProps & { isActive: boolean } & UsageContextSlice) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<UsageCategory>('sim');
  const [range, setRange] = useState<TimeRange>('all');
  const [customRange, setCustomRange] = useState<DateRangeFilter>(null);
  const [simFilter, setSimFilter] = useState<SimFilter>('all');
  const [dirFilter, setDirFilter] = useState<DirectionFilter>('all');
  const [metric, setMetric] = useState<'duration' | 'count'>('duration');
  const [usageContactSearch, setUsageContactSearch] = useState('');
  const [expandedNumber, setExpandedNumber] = useState<string | null>(null);
  const [expandedTimelineFull, setExpandedTimelineFull] = useState<Record<string, boolean>>({});
  const [ussdOpen, setUssdOpen] = useState(false);
  const [ussdInitialCategory, setUssdInitialCategory] = useState<UssdCategory>('all');
  const [rideDeliveryOpen, setRideDeliveryOpen] = useState(false);
  const [editingBundleSlot, setEditingBundleSlot] = useState<'sim1' | 'sim2' | null>(null);
  const [bundleDraft, setBundleDraft] = useState<{
    name: string;
    totalMinutes: string;
    priceEtb: string;
  } | null>(null);
  const [bundlePresetsOpenSlot, setBundlePresetsOpenSlot] = useState<'sim1' | 'sim2' | null>(null);
  const [presetCarrierFilter, setPresetCarrierFilter] = useState<'all' | 'ETC' | 'SFC'>('all');
  const [openUsageSection, setOpenUsageSection] = useState<'work_mode' | 'bundle_insights' | null>(null);
  const bundleInsightsId = useId();
  const workModeRef = useRef<HTMLDivElement>(null);
  const bundleInsightsRef = useRef<HTMLDivElement>(null);

  useOutsideCollapse(
    workModeRef,
    isActive && openUsageSection === 'work_mode',
    () => setOpenUsageSection(null),
  );
  useOutsideCollapse(
    bundleInsightsRef,
    isActive && openUsageSection === 'bundle_insights',
    () => setOpenUsageSection(null),
  );
  const [workConfig, setWorkConfig] = useState<WorkModeConfig>(() => loadWorkModeConfig());
  const [visibleUsageContacts, setVisibleUsageContacts] = useState(6);

  const updateWorkRole = (slot: 'sim1Role' | 'sim2Role', role: SimRole) => {
    triggerHaptic('tap');
    const next = { ...workConfig, [slot]: role };
    setWorkConfig(next);
    saveWorkModeConfig(next);
  };

  const openBundleEditor = (slotKey: 'sim1' | 'sim2') => {
    const slot = voiceBundles[slotKey];
    const slotCarrier = resolveSimSlotCarrier(
      slotKey === 'sim1' ? 'SIM 1' : 'SIM 2',
      simLabels,
      simCarriers,
    );
    setBundleDraft({
      name: slot.name,
      totalMinutes: String(slot.totalMinutes),
      priceEtb: String(slot.priceEtb),
    });
    setPresetCarrierFilter(slotCarrier === 'ETC' || slotCarrier === 'SFC' ? slotCarrier : 'all');
    setBundlePresetsOpenSlot((prev) => (prev && prev !== slotKey ? null : prev));
    setEditingBundleSlot(slotKey);
  };

  useEffect(() => {
    if (
      (simFilter === 'SIM 1' && !simSyncPrefs.sim1Enabled) ||
      (simFilter === 'SIM 2' && !simSyncPrefs.sim2Enabled)
    ) {
      setSimFilter('all');
    }
  }, [simFilter, simSyncPrefs.sim1Enabled, simSyncPrefs.sim2Enabled]);

  const closeBundleEditor = () => {
    setEditingBundleSlot(null);
    setBundleDraft(null);
    setBundlePresetsOpenSlot(null);
  };

  useBackHandler({
    id: 'usage-bundle-editor',
    active: isActive && Boolean(editingBundleSlot),
    priority: 25,
    onBack: closeBundleEditor,
  });
  useBackHandler({
    id: 'usage-subtab',
    active: isActive && activeCategory !== 'sim',
    priority: 15,
    onBack: () => setActiveCategory('sim'),
  });

  const openUssd = (initialCategory: UssdCategory = 'all') => {
    setUssdInitialCategory(initialCategory);
    setUssdOpen(true);
  };

  const savedContactsCount = Object.keys(contactProfiles).length;
  const activeBundlesCount =
    (simSyncPrefs.sim1Enabled && voiceBundles.sim1.enabled ? 1 : 0) +
    (simSyncPrefs.sim2Enabled && voiceBundles.sim2.enabled ? 1 : 0);

  const ranged = useMemo(
    () => filterByRange(calls, range, new Date(), customRange),
    [calls, range, customRange],
  );

  const filtered = useMemo(
    () =>
      ranged.filter((call) => {
        if (simFilter !== 'all' && call.sim !== simFilter) return false;
        if (dirFilter !== 'all' && call.direction !== dirFilter) return false;
        return true;
      }),
    [ranged, simFilter, dirFilter],
  );

  const sims = useMemo(
    () =>
      simStats(filtered).filter(
        (s) => simFilter === 'all' || s.sim === simFilter,
      ),
    [filtered, simFilter],
  );

  const contacts = useMemo(() => {
    const list = contactStats(filtered, contactProfiles);
    return list.sort((a, b) =>
      metric === 'duration' ? b.duration - a.duration : b.count - a.count,
    );
  }, [filtered, contactProfiles, metric]);

  const searchedContacts = useMemo(() => {
    const q = usageContactSearch.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((c) => {
      if (c.name.toLowerCase().includes(q) || c.number.toLowerCase().includes(q)) return true;
      return (c.numbers ?? []).some((n) => n.toLowerCase().includes(q));
    });
  }, [contacts, usageContactSearch]);

  useEffect(() => {
    setVisibleUsageContacts(6);
  }, [usageContactSearch, simFilter, dirFilter, range, customRange]);

  const visibleUsageList = useMemo(
    () => searchedContacts.slice(0, visibleUsageContacts),
    [searchedContacts, visibleUsageContacts],
  );

  const maxContactVal = useMemo(() => {
    if (searchedContacts.length === 0) return 1;
    return Math.max(
      1,
      ...searchedContacts.map((c) => (metric === 'duration' ? c.duration : c.count)),
    );
  }, [searchedContacts, metric]);

  const maxSimCount = useMemo(
    () => Math.max(1, ...sims.map((s) => (metric === 'duration' ? s.duration : s.count))),
    [sims, metric],
  );

  const bundleAlerts = useMemo(
    () => getActiveBundleAlerts(voiceBundles, calls, tariffs, simLabels, Date.now(), simSyncPrefs),
    [voiceBundles, calls, tariffs, simLabels, simSyncPrefs],
  );

  const callsLast30d = useMemo(() => filterByRange(calls, '30d'), [calls]);

  const prefixCarrierSplit = useMemo(
    () => computePrefixCarrierSplit(callsLast30d, tariffs),
    [callsLast30d, tariffs],
  );

  const bundleSavingsAdvice = useMemo(
    () =>
      computeBundleSavingsAdvice(
        callsLast30d,
        tariffs,
        voiceBundles,
        simLabels,
        simCarriers,
        simSyncPrefs,
      ),
    [callsLast30d, tariffs, voiceBundles, simLabels, simCarriers, simSyncPrefs],
  );

  const workSummary = useMemo(
    () => computeWorkReport(ranged, calls, contactProfiles, tariffs, workConfig),
    [ranged, calls, contactProfiles, tariffs, workConfig],
  );

  const categories: Array<CategoryItem<UsageCategory>> = useMemo(
    () => [
      { key: 'sim', label: t('usage.tabSim'), count: filtered.length },
      { key: 'bundles', label: t('usage.tabBundles'), count: activeBundlesCount },
      {
        key: 'contacts',
        label: uiLang === 'am' ? 'እውቂያዎች' : 'Contacts',
        count: savedContactsCount,
      },
      { key: 'tools', label: uiLang === 'am' ? 'ኦፕሬተር' : 'Carrier' },
    ],
    [filtered.length, activeBundlesCount, savedContactsCount, t, uiLang],
  );

  const activeMeta = USAGE_META[activeCategory];

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-[#08246B] dark:text-white">
              {t('usage.title')}
            </h1>
            <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              {uiLang === 'am' ? t('usage.subtitle') : activeMeta.description}
            </p>
          </div>
        </div>

        <CategoryTabs
          items={categories}
          activeKey={activeCategory}
          onChange={setActiveCategory}
          ariaLabel="Usage categories"
        />
      </div>

      <CategoryPanel
        activeKey={activeCategory}
        label={uiLang === 'am' ? activeMeta.titleAm : activeMeta.title}
      >
        {activeCategory === 'sim' &&
          (calls.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
                <Smartphone size={22} />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h2 className="text-base font-semibold text-[#08246B] dark:text-white">
                  No usage data yet
                </h2>
                <p className="text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Sync phone calls on Android or import a file in Calls to compare SIM 1 and SIM 2.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCategory('contacts')}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap shrink-0"
                >
                  Open Saved Contacts
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCategory('bundles')}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap shrink-0"
                >
                  Open Voice Packages
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-1">
                {(simSyncPrefs.sim1Enabled || simSyncPrefs.sim2Enabled) && (
                  <InlineSettingRow label="SIM" icon={Smartphone}>
                    <CompactSegmentedPills
                      ariaLabel="Filter by SIM"
                      value={simFilter}
                      onChange={setSimFilter}
                      options={[
                        { value: 'all', label: uiLang === 'am' ? 'ሁሉም' : 'All' },
                        ...(simSyncPrefs.sim1Enabled
                          ? [{ value: 'SIM 1' as const, label: formatSimDisplay('SIM 1', simLabels) }]
                          : []),
                        ...(simSyncPrefs.sim2Enabled
                          ? [{ value: 'SIM 2' as const, label: formatSimDisplay('SIM 2', simLabels) }]
                          : []),
                      ]}
                    />
                  </InlineSettingRow>
                )}

                <InlineSettingRow
                  label={uiLang === 'am' ? 'የጥሪ አይነት' : 'Call Type'}
                  icon={SlidersHorizontal}
                >
                  <CompactSegmentedPills
                    ariaLabel="Filter by call direction"
                    value={dirFilter}
                    onChange={setDirFilter}
                    options={[
                      { value: 'all', label: uiLang === 'am' ? 'ሁሉም' : 'All' },
                      { value: 'incoming', label: uiLang === 'am' ? 'ገቢ' : 'In' },
                      { value: 'outgoing', label: uiLang === 'am' ? 'ወጪ' : 'Out' },
                      { value: 'missed', label: uiLang === 'am' ? 'ያልተነሳ' : 'Missed' },
                      { value: 'rejected', label: uiLang === 'am' ? 'የተመለሰ' : 'Rej' },
                      { value: 'blocked', label: uiLang === 'am' ? 'የታገደ' : 'Blocked' },
                      { value: 'voicemail', label: uiLang === 'am' ? 'ድምጽ' : 'VM' },
                    ]}
                  />
                </InlineSettingRow>

                <InlineSettingRow label={uiLang === 'am' ? 'መለኪያ' : 'Metric'}>
                  <CompactSegmentedPills
                    ariaLabel="Usage metric"
                    value={metric}
                    onChange={setMetric}
                    options={[
                      { value: 'duration', label: uiLang === 'am' ? 'ቆይታ' : 'Duration' },
                      { value: 'count', label: uiLang === 'am' ? 'ጥሪዎች' : 'Calls' },
                    ]}
                  />
                </InlineSettingRow>
              </div>

              <DateRangePicker
                range={range}
                customRange={customRange}
                onChangeRange={setRange}
                onChangeCustomRange={setCustomRange}
              />

              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
                <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                  {uiLang === 'am' ? 'የባለሁለት SIM ክፍፍል' : 'Dual-SIM breakdown'}
                </h2>
                <div className={`grid grid-cols-1 ${sims.length > 1 ? 'md:grid-cols-2' : ''} gap-4`}>
                  {sims.map((sim, idx) => {
                    const val = metric === 'duration' ? sim.duration : sim.count;
                    const simCalls = filtered.filter((c) => (c.sim ?? 'Unknown') === sim.sim);
                    const spend = totalSpendEtb(simCalls, tariffs);
                    const simTitle =
                      sim.sim === 'SIM 1' || sim.sim === 'SIM 2'
                        ? formatSimDisplay(sim.sim, simLabels)
                        : sim.sim;
                    return (
                      <HorizontalUsageBar
                        key={sim.sim}
                        label={simTitle}
                        valueLabel={
                          metric === 'duration'
                            ? `${formatDuration(sim.duration)} · ${formatEtb(spend)}`
                            : `${sim.count} calls · ${formatEtb(spend)}`
                        }
                        subLabel={`${sim.count} calls · ${sim.incoming} in / ${sim.outgoing} out / ${sim.missed} missed`}
                        percent={(val / maxSimCount) * 100}
                        color={sim.sim === 'SIM 2' || idx === 1 ? '#4FA3F7' : '#FF6A00'}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Collapsible Work vs Personal SIM Mode */}
              <div
                ref={workModeRef}
                className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={openUsageSection === 'work_mode'}
                  onClick={() => {
                    triggerHaptic('tap');
                    setOpenUsageSection((prev) => (prev === 'work_mode' ? null : 'work_mode'));
                  }}
                  className="w-full min-h-[54px] px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                      <Briefcase size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                        {t('usage.workModeTitle')}
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate tabular-nums">
                        Work: {workSummary.totalWorkCalls} calls ({formatEtb(workSummary.workSpendEtb)}) · Personal: {workSummary.personalCalls.length} calls ({formatEtb(workSummary.personalSpendEtb)})
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${
                      openUsageSection === 'work_mode' ? 'rotate-180 text-[#FF6A00]' : ''
                    }`}
                  />
                </button>

                <div
                  data-open={openUsageSection === 'work_mode' ? 'true' : 'false'}
                  aria-hidden={openUsageSection !== 'work_mode'}
                  className="ca-accordion-grid"
                >
                  <div className="ca-accordion-inner">
                    <div className="px-4 pb-3.5 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2">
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
                          <InlineSettingRow
                            key={key}
                            label={formatSimDisplay(sim, simLabels)}
                            infoTooltip="Calls on a Work SIM or tagged Client, Coworkers, Work, Business, or Delivery are tracked in Analytics → Work Mode Report."
                          >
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
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                    {uiLang === 'am'
                      ? 'በእውቂያ አጠቃቀም (ዝርዝር ለማየት ይንኩ)'
                      : 'Per-contact usage (tap to expand)'}
                  </h2>

                  {contacts.length > 0 && (
                    <div className="relative w-full sm:w-64">
                      <Search
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
                      />
                      <input
                        type="search"
                        value={usageContactSearch}
                        onChange={(e) => setUsageContactSearch(e.target.value)}
                        placeholder={uiLang === 'am' ? 'ስም ወይም ቁጥር ፈልግ...' : 'Search caller or number...'}
                        className="w-full min-h-[38px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-8 pr-8 py-1.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                      />
                      {usageContactSearch && (
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            setUsageContactSearch('');
                          }}
                          aria-label="Clear caller search"
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[28px] min-w-[28px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
                        >
                          <X size={13} />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {searchedContacts.length === 0 ? (
                  <p className="text-sm text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                    {usageContactSearch.trim()
                      ? `No callers matching "${usageContactSearch.trim()}".`
                      : 'No calls match the selected SIM / direction filters.'}
                  </p>
                ) : (
                  <div className="space-y-3">
                    <div>
                      {visibleUsageList.map((contact) => {
                        const multiNumbers = contact.numbers ?? [contact.number];
                        const hasMultipleNumbers = multiNumbers.length > 1;
                        const rowKey = hasMultipleNumbers
                          ? `person:${contact.name.toLowerCase()}`
                          : contact.number;
                        const isExpanded = expandedNumber === rowKey;
                        const val = metric === 'duration' ? contact.duration : contact.count;
                        const pct = Math.max(4, Math.round((val / maxContactVal) * 100));
                        const contactSpend = contact.calls.reduce(
                          (sum, c) => sum + estimateCallCostEtb(c, tariffs),
                          0,
                        );

                        const contactTag =
                          contactProfiles[getContactKey(contact.number)]?.tag ||
                          multiNumbers
                            .map((num) => contactProfiles[getContactKey(num)]?.tag)
                            .find(Boolean);
                        const displayContactLabel = formatDisplayNameOrPhone(
                          contact.name,
                          contact.number,
                        );

                        return (
                          <div
                            key={rowKey}
                            className="py-3 first:pt-0 last:pb-0 bg-white dark:bg-[var(--dark-surface)] border-b border-[#DDE4EA] dark:border-[var(--dark-border)] last:border-b-0"
                          >
                            <div className="flex items-start justify-between gap-2.5">
                              <button
                                type="button"
                                onClick={() => {
                                  triggerHaptic('tap');
                                  setExpandedNumber(isExpanded ? null : rowKey);
                                }}
                                className="flex-1 min-w-0 text-left space-y-2 py-0.5"
                              >
                                <div className="flex items-start gap-2 min-w-0">
                                  {isExpanded ? (
                                    <ChevronDown size={16} className="text-[#FF6A00] shrink-0 mt-0.5" />
                                  ) : (
                                    <ChevronRight size={16} className="text-[#8A93A0] shrink-0 mt-0.5" />
                                  )}
                                  <div className="min-w-0 flex-1 space-y-0.5">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                      <span className="text-sm font-semibold text-[#08246B] dark:text-white break-words">
                                        {displayContactLabel}
                                      </span>
                                      {hasMultipleNumbers && (
                                        <span className="text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums shrink-0">
                                          · {multiNumbers.length} numbers
                                        </span>
                                      )}
                                      {contactTag && (
                                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#FF6A00] shrink-0">
                                          <Tag size={11} className="shrink-0" />
                                          <span>{contactTag}</span>
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                                      {formatDuration(contact.duration)} · {contact.count} calls
                                      {contactSpend > 0 ? ` · ${formatEtb(contactSpend)}` : ''}
                                    </p>
                                  </div>
                                </div>
                                <div className="pl-6">
                                  <div className="h-2 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-canvas)] overflow-hidden">
                                    <div
                                      className="h-full rounded-full bg-[#FF6A00] transition-[width] duration-200"
                                      style={{ width: `${pct}%` }}
                                    />
                                  </div>
                                </div>
                              </button>

                              <button
                                type="button"
                                onClick={() => onSelectContact(contact.number)}
                                aria-label={`View ${contact.name} profile`}
                                className="min-h-[36px] px-2.5 rounded-lg text-xs font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 whitespace-nowrap shrink-0 mt-0.5 transition-colors"
                              >
                                Profile
                              </button>
                            </div>

                            {isExpanded && (() => {
                              const perNumberBreakdown = hasMultipleNumbers
                                ? multiNumbers
                                    .map((num) => {
                                      const key = getContactKey(num);
                                      const matching = contact.calls.filter(
                                        (c) => getContactKey(c.number) === key,
                                      );
                                      const duration = matching.reduce((s, c) => s + c.duration, 0);
                                      return {
                                        number: num,
                                        carrier: detectCarrier(num),
                                        count: matching.length,
                                        duration,
                                      };
                                    })
                                    .sort((a, b) => b.count - a.count || b.duration - a.duration)
                                : [];

                              return (
                                <div className="mt-3 ml-6 pl-3 border-l border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2">
                                  {perNumberBreakdown.length > 1 && contact.count > 0 && (
                                    <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 space-y-1.5">
                                      <div className="h-1.5 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-surface)] overflow-hidden flex gap-0.5">
                                        {perNumberBreakdown.map((item, idx) => {
                                          const share = (item.count / contact.count) * 100;
                                          if (share <= 0) return null;
                                          const barColor =
                                            item.carrier === 'ETC'
                                              ? 'bg-[#FF6A00]'
                                              : item.carrier === 'SFC'
                                                ? 'bg-emerald-500'
                                                : idx % 2 === 0
                                                  ? 'bg-[#4FA3F7]'
                                                  : 'bg-[#08246B] dark:bg-slate-400';
                                          return (
                                            <div
                                              key={item.number}
                                              className={`h-full ${barColor}`}
                                              style={{ width: `${Math.max(4, share)}%` }}
                                            />
                                          );
                                        })}
                                      </div>
                                      <div className="space-y-1">
                                        {perNumberBreakdown.map((item) => {
                                          const share = Math.round((item.count / contact.count) * 100);
                                          const carrierTone =
                                            item.carrier === 'ETC'
                                              ? 'text-[#FF6A00]'
                                              : item.carrier === 'SFC'
                                                ? 'text-emerald-600 dark:text-emerald-400'
                                                : 'text-[#4FA3F7]';
                                          return (
                                            <div
                                              key={item.number}
                                              className="flex items-center justify-between gap-2 text-[11px] tabular-nums"
                                            >
                                              <span className="min-w-0 truncate font-mono text-[#08246B] dark:text-white">
                                                <span className={`font-sans font-bold mr-1.5 ${carrierTone}`}>
                                                  {item.carrier}
                                                </span>
                                                {item.number}
                                              </span>
                                              <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0">
                                                {item.count} ({share}%) · {formatDuration(item.duration)}
                                              </span>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  )}

                                  <div className="space-y-1.5">
                                    {(expandedTimelineFull[rowKey]
                                      ? contact.calls
                                      : contact.calls.slice(0, 10)
                                    ).map((call) => (
                                      <button
                                        key={call.id}
                                        type="button"
                                        onClick={() => onSelectCall(call)}
                                        className="w-full py-1.5 px-2 rounded-lg hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-between gap-2 text-left text-xs transition-colors"
                                      >
                                        <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] capitalize tabular-nums min-w-0 truncate">
                                          {call.direction}
                                          {hasMultipleNumbers ? ` · ${call.number}` : ''} · {formatDateTime(call.timestamp)}
                                          {call.sim ? ` · ${formatSimDisplay(call.sim, simLabels)}` : ''}
                                        </span>
                                        <span className="font-mono tabular-nums text-[#08246B] dark:text-white shrink-0">
                                          {formatDuration(call.duration)}
                                        </span>
                                      </button>
                                    ))}
                                    {contact.calls.length > 10 && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          triggerHaptic('tap');
                                          setExpandedTimelineFull((prev) => ({
                                            ...prev,
                                            [rowKey]: !prev[rowKey],
                                          }));
                                        }}
                                        className="min-h-[32px] px-2 text-[11px] font-semibold text-[#FF6A00] hover:underline tabular-nums"
                                      >
                                        {expandedTimelineFull[rowKey]
                                          ? 'Show fewer calls'
                                          : `Show all ${contact.calls.length} calls`}
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>
                        );
                      })}
                    </div>
                    {(searchedContacts.length > visibleUsageContacts || visibleUsageContacts > 6) && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0.5, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                        className="flex flex-wrap items-center justify-center gap-2 pt-1"
                      >
                        {searchedContacts.length > visibleUsageContacts && (
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setVisibleUsageContacts((prev) => prev + 10);
                            }}
                            className="min-h-[38px] px-4 py-1.5 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] tabular-nums transition-colors"
                          >
                            Show more ({searchedContacts.length - visibleUsageContacts} remaining)
                          </button>
                        )}
                        {visibleUsageContacts > 6 && (
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setVisibleUsageContacts(6);
                            }}
                            className="min-h-[38px] px-3.5 py-1.5 rounded-2xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] transition-colors"
                          >
                            Show less
                          </button>
                        )}
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

        {activeCategory === 'bundles' && (
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Package size={18} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                    {uiLang === 'am'
                      ? 'የድምጽ ፓኬጆች እና የSIM በጀት'
                      : 'Voice Packages & SIM Budgets'}
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {uiLang === 'am'
                      ? 'የእያንዳንዱን SIM ወጪ ደቂቃ እና በጀት በቀላሉ ይከታተሉ'
                      : 'Auto-tracks outgoing minutes & budget per SIM'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setUssdOpen(true)}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <Hash size={13} className="text-[#FF6A00]" />
                Check Carrier USSD
              </button>
            </div>

            {/* Smart Low-Minute (<15%) & 24h Expiry Alerts */}
            {bundleAlerts.length > 0 && (
              <div className="rounded-xl border border-[#EF4444]/35 bg-[#FEF2F2] dark:bg-[#EF4444]/10 p-3.5 space-y-2">
                {bundleAlerts.map((alert) => (
                  <div
                    key={`${alert.slotKey}-${alert.severity}`}
                    className="flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="flex items-start gap-2 min-w-0 flex-1">
                      <AlertTriangle
                        size={15}
                        className="text-[#DC2626] dark:text-[#F87171] shrink-0 mt-0.5"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#991B1B] dark:text-[#FCA5A5] tabular-nums">
                          {alert.headline}
                        </p>
                        <p className="text-[11px] text-[#7F1D1D] dark:text-[#FECACA] tabular-nums">
                          {alert.detail}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUssdOpen(true)}
                      className="min-h-[34px] px-2.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[11px] font-semibold whitespace-nowrap shrink-0"
                    >
                      Renew USSD
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {(
                [
                  ...(simSyncPrefs.sim1Enabled
                    ? [{ key: 'sim1' as const, sim: 'SIM 1' as const, accent: '#FF6A00' }]
                    : []),
                  ...(simSyncPrefs.sim2Enabled
                    ? [{ key: 'sim2' as const, sim: 'SIM 2' as const, accent: '#4FA3F7' }]
                    : []),
                ]
              ).map(({ key, sim, accent }) => {
                const bundle = voiceBundles[key];
                const status = computeBundleStatus(sim, bundle, calls, tariffs.billingMode);
                const isEditing = editingBundleSlot === key;
                const editorPanelId = `sim-package-editor-${key}`;
                const currentDays =
                  bundle.startedAt > 0 && bundle.expiresAt > bundle.startedAt
                    ? Math.max(1, Math.round((bundle.expiresAt - bundle.startedAt) / 86_400_000))
                    : 7;

                const updateSlot = (patch: Partial<typeof bundle>) => {
                  setVoiceBundles({
                    ...voiceBundles,
                    [key]: { ...bundle, ...patch },
                  });
                };

                const commitDraftPatch = (extraPatch?: Partial<typeof bundle>) => {
                  const draftPatch =
                    isEditing && bundleDraft
                      ? {
                          name: bundleDraft.name.trim() || bundle.name,
                          totalMinutes: Math.max(1, Number(bundleDraft.totalMinutes) || 1),
                          priceEtb: Math.max(0, Number(bundleDraft.priceEtb) || 0),
                        }
                      : {};
                  updateSlot({ ...draftPatch, ...extraPatch });
                };

                const resetStartToToday = (daysOverride?: number) => {
                  const now = Date.now();
                  const days = Math.max(1, daysOverride ?? currentDays);
                  commitDraftPatch({
                    enabled: true,
                    startedAt: now,
                    expiresAt: now + days * 86_400_000,
                  });
                  showNotice(`${formatSimDisplay(sim, simLabels)} package timer reset to today.`);
                };

                const barColor =
                  status.isExpired || status.percentRemaining < 15 ? '#EF4444' : accent;

                return (
                  <div
                    key={key}
                    className={`rounded-xl border transition-colors bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] overflow-hidden ${
                      isEditing
                        ? 'border-[#FF6A00]/60 dark:border-[#FF6A00]/50'
                        : 'border-[#DDE4EA] dark:border-[var(--dark-border)]'
                    }`}
                  >
                    <div className="px-4 py-3 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        aria-expanded={isEditing}
                        aria-controls={editorPanelId}
                        onClick={() => {
                          triggerHaptic('tap');
                          if (isEditing) {
                            closeBundleEditor();
                          } else {
                            openBundleEditor(key);
                          }
                        }}
                        className="flex-1 min-w-0 min-h-[44px] flex items-center justify-between gap-2 text-left rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                            {formatSimDisplay(sim, simLabels)}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug truncate tabular-nums">
                            {bundle.enabled
                              ? `${bundle.name} · ${formatEtb(bundle.priceEtb)}`
                              : uiLang === 'am'
                                ? 'ፓኬጅ አልተመረጠም — ለማስተካከል ይንኩ'
                                : 'No package set — tap to configure'}
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap shrink-0">
                          <SlidersHorizontal size={11} className={isEditing ? 'text-[#FF6A00]' : ''} />
                          <span>{isEditing ? 'Close' : 'Edit'}</span>
                          <ChevronDown
                            size={13}
                            className={`transition-transform duration-150 ${
                              isEditing ? 'rotate-180 text-[#FF6A00]' : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                            }`}
                          />
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic('tap');
                          if (!bundle.enabled && bundle.startedAt === 0) {
                            const now = Date.now();
                            commitDraftPatch({
                              enabled: true,
                              startedAt: now,
                              expiresAt: now + currentDays * 86_400_000,
                            });
                          } else {
                            commitDraftPatch({ enabled: !bundle.enabled });
                          }
                        }}
                        className={`min-h-[36px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors active:scale-[0.97] ${
                          bundle.enabled
                            ? 'bg-[#FF6A00] text-white'
                            : 'border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                        }`}
                      >
                        {bundle.enabled ? 'Active' : 'Enable'}
                      </button>
                    </div>

                    {bundle.enabled && (
                      <div className="px-4 pb-3.5 pt-0.5 space-y-2">
                        <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
                          <span className="font-bold text-[#08246B] dark:text-white">
                            {status.remainingMinutes} / {bundle.totalMinutes} min left
                          </span>
                          <span
                            className={`font-semibold ${
                              status.isExpired || status.isLowMinutes || status.isExpiringSoon
                                ? 'text-[#EF4444]'
                                : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                            }`}
                          >
                            {status.percentRemaining}% ·{' '}
                            {status.isExpired
                              ? 'Expired'
                              : status.isExpiringSoon
                                ? `${status.hoursLeft}h left`
                                : `${status.daysLeft}d left`}
                          </span>
                        </div>

                        <div className="h-2.5 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-surface)] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-[width] duration-300"
                            style={{
                              width: `${status.percentRemaining}%`,
                              backgroundColor: barColor,
                            }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                          <span>
                            {status.usedMinutes} min used · {status.effectiveRatePerMin.toFixed(2)} ETB/min
                            {bundle.startedAt > 0
                              ? ` · Started ${formatEthiopianShort(bundle.startedAt, uiLang === 'am' ? 'amharic' : 'english')} ${uiLang === 'am' ? 'ዓ.ም' : 'EC'}`
                              : ''}
                          </span>
                          <button
                            type="button"
                            onClick={() => resetStartToToday()}
                            className="text-[#FF6A00] font-semibold hover:underline flex items-center gap-1 whitespace-nowrap"
                          >
                            <RotateCcw size={11} />
                            Reset start to today
                          </button>
                        </div>
                      </div>
                    )}

                    {isEditing && (
                      <div
                        id={editorPanelId}
                        className="px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3"
                      >
                        <div className="rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] overflow-hidden">
                          <button
                            type="button"
                            aria-expanded={bundlePresetsOpenSlot === key}
                            onClick={() => {
                              triggerHaptic('tap');
                              setBundlePresetsOpenSlot((prev) => (prev === key ? null : key));
                            }}
                            className="w-full min-h-[38px] px-3 py-1.5 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                          >
                            <span className="text-[11px] font-semibold text-[#08246B] dark:text-white">
                              Quick Carrier Presets
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              <span>{bundlePresetsOpenSlot === key ? 'Hide' : 'Pick'}</span>
                              <ChevronDown
                                size={13}
                                className={`transition-transform duration-150 ${bundlePresetsOpenSlot === key ? 'rotate-180' : ''}`}
                              />
                            </span>
                          </button>

                          {bundlePresetsOpenSlot === key && (
                            <div className="p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2">
                              <div className="grid grid-cols-3 gap-1">
                                {(
                                  [
                                    { id: 'all' as const, label: t('usage.presetAll') },
                                    { id: 'ETC' as const, label: t('usage.presetEtc') },
                                    { id: 'SFC' as const, label: t('usage.presetSfc') },
                                  ]
                                ).map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => {
                                      triggerHaptic('tap');
                                      setPresetCarrierFilter(opt.id);
                                    }}
                                    className={`min-h-[32px] rounded-md text-[11px] font-semibold transition-colors ${
                                      presetCarrierFilter === opt.id
                                        ? 'bg-[#08246B] dark:bg-[#FF6A00] text-white'
                                        : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                              <div className="grid grid-cols-2 gap-1.5">
                                {VOICE_BUNDLE_PRESETS.filter(
                                  (preset) =>
                                    presetCarrierFilter === 'all' ||
                                    preset.carrier === presetCarrierFilter,
                                ).map((preset) => (
                                  <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => {
                                      const now = Date.now();
                                      updateSlot({
                                        enabled: true,
                                        name: preset.name,
                                        totalMinutes: preset.totalMinutes,
                                        priceEtb: preset.priceEtb,
                                        startedAt: now,
                                        expiresAt: now + preset.days * 86_400_000,
                                      });
                                      closeBundleEditor();
                                      showNotice(`${preset.name} activated on ${sim}.`);
                                    }}
                                    className="min-h-[40px] px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] text-[11px] font-medium text-[#08246B] dark:text-white hover:border-[#FF6A00] leading-snug break-words text-left transition-colors"
                                  >
                                    {preset.name} ({preset.priceEtb} ETB)
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <label className="col-span-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] space-y-1">
                            <span>Package name</span>
                            <input
                              type="text"
                              maxLength={60}
                              value={bundleDraft?.name ?? bundle.name}
                              onChange={(e) =>
                                setBundleDraft((prev) => ({
                                  name: e.target.value,
                                  totalMinutes: prev?.totalMinutes ?? String(bundle.totalMinutes),
                                  priceEtb: prev?.priceEtb ?? String(bundle.priceEtb),
                                }))
                              }
                              className="w-full min-h-[38px] rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                          </label>
                          <label className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] space-y-1">
                            <span>Minutes</span>
                            <input
                              type="number"
                              min={1}
                              max={100000}
                              value={bundleDraft?.totalMinutes ?? String(bundle.totalMinutes)}
                              onChange={(e) =>
                                setBundleDraft((prev) => ({
                                  name: prev?.name ?? bundle.name,
                                  totalMinutes: e.target.value,
                                  priceEtb: prev?.priceEtb ?? String(bundle.priceEtb),
                                }))
                              }
                              className="w-full min-h-[38px] rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                          </label>
                          <label className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] space-y-1">
                            <span>Budget / Price (ETB)</span>
                            <input
                              type="number"
                              min={0}
                              max={1000000}
                              step="0.5"
                              value={bundleDraft?.priceEtb ?? String(bundle.priceEtb)}
                              onChange={(e) =>
                                setBundleDraft((prev) => ({
                                  name: prev?.name ?? bundle.name,
                                  totalMinutes: prev?.totalMinutes ?? String(bundle.totalMinutes),
                                  priceEtb: e.target.value,
                                }))
                              }
                              className="w-full min-h-[38px] rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                          </label>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="grid grid-cols-3 gap-1 flex-1 min-w-[165px]">
                            {[1, 7, 30].map((days) => (
                              <button
                                key={days}
                                type="button"
                                onClick={() => resetStartToToday(days)}
                                className={`min-h-[36px] px-1.5 rounded-lg text-[10.5px] sm:text-[11px] font-semibold border whitespace-nowrap ${
                                  currentDays === days
                                    ? 'border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                                    : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                                }`}
                              >
                                {days}d reset
                              </button>
                            ))}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                triggerHaptic('tap');
                                closeBundleEditor();
                              }}
                              className="min-h-[36px] px-3 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                triggerHaptic('tap');
                                const now = Date.now();
                                const extra =
                                  !bundle.enabled && bundle.startedAt === 0
                                    ? {
                                        enabled: true,
                                        startedAt: now,
                                        expiresAt: now + currentDays * 86_400_000,
                                      }
                                    : !bundle.enabled
                                      ? { enabled: true }
                                      : undefined;
                                commitDraftPatch(extra);
                                closeBundleEditor();
                                showNotice(
                                  `${formatSimDisplay(sim, simLabels)} package & budget saved.`,
                                  'success',
                                );
                              }}
                              className="min-h-[36px] px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] active:scale-[0.97] text-white text-[11px] font-semibold whitespace-nowrap transition-colors"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {(prefixCarrierSplit.some((item) => item.outgoingCalls > 0) ||
              bundleSavingsAdvice.length > 0) && (
              <div
                ref={bundleInsightsRef}
                className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={openUsageSection === 'bundle_insights'}
                  aria-controls={bundleInsightsId}
                  onClick={() => {
                    triggerHaptic('tap');
                    setOpenUsageSection((prev) =>
                      prev === 'bundle_insights' ? null : 'bundle_insights',
                    );
                  }}
                  className="w-full min-h-[50px] px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-[#EEF2F6]/60 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#059669] dark:text-[#34D399] flex items-center justify-center shrink-0">
                      <TrendingDown size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#08246B] dark:text-white truncate">
                        {uiLang === 'am'
                          ? 'የ30 ቀን የጥሪ ክፍፍል እና የጥቅል ምክር'
                          : '30-Day Carrier Split & Savings Tips'}
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate tabular-nums">
                        {bundleSavingsAdvice[0]
                          ? `Save ~${formatEtb(bundleSavingsAdvice[0].estimatedSavingsEtb)}/mo with ${bundleSavingsAdvice[0].preset.name}`
                          : prefixCarrierSplit
                              .filter((item) => item.outgoingCalls > 0)
                              .map((item) => `${item.label} ${item.sharePercent}%`)
                              .join(' · ')}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${
                      openUsageSection === 'bundle_insights' ? 'rotate-180 text-[#FF6A00]' : ''
                    }`}
                  />
                </button>

                <div
                  id={bundleInsightsId}
                  data-open={openUsageSection === 'bundle_insights' ? 'true' : 'false'}
                  aria-hidden={openUsageSection !== 'bundle_insights'}
                  className="ca-accordion-grid"
                >
                  <div className="ca-accordion-inner">
                    <div className="p-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3">
                    {prefixCarrierSplit.some((item) => item.outgoingCalls > 0) && (
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                            {t('usage.prefixSplitTitle')}
                          </p>
                          <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Helps choose the right voice package
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {prefixCarrierSplit.map((item) => (
                            <div
                              key={item.carrier}
                              className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 space-y-0.5"
                            >
                              <div className="flex items-center justify-between gap-1 text-[11px]">
                                <span className="font-semibold text-[#08246B] dark:text-white">
                                  {item.label} ({item.prefixHint})
                                </span>
                                <span className="font-mono font-bold text-[#FF6A00] tabular-nums">
                                  {item.sharePercent}%
                                </span>
                              </div>
                              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                                {item.outgoingMinutes} min · {formatEtb(item.estimatedSpendEtb)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {bundleSavingsAdvice.length > 0 && (
                      <div className="rounded-xl border border-[#10B981]/35 bg-[#ECFDF5]/60 dark:bg-[#10B981]/10 p-3 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <TrendingDown size={14} className="text-[#059669] dark:text-[#34D399] shrink-0" />
                            <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                              {uiLang === 'am'
                                ? 'የጥቅል ቁጠባ ምክር (ያለፉት 30 ቀናት)'
                                : 'Airtime Savings Advisor (Last 30 Days)'}
                            </p>
                          </div>
                        </div>

                        <div className="divide-y divide-[#10B981]/20">
                          {bundleSavingsAdvice.map((rec) => (
                            <div
                              key={`${rec.carrier}-${rec.preset.id}`}
                              className="py-2 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <p className="text-xs font-semibold text-[#08246B] dark:text-white tabular-nums">
                                  {rec.preset.name} · Save ~{formatEtb(rec.estimatedSavingsEtb)}/mo
                                </p>
                                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                                  {rec.carrierLabel}: {rec.monthlyMinutes} min/mo · Pay-as-you-go ~{formatEtb(rec.payAsYouGoEtb)} vs bundle ~{formatEtb(rec.projectedBundleEtb)}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  triggerHaptic('tap');
                                  const now = Date.now();
                                  setVoiceBundles({
                                    ...voiceBundles,
                                    [rec.targetSlotKey]: {
                                      enabled: true,
                                      name: rec.preset.name,
                                      totalMinutes: rec.preset.totalMinutes,
                                      priceEtb: rec.preset.priceEtb,
                                      startedAt: now,
                                      expiresAt: now + rec.preset.days * 86_400_000,
                                    },
                                  });
                                  showNotice(
                                    `Tracking ${rec.preset.name} on ${formatSimDisplay(rec.targetSlotKey === 'sim1' ? 'SIM 1' : 'SIM 2', simLabels)}.`,
                                    'success',
                                  );
                                }}
                                className="min-h-[36px] px-3 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                              >
                                Track {rec.preset.priceEtb} ETB package
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeCategory === 'contacts' && (
          <SavedContactsSection onSelectContact={onSelectContact} />
        )}

        {activeCategory === 'tools' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#DC2626] dark:text-[#F87171] flex items-center justify-center shrink-0">
                  <ShieldAlert size={18} />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                    Emergency Hotlines
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                    991 Police · 939 Fire · 907 Red Cross
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openUssd('emergency')}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShieldAlert size={14} />
                Emergency
              </button>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Hash size={18} />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                    Carrier USSD Codes
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                    *804# ETC · *704# SFC · Balance &amp; packages
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openUssd('all')}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                <Hash size={14} />
                USSD Codes
              </button>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EEF2F6] dark:bg-[#2563EB]/15 text-[#08246B] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                  <Car size={18} />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                    Ride &amp; Delivery
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                    Ride 8294 · Yango 8610 · Food &amp; Package
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRideDeliveryOpen(true)}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#08246B] hover:bg-[#0D308C] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                <Car size={14} />
                Ride &amp; Delivery
              </button>
            </div>
          </div>
        )}
      </CategoryPanel>

      <CarrierUssdModal
        open={ussdOpen}
        onClose={() => setUssdOpen(false)}
        initialCategory={ussdInitialCategory}
      />
      <RideDeliveryModal
        open={rideDeliveryOpen}
        onClose={() => setRideDeliveryOpen(false)}
      />
    </div>
  );
}, areActiveTabPropsEqual);
