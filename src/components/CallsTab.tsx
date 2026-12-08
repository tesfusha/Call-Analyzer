import { Suspense, lazy, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUp,
  ArrowUpDown,
  Award,
  Bell,
  Cake,
  Car,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Crown,
  Flame,
  Hash,
  HeartPulse,
  Layers,
  ListFilter,
  MessageSquare,
  Package,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOff,
  PhoneOutgoing,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldBan,
  Star,
  Tag,
  TrendingUp,
  Trophy,
  Upload,
  User,
  Users,
  UtensilsCrossed,
  Voicemail,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { CarrierUssdModal, type UssdCategory } from '@/src/components/CarrierUssdModal';
import { RideDeliveryModal } from '@/src/components/RideDeliveryModal';

const AchievementsModal = lazy(() =>
  import('@/src/components/AchievementsModal').then((m) => ({
    default: m.AchievementsModal,
  })),
);
import { CategoryPanel } from '@/src/components/CategoryTabs';
import { AutoScrollText } from '@/src/components/AutoScrollText';
import { ContactAvatar } from '@/src/components/ContactAvatar';
import { CustomSelect } from '@/src/components/CustomSelect';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { ImportPreviewModal, type PendingImportState } from '@/src/components/ImportPreviewModal';
import {
  QuickActionsMenu,
  QuickActionsTopStrip,
  type QuickActionsHandlers,
} from '@/src/components/QuickActionsMenu';
import { QuickReplyModal, type QuickReplyTarget } from '@/src/components/QuickReplyModal';
import { QuickScheduleModal } from '@/src/components/QuickScheduleModal';
import { WelcomeHero } from '@/src/components/WelcomeHero';
import { BADGE_DEFINITIONS } from '@/src/lib/gamificationConstants';
import { clusterConsecutiveCalls, filterCalls, groupCalls } from '@/src/lib/calls';
import {
  getContactKey,
  getUpcomingContactEvents,
  readUploadedTextFile,
} from '@/src/lib/contacts';
import {
  ETHIOPIAN_EMERGENCY_HOTLINES,
  ETHIOPIAN_RIDE_SHORT_CALLS,
  RIDE_DELIVERY_CATEGORIES,
  formatEtb,
  formatSimCompact,
  formatSimDisplay,
  toDialableUssdHref,
  type RideDeliveryCategory,
} from '@/src/lib/ethiopia';
import {
  formatEthiopianShort,
  getHolidaysInGregorianYearOrUpcoming,
} from '@/src/lib/ethiopianCalendar';
import { formatDuration, formatTime, isPhoneLikeName } from '@/src/lib/format';
import { triggerHaptic } from '@/src/lib/haptics';
import { buildImportPreview, parseBackupImport } from '@/src/lib/import';
import {
  detectSpamOrFlashCallers,
  findUnansweredOutgoingCalls,
  triageUnreturnedMissedCalls,
} from '@/src/lib/reminders';
import { formatScheduledCountdown, formatScheduledLabel } from '@/src/lib/schedule';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { filterByRange, totalSpendEtb } from '@/src/lib/stats';
import { useBackHandler } from '@/src/lib/backNavigation';
import { areActiveTabPropsEqual } from '@/src/lib/tabPerformance';
import { useCalls } from '@/src/store/CallsContext';
import type { CallDirection, CallRecord } from '@/src/types/call';

type CallsCategory = 'log' | 'action' | 'vip' | 'tools';

const CALLS_PAGE_SIZE = 100;

const CALLS_META: Record<
  CallsCategory,
  { title: string; titleAm: string; description: string; descriptionAm: string }
> = {
  log: {
    title: 'All Calls History',
    titleAm: 'ሁሉም የጥሪ ታሪክ',
    description: 'Search, filter & review your calls',
    descriptionAm: 'ጥሪዎችዎን ይፈልጉ፣ ያጣሩ እና ይገምግሙ',
  },
  action: {
    title: 'Follow-ups & Budget Alerts',
    titleAm: 'ክትትሎች እና የበጀት ማንቂያዎች',
    description: 'Missed callbacks, schedules & budget alerts',
    descriptionAm: 'ያልተመለሱ ጥሪዎች፣ ቀጠሮዎች እና የበጀት ማንቂያዎች',
  },
  vip: {
    title: 'VIP Priority Contacts',
    titleAm: 'VIP ቅድሚያ እውቂያዎች',
    description: 'Starred contacts for 1-tap calling',
    descriptionAm: 'በ1 ንክኪ ለመደወል የተመረጡ እውቂያዎች',
  },
  tools: {
    title: 'Quick Tools, USSD & Schedules',
    titleAm: 'ፈጣን መሳሪያዎች፣ USSD እና ቀጠሮዎች',
    description: 'Import calls, schedule callbacks & USSD',
    descriptionAm: 'ጥሪዎችን ያስገቡ፣ መልሶ መደወያ ያቅዱ እና USSD',
  },
};

function DirectionIcon({ direction }: { direction: CallDirection }) {
  if (direction === 'incoming') {
    return <PhoneIncoming size={14} className="text-[#4FA3F7] shrink-0" />;
  }
  if (direction === 'outgoing') {
    return <PhoneOutgoing size={14} className="text-[#FF6A00] shrink-0" />;
  }
  if (direction === 'rejected') {
    return <PhoneOff size={14} className="text-[#64748B] shrink-0" />;
  }
  if (direction === 'blocked') {
    return <ShieldBan size={14} className="text-[#64748B] shrink-0" />;
  }
  if (direction === 'voicemail') {
    return <Voicemail size={14} className="text-[#8B5CF6] shrink-0" />;
  }
  return <PhoneMissed size={14} className="text-[#EF4444] shrink-0" />;
}

function formatCallStatus(direction: CallDirection, isAm = false): string {
  if (direction === 'incoming') return isAm ? 'ገቢ' : 'Incoming';
  if (direction === 'outgoing') return isAm ? 'ወጪ' : 'Outgoing';
  if (direction === 'rejected') return isAm ? 'የተመለሰ' : 'Rejected';
  if (direction === 'blocked') return isAm ? 'የታገደ' : 'Blocked';
  if (direction === 'voicemail') return isAm ? 'የድምጽ መልእክት' : 'Voicemail';
  return isAm ? 'ያልተነሳ' : 'Missed';
}

function callStatusTextClass(direction: CallDirection): string {
  if (direction === 'missed') return 'text-[#EF4444] dark:text-[#F28B82] font-medium';
  if (direction === 'rejected' || direction === 'blocked') {
    return 'text-[#64748B] dark:text-[#94A3B8] font-medium';
  }
  if (direction === 'voicemail') return 'text-[#8B5CF6] dark:text-[#A78BFA] font-medium';
  return 'font-medium text-[#08246B] dark:text-white';
}

type CallsTabProps = {
  isActive?: boolean;
  onSelectCall: (call: CallRecord) => void;
  onSelectContact: (number: string) => void;
  onCallBack: (number: string) => void;
  onOpenReminders: () => void;
  onOpenAnalytics: () => void;
};

type CallsTabContentProps = CallsTabProps & {
  isActive: boolean;
  callsCtx: ReturnType<typeof useCalls>;
};

export const CallsTab = memo(function CallsTab({
  isActive = true,
  onSelectCall,
  onSelectContact,
  onCallBack,
  onOpenReminders,
  onOpenAnalytics,
}: CallsTabProps) {
  const callsCtx = useCalls();
  return (
    <CallsTabContent
      isActive={isActive}
      onSelectCall={onSelectCall}
      onSelectContact={onSelectContact}
      onCallBack={onCallBack}
      onOpenReminders={onOpenReminders}
      onOpenAnalytics={onOpenAnalytics}
      callsCtx={callsCtx}
    />
  );
});

const CallsTabContent = memo(function CallsTabContent({
  isActive,
  onSelectCall,
  onSelectContact,
  onCallBack,
  onOpenReminders,
  onOpenAnalytics,
  callsCtx,
}: CallsTabContentProps) {
  const {
    calls,
    contacts,
    scheduledCalls,
    favorites,
    dismissedMissedIds,
    tariffs,
    simLabels,
    simSyncPrefs,
    calendarPrefs,
    uiLang,
    t,
    reminderPrefs,
    alertTypePrefs,
    mutedAlertSet,
    profileName,
    authUser,
    cachedSession,
    needsEmailVerification,
    isGuest,
    openAuthPrompt,
    toggleFavorite,
    availableTags,
    importBackupPackage,
    canSyncPhoneCalls,
    syncPhoneCalls,
    scheduleCall,
    completeScheduledCall,
    snoozeScheduledCall,
    dismissMissedCall,
    effectiveStreaks,
    score,
    badges,
    topContactStatuses,
    sessionNewCallIds,
    markCallSeen,
    quickActionsStyle,
    showNotice,
  } = callsCtx;

  const [activeCategory, setActiveCategory] = useState<CallsCategory>('log');
  const [quickReplyTarget, setQuickReplyTarget] = useState<QuickReplyTarget | null>(null);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [dirFilter, setDirFilter] = useState<'all' | CallDirection | 'unreturned'>('all');
  const [simFilter, setSimFilter] = useState<'all' | 'SIM 1' | 'SIM 2'>('all');

  useEffect(() => {
    if (
      (simFilter === 'SIM 1' && !simSyncPrefs.sim1Enabled) ||
      (simFilter === 'SIM 2' && !simSyncPrefs.sim2Enabled)
    ) {
      setSimFilter('all');
    }
  }, [simFilter, simSyncPrefs.sim1Enabled, simSyncPrefs.sim2Enabled]);
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'longest'>('newest');
  const [hideSpamFlash, setHideSpamFlash] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [expandedClusters, setExpandedClusters] = useState<Record<string, boolean>>({});
  const [visibleClusterLimit, setVisibleClusterLimit] = useState(CALLS_PAGE_SIZE);
  const [quickScheduleOpen, setQuickScheduleOpen] = useState(false);
  const [ussdOpen, setUssdOpen] = useState(false);
  const [ussdInitialCategory, setUssdInitialCategory] = useState<UssdCategory>('all');
  const [rideDeliveryOpen, setRideDeliveryOpen] = useState(false);
  const [rideFilter, setRideFilter] = useState<'all' | RideDeliveryCategory>('all');
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [achievementsTab, setAchievementsTab] = useState<'general' | 'contacts'>('general');
  const [budgetAlertDismissed, setBudgetAlertDismissed] = useState(false);
  const [pendingImport, setPendingImport] = useState<PendingImportState | null>(null);
  const [syncingPhone, setSyncingPhone] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();
  useBackHandler({
    id: 'calls-filters-panel',
    active: isActive && filtersOpen,
    priority: 25,
    onBack: () => setFiltersOpen(false),
  });
  useBackHandler({
    id: 'calls-search-bar',
    active: isActive && searchOpen,
    priority: 24,
    onBack: () => setSearchOpen(false),
  });
  useBackHandler({
    id: 'calls-subtab',
    active: isActive && activeCategory !== 'log',
    priority: 15,
    onBack: () => setActiveCategory('log'),
  });
  const activeAccount =
    authUser ?? (cachedSession?.emailVerified ? cachedSession : null);

  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() => {
    if (!activeAccount?.uid) return false;
    try {
      return localStorage.getItem(`callanalyzer.u.${activeAccount.uid}.welcomeDismissed`) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!activeAccount?.uid) {
      setBannerDismissed(false);
      return;
    }
    try {
      setBannerDismissed(
        localStorage.getItem(`callanalyzer.u.${activeAccount.uid}.welcomeDismissed`) === '1',
      );
    } catch {
      setBannerDismissed(false);
    }
  }, [activeAccount?.uid]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const dismissBanner = () => {
    setBannerDismissed(true);
    if (!activeAccount?.uid) return;
    try {
      localStorage.setItem(`callanalyzer.u.${activeAccount.uid}.welcomeDismissed`, '1');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    setVisibleClusterLimit(CALLS_PAGE_SIZE);
  }, [query, dirFilter, simFilter, tagFilter, sortBy, hideSpamFlash]);

  const resolveCallTag = useCallback(
    (call: CallRecord): string =>
      call.tag?.trim() || contacts[getContactKey(call.number)]?.tag?.trim() || '',
    [contacts],
  );

  const tagOptions = useMemo(() => {
    const counts = new Map<string, number>();
    calls.forEach((c) => {
      const t = resolveCallTag(c);
      if (t) counts.set(t, (counts.get(t) ?? 0) + 1);
    });
    const sorted = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    if (sorted.length === 0) return [];
    return [
      { value: 'all', label: 'All tags', count: calls.length },
      ...sorted.map(([tag, count]) => ({ value: tag, label: tag, count })),
    ];
  }, [calls, resolveCallTag]);

  const spamFlashDetection = useMemo(
    () => detectSpamOrFlashCallers(calls, contacts),
    [calls, contacts],
  );

  const unreturnedTriaged = useMemo(
    () => triageUnreturnedMissedCalls(calls, dismissedMissedIds, favorites, new Date(), 7, contacts),
    [calls, dismissedMissedIds, favorites, contacts],
  );
  const unreturnedList = useMemo(
    () => unreturnedTriaged.map((item) => item.latest),
    [unreturnedTriaged],
  );
  const unansweredOutgoingList = useMemo(() => {
    if (alertTypePrefs.unansweredOutgoingReminderEnabled === false) return [];
    return findUnansweredOutgoingCalls(calls, {
      dismissedIds: dismissedMissedIds,
      favorites,
      contacts,
      delayMinutes: alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10,
      maxAgeHours: 24,
      onlySavedContacts: Boolean(reminderPrefs.onlySavedContactsReminder),
      onlyDue: true,
    }).filter((item) => !mutedAlertSet.has(`outgoing:${item.contactKey}`));
  }, [
    alertTypePrefs.unansweredOutgoingReminderEnabled,
    alertTypePrefs.unansweredOutgoingReminderDelayMinutes,
    reminderPrefs.onlySavedContactsReminder,
    calls,
    dismissedMissedIds,
    favorites,
    contacts,
    mutedAlertSet,
  ]);

  const monthlySpendEtb = useMemo(
    () => totalSpendEtb(filterByRange(calls, '30d'), tariffs),
    [calls, tariffs],
  );
  const budgetPercent =
    tariffs.monthlyBudgetEtb > 0
      ? Math.round((monthlySpendEtb / tariffs.monthlyBudgetEtb) * 100)
      : 0;
  const showBudgetAlert =
    !budgetAlertDismissed && tariffs.monthlyBudgetEtb > 0 && budgetPercent >= 80;

  const unreturnedIds = useMemo(() => {
    const ids = new Set<string>();
    unreturnedTriaged.forEach((item) => {
      item.attemptIds.forEach((id) => ids.add(id));
    });
    return ids;
  }, [unreturnedTriaged]);
  const pendingScheduled = useMemo(
    () =>
      scheduledCalls
        .filter((s) => s.status === 'pending')
        .sort((a, b) => a.scheduledFor - b.scheduledFor),
    [scheduledCalls],
  );

  const visible = useMemo(() => {
    const searched = filterCalls(calls, query, contacts);
    return searched.filter((call) => {
      if (hideSpamFlash && spamFlashDetection.allKeys.has(getContactKey(call.number))) {
        return false;
      }
      if (dirFilter === 'unreturned') {
        if (!unreturnedIds.has(call.id)) return false;
      } else if (dirFilter !== 'all' && call.direction !== dirFilter) {
        return false;
      }
      if (simFilter !== 'all' && call.sim !== simFilter) return false;
      if (tagFilter !== 'all' && resolveCallTag(call) !== tagFilter) return false;
      return true;
    });
  }, [
    calls,
    contacts,
    query,
    dirFilter,
    simFilter,
    tagFilter,
    hideSpamFlash,
    spamFlashDetection.allKeys,
    unreturnedIds,
    resolveCallTag,
  ]);

  const activeFilterCount =
    (dirFilter !== 'all' ? 1 : 0) +
    (simFilter !== 'all' ? 1 : 0) +
    (tagFilter !== 'all' ? 1 : 0) +
    (sortBy !== 'newest' ? 1 : 0) +
    (hideSpamFlash ? 1 : 0);

  const resetAllFilters = () => {
    triggerHaptic('tap');
    setDirFilter('all');
    setSimFilter('all');
    setTagFilter('all');
    setSortBy('newest');
    setHideSpamFlash(false);
  };

  const sections = useMemo(() => {
    const isAm = uiLang === 'am';
    if (sortBy === 'longest') {
      if (visible.length === 0) return [];
      const sortedLongest = [...visible].sort((a, b) => b.duration - a.duration);
      return [
        {
          key: 'longest',
          title: isAm ? 'ረጅም ጥሪዎች መጀመሪያ' : 'Longest calls first',
          totalCalls: sortedLongest.length,
          clusters: sortedLongest.map((call) => ({
            id: call.id,
            primary: call,
            calls: [call],
            totalDuration: call.duration,
          })),
        },
      ];
    }
    return groupCalls(visible).map((sec) => ({
      key: sec.key,
      title:
        isAm && sec.title === 'Today'
          ? 'ዛሬ'
          : isAm && sec.title === 'Yesterday'
            ? 'ትናንት'
            : sec.title,
      totalCalls: sec.data.length,
      clusters: clusterConsecutiveCalls(sec.data, getContactKey),
    }));
  }, [visible, sortBy, uiLang]);

  const { paginatedSections, totalClusterCount, renderedClusterCount } = useMemo(() => {
    let total = 0;
    for (const sec of sections) total += sec.clusters.length;

    let remainingBudget = visibleClusterLimit;
    let rendered = 0;
    const sliced: typeof sections = [];

    for (const sec of sections) {
      if (remainingBudget <= 0) break;
      if (sec.clusters.length <= remainingBudget) {
        sliced.push(sec);
        remainingBudget -= sec.clusters.length;
        rendered += sec.clusters.length;
      } else {
        sliced.push({
          ...sec,
          clusters: sec.clusters.slice(0, remainingBudget),
        });
        rendered += remainingBudget;
        remainingBudget = 0;
      }
    }

    return {
      paginatedSections: sliced,
      totalClusterCount: total,
      renderedClusterCount: rendered,
    };
  }, [sections, visibleClusterLimit]);

  const vipContactsList = useMemo(() => {
    if (favorites.size === 0) return [];
    const byKey = new Map<
      string,
      { key: string; number: string; rawFavorite: string; name: string; tag: string; lastTimestamp: number }
    >();

    favorites.forEach((raw) => {
      const k = getContactKey(raw);
      const saved = contacts[k];
      byKey.set(k, {
        key: k,
        number: saved?.number || raw,
        rawFavorite: raw,
        name: saved?.name || '',
        tag: saved?.tag || '',
        lastTimestamp: 0,
      });
    });

    calls.forEach((call) => {
      const k = getContactKey(call.number);
      const entry = byKey.get(k);
      if (!entry) return;
      if (call.timestamp > entry.lastTimestamp) {
        entry.lastTimestamp = call.timestamp;
        if (!entry.name && call.name?.trim()) entry.name = call.name.trim();
        if (!entry.tag && call.tag?.trim()) entry.tag = call.tag.trim();
      }
    });

    return [...byKey.values()].sort((a, b) => {
      if (b.lastTimestamp !== a.lastTimestamp) return b.lastTimestamp - a.lastTimestamp;
      return (a.name || a.number).localeCompare(b.name || b.number);
    });
  }, [calls, contacts, favorites]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await readUploadedTextFile(file);
      const pkg = parseBackupImport(text, file.name);
      const preview = buildImportPreview(file.name, pkg, {
        calls,
        contacts,
        availableTags,
        scheduledCalls,
      });
      if (
        preview.totalRowsEvaluated === 0 &&
        !preview.isBackup &&
        preview.problems.length > 0
      ) {
        showNotice(preview.problems[0]);
        return;
      }
      setPendingImport({ pkg, preview });
    } catch {
      showNotice('Could not read the selected file.');
    }
  };

  const handleConfirmImport = () => {
    if (!pendingImport) return;
    const counts = importBackupPackage(pendingImport.pkg);
    setPendingImport(null);
    const parts: string[] = [];
    if (counts.callsAdded > 0) {
      parts.push(`Imported ${counts.callsAdded} call${counts.callsAdded === 1 ? '' : 's'}`);
    } else if (counts.callsMerged > 0) {
      parts.push(`Merged notes/tags on ${counts.callsMerged} existing call${counts.callsMerged === 1 ? '' : 's'}`);
    } else if (counts.restoredSections.length > 0) {
      parts.push(`Restored ${counts.restoredSections.join(', ')}`);
    } else {
      parts.push('No new calls added');
    }
    if (counts.callsDuplicates > 0) {
      parts.push(`${counts.callsDuplicates} duplicate${counts.callsDuplicates === 1 ? '' : 's'} skipped`);
    }
    showNotice(parts.join(' · '), counts.callsAdded > 0 || counts.restoredSections.length > 0 ? 'success' : 'tap');
    setActiveCategory('log');
  };

  const upcomingEvents = useMemo(
    () => getUpcomingContactEvents(contacts, calls, reminderPrefs.eventLeadDays),
    [contacts, calls, reminderPrefs.eventLeadDays],
  );
  const upcomingHoliday = useMemo(
    () =>
      getHolidaysInGregorianYearOrUpcoming(
        new Date(),
        Math.max(7, reminderPrefs.eventLeadDays),
        calendarPrefs.defaultLang,
      )[0] ?? null,
    [reminderPrefs.eventLeadDays, calendarPrefs.defaultLang],
  );
  const delayLabel =
    reminderPrefs.callbackDelayMinutes >= 60
      ? `${reminderPrefs.callbackDelayMinutes / 60}h`
      : `${reminderPrefs.callbackDelayMinutes}m`;

  const actionNeededCount =
    (showBudgetAlert ? 1 : 0) +
    unreturnedList.length +
    unansweredOutgoingList.length +
    pendingScheduled.length +
    upcomingEvents.length +
    (upcomingHoliday ? 1 : 0);

  const categoryDropdownOptions = useMemo(
    () => [
      { value: 'log', label: uiLang === 'am' ? 'ሁሉም' : 'All calls', count: calls.length },
      { value: 'action', label: uiLang === 'am' ? 'ክትትሎች' : 'Follow-ups', count: actionNeededCount },
      { value: 'vip', label: 'VIP', count: vipContactsList.length },
      { value: 'tools', label: uiLang === 'am' ? 'መሳሪያዎች' : 'Tools' },
    ],
    [calls.length, actionNeededCount, vipContactsList.length, uiLang],
  );

  const activeCategoryIcon =
    activeCategory === 'action'
      ? Bell
      : activeCategory === 'vip'
        ? Star
        : activeCategory === 'tools'
          ? Zap
          : Phone;

  const activeMeta = CALLS_META[activeCategory];

  const openUssdModal = (initialCategory: UssdCategory = 'all') => {
    setUssdInitialCategory(initialCategory);
    setUssdOpen(true);
  };

  const triggerCallImport = () => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to import your own call history.');
      return;
    }
    fileInputRef.current?.click();
  };

  const quickActionsHandlers = useMemo<QuickActionsHandlers>(
    () => ({
      onScheduleCall: () => setQuickScheduleOpen(true),
      onOpenAnalytics,
      onOpenReminders,
      onOpenEmergency: () => {
        setUssdInitialCategory('emergency');
        setUssdOpen(true);
      },
      onOpenUssd: () => {
        setUssdInitialCategory('all');
        setUssdOpen(true);
      },
      onOpenRides: () => {
        setRideDeliveryOpen(true);
      },
    }),
    [onOpenAnalytics, onOpenReminders],
  );

  return (
    <div className="relative pb-16 md:pb-14">
      <div className="space-y-5">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.json,.txt,text/csv,application/json,text/plain"
        aria-label="Import call log CSV or JSON file"
        className="hidden"
        onChange={handleFileChange}
      />

      {!isGuest && (calls.length === 0 || !bannerDismissed) && (
        <WelcomeHero
          displayName={profileName || activeAccount?.displayName?.split(' ')[0] || ''}
          callsCount={calls.length}
          savedContactsCount={Object.keys(contacts).length}
          unreturnedCount={unreturnedList.length}
          upcomingHoliday={upcomingHoliday}
          defaultLang={calendarPrefs.defaultLang}
          canSyncPhone={canSyncPhoneCalls}
          syncingPhone={syncingPhone}
          onSyncPhone={() => {
            setSyncingPhone(true);
            void syncPhoneCalls({ fullResync: true }).finally(() => setSyncingPhone(false));
          }}
          onImportFile={triggerCallImport}
          onDismiss={dismissBanner}
        />
      )}

      {!isGuest && activeAccount && (() => {
        const topContact = topContactStatuses[0] ?? null;
        const specialCount = topContactStatuses.filter(
          (c) => c.hasDaySpecialRecognition || c.hasSpecialRecognition,
        ).length;
        const topContactIsSpecial = Boolean(
          topContact && (topContact.hasDaySpecialRecognition || topContact.hasSpecialRecognition),
        );
        const topContactName = topContact
          ? formatDisplayNameOrPhone(topContact.displayName, topContact.number)
          : '';
        const showStreakEncouragement = alertTypePrefs.streakEncouragementEnabled !== false;
        const encouragedContact = showStreakEncouragement
          ? topContactStatuses.find((c) => c.streakAtRiskToday && c.streakEncouragementText) ??
            topContactStatuses.find(
              (c) => c.currentStreak >= 31 && Boolean(c.streakEncouragementText),
            ) ??
            null
          : null;
        const encouragedName = encouragedContact
          ? formatDisplayNameOrPhone(encouragedContact.displayName, encouragedContact.number)
          : '';
        return (
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 space-y-3">
            {/* Top row: Day streaks | Trophy + General Points */}
            <div className="grid grid-cols-2 gap-3 sm:gap-5 min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Flame size={17} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#08246B] dark:text-white tabular-nums leading-snug break-words">
                    {effectiveStreaks.currentStreak}d daily streak
                  </p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words">
                    Best {effectiveStreaks.longestStreak}d · EAT (UTC+3)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Trophy size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#08246B] dark:text-white font-mono tabular-nums leading-snug break-words">
                    General: {score} pts
                  </p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums flex items-center gap-1 leading-snug">
                    <Award size={11} className="text-[#FF6A00] shrink-0" />
                    <span className="break-words">
                      {badges.length}/{BADGE_DEFINITIONS.length} general badges
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Middle row: Status with Contact | Dual Day Streak & Talk Time Stat */}
            <div className="pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
              {topContact ? (
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap');
                    onSelectContact(topContact.number);
                  }}
                  className="w-full grid grid-cols-2 gap-3 sm:gap-5 min-w-0 text-left hover:opacity-90 transition-opacity"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        topContactIsSpecial
                          ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                          : 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                      }`}
                    >
                      {topContactIsSpecial ? <Crown size={16} /> : <Users size={16} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <AutoScrollText
                        text={`Status with ${topContactName}`}
                        className="text-xs font-bold text-[#08246B] dark:text-white leading-snug"
                      />
                      <p
                        className={`text-[11px] font-semibold leading-snug break-words ${
                          topContactIsSpecial
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-[#FF6A00]'
                        }`}
                      >
                        {topContact.statusHeadline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-[#FF6A00] flex items-center justify-center shrink-0">
                      {topContact.currentStreak > 0 ? <Flame size={16} /> : <Clock size={16} />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#08246B] dark:text-white font-mono tabular-nums leading-snug break-words">
                        {topContact.currentStreak > 0
                          ? `${topContact.currentStreak}d streak`
                          : formatDuration(topContact.totalTalkSeconds)}
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words">
                        {formatDuration(topContact.totalTalkSeconds)} ·{' '}
                        {topContact.earnedDayBadgesCount + topContact.earnedBadgesCount}/
                        {topContact.dayBadges.length + topContact.badges.length} tiers
                        {specialCount > 0 ? ` · ${specialCount} Special` : ''}
                      </p>
                    </div>
                  </div>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:gap-5 min-w-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#8A93A0] flex items-center justify-center shrink-0">
                      <Users size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                        Status with Contacts
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                        Build streaks &amp; talk time
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#8A93A0] flex items-center justify-center shrink-0">
                      <Clock size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#08246B] dark:text-white font-mono tabular-nums leading-snug break-words">
                        0d · 0m
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                        3d–1+ mo · 15m–3+ hrs
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {encouragedContact && encouragedContact.streakEncouragementText && (
              <div
                className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2.5 ${
                  encouragedContact.currentStreak >= 31 || encouragedContact.streakAtRiskToday
                    ? 'bg-amber-500/10 border-amber-500/35'
                    : 'bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/10 border-[#FF6A00]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap');
                    onSelectContact(encouragedContact.number);
                  }}
                  className="flex items-center gap-2 min-w-0 flex-1 text-left"
                >
                  {encouragedContact.currentStreak >= 31 ? (
                    <Crown size={14} className="text-amber-600 dark:text-amber-400 shrink-0" />
                  ) : (
                    <Flame size={14} className="text-[#FF6A00] shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#08246B] dark:text-white leading-snug truncate">
                      {encouragedName} · {encouragedContact.currentStreak}d streak
                    </p>
                    <p
                      className={`text-[11px] leading-snug break-words ${
                        encouragedContact.currentStreak >= 31 || encouragedContact.streakAtRiskToday
                          ? 'text-amber-800 dark:text-amber-200'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {encouragedContact.streakEncouragementText}
                    </p>
                  </div>
                </button>
                {encouragedContact.streakAtRiskToday && (
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      onCallBack(encouragedContact.number);
                    }}
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Phone size={12} />
                    <span>Call</span>
                  </button>
                )}
              </div>
            )}

            {/* Bottom row: Score & Badges + Contact Streaks centered together */}
            <div className="pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  setAchievementsTab('general');
                  setAchievementsOpen(true);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6]/70 dark:bg-[var(--dark-canvas)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1 whitespace-nowrap transition-colors"
              >
                <span>Score &amp; Badges</span>
                <ChevronRight size={14} className="text-[#FF6A00]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  setAchievementsTab('contacts');
                  setAchievementsOpen(true);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6]/70 dark:bg-[var(--dark-canvas)] text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00] flex items-center justify-center gap-1 whitespace-nowrap transition-colors tabular-nums"
              >
                <span>
                  Contact Streaks{topContactStatuses.length > 0 ? ` (${topContactStatuses.length})` : ''}
                </span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        );
      })()}

      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <h1 className="text-lg sm:text-xl font-bold text-[#08246B] dark:text-white shrink-0">
              {t('calls.title')}
            </h1>
            <CustomSelect
              value={activeCategory}
              options={categoryDropdownOptions}
              onChange={(v) => {
                triggerHaptic('tap');
                setActiveCategory(v as CallsCategory);
              }}
              ariaLabel="Calls view filter"
              icon={activeCategoryIcon}
              compact
              className="min-w-0"
            />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {canSyncPhoneCalls && (
              <button
                type="button"
                disabled={syncingPhone}
                onClick={() => {
                  setSyncingPhone(true);
                  void syncPhoneCalls({ fullResync: true }).finally(() => setSyncingPhone(false));
                }}
                aria-label={syncingPhone ? t('common.syncing') : t('calls.syncCalls')}
                className="min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <RefreshCw
                  size={14}
                  className={syncingPhone ? 'animate-spin text-[#FF6A00] shrink-0' : 'text-[#FF6A00] shrink-0'}
                />
                <span className="sm:hidden">{syncingPhone ? t('common.syncing') : t('common.sync')}</span>
                <span className="hidden sm:inline">{syncingPhone ? t('common.syncing') : t('calls.syncCalls')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={triggerCallImport}
              className="min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <Upload size={14} className="shrink-0" />
              <span>{t('calls.importCalls')}</span>
            </button>
          </div>
        </div>
        <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
          {uiLang === 'am' ? activeMeta.descriptionAm : activeMeta.description} ·{' '}
          {formatEthiopianShort(new Date(), uiLang === 'am' ? 'amharic' : 'english')}{' '}
          {uiLang === 'am' ? 'ዓ.ም' : 'EC'}
        </p>
      </div>

      {quickActionsStyle === 'top-strip' && (
        <QuickActionsTopStrip
          handlers={{
            onScheduleCall: () => setQuickScheduleOpen(true),
            onOpenAnalytics,
            onOpenReminders,
            onOpenEmergency: () => openUssdModal('emergency'),
            onOpenUssd: () => openUssdModal('all'),
            onOpenRides: () => setRideDeliveryOpen(true),
          }}
        />
      )}

      <CategoryPanel
        activeKey={activeCategory}
        label={uiLang === 'am' ? activeMeta.titleAm : activeMeta.title}
      >
        <div className="flex items-center justify-between gap-2 px-1">
          <h2 className="text-sm font-bold text-[#08246B] dark:text-white leading-snug break-words">
            {uiLang === 'am' ? activeMeta.titleAm : activeMeta.title}
          </h2>

          {activeCategory === 'log' && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  setSearchOpen((prev) => {
                    const next = !prev;
                    if (next) {
                      window.setTimeout(() => searchInputRef.current?.focus(), 60);
                    }
                    return next;
                  });
                }}
                aria-expanded={searchOpen || Boolean(query)}
                aria-label={uiLang === 'am' ? 'ስልክ ቁጥር፣ ስም ወይም መለያ ፈልግ' : 'Search phone numbers, names, and tags'}
                title={uiLang === 'am' ? 'ስልክ ቁጥር፣ ስም ወይም መለያ ፈልግ' : 'Search phone no., names & tags'}
                className={`min-h-[38px] min-w-[38px] px-2.5 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors ${
                  searchOpen || query.trim().length > 0
                    ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                    : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                }`}
              >
                <Search size={15} className="shrink-0" />
              </button>

              {calls.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap');
                    setFiltersOpen((prev) => !prev);
                  }}
                  aria-expanded={filtersOpen}
                  aria-controls="calls-filter-drawer"
                  className={`min-h-[38px] px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    filtersOpen || activeFilterCount > 0
                      ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                      : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                  }`}
                >
                  <ListFilter size={15} className="shrink-0" />
                  <span>{uiLang === 'am' ? 'ማጣሪያ' : 'Filter'}</span>
                  {activeFilterCount > 0 && (
                    <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6A00] text-white text-[11px] font-mono font-bold tabular-nums flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
        {activeCategory === 'log' && (
          <div className="space-y-3.5">
            <div className="space-y-2.5">
              {/* Expandable Search Bar (toggled from corner Search icon) */}
              <AnimatePresence initial={false}>
                {(searchOpen || query.trim().length > 0) && (
                  <motion.div
                    key="calls-expandable-search"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -4 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto', y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -4 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.1 : 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-2 pt-0.5">
                      <div className="relative flex-1 min-w-0">
                        <Search
                          size={16}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#FF6A00] pointer-events-none"
                        />
                        <input
                          ref={searchInputRef}
                          type="search"
                          value={query}
                          aria-label="Search phone numbers, names, or tags"
                          onChange={(e) => setQuery(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Escape') {
                              if (query) {
                                setQuery('');
                              } else {
                                setSearchOpen(false);
                              }
                            }
                          }}
                          placeholder={t('calls.searchPlaceholder')}
                          className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#FF6A00]/60 dark:border-[#FF6A00]/50 text-sm text-[#08246B] dark:text-white placeholder:text-[#8A93A0] dark:placeholder:text-[var(--dark-text-muted)] focus:outline-none focus:border-[#FF6A00] transition-colors"
                        />
                        {query && (
                          <button
                            type="button"
                            onClick={() => {
                              setQuery('');
                              searchInputRef.current?.focus();
                            }}
                            aria-label="Clear search text"
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"
                          >
                            <X size={15} />
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setQuery('');
                          setSearchOpen(false);
                        }}
                        aria-label="Close search"
                        className="min-h-[44px] px-3 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors"
                      >
                        Done
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Active Filter Summary Chips (1-tap clear even when drawer is closed) */}
              {calls.length > 0 && activeFilterCount > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 px-0.5">
                  {dirFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setDirFilter('all')}
                      className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/35 text-[11px] font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>
                        {dirFilter === 'unreturned'
                          ? 'Unreturned'
                          : dirFilter.charAt(0).toUpperCase() + dirFilter.slice(1)}
                      </span>
                      <X size={12} />
                    </button>
                  )}
                  {simFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSimFilter('all')}
                      className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/35 text-[11px] font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>{formatSimDisplay(simFilter, simLabels)}</span>
                      <X size={12} />
                    </button>
                  )}
                  {tagFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setTagFilter('all')}
                      className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/35 text-[11px] font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>{tagFilter}</span>
                      <X size={12} />
                    </button>
                  )}
                  {sortBy !== 'newest' && (
                    <button
                      type="button"
                      onClick={() => setSortBy('newest')}
                      className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/35 text-[11px] font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Longest first</span>
                      <X size={12} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="min-h-[30px] px-2 py-1 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] whitespace-nowrap"
                  >
                    Clear all
                  </button>
                  <span className="ml-auto text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {visible.length} of {calls.length}
                  </span>
                </div>
              )}

              {/* Smooth Collapsible Filter Panel */}
              <AnimatePresence initial={false}>
                {calls.length > 0 && filtersOpen && (
                  <motion.div
                    id="calls-filter-drawer"
                    key="calls-filter-drawer"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -4 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto', y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -4 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.1 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-3">
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          {uiLang === 'am' ? 'የጥሪ አይነት' : 'Call Type'}
                        </span>
                        <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                          {(
                            [
                              { value: 'all', label: t('calls.filterAll') },
                              { value: 'incoming', label: uiLang === 'am' ? t('calls.filterIncoming') : 'In' },
                              { value: 'outgoing', label: uiLang === 'am' ? t('calls.filterOutgoing') : 'Out' },
                              { value: 'missed', label: t('calls.filterMissed') },
                              {
                                value: 'unreturned',
                                label:
                                  unreturnedIds.size > 0
                                    ? `${uiLang === 'am' ? t('calls.filterUnreturned') : 'Unret'} (${unreturnedIds.size})`
                                    : uiLang === 'am'
                                      ? t('calls.filterUnreturned')
                                      : 'Unret',
                              },
                              { value: 'rejected', label: uiLang === 'am' ? 'የተመለሰ' : 'Rejected' },
                              { value: 'blocked', label: uiLang === 'am' ? 'የታገደ' : 'Blocked' },
                              { value: 'voicemail', label: uiLang === 'am' ? 'ድምጽ' : 'Voicemail' },
                            ] as const
                          ).map((opt) => {
                            const active = dirFilter === opt.value;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() => {
                                  triggerHaptic('tap');
                                  setDirFilter(opt.value);
                                }}
                                className={`min-h-[38px] px-1 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${
                                  active
                                    ? 'bg-[#FF6A00] text-white shadow-sm'
                                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <CustomSelect
                          value={simFilter}
                          options={[
                            { value: 'all', label: uiLang === 'am' ? 'ሁሉም SIM' : 'All SIMs' },
                            ...(simSyncPrefs.sim1Enabled
                              ? [{ value: 'SIM 1', label: formatSimDisplay('SIM 1', simLabels) }]
                              : []),
                            ...(simSyncPrefs.sim2Enabled
                              ? [{ value: 'SIM 2', label: formatSimDisplay('SIM 2', simLabels) }]
                              : []),
                          ]}
                          onChange={(v) => setSimFilter(v as 'all' | 'SIM 1' | 'SIM 2')}
                          ariaLabel="Filter by SIM"
                          activeHighlight={simFilter !== 'all'}
                          compact
                        />

                        {tagOptions.length > 0 && (
                          <CustomSelect
                            value={tagFilter}
                            options={tagOptions}
                            onChange={setTagFilter}
                            ariaLabel="Filter by tag"
                            activeHighlight={tagFilter !== 'all'}
                            compact
                          />
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            setSortBy((prev) => (prev === 'newest' ? 'longest' : 'newest'));
                          }}
                          className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                            sortBy === 'longest'
                              ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                              : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                          }`}
                        >
                          <ArrowUpDown size={13} className="text-[#FF6A00] shrink-0" />
                          {sortBy === 'newest'
                            ? uiLang === 'am'
                              ? 'ቅደም ተከተል: አዲስ'
                              : 'Sort: Newest'
                            : uiLang === 'am'
                              ? 'ቅደም ተከተል: ረጅም'
                              : 'Sort: Longest'}
                        </button>

                        {spamFlashDetection.allKeys.size > 0 && (
                          <button
                            type="button"
                            aria-pressed={hideSpamFlash}
                            onClick={() => {
                              triggerHaptic('tap');
                              setHideSpamFlash((prev) => !prev);
                            }}
                            className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums transition-colors ${
                              hideSpamFlash
                                ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                                : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                            }`}
                          >
                            <ShieldBan size={13} className="text-[#FF6A00] shrink-0" />
                            <span>
                              {hideSpamFlash ? 'Spam & Flash hidden' : 'Hide Spam & Flash'} ({spamFlashDetection.allKeys.size})
                            </span>
                          </button>
                        )}

                        <div className="ml-auto flex items-center gap-2">
                          <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            {visible.length} / {calls.length}
                          </span>
                          {(activeFilterCount > 0 || query) && (
                            <button
                              type="button"
                              onClick={() => {
                                resetAllFilters();
                                setQuery('');
                              }}
                              className="min-h-[36px] px-2.5 rounded-lg text-[11px] font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/12 whitespace-nowrap"
                            >
                              {uiLang === 'am' ? 'ዳግም አስጀምር' : 'Reset'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {calls.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-4">
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h2 className="text-base font-semibold text-[#08246B] dark:text-white">
                    {t('calls.noCallsTitle')}
                  </h2>
                  <p className="text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {uiLang === 'am'
                      ? t('calls.noCallsBody')
                      : canSyncPhoneCalls
                        ? 'Tap Sync Phone to load device calls, or import a CSV, JSON, or TXT file.'
                        : 'Phone sync runs on Android. Here, import a CSV, JSON, or TXT call file to start.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {canSyncPhoneCalls ? (
                    <>
                      <button
                        type="button"
                        disabled={syncingPhone}
                        onClick={() => {
                          setSyncingPhone(true);
                          void syncPhoneCalls({ fullResync: true }).finally(() => setSyncingPhone(false));
                        }}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <RefreshCw size={14} className={syncingPhone ? 'animate-spin' : ''} />
                        {syncingPhone ? t('common.syncing') : t('calls.syncCalls')}
                      </button>
                      <button
                        type="button"
                        onClick={triggerCallImport}
                        className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Upload size={14} />
                        {uiLang === 'am' ? t('calls.importCalls') : 'Import CSV / JSON / TXT'}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={triggerCallImport}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Upload size={14} />
                      {uiLang === 'am' ? t('calls.importCalls') : 'Import CSV / JSON / TXT'}
                    </button>
                  )}
                </div>
              </div>
            ) : sections.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-3">
                <div className="space-y-1">
                  <h2 className="text-base font-semibold text-[#08246B] dark:text-white">
                    {t('calls.noMatchesTitle')}
                  </h2>
                  <p className="text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {t('calls.noMatchesBody')}
                  </p>
                </div>
                {(activeFilterCount > 0 || query) && (
                  <button
                    type="button"
                    onClick={() => {
                      resetAllFilters();
                      setQuery('');
                    }}
                    className="min-h-[38px] px-4 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00]"
                  >
                    Clear search &amp; filters
                  </button>
                )}
              </div>
            ) : (
                <div className="space-y-5">
                {paginatedSections.map((section) => (
                  <section key={section.key} className="space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <h2 className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {section.title}
                      </h2>
                      <span className="text-[11px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                        {section.totalCalls}
                      </span>
                    </div>
                    <div className="rounded-3xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden">
                      {section.clusters.map((cluster) => {
                        const call = cluster.primary;
                        const isGrouped = cluster.calls.length > 1;
                        const isExpanded = Boolean(expandedClusters[cluster.id]);
                        const contactProfile = contacts[getContactKey(call.number)];
                        const candidateName =
                          call.name?.trim() || contactProfile?.name?.trim() || '';
                        const hasSavedName = !isPhoneLikeName(candidateName, call.number);
                        const savedName = hasSavedName ? candidateName : '';
                        const resolvedTag = resolveCallTag(call);
                        const hasUnsavedTag = !hasSavedName && Boolean(resolvedTag);
                        const displayName = hasSavedName
                          ? savedName
                          : hasUnsavedTag
                            ? resolvedTag
                            : formatDisplayNameOrPhone('', call.number);
                        const compactSim = call.sim ? formatSimCompact(call.sim, simLabels) : '';
                        const hasUnreturned = cluster.calls.some((item) =>
                          unreturnedIds.has(item.id),
                        );
                        const hasNewCall = cluster.calls.some((item) =>
                          sessionNewCallIds.has(item.id),
                        );

                        return (
                          <div key={cluster.id}>
                            <div className="flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-3 hover:bg-[#EEF2F6]/60 dark:hover:bg-[var(--dark-elevated-60)] transition-colors">
                              <button
                                type="button"
                                onClick={() => onSelectContact(call.number)}
                                aria-label={`Open ${displayName} contact card`}
                                className="rounded-full shrink-0 hover:ring-2 hover:ring-[#FF6A00] transition-shadow"
                              >
                                <ContactAvatar
                                  name={hasSavedName ? savedName : undefined}
                                  number={call.number}
                                  size="md"
                                />
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  if (isGrouped) {
                                    triggerHaptic('tap');
                                    setExpandedClusters((prev) => ({
                                      ...prev,
                                      [cluster.id]: !prev[cluster.id],
                                    }));
                                  } else {
                                    markCallSeen(call.id);
                                    onSelectCall(call);
                                  }
                                }}
                                aria-expanded={isGrouped ? isExpanded : undefined}
                                className="flex-1 min-w-0 text-left space-y-1 py-0.5"
                              >
                                <div className="flex items-center gap-1.5 min-w-0">
                                  {hasSavedName ? (
                                    <AutoScrollText
                                      text={savedName}
                                      className="text-sm font-semibold text-[#08246B] dark:text-white leading-tight"
                                    />
                                  ) : hasUnsavedTag ? (
                                    <>
                                      <Tag size={12} className="text-[#FF6A00] shrink-0" />
                                      <AutoScrollText
                                        text={resolvedTag}
                                        className="text-sm font-semibold text-[#08246B] dark:text-white leading-tight"
                                      />
                                    </>
                                  ) : (
                                    <AutoScrollText
                                      text={displayName}
                                      className="text-sm font-semibold text-[#08246B] dark:text-white leading-tight tabular-nums"
                                    />
                                  )}
                                  {hasNewCall && (
                                    <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-bold uppercase tracking-wider leading-none shrink-0">
                                      NEW
                                    </span>
                                  )}
                                  {compactSim && (
                                    <>
                                      <span
                                        aria-hidden="true"
                                        className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0"
                                      >
                                        ·
                                      </span>
                                      <span className="text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap shrink-0 tabular-nums">
                                        {compactSim}
                                      </span>
                                    </>
                                  )}
                                </div>

                                <div className="flex flex-wrap items-center gap-x-1 sm:gap-x-1.5 gap-y-0.5 min-w-0 text-[11px] sm:text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                                  <span className="inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
                                    <DirectionIcon direction={call.direction} />
                                    <span className={callStatusTextClass(call.direction)}>
                                      {formatCallStatus(call.direction, uiLang === 'am')}
                                    </span>
                                  </span>
                                  <span className="inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
                                    <span aria-hidden="true">·</span>
                                    <span>
                                      {cluster.totalDuration > 0
                                        ? formatDuration(cluster.totalDuration)
                                        : '0s'}
                                    </span>
                                  </span>
                                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] sm:text-[11px] shrink-0 whitespace-nowrap">
                                    <span aria-hidden="true">·</span>
                                    <span>{formatTime(call.timestamp)}</span>
                                  </span>
                                </div>
                              </button>

                              <div className="flex items-center gap-0.5 shrink-0">
                                {isGrouped && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      triggerHaptic('tap');
                                      setExpandedClusters((prev) => ({
                                        ...prev,
                                        [cluster.id]: !prev[cluster.id],
                                      }));
                                    }}
                                    aria-expanded={isExpanded}
                                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${cluster.calls.length} calls`}
                                    title={`${cluster.calls.length} consecutive calls`}
                                    className="min-h-[44px] px-2 rounded-xl flex items-center gap-1 text-xs font-mono font-bold tabular-nums text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 transition-colors whitespace-nowrap shrink-0"
                                  >
                                    <Layers size={14} className="shrink-0" />
                                    <span>({cluster.calls.length})</span>
                                    <ChevronDown
                                      size={13}
                                      className={`transition-transform duration-150 ${
                                        isExpanded ? 'rotate-180' : ''
                                      }`}
                                    />
                                  </button>
                                )}

                                {hasUnreturned && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      scheduleCall({
                                        number: call.number,
                                        name: call.name,
                                        scheduledFor:
                                          Date.now() + reminderPrefs.callbackDelayMinutes * 60_000,
                                        note: 'Return missed call',
                                        sourceCallId: call.id,
                                      })
                                    }
                                    aria-label={`Schedule ${delayLabel} callback for ${displayName}`}
                                    title={`Remind me to call back in ${delayLabel}`}
                                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 shrink-0 transition-colors"
                                  >
                                    <Clock size={16} />
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => onCallBack(call.number)}
                                  aria-label={`Call ${displayName}`}
                                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 shrink-0 transition-colors"
                                >
                                  <Phone size={17} />
                                </button>
                              </div>
                            </div>

                            {/* Expanded consecutive calls in group */}
                            <AnimatePresence initial={false}>
                              {isGrouped && isExpanded && (
                                <motion.div
                                  initial={
                                    prefersReducedMotion
                                      ? { opacity: 0 }
                                      : { opacity: 0, height: 0 }
                                  }
                                  animate={
                                    prefersReducedMotion
                                      ? { opacity: 1 }
                                      : { opacity: 1, height: 'auto' }
                                  }
                                  exit={
                                    prefersReducedMotion
                                      ? { opacity: 0 }
                                      : { opacity: 0, height: 0 }
                                  }
                                  transition={{
                                    duration: prefersReducedMotion ? 0.1 : 0.18,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  className="overflow-hidden bg-[#F5F7FA]/80 dark:bg-[var(--dark-canvas)]/70 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)]"
                                >
                                  <div className="divide-y divide-[#DDE4EA]/60 dark:divide-[var(--dark-border)]/70 pl-14 pr-4">
                                    {cluster.calls.map((subCall) => (
                                      <button
                                        key={subCall.id}
                                        type="button"
                                        onClick={() => {
                                          markCallSeen(subCall.id);
                                          onSelectCall(subCall);
                                        }}
                                        className="w-full min-h-[44px] py-2.5 flex items-center justify-between gap-2 text-left hover:text-[#FF6A00] transition-colors"
                                      >
                                        <div className="min-w-0 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                                          <DirectionIcon direction={subCall.direction} />
                                          <span className={callStatusTextClass(subCall.direction)}>
                                            {formatCallStatus(subCall.direction, uiLang === 'am')}
                                          </span>
                                          {sessionNewCallIds.has(subCall.id) && (
                                            <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-bold uppercase tracking-wider leading-none shrink-0">
                                              NEW
                                            </span>
                                          )}
                                          <span aria-hidden="true">·</span>
                                          <span>
                                            {subCall.duration > 0
                                              ? formatDuration(subCall.duration)
                                              : '0s'}
                                          </span>
                                          <span aria-hidden="true">·</span>
                                          <span className="font-mono text-[11px]">
                                            {formatTime(subCall.timestamp)}
                                          </span>
                                          {subCall.sim && (
                                            <>
                                              <span aria-hidden="true">·</span>
                                              <span>{formatSimCompact(subCall.sim, simLabels)}</span>
                                            </>
                                          )}
                                        </div>
                                        <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0">
                                          {uiLang === 'am' ? 'ዝርዝር' : 'Details'}
                                          <ChevronRight size={13} />
                                        </span>
                                      </button>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}

                {totalClusterCount > 0 && (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0.45, y: 12, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="rounded-3xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex items-end gap-0.5 h-3.5 shrink-0" aria-hidden="true">
                        {[
                          [0.45, 1, 0.55, 0.45],
                          [0.85, 0.4, 1, 0.85],
                          [0.55, 0.9, 0.35, 0.55],
                        ].map((heights, idx) => (
                          <motion.span
                            key={idx}
                            className="w-1 h-full rounded-full bg-[#FF6A00] origin-bottom"
                            animate={
                              prefersReducedMotion ? { scaleY: 0.7 } : { scaleY: heights }
                            }
                            transition={
                              prefersReducedMotion
                                ? undefined
                                : {
                                    duration: 1.35,
                                    delay: idx * 0.16,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  }
                            }
                          />
                        ))}
                      </span>
                      <span className="text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {totalClusterCount > CALLS_PAGE_SIZE
                          ? `Showing ${renderedClusterCount} of ${totalClusterCount} groups · ${visible.length.toLocaleString()} calls`
                          : `End of call log · ${totalClusterCount} group${totalClusterCount === 1 ? '' : 's'} · ${visible.length.toLocaleString()} calls`}
                      </span>
                    </div>

                    <div className="w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-2">
                      {visibleClusterLimit > CALLS_PAGE_SIZE && (
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            setVisibleClusterLimit(CALLS_PAGE_SIZE);
                          }}
                          className="min-h-[40px] px-3 py-1.5 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
                        >
                          Show less
                        </button>
                      )}
                      {renderedClusterCount < totalClusterCount && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setVisibleClusterLimit((prev) => prev + CALLS_PAGE_SIZE);
                            }}
                            className="min-h-[40px] px-3.5 py-1.5 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white transition-colors"
                          >
                            Show more (+{Math.min(CALLS_PAGE_SIZE, totalClusterCount - renderedClusterCount)})
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setVisibleClusterLimit(totalClusterCount);
                            }}
                            className="min-h-[40px] px-3 py-1.5 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                          >
                            Show all
                          </button>
                        </>
                      )}
                      {renderedClusterCount > 6 && (
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          aria-label="Scroll back to top"
                          className="min-h-[40px] px-3 py-1.5 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-xs font-semibold text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white flex items-center gap-1 transition-colors"
                        >
                          <ArrowUp size={13} />
                          Top
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        )}

        {activeCategory === 'action' && (
          <div className="space-y-4">
            {showBudgetAlert && (
              <div
                className={`rounded-2xl bg-white dark:bg-[var(--dark-surface)] border p-4 flex flex-wrap items-center justify-between gap-3 ${
                  budgetPercent >= 100
                    ? 'border-[#EF4444]/50'
                    : 'border-[#F59E0B]/50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      budgetPercent >= 100
                        ? 'bg-[#EF4444]/15 text-[#EF4444]'
                        : 'bg-[#F59E0B]/15 text-[#F59E0B]'
                    }`}
                  >
                    <AlertTriangle size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                      {budgetPercent >= 100
                        ? `30-day airtime budget exceeded (${budgetPercent}%)`
                        : `Approaching 30-day airtime budget (${budgetPercent}%)`}
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                      {formatEtb(monthlySpendEtb)} of {formatEtb(tariffs.monthlyBudgetEtb)} used in the last 30 days
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={onOpenAnalytics}
                    className="min-h-[36px] px-3 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap"
                  >
                    View Analytics
                  </button>
                  <button
                    type="button"
                    onClick={() => setBudgetAlertDismissed(true)}
                    aria-label="Dismiss budget warning"
                    className="min-h-[36px] min-w-[36px] rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            )}

            {(upcomingEvents.length > 0 || upcomingHoliday) && (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  {upcomingEvents[0] && (
                    <button
                      type="button"
                      onClick={() => onSelectContact(upcomingEvents[0].number)}
                      className="flex items-center gap-1.5 font-semibold text-[#08246B] dark:text-white hover:text-[#FF6A00]"
                    >
                      <Cake size={14} className="text-[#FF6A00] shrink-0" />
                      <span>
                        {formatDisplayNameOrPhone(
                          upcomingEvents[0].name,
                          upcomingEvents[0].number,
                        )}
                        &apos;s {upcomingEvents[0].title}{' '}
                        <span className="text-[#FF6A00]">
                          ({upcomingEvents[0].isToday ? 'Today!' : `in ${upcomingEvents[0].daysUntil}d`})
                        </span>
                      </span>
                    </button>
                  )}
                  {upcomingHoliday && (
                    <span className="flex items-center gap-1.5 text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <FlaticonIcon name="fi-rr-calendar-star" className="text-[14px] text-[#FF6A00] shrink-0" />
                      <span>
                        {upcomingHoliday.name} (
                        {upcomingHoliday.isToday ? 'Today' : `in ${upcomingHoliday.daysUntil}d`})
                      </span>
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onOpenReminders}
                  className="text-xs font-semibold text-[#FF6A00] hover:underline whitespace-nowrap shrink-0"
                >
                  Open Wishes &amp; Alerts
                </button>
              </div>
            )}

            {unreturnedTriaged.length > 0 && (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#FF6A00]/40 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold text-[#08246B] dark:text-white tabular-nums">
                    Unreturned missed calls ({unreturnedTriaged.length})
                  </h2>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Urgent repeats &amp; VIPs prioritized first
                  </span>
                </div>

                <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
                  {unreturnedTriaged.map((item) => {
                    const missed = item.latest;
                    const label = formatDisplayNameOrPhone(
                      missed.name,
                      missed.number,
                    );
                    return (
                      <div
                        key={item.contactKey}
                        className="py-2.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                              item.urgent
                                ? 'bg-[#EF4444]/20 text-[#DC2626] dark:text-[#F87171]'
                                : 'bg-[#EF4444]/12 text-[#EF4444]'
                            }`}
                          >
                            <PhoneMissed size={15} />
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                              {item.isVip && (
                                <span className="inline-flex items-center gap-0.5 text-[11px] text-[#FF6A00] font-bold shrink-0">
                                  <Star size={11} className="fill-[#FF6A00]" />
                                  VIP
                                </span>
                              )}
                              <AutoScrollText
                                text={label}
                                className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug"
                              />
                              {item.attemptCount >= 2 && (
                                <span className="text-[11px] font-semibold text-[#DC2626] dark:text-[#F87171] tabular-nums shrink-0">
                                  · {item.attemptCount} missed · Urgent
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                              Missed {formatTime(missed.timestamp)} · {formatEthiopianShort(missed.timestamp)} EC · {item.patternLabel}
                            </p>
                          </div>
                        </div>

                        <div className="w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              scheduleCall({
                                number: missed.number,
                                name: missed.name,
                                scheduledFor:
                                  Date.now() + reminderPrefs.callbackDelayMinutes * 60_000,
                                note: 'Return missed call',
                                sourceCallId: missed.id,
                              })
                            }
                            className="min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            Remind {delayLabel}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              scheduleCall({
                                number: missed.number,
                                name: missed.name,
                                scheduledFor: Date.now() + 60 * 60_000,
                                note: 'Return missed call',
                                sourceCallId: missed.id,
                              })
                            }
                            className="min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            1h
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setQuickReplyTarget({
                                number: missed.number,
                                name: missed.name,
                              });
                            }}
                            className="min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            <MessageSquare size={12} className="text-[#FF6A00]" />
                            Reply
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              item.attemptIds.forEach((id) => dismissMissedCall(id));
                            }}
                            aria-label="Dismiss missed call reminder"
                            className="min-h-[36px] min-w-[36px] rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center active:scale-[0.97] transition-transform duration-150"
                          >
                            <X size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onCallBack(missed.number)}
                            className="min-h-[36px] px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            <Phone size={12} />
                            Call back
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {unansweredOutgoingList.length > 0 && (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#FF6A00]/40 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold text-[#08246B] dark:text-white tabular-nums">
                    Check on unanswered calls ({unansweredOutgoingList.length})
                  </h2>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Didn&apos;t answer your call · After {alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10} min
                  </span>
                </div>

                <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
                  {unansweredOutgoingList.map((item) => {
                    const outgoing = item.latest;
                    const label = formatDisplayNameOrPhone(
                      outgoing.name,
                      outgoing.number,
                    );
                    return (
                      <div
                        key={item.contactKey}
                        className="py-2.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <div className="w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                            <PhoneOutgoing size={15} />
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                              {item.isVip && (
                                <span className="inline-flex items-center gap-0.5 text-[11px] text-[#FF6A00] font-bold shrink-0">
                                  <Star size={11} className="fill-[#FF6A00]" />
                                  VIP
                                </span>
                              )}
                              <AutoScrollText
                                text={label}
                                className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug"
                              />
                              {item.attemptCount >= 2 && (
                                <span className="text-[11px] font-semibold text-[#FF6A00] tabular-nums shrink-0">
                                  · {item.attemptCount}× tried
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                              Called {formatTime(outgoing.timestamp)} · {formatEthiopianShort(outgoing.timestamp)} EC · No answer ({item.elapsedMinutes}m ago)
                            </p>
                          </div>
                        </div>

                        <div className="w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              scheduleCall({
                                number: outgoing.number,
                                name: outgoing.name,
                                scheduledFor: Date.now() + 15 * 60_000,
                                note: 'Check on unanswered call',
                                sourceCallId: outgoing.id,
                              })
                            }
                            className="min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            Remind 15m
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setQuickReplyTarget({
                                number: outgoing.number,
                                name: outgoing.name,
                              });
                            }}
                            className="min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            <MessageSquare size={12} className="text-[#FF6A00]" />
                            Message
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              item.attemptIds.forEach((id) => dismissMissedCall(id));
                            }}
                            aria-label="Dismiss unanswered call check-in"
                            className="min-h-[36px] min-w-[36px] rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center active:scale-[0.97] transition-transform duration-150"
                          >
                            <X size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onCallBack(outgoing.number)}
                            className="min-h-[36px] px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            <Phone size={12} />
                            Call again
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {pendingScheduled.length > 0 && (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Pending scheduled calls ({pendingScheduled.length})
                  </h2>
                  <button
                    type="button"
                    onClick={onOpenReminders}
                    className="text-xs font-semibold text-[#FF6A00] hover:underline"
                  >
                    Manage all
                  </button>
                </div>

                <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
                  {pendingScheduled.map((item) => (
                    <div
                      key={item.id}
                      className="py-2.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2.5"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <div className="w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                          <Clock size={15} />
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <AutoScrollText
                            text={formatDisplayNameOrPhone(item.name, item.number)}
                            className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug"
                          />
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                            <span className="font-semibold text-[#FF6A00]">
                              {formatScheduledCountdown(item.scheduledFor)}
                            </span>{' '}
                            · {formatScheduledLabel(item)}
                          </p>
                        </div>
                      </div>
                      <div className="w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => snoozeScheduledCall(item.id, 15)}
                          className="min-h-[34px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white"
                        >
                          +15m
                        </button>
                        <button
                          type="button"
                          onClick={() => completeScheduledCall(item.id)}
                          className="min-h-[34px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1"
                        >
                          <Check size={12} />
                          Done
                        </button>
                        <button
                          type="button"
                          onClick={() => onCallBack(item.number)}
                          className="min-h-[34px] px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1"
                        >
                          <Phone size={12} />
                          Call
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {actionNeededCount === 0 && (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center mx-auto">
                  <Check size={20} />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h2 className="text-base font-semibold text-[#08246B] dark:text-white">
                    All caught up
                  </h2>
                  <p className="text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    No unreturned missed calls, overdue schedules, or airtime budget alerts right now.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickScheduleOpen(true)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap"
                >
                  Schedule New Call
                </button>
              </div>
            )}
          </div>
        )}

        {activeCategory === 'vip' && (
          <div className="space-y-4">
            {vipContactsList.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
                  <Star size={20} />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h2 className="text-base font-semibold text-[#08246B] dark:text-white">
                    No VIP favourites yet
                  </h2>
                  <p className="text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Tap the star icon inside any call or contact profile to pin VIP numbers here and prioritize their missed call alerts.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCategory('log')}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap"
                >
                  Browse Call Log
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden">
                {vipContactsList.map((vip) => {
                  const displayName = formatDisplayNameOrPhone(
                    vip.name,
                    vip.number,
                  );
                  const fullVipTag = vip.tag?.trim() || '';
                  return (
                    <div
                      key={vip.key}
                      className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[var(--dark-surface)] hover:bg-[#EEF2F6]/60 dark:hover:bg-[var(--dark-elevated-60)] transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectContact(vip.number)}
                        className="flex items-center gap-3 min-w-0 text-left flex-1"
                      >
                        <ContactAvatar name={vip.name || null} number={vip.number} size="md" />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <AutoScrollText
                              text={displayName}
                              className="text-sm font-semibold text-[#08246B] dark:text-white leading-tight"
                            />
                            {fullVipTag && (
                              <span
                                title={fullVipTag}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#FF6A00] shrink-0"
                              >
                                <Tag size={11} className="shrink-0" />
                                <span>{fullVipTag}</span>
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words">
                            {vip.number}
                            {vip.lastTimestamp > 0
                              ? ` · Last ${formatTime(vip.lastTimestamp)}`
                              : ''}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectContact(vip.number)}
                          className="min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1"
                        >
                          <User size={13} className="text-[#FF6A00]" />
                          Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(vip.rawFavorite)}
                          aria-label={`Remove ${displayName} from VIP`}
                          className="min-h-[38px] min-w-[38px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15"
                        >
                          <Star size={15} className="fill-[#FF6A00]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onCallBack(vip.number)}
                          aria-label={`Call ${displayName}`}
                          className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1"
                        >
                          <Phone size={13} />
                          Call
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeCategory === 'tools' && (
          <div className="space-y-4">
            {/* Quick Shortcuts & Hotlines */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  setQuickScheduleOpen(true);
                }}
                className="min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center gap-2.5 text-left transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Clock size={16} />
                </span>
                <span className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words">
                  Schedule Call
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  openUssdModal('all');
                }}
                className="min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center gap-2.5 text-left transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-[#8B5CF6]/15 text-[#8B5CF6] flex items-center justify-center shrink-0">
                  <Hash size={16} />
                </span>
                <span className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words">
                  Carrier USSD
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  openUssdModal('emergency');
                }}
                className="min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#EF4444] flex items-center gap-2.5 text-left transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-[#EF4444]/15 text-[#EF4444] flex items-center justify-center shrink-0">
                  <ShieldAlert size={16} />
                </span>
                <span className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words">
                  Emergency Hotlines
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  setRideDeliveryOpen(true);
                }}
                className="min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center gap-2.5 text-left transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Car size={16} />
                </span>
                <span className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words">
                  Ride &amp; Delivery
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  triggerCallImport();
                }}
                className="min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center gap-2.5 text-left transition-colors col-span-2 lg:col-span-1"
              >
                <span className="w-8 h-8 rounded-xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0">
                  <Upload size={16} />
                </span>
                <span className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words">
                  Import CSV/JSON/TXT
                </span>
              </button>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Car size={18} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                      Ethiopian Ride &amp; Delivery Short Calls
                    </h2>
                    <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      RIDE 8294, Yango 8610, beU 9533, klik 664, Wanza 9575, Eshi 670 &amp; more — works offline
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRideDeliveryOpen(true)}
                  className="text-xs font-semibold text-[#FF6A00] hover:underline whitespace-nowrap"
                >
                  Open full directory
                </button>
              </div>

              <div
                role="group"
                aria-label="Filter ride and delivery services"
                className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"
              >
                {[
                  { key: 'all' as const, label: 'All', count: ETHIOPIAN_RIDE_SHORT_CALLS.length },
                  ...RIDE_DELIVERY_CATEGORIES.map((cat) => ({
                    key: cat.key,
                    label: cat.shortLabel,
                    count: ETHIOPIAN_RIDE_SHORT_CALLS.filter((i) => i.category === cat.key).length,
                  })),
                ].map((opt) => {
                  const selected = rideFilter === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setRideFilter(opt.key)}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-xs'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="font-mono tabular-nums text-[10px] opacity-75">
                        {opt.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {ETHIOPIAN_RIDE_SHORT_CALLS.filter(
                  (item) => rideFilter === 'all' || item.category === rideFilter,
                ).map((ride) => {
                  const iconBox =
                    ride.category === 'food'
                      ? 'bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]'
                      : ride.category === 'courier'
                        ? 'bg-[#2563EB]/12 text-[#2563EB] dark:text-[#60A5FA]'
                        : 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]';
                  return (
                    <a
                      key={ride.id}
                      href={toDialableUssdHref(ride.number)}
                      onClick={() =>
                        showNotice(`Opening dialer for ${ride.label} (${ride.number})...`)
                      }
                      className="min-h-[56px] px-3 py-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/70 dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] flex items-center justify-between gap-2 transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${iconBox}`}
                        >
                          {ride.category === 'food' ? (
                            <UtensilsCrossed size={14} />
                          ) : ride.category === 'courier' ? (
                            <Package size={14} />
                          ) : (
                            <Car size={14} />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                            {ride.label}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                            {ride.amharicLabel}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm font-mono font-bold tabular-nums text-[#FF6A00] shrink-0">
                        {ride.number}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#EF4444]/12 text-[#EF4444] flex items-center justify-center shrink-0">
                    <ShieldAlert size={18} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                      Ethiopian Emergency Hotlines
                    </h2>
                    <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      One-tap dial for police, fire emergency, ambulance, and public utilities
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openUssdModal('emergency')}
                  className="text-xs font-semibold text-[#FF6A00] hover:underline whitespace-nowrap"
                >
                  Open full directory
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {ETHIOPIAN_EMERGENCY_HOTLINES.map((hotline) => {
                  const isUrgent = hotline.category !== 'utility';
                  return (
                    <a
                      key={hotline.id}
                      href={toDialableUssdHref(hotline.number)}
                      onClick={() =>
                        showNotice(`Opening dialer for ${hotline.label} (${hotline.number})...`)
                      }
                      className="min-h-[56px] px-3 py-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/70 dark:bg-[var(--dark-canvas)] hover:border-[#EF4444] flex items-center justify-between gap-2 transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                            isUrgent
                              ? 'bg-[#EF4444]/12 text-[#EF4444]'
                              : 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                          }`}
                        >
                          {hotline.id === 'fire' ? (
                            <Flame size={14} />
                          ) : hotline.category === 'medical' ? (
                            <HeartPulse size={14} />
                          ) : hotline.category === 'utility' ? (
                            <Wrench size={14} />
                          ) : (
                            <ShieldAlert size={14} />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                            {hotline.label}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                            {hotline.amharicLabel}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-sm font-mono font-bold tabular-nums shrink-0 ${
                          isUrgent ? 'text-[#EF4444]' : 'text-[#FF6A00]'
                        }`}
                      >
                        {hotline.number}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </CategoryPanel>
      </div>

      {quickActionsStyle !== 'top-strip' && (
        <QuickActionsMenu
          style={quickActionsStyle}
          isActive={isActive}
          handlers={quickActionsHandlers}
        />
      )}

      <QuickReplyModal
        target={quickReplyTarget}
        onClose={() => setQuickReplyTarget(null)}
      />
      <QuickScheduleModal
        contact={null}
        open={quickScheduleOpen}
        onClose={() => setQuickScheduleOpen(false)}
      />
      <CarrierUssdModal
        open={ussdOpen}
        onClose={() => setUssdOpen(false)}
        initialCategory={ussdInitialCategory}
      />
      <RideDeliveryModal
        open={rideDeliveryOpen}
        onClose={() => setRideDeliveryOpen(false)}
      />
      <ImportPreviewModal
        pending={pendingImport}
        onClose={() => setPendingImport(null)}
        onConfirm={handleConfirmImport}
      />
      {achievementsOpen && (
        <Suspense fallback={null}>
          <AchievementsModal
            open={achievementsOpen}
            onClose={() => setAchievementsOpen(false)}
            initialTab={achievementsTab}
            onSelectContact={onSelectContact}
          />
        </Suspense>
      )}
    </div>
  );
}, areActiveTabPropsEqual);
