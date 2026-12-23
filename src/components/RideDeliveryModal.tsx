import { serviceMatches } from '@/src/lib/serviceSearch';
import { Bike } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Car, Copy, Info, Layers, Package, Phone, UtensilsCrossed, X } from 'lucide-react';
import { CategoryPanel, CategoryTabs, type CategoryItem } from '@/src/components/CategoryTabs';
import {
  ETHIOPIAN_RIDE_SHORT_CALLS,
  RIDE_DELIVERY_CATEGORIES,
  toDialableUssdHref,
  type RideDeliveryCategory,
} from '@/src/lib/ethiopia';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';


import { useNotice, useI18n } from '@/src/store/callsSlices';
export type RideDeliveryFilter = 'all' | RideDeliveryCategory;

const FILTER_META: Record<RideDeliveryFilter, { title: string; description: string }> = {
  all: {
    title: 'All Ride & Delivery Services',
    description: 'Tap Call to dial, or tap the info icon for details',
  },
  ride: {
    title: 'Ride & Taxi Short Codes',
    description: '24/7 taxi dispatch & airport ride numbers',
  },
  food: {
    title: 'Food Delivery Hotlines',
    description: 'Restaurant, grocery & pharmacy delivery lines',
  },
  motors: {
    title: 'Motors',
    description: 'Motorbike taxis, couriers and electric motorcycles',
  },
  courier: {
    title: 'Package & Express Delivery',
    description: 'Addis & nationwide parcel delivery numbers',
  },
};

function RideDeliveryIcon({ category }: { category: RideDeliveryCategory }) {
  if (category === 'motors') return <Bike size={16} />;
  if (category === 'food') return <UtensilsCrossed size={15} />;
  if (category === 'courier') return <Package size={15} />;
  return <Car size={15} />;
}

function rideCategoryIconTone(category: RideDeliveryCategory): string {
  if (category === 'food') return 'bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]';
  if (category === 'courier') return 'bg-[#2563EB]/12 text-[#2563EB] dark:text-[#60A5FA]';
  return 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]';
}

export function RideDeliveryModal({
  open,
  onClose,
  initialFilter = 'ride',
}: {
  open: boolean;
  onClose: () => void;
  initialFilter?: RideDeliveryFilter;
}) {
  const { showNotice } = useNotice();
  const { uiLang } = useI18n();
  const am = uiLang === 'am';
  useLockBodyScroll(open);
  useBackHandler({
    id: 'ride-delivery-modal',
    active: open,
    priority: 56,
    onBack: onClose,
  });
  const prefersReducedMotion = useReducedMotion();
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<RideDeliveryFilter>(initialFilter);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) {
      setActiveFilter(initialFilter);
      setExpandedId(null);
      setQuery('');
    }
  }, [open, initialFilter]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [activeFilter, query, open]);

  const categories: Array<CategoryItem<RideDeliveryFilter>> = [
    { key: 'all', label: 'All', icon: Layers, count: ETHIOPIAN_RIDE_SHORT_CALLS.length },
    {
      key: 'ride',
      label: 'Ride',
      icon: Car,
      count: ETHIOPIAN_RIDE_SHORT_CALLS.filter((i) => i.category === 'ride').length,
    },
    { key: 'motors', label: 'Motors', icon: Bike, count: ETHIOPIAN_RIDE_SHORT_CALLS.filter(i => i.category === 'motors').length },
    {
      key: 'food',
      label: 'Food',
      icon: UtensilsCrossed,
      count: ETHIOPIAN_RIDE_SHORT_CALLS.filter((i) => i.category === 'food').length,
    },
    {
      key: 'courier',
      label: 'Package',
      icon: Package,
      count: ETHIOPIAN_RIDE_SHORT_CALLS.filter((i) => i.category === 'courier').length,
    },
  ];

  const copyNumber = async (num: string, label: string) => {
    try {
      await navigator.clipboard.writeText(num);
      showNotice(`Copied ${label} (${num}).`);
    } catch {
      showNotice(`Number: ${num}`);
    }
  };

  const activeMeta = FILTER_META[activeFilter];
  const results = ETHIOPIAN_RIDE_SHORT_CALLS.filter(item =>
    (activeFilter === 'all' || item.category === activeFilter) &&
    serviceMatches(query, item.label, item.amharicLabel, item.number, item.alternateCode,
      item.email, item.description, item.serviceLabel, item.hours, item.category, ...item.directPhones));
  const visibleGroups = RIDE_DELIVERY_CATEGORIES.filter(group =>
    results.some(item => item.category === group.key));

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="ride-delivery-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.08 : 0.12 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="ride-delivery-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[84dvh] sm:h-[620px] max-h-[90dvh] overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Ethiopian Ride and Delivery Directory"
          >
            {/* Pinned Header + Top Options (All / Ride / Food / Package) */}
          <div className="shrink-0 px-4 pt-4 pb-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Car size={18} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold text-[#08246B] dark:text-white leading-snug">
                {am ? 'ትራንስፖርት እና ዴሊቨሪ' : 'Rides, Motors & Delivery'}
                    </h2>
                    <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                      {activeMeta.description}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Ride and Delivery"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

            <input type="search" value={query} onChange={e => {setQuery(e.target.value);setExpandedId(null);}}
              placeholder={am ? 'ስም ወይም ስልክ ይፈልጉ' : 'Search by name or number'}
              aria-label="Search transport services" className="min-h-11 px-3 w-full rounded-xl bg-slate-100 dark:bg-white/10 text-sm" />
            <CategoryTabs items={categories.map(item => ({ key: item.key, label: am ? ({
              all: 'ሁሉም', ride: 'ታክሲ', motors: 'ሞተር', food: 'ምግብ', courier: 'ዕቃ'
            })[item.key] : item.label }))}
              activeKey={activeFilter}
              onChange={key => {setActiveFilter(key); setExpandedId(null); setQuery('');}}
              ariaLabel="Ride and delivery categories" variant="inset" />
            </div>

            {/* Dedicated Scrollable Body */}
            <div
              ref={bodyScrollRef}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 pb-[calc(1.5rem+var(--ca-inset-bottom))] sm:pb-5"
            >
              <CategoryPanel activeKey={activeFilter} label={activeMeta.title} transitionStyle="fade">
                <div className="space-y-3.5">
                {!results.length && <p role="status" className="text-sm">{am ? 'ምንም አልተገኘም' : 'No matches here. Try All or check the number.'}</p>}
                {visibleGroups.map((group) => {
                  const groupItems = results.filter(item => item.category === group.key);
                    return (
                      <div key={group.key} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 px-0.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            {group.label}
                          </span>
                          <span className="text-[11px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                            {groupItems.length}
                          </span>
                        </div>
                        <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)] overflow-hidden">
                          {groupItems.map((entry) => {
                            const isExpanded = expandedId === entry.id;
                      const extraDirectPhones = [...(entry.alternateCode ? [entry.alternateCode] : []), ...entry.directPhones].filter(n => n !== entry.number);
                            return (
                              <div key={entry.id} className="px-3.5 py-2.5">
                                <div className="flex items-center justify-between gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setExpandedId((prev) => (prev === entry.id ? null : entry.id))
                                    }
                                    aria-expanded={isExpanded}
                                    className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                                  >
                                    <div
                                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${rideCategoryIconTone(entry.category)}`}
                                    >
                                      <RideDeliveryIcon category={entry.category} />
                                    </div>
                                    <div className="min-w-0">
                                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                        <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                                          {entry.label}
                                        </span>
                                        <span className="text-xs font-mono font-bold tabular-nums text-[#FF6A00]">
                                          {entry.number}
                                        </span>
                                      </div>
                                      <p className="text-[11px] text-[#6B7280] dark:text-[var(--dark-text-muted)] leading-snug break-words">
                                        {entry.serviceLabel ?? entry.hours}
                                        {entry.category !== 'motors' && !entry.supportsPhoneOrder ? ' · Support line' : ''}
                                      </p>
                                    </div>
                                  </button>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedId((prev) =>
                                          prev === entry.id ? null : entry.id,
                                        )
                                      }
                                      aria-expanded={isExpanded}
                                      aria-label={`Details for ${entry.label}`}
                                      className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border transition-colors ${
                                        isExpanded
                                          ? 'border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                                          : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                                      }`}
                                    >
                                      <Info size={14} />
                                    </button>
                                    <a
                                      href={toDialableUssdHref(entry.number)}
                                      onClick={() =>
                                        showNotice(`Opening dialer for ${entry.label} (${entry.number})...`)
                                      }
                                      className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
                                    >
                                      <Phone size={13} />
                                      Call
                                    </a>
                                  </div>
                                </div>

                                {isExpanded && (
                                  <div className="mt-2.5 ml-[42px] pl-3 border-l-2 border-[#FF6A00]/35 space-y-2 text-[11px]">
                                    <div className="space-y-0.5">
                                      <p className="font-medium text-[#08246B] dark:text-white">
                                        {entry.amharicLabel} · {entry.coverage}
                                      </p>
                                      <p className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                                        {entry.description}
                                      </p>
                                {entry.email && <a className="block underline break-all py-2 text-sm" href={`mailto:${entry.email}`}>{entry.email}</a>}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => void copyNumber(entry.number, entry.label)}
                                        className="inline-flex min-h-11 items-center gap-1 px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-medium text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                                      >
                                        <Copy size={11} />
                                        Copy {entry.number}
                                      </button>
                                      {extraDirectPhones.map((phone) => (
                                        <a
                                          key={phone}
                                          href={toDialableUssdHref(phone)}
                                          onClick={() =>
                                            showNotice(`Opening dialer for ${entry.label} (${phone})...`)
                                          }
                                          className="inline-flex min-h-11 items-center gap-1 px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-mono tabular-nums text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                                        >
                                          <Phone size={11} className="text-[#FF6A00]" />
                                          {phone}
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {am ? 'መደወያውን ለመክፈት ቁጥሩን ይጫኑ።' : 'Tap a name for details or the phone icon to open your dialer.'}
                  </p>
                </div>
              </CategoryPanel>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
}
