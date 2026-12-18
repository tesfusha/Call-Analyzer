import { useMemo, useRef, useState } from 'react';
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  Layers,
  ListFilter,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Search,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { CompactSegmentedPills } from '@/src/components/CompactSegmentedPills';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';
import { SingleOpenAccordionGroup } from '@/src/components/SingleOpenAccordionGroup';
import { formatCompactCount } from '@/src/lib/format';
import { triggerHaptic } from '@/src/lib/haptics';
import { useOutsideCollapse } from '@/src/lib/useOutsideCollapse';

export type CallsHeaderLayoutOptionId = 'opt1' | 'opt2' | 'opt3' | 'opt4';

type ViewFilterKey = 'all' | 'missed' | 'incoming' | 'outgoing' | 'unreturned';
type DirFilterKey = 'all' | 'incoming' | 'outgoing' | 'missed';
type SimFilterKey = 'all' | 'SIM 1' | 'SIM 2';
type SortFilterKey = 'newest' | 'longest';

const STORAGE_KEY = 'ca_admin_calls_header_winner_v1';

const VIEW_OPTIONS: ReadonlyArray<{ key: ViewFilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'missed', label: 'Missed' },
  { key: 'incoming', label: 'Incoming' },
  { key: 'outgoing', label: 'Outgoing' },
  { key: 'unreturned', label: 'Unreturned' },
];

const LAYOUT_META: ReadonlyArray<{
  id: CallsHeaderLayoutOptionId;
  shortTitle: string;
  title: string;
  badge: string;
  summary: string;
  note: string;
}> = [
  {
    id: 'opt1',
    shortTitle: 'Option 1 · Single Unified Action Bar',
    title: 'Option 1: Single Unified Action Bar',
    badge: 'Recommended',
    summary: 'One h-10 row · Dropdown pill + 3 uniform h-9 icon buttons',
    note: 'Removes duplicate "All Calls History" row and date subtitle. Cleanest single-bar mobile layout.',
  },
  {
    id: 'opt2',
    shortTitle: 'Option 2 · Title Bar + Embedded Search',
    title: 'Option 2: Title Bar + Embedded Search Input',
    badge: 'Fast Search',
    summary: 'Dropdown + Filter/Import top row · Built-in h-9 search input below',
    note: 'Always-ready search input with built-in clear (×) button and active filter badge inside the right edge.',
  },
  {
    id: 'opt3',
    shortTitle: 'Option 3 · Header + One-Tap Filter Strip',
    title: 'Option 3: Compact Header + Instant One-Tap Filter Strip',
    badge: 'Zero-Tap Filters',
    summary: 'Calls · Count + icon row · Scrollable All | In | Out | Missed | SIM1 | SIM2',
    note: 'Common direction and SIM filters sit right below the title bar for instant one-tap switching.',
  },
  {
    id: 'opt4',
    shortTitle: 'Option 4 · Unified Card-Header Strip',
    title: 'Option 4: Unified Card-Header Strip',
    badge: 'Card Cap',
    summary: 'Sleek card cap · All Calls + orange count pill + inline Search/Filter/Import',
    note: 'Frames header controls directly onto the top of the call list card on one crisp baseline.',
  },
];

const SAMPLE_PREVIEW_CALLS: ReadonlyArray<{
  id: string;
  name: string;
  number: string;
  direction: 'incoming' | 'outgoing' | 'missed';
  sim: 'SIM 1' | 'SIM 2';
  time: string;
  duration: string;
}> = [
  {
    id: 'sample-1',
    name: 'Selam Tesfaye',
    number: '+251 911 234 567',
    direction: 'incoming',
    sim: 'SIM 1',
    time: '10:42 AM',
    duration: '4m 18s',
  },
  {
    id: 'sample-2',
    name: 'Dawit Mekonnen',
    number: '+251 711 890 123',
    direction: 'missed',
    sim: 'SIM 2',
    time: '09:15 AM',
    duration: 'Missed',
  },
  {
    id: 'sample-3',
    name: 'Hanna Girma',
    number: '+251 922 456 789',
    direction: 'outgoing',
    sim: 'SIM 1',
    time: 'Yesterday',
    duration: '12m 05s',
  },
];

function loadSavedWinner(): CallsHeaderLayoutOptionId | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === 'opt1' || raw === 'opt2' || raw === 'opt3' || raw === 'opt4') {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function saveWinner(id: CallsHeaderLayoutOptionId) {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // ignore storage errors
  }
}

function ViewDropdownPill({
  label,
  value,
  onChange,
}: {
  label: string;
  value: ViewFilterKey;
  onChange: (next: ViewFilterKey) => void;
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useOutsideCollapse(dropdownRef, open, () => setOpen(false));

  return (
    <div ref={dropdownRef} className="relative min-w-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          triggerHaptic('tap');
          setOpen((prev) => !prev);
        }}
        className={`h-9 px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 max-w-full whitespace-nowrap transition-colors ${
          open
            ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
            : 'bg-[#EEF2F6]/80 dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
        }`}
      >
        <span className="truncate tabular-nums">{label}</span>
        <ChevronDown
          size={13}
          className={`shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#FF6A00]' : 'text-[#8A93A0]'
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          data-ca-portal-menu="true"
          className="absolute left-0 top-full mt-1.5 z-30 min-w-[160px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-lg p-1 space-y-0.5"
        >
          {VIEW_OPTIONS.map((opt) => {
            const active = opt.key === value;
            return (
              <button
                key={opt.key}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  triggerHaptic('tap');
                  onChange(opt.key);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 text-left transition-colors ${
                  active
                    ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                    : 'text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                }`}
              >
                <span>{opt.label}</span>
                {active && <Check size={13} className="text-[#FF6A00] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SampleCallRows({
  query,
  dirFilter,
  simFilter,
  attachedToCard = false,
}: {
  query: string;
  dirFilter: DirFilterKey;
  simFilter: SimFilterKey;
  attachedToCard?: boolean;
}) {
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_PREVIEW_CALLS.filter((row) => {
      if (dirFilter !== 'all' && row.direction !== dirFilter) return false;
      if (simFilter !== 'all' && row.sim !== simFilter) return false;
      if (q && !row.name.toLowerCase().includes(q) && !row.number.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [query, dirFilter, simFilter]);

  return (
    <div
      className={
        attachedToCard
          ? 'divide-y divide-[#DDE4EA]/70 dark:divide-[var(--dark-border)]/70 px-3 py-1'
          : 'rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)]/80 divide-y divide-[#DDE4EA]/60 dark:divide-[var(--dark-border)]/60 px-3 py-0.5'
      }
    >
      {filtered.length === 0 ? (
        <p className="py-3 text-center text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
          No sample calls match this preview filter.
        </p>
      ) : (
        filtered.map((row) => {
          const Icon =
            row.direction === 'missed'
              ? PhoneMissed
              : row.direction === 'outgoing'
                ? PhoneOutgoing
                : PhoneIncoming;
          const iconTone =
            row.direction === 'missed'
              ? 'text-[#E11D48] bg-[#FFE4E6] dark:bg-[#E11D48]/15'
              : row.direction === 'outgoing'
                ? 'text-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15'
                : 'text-[#10B981] bg-[#ECFDF5] dark:bg-[#10B981]/15';
          return (
            <div key={row.id} className="py-2 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${iconTone}`}>
                  <Icon size={13} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#08246B] dark:text-white truncate">
                    {row.name}
                  </p>
                  <p className="text-[10.5px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)] truncate">
                    {row.number} · {row.sim}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[11px] font-mono font-semibold tabular-nums text-[#08246B] dark:text-white">
                  {row.duration}
                </p>
                <p className="text-[10px] tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                  {row.time}
                </p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

function InteractiveHeaderPreview({
  optionId,
  callCount,
  onImportTap,
}: {
  optionId: CallsHeaderLayoutOptionId;
  callCount: number;
  onImportTap: (optionLabel: string) => void;
}) {
  const [viewFilter, setViewFilter] = useState<ViewFilterKey>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [dirFilter, setDirFilter] = useState<DirFilterKey>('all');
  const [simFilter, setSimFilter] = useState<SimFilterKey>('all');
  const [sortBy, setSortBy] = useState<SortFilterKey>('newest');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeFilterCount =
    (dirFilter !== 'all' ? 1 : 0) +
    (simFilter !== 'all' ? 1 : 0) +
    (sortBy !== 'newest' ? 1 : 0);

  const viewLabel =
    VIEW_OPTIONS.find((opt) => opt.key === viewFilter)?.label ?? 'All';

  const compactSummaryParts = [
    dirFilter === 'all'
      ? 'All'
      : dirFilter === 'incoming'
        ? 'In'
        : dirFilter === 'outgoing'
          ? 'Out'
          : 'Missed',
    ...(simFilter !== 'all' ? [simFilter.replace(' ', '')] : []),
    sortBy === 'longest' ? 'Longest' : 'Newest',
  ];
  const filterBadgeText = compactSummaryParts.join(' · ');

  const resetFilters = () => {
    triggerHaptic('tap');
    setDirFilter('all');
    setSimFilter('all');
    setSortBy('newest');
    setQuery('');
  };

  const toggleSearch = () => {
    triggerHaptic('tap');
    setSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => searchInputRef.current?.focus(), 60);
      }
      return next;
    });
  };

  const toggleFilters = () => {
    triggerHaptic('tap');
    setFiltersOpen((prev) => !prev);
  };

  const filterDrawerBody = (
    <div className="rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-0.5">
      <InlineSettingRow label="Type" icon={Phone}>
        <CompactSegmentedPills<DirFilterKey>
          ariaLabel="Preview call type filter"
          value={dirFilter}
          onChange={setDirFilter}
          options={[
            { value: 'all', label: 'All' },
            { value: 'incoming', label: 'In' },
            { value: 'outgoing', label: 'Out' },
            { value: 'missed', label: 'Missed' },
          ]}
        />
      </InlineSettingRow>
      <InlineSettingRow label="SIM" icon={Layers}>
        <CompactSegmentedPills<SimFilterKey>
          ariaLabel="Preview SIM filter"
          value={simFilter}
          onChange={setSimFilter}
          options={[
            { value: 'all', label: 'All' },
            { value: 'SIM 1', label: 'SIM1' },
            { value: 'SIM 2', label: 'SIM2' },
          ]}
        />
      </InlineSettingRow>
      <InlineSettingRow label="Sort" icon={ArrowUpDown} noBorder>
        <CompactSegmentedPills<SortFilterKey>
          ariaLabel="Preview sort order"
          value={sortBy}
          onChange={setSortBy}
          options={[
            { value: 'newest', label: 'Newest' },
            { value: 'longest', label: 'Longest' },
          ]}
        />
      </InlineSettingRow>
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between py-1.5 border-t border-[#DDE4EA]/60 dark:border-[var(--dark-border)]/70">
          <span className="text-[10.5px] font-mono tabular-nums text-[#8A93A0]">
            {filterBadgeText}
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="text-[11px] font-semibold text-[#FF6A00] hover:underline"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );

  const inlineSearchDrawer = (
    <div
      data-open={searchOpen || query.length > 0 ? 'true' : 'false'}
      aria-hidden={!(searchOpen || query.length > 0)}
      className="ca-accordion-grid"
    >
      <div className="ca-accordion-inner">
        <div className="pt-2 flex items-center gap-1.5">
          <div className="relative flex-1 min-w-0">
            <Search
              size={14}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#FF6A00] pointer-events-none"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, number, or tag..."
              className="w-full h-9 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#FF6A00]/60 pl-8 pr-8 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear preview search"
                onClick={() => setQuery('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
              >
                <X size={13} />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSearchOpen(false);
            }}
            className="h-9 px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );

  if (optionId === 'opt1') {
    return (
      <div className="space-y-2.5">
        {/* Option 1: Single h-10 Unified Action Bar */}
        <div className="h-10 flex items-center justify-between gap-2">
          <ViewDropdownPill
            label={`Calls · ${viewLabel} (${callCount})`}
            value={viewFilter}
            onChange={(next) => {
              setViewFilter(next);
              if (next === 'incoming' || next === 'outgoing' || next === 'missed' || next === 'all') {
                setDirFilter(next);
              }
            }}
          />

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-label="Toggle inline search"
              aria-expanded={searchOpen || query.length > 0}
              onClick={toggleSearch}
              className={`h-9 w-9 rounded-xl border flex items-center justify-center transition-colors ${
                searchOpen || query.length > 0
                  ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                  : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
              }`}
            >
              <Search size={14} />
            </button>

            <button
              type="button"
              aria-expanded={filtersOpen}
              onClick={toggleFilters}
              className={`h-9 px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                filtersOpen || activeFilterCount > 0
                  ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                  : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
              }`}
            >
              <ListFilter size={13} className="shrink-0" />
              <span>Filter</span>
              {activeFilterCount > 0 && (
                <span className="min-w-[16px] h-[16px] px-1 rounded-full bg-[#FF6A00] text-white text-[10px] font-mono font-bold tabular-nums flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDown
                size={12}
                className={`shrink-0 transition-transform duration-200 ${
                  filtersOpen ? 'rotate-180 text-[#FF6A00]' : 'opacity-70'
                }`}
              />
            </button>

            <button
              type="button"
              aria-label="Import calls"
              onClick={() => onImportTap('Option 1')}
              className="h-9 w-9 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60 flex items-center justify-center transition-colors"
            >
              <Upload size={14} />
            </button>
          </div>
        </div>

        {inlineSearchDrawer}

        <div
          data-open={filtersOpen ? 'true' : 'false'}
          aria-hidden={!filtersOpen}
          className="ca-accordion-grid"
        >
          <div className="ca-accordion-inner">
            <div className="pt-1">{filterDrawerBody}</div>
          </div>
        </div>

        <SampleCallRows query={query} dirFilter={dirFilter} simFilter={simFilter} />
      </div>
    );
  }

  if (optionId === 'opt2') {
    return (
      <div className="space-y-2.5">
        {/* Option 2: Top Title Bar + Embedded Search Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <ViewDropdownPill
              label={`${viewLabel === 'All' ? 'All Calls' : viewLabel} (${callCount})`}
              value={viewFilter}
              onChange={(next) => {
                setViewFilter(next);
                if (next === 'incoming' || next === 'outgoing' || next === 'missed' || next === 'all') {
                  setDirFilter(next);
                }
              }}
            />

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-expanded={filtersOpen}
                onClick={toggleFilters}
                className={`h-9 px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                  filtersOpen || activeFilterCount > 0
                    ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                    : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
                }`}
              >
                <ListFilter size={13} className="shrink-0" />
                <span>Filter</span>
                {activeFilterCount > 0 && (
                  <span className="min-w-[16px] h-[16px] px-1 rounded-full bg-[#FF6A00] text-white text-[10px] font-mono font-bold tabular-nums flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onImportTap('Option 2')}
                className="h-9 px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]/60 inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <Upload size={13} className="shrink-0" />
                <span>Import</span>
              </button>
            </div>
          </div>

          {/* Embedded h-9 search input with built-in clear (×) & active filter badge */}
          <div className="relative flex items-center h-9 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] focus-within:border-[#FF6A00] px-2.5 gap-1.5 transition-colors">
            <Search size={14} className="text-[#8A93A0] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search calls, contacts, or tags..."
              className="flex-1 min-w-0 bg-transparent text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  triggerHaptic('tap');
                  setQuery('');
                }}
                className="w-5 h-5 rounded-md flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white shrink-0"
              >
                <X size={13} />
              </button>
            )}
            <button
              type="button"
              onClick={toggleFilters}
              className={`h-6 px-2 rounded-lg text-[10px] font-mono font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeFilterCount > 0
                  ? 'bg-[#FF6A00] text-white'
                  : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
              }`}
            >
              {filterBadgeText}
            </button>
          </div>
        </div>

        <div
          data-open={filtersOpen ? 'true' : 'false'}
          aria-hidden={!filtersOpen}
          className="ca-accordion-grid"
        >
          <div className="ca-accordion-inner">
            <div className="pt-0.5">{filterDrawerBody}</div>
          </div>
        </div>

        <SampleCallRows query={query} dirFilter={dirFilter} simFilter={simFilter} />
      </div>
    );
  }

  if (optionId === 'opt3') {
    const quickPills: ReadonlyArray<{
      id: string;
      label: string;
      active: boolean;
      onTap: () => void;
    }> = [
      {
        id: 'all',
        label: 'All',
        active: dirFilter === 'all' && simFilter === 'all',
        onTap: () => {
          setDirFilter('all');
          setSimFilter('all');
        },
      },
      {
        id: 'in',
        label: 'In',
        active: dirFilter === 'incoming',
        onTap: () => setDirFilter((prev) => (prev === 'incoming' ? 'all' : 'incoming')),
      },
      {
        id: 'out',
        label: 'Out',
        active: dirFilter === 'outgoing',
        onTap: () => setDirFilter((prev) => (prev === 'outgoing' ? 'all' : 'outgoing')),
      },
      {
        id: 'missed',
        label: 'Missed',
        active: dirFilter === 'missed',
        onTap: () => setDirFilter((prev) => (prev === 'missed' ? 'all' : 'missed')),
      },
      {
        id: 'sim1',
        label: 'SIM1',
        active: simFilter === 'SIM 1',
        onTap: () => setSimFilter((prev) => (prev === 'SIM 1' ? 'all' : 'SIM 1')),
      },
      {
        id: 'sim2',
        label: 'SIM2',
        active: simFilter === 'SIM 2',
        onTap: () => setSimFilter((prev) => (prev === 'SIM 2' ? 'all' : 'SIM 2')),
      },
    ];

    return (
      <div className="space-y-2.5">
        {/* Option 3: Compact Header + Instant One-Tap Filter Strip */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-sm font-bold text-[#08246B] dark:text-white tracking-tight">
                Calls
              </span>
              <span className="text-xs text-[#8A93A0]">·</span>
              <span className="text-xs font-mono font-semibold tabular-nums text-[#FF6A00]">
                {callCount}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Toggle search"
                aria-expanded={searchOpen || query.length > 0}
                onClick={toggleSearch}
                className={`h-9 w-9 rounded-xl border flex items-center justify-center transition-colors ${
                  searchOpen || query.length > 0
                    ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                    : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
                }`}
              >
                <Search size={14} />
              </button>

              <button
                type="button"
                aria-expanded={filtersOpen}
                onClick={toggleFilters}
                className={`h-9 px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                  filtersOpen || sortBy !== 'newest'
                    ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                    : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
                }`}
              >
                <ListFilter size={13} className="shrink-0" />
                <span>More Filters</span>
                <ChevronDown
                  size={12}
                  className={`shrink-0 transition-transform duration-200 ${
                    filtersOpen ? 'rotate-180 text-[#FF6A00]' : 'opacity-70'
                  }`}
                />
              </button>

              <button
                type="button"
                aria-label="Import calls"
                onClick={() => onImportTap('Option 3')}
                className="h-9 w-9 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60 flex items-center justify-center transition-colors"
              >
                <Upload size={14} />
              </button>
            </div>
          </div>

          {/* Instant One-Tap Scrollable Quick-Filter Strip */}
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-[#EEF2F6]/90 dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-x-auto no-scrollbar">
            {quickPills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                aria-pressed={pill.active}
                onClick={() => {
                  triggerHaptic('tap');
                  pill.onTap();
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  pill.active
                    ? 'bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {inlineSearchDrawer}

        <div
          data-open={filtersOpen ? 'true' : 'false'}
          aria-hidden={!filtersOpen}
          className="ca-accordion-grid"
        >
          <div className="ca-accordion-inner">
            <div className="pt-0.5">{filterDrawerBody}</div>
          </div>
        </div>

        <SampleCallRows query={query} dirFilter={dirFilter} simFilter={simFilter} />
      </div>
    );
  }

  // Option 4: Unified Card-Header Strip
  return (
    <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
      {/* Sleek Card Cap */}
      <div className="rounded-t-2xl bg-[#F8FAFC] dark:bg-[var(--dark-surface)] border-b border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-xs sm:text-sm font-bold text-[#08246B] dark:text-white whitespace-nowrap">
              All Calls
            </span>
            <span
              title={callCount.toLocaleString()}
              className="px-2 py-0.5 rounded-full bg-[#FF6A00] text-white text-[11px] font-mono font-bold tabular-nums shrink-0"
            >
              {formatCompactCount(callCount)}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              aria-expanded={searchOpen || query.length > 0}
              onClick={toggleSearch}
              className={`h-8 px-2 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                searchOpen || query.length > 0
                  ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                  : 'bg-white dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
              }`}
            >
              <Search size={12} className="shrink-0" />
              <span>Search</span>
            </button>

            <button
              type="button"
              aria-expanded={filtersOpen}
              onClick={toggleFilters}
              className={`h-8 px-2 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                filtersOpen || activeFilterCount > 0
                  ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                  : 'bg-white dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60'
              }`}
            >
              <ListFilter size={12} className="shrink-0" />
              <span>Filter</span>
              {activeFilterCount > 0 && (
                <span className="min-w-[15px] h-[15px] px-1 rounded-full bg-[#FF6A00] text-white text-[9.5px] font-mono font-bold tabular-nums flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onImportTap('Option 4')}
              className="h-8 px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]/60 inline-flex items-center gap-1 whitespace-nowrap transition-colors"
            >
              <Upload size={12} className="shrink-0" />
              <span>Import</span>
            </button>
          </div>
        </div>

        {inlineSearchDrawer}

        <div
          data-open={filtersOpen ? 'true' : 'false'}
          aria-hidden={!filtersOpen}
          className="ca-accordion-grid"
        >
          <div className="ca-accordion-inner">
            <div className="pt-2">{filterDrawerBody}</div>
          </div>
        </div>
      </div>

      <SampleCallRows
        query={query}
        dirFilter={dirFilter}
        simFilter={simFilter}
        attachedToCard
      />
    </div>
  );
}

export function AdminCallsHeaderLab({
  liveCallCount,
  onPreviewNotice,
}: {
  liveCallCount: number;
  onPreviewNotice: (msg: string) => void;
}) {
  const displayCount = liveCallCount > 0 ? liveCallCount : 2204;
  const [winnerId, setWinnerId] = useState<CallsHeaderLayoutOptionId | null>(() =>
    loadSavedWinner(),
  );

  const winnerMeta = LAYOUT_META.find((item) => item.id === winnerId) ?? null;

  const handleSelectWinner = (id: CallsHeaderLayoutOptionId, title: string) => {
    triggerHaptic('success');
    setWinnerId(id);
    saveWinner(id);
    onPreviewNotice(`Marked "${title}" as your favorite Calls header layout.`);
  };

  return (
    <div className="space-y-3">
      {/* Favorite selection status strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EEF2F6]/80 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles size={13} className="text-[#FF6A00] shrink-0" />
          <span className="text-[11.5px] font-medium text-[#08246B] dark:text-white truncate">
            {winnerMeta ? (
              <>
                Favorite: <strong className="text-[#FF6A00]">{winnerMeta.shortTitle}</strong>
              </>
            ) : (
              'Test all 4 headers below · Live Calls page is untouched'
            )}
          </span>
        </div>
        <span className="text-[10.5px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0">
          {displayCount.toLocaleString()} calls
        </span>
      </div>

      {/* Single-open accordion with Option 1 expanded by default & tap-outside-to-collapse */}
      <SingleOpenAccordionGroup
        defaultOpenId="opt1"
        items={LAYOUT_META.map((opt) => {
          const isWinner = winnerId === opt.id;
          return {
            id: opt.id,
            title: `${opt.title}${isWinner ? ' ★' : ''}`,
            summary: `${isWinner ? 'Selected Winner · ' : `${opt.badge} · `}${opt.summary}`,
            icon: opt.id === 'opt1' ? Sparkles : ListFilter,
            contentClassName: 'px-3 sm:px-4 pb-3.5 pt-3 space-y-3',
            content: () => (
              <>
                {/* Mobile-authentic interactive preview surface */}
                <div className="rounded-xl bg-[#EEF2F6]/80 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA]/90 dark:border-[var(--dark-border)] p-2.5 sm:p-3">
                  <InteractiveHeaderPreview
                    optionId={opt.id}
                    callCount={displayCount}
                    onImportTap={(label) => {
                      triggerHaptic('tap');
                      onPreviewNotice(`${label}: Import action tapped (preview only).`);
                    }}
                  />
                </div>

                {/* Footnote + Favorite Selector CTA */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug flex-1 min-w-[180px]">
                    {opt.note}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectWinner(opt.id, opt.title)}
                    className={`h-9 px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                      isWinner
                        ? 'bg-[#10B981] text-white shadow-sm'
                        : 'bg-[#FF6A00] hover:bg-[#E65F00] text-white shadow-sm'
                    }`}
                  >
                    <Check size={13} className="shrink-0" />
                    <span>{isWinner ? 'Selected Winner' : 'Use This Layout'}</span>
                  </button>
                </div>
              </>
            ),
          };
        })}
      />
    </div>
  );
}
