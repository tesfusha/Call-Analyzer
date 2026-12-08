import { startTransition, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Bell,
  BellOff,
  BellRing,
  Cake,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  MessageSquare,
  MoreHorizontal,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Plus,
  Search,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { CategoryPanel, CategoryTabs, type CategoryItem } from '@/src/components/CategoryTabs';
import { ContactAvatar } from '@/src/components/ContactAvatar';
import { CustomSelect } from '@/src/components/CustomSelect';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { QuickReplyModal, type QuickReplyTarget } from '@/src/components/QuickReplyModal';
import { SimpleScheduleTimePicker } from '@/src/components/SimpleScheduleTimePicker';
import {
  isNativeCapacitor,
  openBatteryOptimizationSettings,
  openExactAlarmSettings,
} from '@/src/lib/capacitor';
import {
  DEFAULT_RELATIONSHIP_TAGS,
  getContactKey,
  getFrequentAndLongCallers,
  getUpcomingContactEvents,
} from '@/src/lib/contacts';
import {
  getEthiopianMonthName,
  getHolidaysInGregorianYearOrUpcoming,
} from '@/src/lib/ethiopianCalendar';
import { downloadTextFile } from '@/src/lib/export';
import { formatDateTime, formatDuration } from '@/src/lib/format';
import {
  findLongGapReturnCalls,
  findUnansweredOutgoingCalls,
  getEatWeekKey,
  quietContactsAnalysis,
  triageUnreturnedMissedCalls,
  type QuietContact,
} from '@/src/lib/reminders';
import {
  buildScheduledCallIcs,
  formatScheduledCountdown,
  formatScheduledLabel,
  parseDateTimeLocalValue,
  toDateTimeLocalValue,
  validateScheduledTime,
} from '@/src/lib/schedule';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';
import { useCalls } from '@/src/store/CallsContext';

type RemindersCategory = 'action' | 'wishes' | 'quiet';

const REMINDERS_META: Record<RemindersCategory, { title: string; description: string }> = {
  action: {
    title: 'Follow-ups & Callbacks',
    description: 'Scheduled callbacks and unreturned missed calls',
  },
  wishes: {
    title: 'Birthdays & Wishes',
    description: 'Upcoming birthdays and Ethiopian holiday greetings',
  },
  quiet: {
    title: 'Reconnect',
    description: 'Regular contacts you have not spoken with lately',
  },
};

function formatMutedAlertLabel(
  rawKey: string,
  contacts: Record<string, { name?: string; number?: string }>,
  holidays: Array<{ key: string; name: string }>,
): string {
  const colonIdx = rawKey.indexOf(':');
  const prefix = colonIdx >= 0 ? rawKey.slice(0, colonIdx) : '';
  const target = colonIdx >= 0 ? rawKey.slice(colonIdx + 1) : rawKey;
  if (prefix === 'holiday') {
    const match = holidays.find((h) => h.key === target);
    return match ? `${match.name} (Holiday)` : `${target} (Holiday)`;
  }
  const profile = contacts[target];
  const label = profile ? formatDisplayNameOrPhone(profile.name, profile.number || target) : target;
  if (prefix === 'quiet') return `${label} (Reconnect)`;
  if (prefix === 'missed') return `${label} (Missed)`;
  if (prefix === 'longgap') return `${label} (Return)`;
  if (prefix === 'bday') return `${label} (Birthday)`;
  if (prefix === 'sched') return 'Scheduled call';
  return rawKey;
}

export function RemindersModal({
  open,
  onClose,
  onCallBack,
  onSelectContact,
  initialCategory = 'action',
}: {
  open: boolean;
  onClose: () => void;
  onCallBack: (number: string) => void;
  onSelectContact: (number: string) => void;
  initialCategory?: RemindersCategory;
}) {
  const {
    calls,
    contacts,
    favorites,
    scheduledCalls,
    calendarPrefs,
    reminderPrefs,
    alertTypePrefs,
    isAlertsSnoozedToday,
    snoozeAlertsForToday,
    resumeSnoozedAlertsToday,
    readAlertSet,
    markAllAlertsRead,
    dismissedMissedIds,
    mutedAlertKeys,
    mutedAlertSet,
    muteAlertKey,
    unmuteAlertKey,
    dismissMissedCall,
    dismissLongGapCall,
    scheduleCall,
    completeScheduledCall,
    snoozeScheduledCall,
    removeScheduledCall,
    notificationsEnabled,
    setNotificationsEnabled,
    notificationPermission,
    requestAlertPermissions,
    nativeAlarmReliability,
    refreshNativeAlarmReliability,
    sentWishes,
    snoozedQuietUntil,
    snoozeQuietContact,
    reconnectProgress,
    recordQuietReconnect,
    openWishComposer,
    showNotice,
  } = useCalls();

  useLockBodyScroll(open);
  const prefersReducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<RemindersCategory>('action');
  const [recipientFilter, setRecipientFilter] = useState<string>('all');
  const [wishSearch, setWishSearch] = useState('');
  const [selectedHolidayId, setSelectedHolidayId] = useState('');
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [showAllWishRecipients, setShowAllWishRecipients] = useState(false);
  const [openActionMenuKey, setOpenActionMenuKey] = useState<string | null>(null);
  const [dismissedPermBanner, setDismissedPermBanner] = useState(false);
  const [newSchedOpen, setNewSchedOpen] = useState(false);
  const [schedContactQuery, setSchedContactQuery] = useState('');
  const [schedNumber, setSchedNumber] = useState('');
  const [schedName, setSchedName] = useState('');
  const [schedAt, setSchedAt] = useState(() =>
    toDateTimeLocalValue(Date.now() + 60 * 60_000),
  );
  const [schedNote, setSchedNote] = useState('');
  const [quietFilter, setQuietFilter] = useState<'all' | 'family' | 'friends' | 'business'>('all');
  const [showAllQuiet, setShowAllQuiet] = useState(false);
  const [dormantOpen, setDormantOpen] = useState(false);
  const [openSnoozeKey, setOpenSnoozeKey] = useState<string | null>(null);
  const [mutedUndo, setMutedUndo] = useState<{ key: string; label: string } | null>(null);
  const [quickReplyTarget, setQuickReplyTarget] = useState<QuickReplyTarget | null>(null);
  const [secondaryTabsReady, setSecondaryTabsReady] = useState(false);
  const bodyScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      setSecondaryTabsReady(false);
      return;
    }
    setActiveCategory(initialCategory);
    setOpenSnoozeKey(null);
    setOpenActionMenuKey(null);
    setShowAllEvents(false);
    setShowAllWishRecipients(false);
    setShowAllQuiet(false);
    setDormantOpen(false);
    setMutedUndo(null);
    setDismissedPermBanner(false);
    setSchedAt(toDateTimeLocalValue(Date.now() + 60 * 60_000));
    if (isNativeCapacitor()) {
      void refreshNativeAlarmReliability();
    }
    const rafId = window.requestAnimationFrame(() => {
      startTransition(() => {
        setSecondaryTabsReady(true);
      });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [open, initialCategory, refreshNativeAlarmReliability]);

  useEffect(() => {
    setOpenActionMenuKey(null);
    setOpenSnoozeKey(null);
  }, [activeCategory]);

  useEffect(() => {
    if (open && newSchedOpen) {
      setSchedAt(toDateTimeLocalValue(Date.now() + 60 * 60_000));
    }
  }, [open, newSchedOpen]);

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
  }, [activeCategory, open]);

  useBackHandler({
    id: 'reminders-modal',
    active: open,
    priority: 45,
    onBack: onClose,
  });

  useBackHandler({
    id: 'reminders-new-schedule-form',
    active: open && newSchedOpen,
    priority: 48,
    onBack: () => setNewSchedOpen(false),
    hasUnsavedChanges: () =>
      Boolean(schedNumber.trim() || schedName.trim() || schedNote.trim()),
    unsavedMessage: 'You have an unsaved scheduled call draft. Discard it and go back?',
  });

  const pendingScheduled = useMemo(() => {
    if (!open) return [];
    return scheduledCalls
      .filter((s) => s.status === 'pending' && !mutedAlertSet.has(`sched:${s.id}`))
      .sort((a, b) => a.scheduledFor - b.scheduledFor);
  }, [open, scheduledCalls, mutedAlertSet]);

  const computeWishes = open && (secondaryTabsReady || activeCategory === 'wishes');
  const computeQuiet = open && (secondaryTabsReady || activeCategory === 'quiet');

  const upcomingHolidays = useMemo(() => {
    if (!computeWishes) return [];
    return getHolidaysInGregorianYearOrUpcoming(
      new Date(),
      Math.max(365, reminderPrefs.eventLeadDays),
      calendarPrefs.defaultLang,
    ).filter((h) => !mutedAlertSet.has(`holiday:${h.key}`));
  }, [computeWishes, reminderPrefs.eventLeadDays, calendarPrefs.defaultLang, mutedAlertSet]);
  const upcomingEvents = useMemo(() => {
    if (!computeWishes) return [];
    return getUpcomingContactEvents(
      contacts,
      calls,
      Math.max(14, reminderPrefs.eventLeadDays),
    ).filter((evt) => !mutedAlertSet.has(`bday:${evt.contactKey}`));
  }, [computeWishes, contacts, calls, reminderPrefs.eventLeadDays, mutedAlertSet]);
  const frequentAndLong = useMemo(() => {
    if (!open || activeCategory !== 'wishes') return [];
    return getFrequentAndLongCallers(calls, contacts);
  }, [open, activeCategory, calls, contacts]);
  const quietAnalysis = useMemo(() => {
    if (!computeQuiet) return { active: [], dormant: [] };
    const now = new Date();
    const nowMs = now.getTime();
    const analysis = quietContactsAnalysis(calls, {
      now,
      contacts,
      favorites: Array.from(favorites),
      maxIntervalDays: reminderPrefs.quietContactDays,
    });
    const active = analysis.active.filter((q) => {
      const snoozedUntil = snoozedQuietUntil[q.contactKey] ?? 0;
      return !mutedAlertSet.has(`quiet:${q.contactKey}`) && snoozedUntil <= nowMs;
    });
    const dormant = analysis.dormant.filter(
      (q) => !mutedAlertSet.has(`quiet:${q.contactKey}`),
    );
    return { active, dormant };
  }, [computeQuiet, calls, contacts, favorites, reminderPrefs.quietContactDays, mutedAlertSet, snoozedQuietUntil]);

  const quiet = quietAnalysis.active;

  const quietCategoryCounts = useMemo(() => {
    if (!open || activeCategory !== 'quiet') {
      return { all: quiet.length, family: 0, friends: 0, business: 0 };
    }
    let family = 0;
    let friends = 0;
    let business = 0;
    quiet.forEach((q) => {
      const lower = q.tag.trim().toLowerCase();
      if (lower.includes('family')) family += 1;
      else if (lower.includes('friend')) friends += 1;
      else if (lower.includes('business') || lower.includes('work') || lower.includes('coworker')) {
        business += 1;
      }
    });
    return { all: quiet.length, family, friends, business };
  }, [open, activeCategory, quiet]);

  const filteredQuiet = useMemo(() => {
    if (!open || activeCategory !== 'quiet') return [];
    if (quietFilter === 'all') return quiet;
    return quiet.filter((q) => {
      const lower = q.tag.trim().toLowerCase();
      if (quietFilter === 'family') return lower.includes('family');
      if (quietFilter === 'friends') return lower.includes('friend');
      return lower.includes('business') || lower.includes('work') || lower.includes('coworker');
    });
  }, [open, activeCategory, quiet, quietFilter]);

  const displayedQuiet = useMemo(() => {
    if (!open || activeCategory !== 'quiet') return [];
    return showAllQuiet ? filteredQuiet : filteredQuiet.slice(0, 5);
  }, [open, activeCategory, filteredQuiet, showAllQuiet]);

  const currentYear = new Date().getFullYear();
  const weekKey = getEatWeekKey();
  const weeklyGoal = Math.max(1, Math.min(14, Math.round(reminderPrefs.weeklyReconnectGoal ?? 3)));
  const weeklyContactedCount =
    reconnectProgress.weekKey === weekKey ? reconnectProgress.contactedKeys.length : 0;

  const hasSentWishThisYear = (cKey: string, occKey: string) =>
    sentWishes.some(
      (w) => w.contactKey === cKey && w.occasionKey === occKey && w.year === currentYear,
    );

  const unreturnedTriaged = useMemo(() => {
    if (!open) return [];
    return triageUnreturnedMissedCalls(calls, dismissedMissedIds, favorites).filter(
      (item) => !mutedAlertSet.has(`missed:${item.contactKey}`),
    );
  }, [open, calls, dismissedMissedIds, favorites, mutedAlertSet]);
  const unreturned = useMemo(
    () => unreturnedTriaged.map((item) => item.latest),
    [unreturnedTriaged],
  );
  const longGapReturnCalls = useMemo(() => {
    if (!open || alertTypePrefs.longGapCalls === false) return [];
    return findLongGapReturnCalls(calls, {
      contacts,
      favorites: Array.from(favorites),
      minGapDays: alertTypePrefs.longGapDays ?? 30,
      maxAgeDays: 7,
    }).filter(
      (item) =>
        !dismissedMissedIds.has(`longgap:${item.id}`) &&
        !mutedAlertSet.has(`longgap:${item.contactKey}`),
    );
  }, [
    open,
    alertTypePrefs.longGapCalls,
    alertTypePrefs.longGapDays,
    calls,
    contacts,
    favorites,
    dismissedMissedIds,
    mutedAlertSet,
  ]);

  const unansweredOutgoingList = useMemo(() => {
    if (!open || alertTypePrefs.unansweredOutgoingReminderEnabled === false) return [];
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
    open,
    alertTypePrefs.unansweredOutgoingReminderEnabled,
    alertTypePrefs.unansweredOutgoingReminderDelayMinutes,
    reminderPrefs.onlySavedContactsReminder,
    calls,
    dismissedMissedIds,
    favorites,
    contacts,
    mutedAlertSet,
  ]);

  const allActiveAlertKeys = useMemo(() => {
    if (!open) return [];
    const keys: string[] = [];
    longGapReturnCalls.forEach((item) => keys.push(`longgap:${item.id}`));
    unreturned.forEach((m) => keys.push(`missed:${m.id}`));
    unansweredOutgoingList.forEach((item) => keys.push(`outgoing:${item.latest.id}`));
    pendingScheduled.forEach((s) => keys.push(`sched:${s.id}:${s.scheduledFor}`));
    upcomingEvents.forEach((e) => keys.push(`bday:${e.id}:${e.daysUntil}`));
    upcomingHolidays.forEach((h) => keys.push(`holiday:${h.key}:${h.daysUntil}`));
    return keys;
  }, [
    open,
    longGapReturnCalls,
    unreturned,
    unansweredOutgoingList,
    pendingScheduled,
    upcomingEvents,
    upcomingHolidays,
  ]);

  const unreadAlertKeys = useMemo(() => {
    if (!open) return [];
    return allActiveAlertKeys.filter((k) => !readAlertSet.has(k));
  }, [open, allActiveAlertKeys, readAlertSet]);

  const unifiedContacts = useMemo(() => {
    if (!open || activeCategory !== 'wishes') return [];
    const byKey = new Map<
      string,
      {
        key: string;
        number: string;
        name: string;
        tag: string;
        count: number;
        duration: number;
        isSaved: boolean;
        subtitle: string;
      }
    >();

    frequentAndLong.forEach((caller) => {
      const reasonLabel =
        caller.reason === 'both'
          ? 'Frequent & long-time caller'
          : caller.reason === 'frequent'
            ? 'Frequent caller'
            : 'Long-time caller';
      byKey.set(caller.key, {
        key: caller.key,
        number: caller.number,
        name: caller.name,
        tag: caller.tag,
        count: caller.count,
        duration: caller.duration,
        isSaved: Boolean(contacts[caller.key]),
        subtitle: `${caller.count} calls · ${formatDuration(caller.duration)} · ${reasonLabel}`,
      });
    });

    Object.values(contacts).forEach((profile) => {
      const existing = byKey.get(profile.key);
      if (existing) {
        existing.name = profile.name || existing.name;
        existing.tag = profile.tag || existing.tag;
        existing.number = profile.number || existing.number;
        existing.isSaved = true;
      } else {
        byKey.set(profile.key, {
          key: profile.key,
          number: profile.number,
          name: profile.name,
          tag: profile.tag,
          count: 0,
          duration: 0,
          isSaved: true,
          subtitle: 'Saved contact',
        });
      }
    });

    return [...byKey.values()].sort((a, b) => {
      if (a.isSaved !== b.isSaved) return a.isSaved ? -1 : 1;
      if (b.count !== a.count) return b.count - a.count;
      return a.name.localeCompare(b.name);
    });
  }, [open, activeCategory, frequentAndLong, contacts]);

  const filteredWishRecipients = useMemo(() => {
    if (!open || activeCategory !== 'wishes') return [];
    const q = wishSearch.trim().toLowerCase();
    return unifiedContacts.filter((item) => {
      if (
        recipientFilter !== 'all' &&
        item.tag.toLowerCase() !== recipientFilter.toLowerCase()
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.number.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      );
    });
  }, [open, activeCategory, unifiedContacts, recipientFilter, wishSearch]);

  const filteredScheduleContacts = useMemo(() => {
    if (!open || !newSchedOpen) return [];
    const q = schedContactQuery.trim().toLowerCase();
    const list = Object.values(contacts).sort((a, b) => a.name.localeCompare(b.name));
    if (!q) return list;
    return list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.number.toLowerCase().includes(q) ||
        c.tag.toLowerCase().includes(q),
    );
  }, [open, newSchedOpen, contacts, schedContactQuery]);

  const holidayUid = (h: (typeof upcomingHolidays)[number]) =>
    `${h.key}-${h.ethiopian.year}-${h.ethiopian.month}-${h.ethiopian.day}`;

  const activeHoliday =
    upcomingHolidays.find((h) => holidayUid(h) === selectedHolidayId) ??
    upcomingHolidays[0] ??
    null;

  const handleAlertAction = async () => {
    let permission = notificationPermission;
    if (permission !== 'granted') {
      permission = await requestAlertPermissions();
      if (permission !== 'granted') return;
    }
    setNotificationsEnabled(true);
    showNotice('Alerts enabled.', 'success');
  };

  const categories: Array<CategoryItem<RemindersCategory>> = [
    {
      key: 'action',
      label: 'Follow-ups',
      icon: Clock,
      count:
        longGapReturnCalls.length +
        unreturned.length +
        unansweredOutgoingList.length +
        pendingScheduled.length,
    },
    {
      key: 'wishes',
      label: 'Wishes',
      flaticon: 'fi-rr-gift',
      count: upcomingEvents.length + upcomingHolidays.length,
    },
    {
      key: 'quiet',
      label: 'Reconnect',
      icon: UserCheck,
      count: quiet.length,
    },
  ];

  const activeMeta = REMINDERS_META[activeCategory];

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="reminders-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.06 : 0.1 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="reminders-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0.06 : 0.11, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[86dvh] sm:h-[650px] max-h-[92dvh] overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Wishes and Alerts"
          >
        {/* Compact Pinned Header + Quick Alert Strip + Category Tabs */}
        <div className="shrink-0 px-4 pt-4 pb-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 flex items-center justify-center text-[#FF6A00] shrink-0">
                <Bell size={16} />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-bold text-[#08246B] dark:text-white leading-tight">
                  Wishes &amp; Alerts
                </h2>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug truncate">
                  {activeMeta.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {(notificationPermission !== 'granted' || !notificationsEnabled) && (
                <button
                  type="button"
                  onClick={() => void handleAlertAction()}
                  className="min-h-[34px] px-2.5 py-1 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/40 text-[11px] font-semibold text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white whitespace-nowrap shrink-0 transition-colors"
                >
                  Allow
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notifications"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={unreadAlertKeys.length === 0}
                onClick={() => markAllAlertsRead(allActiveAlertKeys)}
                className="min-h-[32px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-45 flex items-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <CheckCheck size={13} className="text-[#FF6A00]" />
                {unreadAlertKeys.length > 0 ? `Mark read (${unreadAlertKeys.length})` : 'All read'}
              </button>

              <button
                type="button"
                onClick={() =>
                  isAlertsSnoozedToday ? resumeSnoozedAlertsToday() : snoozeAlertsForToday()
                }
                className={`min-h-[32px] px-2.5 py-1 rounded-xl border text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  isAlertsSnoozedToday
                    ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                    : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                }`}
              >
                <BellOff size={12} />
                {isAlertsSnoozedToday ? 'Snoozed · Resume' : 'Snooze today'}
              </button>
            </div>
          </div>

          <CategoryTabs
            items={categories}
            activeKey={activeCategory}
            onChange={setActiveCategory}
            ariaLabel="Wishes and alerts categories"
            variant="inset"
          />
        </div>

        {/* Dedicated Scrollable Body */}
        <div
          ref={bodyScrollRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 pb-[calc(1.5rem+var(--ca-inset-bottom))] sm:pb-5"
        >
        <CategoryPanel
          activeKey={activeCategory}
          label={activeMeta.title}
          transitionStyle="fade"
          className="space-y-5"
        >
        {/* Birthdays & Events */}
        {activeCategory === 'wishes' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Cake size={15} className="text-[#FF6A00]" />
                <h3 className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Upcoming birthdays ({upcomingEvents.length})
                </h3>
              </div>
              {upcomingEvents.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllEvents((prev) => !prev)}
                  className="text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap"
                >
                  {showAllEvents ? 'Show top 3' : `Show all (${upcomingEvents.length})`}
                </button>
              )}
            </div>

            {upcomingEvents.length === 0 ? (
              <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
                No upcoming birthdays in the next {Math.max(14, reminderPrefs.eventLeadDays)} days. Tap any contact to add a birthday.
              </p>
            ) : (
              <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {(showAllEvents ? upcomingEvents : upcomingEvents.slice(0, 3)).map((evt) => {
                  const display = formatDisplayNameOrPhone(evt.name, evt.number);
                  const openedThisYear = hasSentWishThisYear(evt.contactKey, evt.id);
                  const profile = contacts[evt.contactKey];
                  return (
                    <div key={evt.id} className="py-3 flex items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectContact(evt.number);
                        }}
                        className="min-w-0 flex-1 text-left space-y-0.5"
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                            {display}
                          </p>
                          {evt.tag && (
                            <span className="text-xs font-medium text-[#FF6A00]">{evt.tag}</span>
                          )}
                          {openedThisYear && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/12 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                              <Check size={10} />
                              Sent · {currentYear}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                          {evt.title} ·{' '}
                          {evt.calendar === 'ethiopian'
                            ? `${getEthiopianMonthName(evt.month, 'english')} ${evt.day} EC`
                            : `${evt.month}/${evt.day} GC`}{' '}
                          ·{' '}
                          <span className="font-semibold text-[#FF6A00]">
                            {evt.isToday ? 'Today!' : `In ${evt.daysUntil}d`}
                          </span>
                        </p>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            openWishComposer({
                              contactNumber: evt.number,
                              contactName: display,
                              contactKey: evt.contactKey,
                              tag: evt.tag,
                              occasionType: 'birthday',
                              occasionKey: evt.id,
                              occasionName: evt.title,
                              telegramUsername: profile?.telegramUsername,
                              instagramUsername: profile?.instagramUsername,
                            })
                          }
                          className="min-h-[38px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1 active:scale-[0.97] transition-transform duration-150"
                        >
                          <MessageSquare size={13} className="text-[#FF6A00]" />
                          Wish
                        </button>
                        <button
                          type="button"
                          onClick={() => onCallBack(evt.number)}
                          aria-label={`Call ${display}`}
                          className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 active:scale-[0.97] transition-transform duration-150"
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

        {/* Ethiopian Holiday Wishes for Saved & Frequent Callers */}
        {activeCategory === 'wishes' && (
          <div className="space-y-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <FlaticonIcon name="fi-rr-calendar-star" className="text-[15px] text-[#FF6A00]" />
                <h3 className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Holiday greetings ({filteredWishRecipients.length})
                </h3>
              </div>
              {upcomingHolidays.length > 0 && (
                <CustomSelect
                  ariaLabel="Choose Ethiopian holiday occasion"
                  value={activeHoliday ? holidayUid(activeHoliday) : ''}
                  variant="inset"
                  fullWidth
                  autoScroll={false}
                  showSublabel
                  flaticon="fi-rr-calendar-star"
                  options={upcomingHolidays.map((h) => ({
                    value: holidayUid(h),
                    label: h.name,
                    sublabel: h.isToday ? 'Today!' : `In ${h.daysUntil}d`,
                  }))}
                  onChange={setSelectedHolidayId}
                />
              )}
            </div>

            {activeHoliday && (
              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums px-0.5">
                <span className="font-semibold text-[#08246B] dark:text-white">
                  {activeHoliday.name}
                </span>{' '}
                · {getEthiopianMonthName(activeHoliday.ethiopian.month, 'english')}{' '}
                {activeHoliday.ethiopian.day}, {activeHoliday.ethiopian.year} EC ·{' '}
                <span className="font-semibold text-[#FF6A00]">
                  {activeHoliday.isToday ? 'Today' : `In ${activeHoliday.daysUntil}d`}
                </span>
              </p>
            )}

            <div className="flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
                />
                <input
                  type="search"
                  value={wishSearch}
                  onChange={(e) => setWishSearch(e.target.value)}
                  placeholder="Search contact or number..."
                  className="w-full min-h-[38px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-8 pr-3 py-1.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
              <CustomSelect
                ariaLabel="Filter contacts by tag"
                value={recipientFilter}
                variant="inset"
                compact
                options={[
                  { value: 'all', label: 'All tags' },
                  ...DEFAULT_RELATIONSHIP_TAGS.map((tagOpt) => ({
                    value: tagOpt,
                    label: tagOpt,
                  })),
                ]}
                onChange={setRecipientFilter}
              />
            </div>

            {filteredWishRecipients.length === 0 ? (
              <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-2">
                No saved contacts or callers match this search or tag yet. Add contacts in Usage → Contacts.
              </p>
            ) : (
              <div className="space-y-2">
                <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(wishSearch.trim() || showAllWishRecipients
                    ? filteredWishRecipients
                    : filteredWishRecipients.slice(0, 12)
                  ).map((caller) => {
                    const holidayTitle = activeHoliday?.name ?? 'Holiday';
                    const holidayOccasionKey = activeHoliday?.key ?? 'holiday';
                    const display = formatDisplayNameOrPhone(caller.name, caller.number);
                    const openedThisYear = hasSentWishThisYear(caller.key, holidayOccasionKey);
                    const profile = contacts[caller.key];
                    return (
                      <div key={caller.key} className="py-2.5 flex items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectContact(caller.number);
                          }}
                          className="min-w-0 flex-1 text-left space-y-0.5"
                        >
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                              {display}
                            </span>
                            {caller.tag && (
                              <span className="text-xs font-medium text-[#FF6A00] shrink-0">
                                {caller.tag}
                              </span>
                            )}
                            {openedThisYear && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/12 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                                <Check size={10} />
                                Sent · {currentYear}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums truncate">
                            {caller.subtitle}
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            openWishComposer({
                              contactNumber: caller.number,
                              contactName: display,
                              contactKey: caller.key,
                              tag: caller.tag,
                              occasionType: 'holiday',
                              occasionKey: holidayOccasionKey,
                              occasionName: holidayTitle,
                              telegramUsername: profile?.telegramUsername,
                              instagramUsername: profile?.instagramUsername,
                            })
                          }
                          className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-[0.97] transition-transform duration-150"
                        >
                          <MessageSquare size={13} />
                          Send wish
                        </button>
                      </div>
                    );
                  })}
                </div>
                {!wishSearch.trim() && filteredWishRecipients.length > 12 && (
                  <button
                    type="button"
                    onClick={() => setShowAllWishRecipients((prev) => !prev)}
                    className="w-full min-h-[38px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]"
                  >
                    {showAllWishRecipients
                      ? 'Show top 12'
                      : `Show more (${filteredWishRecipients.length - 12} more)`}
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Back in Touch (30+ day return calls) */}
        {activeCategory === 'action' && longGapReturnCalls.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <PhoneIncoming size={15} className="text-[#10B981]" />
              <h3 className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Back in touch after {alertTypePrefs.longGapDays ?? 30}+ days ({longGapReturnCalls.length})
              </h3>
            </div>

            <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
              {longGapReturnCalls.map((item) => {
                const displayName = formatDisplayNameOrPhone(item.name || null, item.number);
                const profile = contacts[item.contactKey];
                const menuKey = `longgap:${item.id}`;
                const menuOpen = openActionMenuKey === menuKey;
                return (
                  <div key={item.id} className="py-3 space-y-2">
                    <div className="flex items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectContact(item.number);
                        }}
                        className="min-w-0 text-left space-y-0.5 flex-1"
                      >
                        <p className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug flex flex-wrap items-center gap-1.5">
                          {!readAlertSet.has(`longgap:${item.id}`) && (
                            <span
                              className="w-2 h-2 rounded-full bg-[#FF6A00] shrink-0"
                              aria-label="Unread alert"
                            />
                          )}
                          {item.direction === 'missed' ? (
                            <PhoneMissed size={13} className="text-[#FF6A00] shrink-0" />
                          ) : (
                            <PhoneIncoming size={13} className="text-[#10B981] shrink-0" />
                          )}
                          <span className="break-words">{displayName}</span>
                          <span className="text-xs font-mono font-bold tabular-nums text-[#FF6A00] shrink-0">
                            · {item.gapDays}d gap
                          </span>
                        </p>
                        <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words">
                          {[
                            item.direction === 'missed'
                              ? 'Missed call'
                              : item.duration > 0
                                ? `Incoming · ${formatDuration(item.duration)}`
                                : 'Incoming',
                            formatDateTime(item.timestamp),
                            item.sim || null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </button>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            openWishComposer({
                              contactNumber: item.number,
                              contactName: displayName,
                              contactKey: item.contactKey,
                              tag: item.tag || profile?.tag || undefined,
                              occasionType: 'reconnect',
                              occasionKey: `reconnect:${item.contactKey}`,
                              occasionName: 'Back in Touch',
                              telegramUsername: profile?.telegramUsername,
                              instagramUsername: profile?.instagramUsername,
                            })
                          }
                          className="min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1"
                        >
                          <MessageSquare size={13} className="text-[#FF6A00]" />
                          Say Hi
                        </button>
                        <button
                          type="button"
                          onClick={() => onCallBack(item.number)}
                          aria-label={`Call ${displayName}`}
                          className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap"
                        >
                          <Phone size={13} />
                          Call
                        </button>
                        <button
                          type="button"
                          aria-expanded={menuOpen}
                          aria-label={`More actions for ${displayName}`}
                          onClick={() =>
                            setOpenActionMenuKey((prev) => (prev === menuKey ? null : menuKey))
                          }
                          className={`min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center transition-colors ${
                            menuOpen
                              ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                              : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                          }`}
                        >
                          <MoreHorizontal size={15} />
                        </button>
                      </div>
                    </div>
                    {menuOpen && (
                      <div className="flex flex-wrap items-center gap-1.5 pl-1">
                        <button
                          type="button"
                          onClick={() => {
                            dismissLongGapCall(item.id);
                            setOpenActionMenuKey(null);
                          }}
                          className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1"
                        >
                          <Check size={12} />
                          Mark handled
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            muteAlertKey(`longgap:${item.contactKey}`);
                            setOpenActionMenuKey(null);
                            showNotice(`Muted return alerts for ${displayName}.`);
                          }}
                          className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#DC2626]/50 hover:text-[#DC2626] flex items-center gap-1"
                        >
                          <BellOff size={12} />
                          Mute contact
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Scheduled Calls */}
        {activeCategory === 'action' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-[#FF6A00]" />
                <h3 className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Scheduled calls ({pendingScheduled.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNewSchedOpen((prev) => !prev)}
                className="min-h-[34px] px-3 py-1 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap"
              >
                <Plus size={13} />
                {newSchedOpen ? 'Close' : 'Schedule call'}
              </button>
            </div>

            {!dismissedPermBanner &&
              isNativeCapacitor() &&
              (!notificationsEnabled ||
                notificationPermission !== 'granted' ||
                (nativeAlarmReliability.ready &&
                  (nativeAlarmReliability.exactAlarm !== 'granted' ||
                    (!nativeAlarmReliability.batteryOptimizationIgnored &&
                      nativeAlarmReliability.isAggressiveOem)))) && (
                <div className="rounded-xl border border-[#FF6A00]/35 bg-[#FFF4EB] dark:bg-[#FF6A00]/12 px-3 py-2 flex items-center justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <BellRing size={14} className="text-[#FF6A00] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-[11px] font-medium text-[#08246B] dark:text-white leading-snug">
                      {!notificationsEnabled || notificationPermission !== 'granted'
                        ? 'Notifications are off — scheduled reminders stay silent when closed.'
                        : nativeAlarmReliability.exactAlarm !== 'granted'
                          ? 'Closed-app reminders require Alarms & reminders permission.'
                          : `Allow Unrestricted battery on ${nativeAlarmReliability.oemFamily} for on-time alarms.`}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={async () => {
                        if (!notificationsEnabled || notificationPermission !== 'granted') {
                          await handleAlertAction();
                          void refreshNativeAlarmReliability();
                        } else if (nativeAlarmReliability.exactAlarm !== 'granted') {
                          await openExactAlarmSettings();
                          window.setTimeout(() => void refreshNativeAlarmReliability(), 500);
                        } else {
                          await openBatteryOptimizationSettings();
                          window.setTimeout(() => void refreshNativeAlarmReliability(), 600);
                        }
                      }}
                      className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold whitespace-nowrap"
                    >
                      {!notificationsEnabled || notificationPermission !== 'granted'
                        ? 'Allow'
                        : nativeAlarmReliability.exactAlarm !== 'granted'
                          ? 'Alarms'
                          : 'Battery'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDismissedPermBanner(true)}
                      aria-label="Dismiss permission hint"
                      className="min-h-[32px] min-w-[32px] rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center"
                    >
                      <X size={13} />
                    </button>
                  </div>
                </div>
              )}

            {newSchedOpen && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!schedNumber.trim()) {
                    showNotice('Enter a valid phone number.', 'warning');
                    return;
                  }
                  const parsed = parseDateTimeLocalValue(schedAt);
                  const checked = validateScheduledTime(parsed);
                  if (checked.ok === false) {
                    showNotice(checked.reason, 'warning');
                    return;
                  }
                  const created = scheduleCall({
                    number: schedNumber,
                    name: schedName || null,
                    scheduledFor: checked.scheduledFor,
                    note: schedNote || null,
                  });
                  if (!created) return;
                  setSchedNumber('');
                  setSchedName('');
                  setSchedNote('');
                  setSchedContactQuery('');
                  setNewSchedOpen(false);
                }}
                className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-3"
              >
                {Object.keys(contacts).length > 0 && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        Saved contact picker ({Object.keys(contacts).length})
                      </span>
                    </div>
                    <div className="relative">
                      <Search
                        size={13}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
                      />
                      <input
                        type="search"
                        value={schedContactQuery}
                        onChange={(e) => setSchedContactQuery(e.target.value)}
                        placeholder="Search saved contacts by name, phone, or tag..."
                        className="w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-8 pr-3 py-1.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0]"
                      />
                    </div>
                    <div className="max-h-28 overflow-y-auto flex flex-wrap gap-1.5 pt-0.5">
                      {filteredScheduleContacts.length === 0 ? (
                        <span className="text-[11px] text-[#8A93A0]">
                          No saved contacts match.
                        </span>
                      ) : (
                        filteredScheduleContacts.map((c) => {
                          const selected =
                            getContactKey(schedNumber) === c.key && schedNumber.trim() !== '';
                          return (
                            <button
                              key={c.key}
                              type="button"
                              onClick={() => {
                                setSchedNumber(c.number);
                                setSchedName(c.name);
                              }}
                              className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors ${
                                selected
                                  ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                                  : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                              }`}
                            >
                              {formatDisplayNameOrPhone(c.name, c.number)}
                              {c.tag ? ` · ${c.tag}` : ''}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="tel"
                    required
                    value={schedNumber}
                    onChange={(e) => setSchedNumber(e.target.value)}
                    placeholder="Phone number (+251...)"
                    className="min-h-[40px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
                  />
                  <input
                    type="text"
                    value={schedName}
                    onChange={(e) => setSchedName(e.target.value)}
                    placeholder="Contact name (optional)"
                    className="min-h-[40px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
                  />
                </div>

                <SimpleScheduleTimePicker
                  value={schedAt}
                  onChange={setSchedAt}
                  variant="surface"
                  ariaLabel="Scheduled date and time"
                  resetKey={newSchedOpen}
                />

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={schedNote}
                    onChange={(e) => setSchedNote(e.target.value)}
                    placeholder="Note or topic (optional)"
                    className="flex-1 min-h-[40px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Schedule Call
                  </button>
                </div>
              </form>
            )}

            {pendingScheduled.length === 0 ? (
              <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
                No scheduled calls yet. Tap &quot;Schedule call&quot; above or pick a callback preset on a missed call.
              </p>
            ) : (
              <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {pendingScheduled.map((item) => {
                  const displayName = formatDisplayNameOrPhone(item.name, item.number);
                  const menuKey = `sched:${item.id}`;
                  const menuOpen = openActionMenuKey === menuKey;
                  return (
                    <div key={item.id} className="py-3 space-y-2">
                      <div className="flex items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectContact(item.number);
                          }}
                          className="min-w-0 flex-1 text-left space-y-0.5"
                        >
                          <p className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug flex flex-wrap items-center gap-1.5">
                            {!readAlertSet.has(`sched:${item.id}:${item.scheduledFor}`) && (
                              <span
                                className="w-2 h-2 rounded-full bg-[#FF6A00] shrink-0"
                                aria-label="Unread alert"
                              />
                            )}
                            <span className="break-words">{displayName}</span>
                          </p>
                          <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                            <span className="font-semibold text-[#FF6A00]">
                              {formatScheduledCountdown(item.scheduledFor)}
                            </span>{' '}
                            · {formatScheduledLabel(item)}
                          </p>
                          {item.note && (
                            <p className="text-[11px] leading-snug text-[#8A93A0] dark:text-[var(--dark-text-muted)] break-words">
                              {item.note}
                            </p>
                          )}
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onCallBack(item.number)}
                            aria-label={`Call ${displayName}`}
                            className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 active:scale-[0.97] transition-transform duration-150"
                          >
                            <Phone size={13} />
                            Call
                          </button>
                          <button
                            type="button"
                            aria-expanded={menuOpen}
                            aria-label={`More actions for scheduled call ${displayName}`}
                            onClick={() =>
                              setOpenActionMenuKey((prev) => (prev === menuKey ? null : menuKey))
                            }
                            className={`min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center transition-colors ${
                              menuOpen
                                ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                                : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                            }`}
                          >
                            <MoreHorizontal size={15} />
                          </button>
                        </div>
                      </div>

                      {menuOpen && (
                        <div className="flex flex-wrap items-center gap-1.5 pl-1">
                          <button
                            type="button"
                            onClick={() => {
                              snoozeScheduledCall(item.id, 15);
                              setOpenActionMenuKey(null);
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]"
                          >
                            +15m
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              setOpenActionMenuKey(null);
                              const delivery = await downloadTextFile(
                                `call-${item.id}.ics`,
                                buildScheduledCallIcs(item),
                                'text/calendar;charset=utf-8',
                                `Call Reminder (${displayName})`,
                              );
                              showNotice(
                                delivery === 'native'
                                  ? 'Calendar invite saved to Downloads & ready to open.'
                                  : 'Saved .ics calendar file.',
                              );
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1"
                          >
                            <Download size={12} />
                            Calendar
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              completeScheduledCall(item.id);
                              setOpenActionMenuKey(null);
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 flex items-center gap-1"
                          >
                            <Check size={12} />
                            Done
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              removeScheduledCall(item.id);
                              setOpenActionMenuKey(null);
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#DC2626] dark:text-[#F28B82] hover:border-[#DC2626]/50 flex items-center gap-1"
                          >
                            <Trash2 size={12} />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Unreturned Missed Calls */}
        {activeCategory === 'action' && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                Unreturned missed calls ({unreturnedTriaged.length})
              </h3>
              {unreturnedTriaged.length > 0 && (
                <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                  Repeats &amp; VIPs first
                </span>
              )}
            </div>
            {unreturnedTriaged.length === 0 ? (
              <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
                All caught up — no unreturned missed calls right now.
              </p>
            ) : (
              <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {unreturnedTriaged.map((item) => {
                  const missed = item.latest;
                  const name = formatDisplayNameOrPhone(missed.name, missed.number);
                  const menuKey = `missed:${item.contactKey}`;
                  const menuOpen = openActionMenuKey === menuKey;
                  return (
                    <div key={item.contactKey} className="py-3 space-y-2">
                      <div className="flex items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectContact(missed.number);
                          }}
                          className="min-w-0 flex-1 text-left"
                        >
                          <p className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                            {!readAlertSet.has(`missed:${missed.id}`) && (
                              <span
                                className="w-2 h-2 rounded-full bg-[#FF6A00] shrink-0"
                                aria-label="Unread alert"
                              />
                            )}
                            <span className="break-words">{name}</span>
                            {item.attemptCount >= 2 && (
                              <span className="text-xs font-semibold text-[#DC2626] dark:text-[#F87171] tabular-nums">
                                · {item.attemptCount}× missed
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                            {formatDateTime(missed.timestamp)}
                            {missed.sim ? ` · ${missed.sim}` : ''}
                            {` · ${item.patternLabel}`}
                          </p>
                        </button>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setQuickReplyTarget({
                                number: missed.number,
                                name: missed.name,
                              })
                            }
                            aria-label={`Quick reply to ${name}`}
                            className="min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            <MessageSquare size={13} className="text-[#FF6A00]" />
                            Reply
                          </button>
                          <button
                            type="button"
                            onClick={() => onCallBack(missed.number)}
                            aria-label={`Call ${name}`}
                            className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                          >
                            <Phone size={13} />
                            Call
                          </button>
                          <button
                            type="button"
                            aria-expanded={menuOpen}
                            aria-label={`More actions for ${name}`}
                            onClick={() =>
                              setOpenActionMenuKey((prev) => (prev === menuKey ? null : menuKey))
                            }
                            className={`min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center transition-colors ${
                              menuOpen
                                ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                                : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                            }`}
                          >
                            <MoreHorizontal size={15} />
                          </button>
                        </div>
                      </div>

                      {menuOpen && (
                        <div className="flex flex-wrap items-center gap-1.5 pl-1">
                          <button
                            type="button"
                            onClick={() => {
                              scheduleCall({
                                number: missed.number,
                                name: missed.name,
                                scheduledFor: Date.now() + 15 * 60_000,
                                note: 'Return missed call',
                                sourceCallId: missed.id,
                              });
                              setOpenActionMenuKey(null);
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]"
                          >
                            Remind 15m
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              scheduleCall({
                                number: missed.number,
                                name: missed.name,
                                scheduledFor: Date.now() + 60 * 60_000,
                                note: 'Return missed call',
                                sourceCallId: missed.id,
                              });
                              setOpenActionMenuKey(null);
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]"
                          >
                            Remind 1h
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              item.attemptIds.forEach((id) => dismissMissedCall(id));
                              setOpenActionMenuKey(null);
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 flex items-center gap-1"
                          >
                            <Check size={12} />
                            Done
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              muteAlertKey(`missed:${item.contactKey}`);
                              setOpenActionMenuKey(null);
                              showNotice(`Muted missed-call alerts for ${name}.`);
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#DC2626]/50 hover:text-[#DC2626] flex items-center gap-1"
                          >
                            <BellOff size={12} />
                            Mute
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Unanswered Outgoing Calls Check-In */}
        {activeCategory === 'action' &&
          alertTypePrefs.unansweredOutgoingReminderEnabled !== false &&
          unansweredOutgoingList.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums flex items-center gap-1.5">
                <PhoneOutgoing size={13} className="text-[#FF6A00]" />
                <span>Check on unanswered calls ({unansweredOutgoingList.length})</span>
              </h3>
              <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                After {alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10} min
              </span>
            </div>
            <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
              {unansweredOutgoingList.map((item) => {
                const outgoing = item.latest;
                const name = formatDisplayNameOrPhone(outgoing.name, outgoing.number);
                const menuKey = `outgoing:${item.contactKey}`;
                const menuOpen = openActionMenuKey === menuKey;
                return (
                  <div key={item.contactKey} className="py-3 space-y-2">
                    <div className="flex items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectContact(outgoing.number);
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                          {!readAlertSet.has(`outgoing:${outgoing.id}`) && (
                            <span
                              className="w-2 h-2 rounded-full bg-[#FF6A00] shrink-0"
                              aria-label="Unread alert"
                            />
                          )}
                          <span className="break-words">{name}</span>
                          {item.attemptCount >= 2 && (
                            <span className="text-xs font-semibold text-[#FF6A00] tabular-nums">
                              · {item.attemptCount}× tried
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                          {formatDateTime(outgoing.timestamp)}
                          {outgoing.sim ? ` · ${outgoing.sim}` : ''}
                          {` · Didn't answer ${item.elapsedMinutes}m ago`}
                        </p>
                      </button>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setQuickReplyTarget({
                              number: outgoing.number,
                              name: outgoing.name,
                            })
                          }
                          aria-label={`Quick message to ${name}`}
                          className="min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                        >
                          <MessageSquare size={13} className="text-[#FF6A00]" />
                          Message
                        </button>
                        <button
                          type="button"
                          onClick={() => onCallBack(outgoing.number)}
                          aria-label={`Call ${name} again`}
                          className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150"
                        >
                          <Phone size={13} />
                          Call again
                        </button>
                        <button
                          type="button"
                          aria-expanded={menuOpen}
                          aria-label={`More actions for ${name}`}
                          onClick={() =>
                            setOpenActionMenuKey((prev) => (prev === menuKey ? null : menuKey))
                          }
                          className={`min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center transition-colors ${
                            menuOpen
                              ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                              : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                          }`}
                        >
                          <MoreHorizontal size={15} />
                        </button>
                      </div>
                    </div>

                    {menuOpen && (
                      <div className="flex flex-wrap items-center gap-1.5 pl-1">
                        <button
                          type="button"
                          onClick={() => {
                            scheduleCall({
                              number: outgoing.number,
                              name: outgoing.name,
                              scheduledFor: Date.now() + 15 * 60_000,
                              note: 'Check on unanswered call',
                              sourceCallId: outgoing.id,
                            });
                            setOpenActionMenuKey(null);
                          }}
                          className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]"
                        >
                          Remind 15m
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            scheduleCall({
                              number: outgoing.number,
                              name: outgoing.name,
                              scheduledFor: Date.now() + 60 * 60_000,
                              note: 'Check on unanswered call',
                              sourceCallId: outgoing.id,
                            });
                            setOpenActionMenuKey(null);
                          }}
                          className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]"
                        >
                          Remind 1h
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            item.attemptIds.forEach((id) => dismissMissedCall(id));
                            setOpenActionMenuKey(null);
                          }}
                          className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 flex items-center gap-1"
                        >
                          <Check size={12} />
                          Done
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            muteAlertKey(`outgoing:${item.contactKey}`);
                            setOpenActionMenuKey(null);
                            showNotice(`Muted unanswered check-ins for ${name}.`);
                          }}
                          className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#DC2626]/50 hover:text-[#DC2626] flex items-center gap-1"
                        >
                          <BellOff size={12} />
                          Mute
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Quiet Contacts / Reconnect Suggestions */}
        {activeCategory === 'quiet' && (
          <div className="space-y-3.5">
            <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#08246B] dark:text-white">
                  Weekly reconnect goal:{' '}
                  <span className="font-mono tabular-nums text-[#FF6A00]">
                    {weeklyContactedCount}/{weeklyGoal}
                  </span>
                </span>
                <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {filteredQuiet.length} waiting
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#DDE4EA] dark:bg-[var(--dark-surface)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#FF6A00] transition-[width] duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((weeklyContactedCount / weeklyGoal) * 100))}%`,
                  }}
                />
              </div>
            </div>

            {/* Category Segmented Filter */}
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
              {(
                [
                  { id: 'all', label: 'All', count: quietCategoryCounts.all },
                  { id: 'family', label: 'Family', count: quietCategoryCounts.family },
                  { id: 'friends', label: 'Friends', count: quietCategoryCounts.friends },
                  { id: 'business', label: 'Work', count: quietCategoryCounts.business },
                ] as const
              ).map((chip) => {
                const active = quietFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => {
                      setQuietFilter(chip.id);
                      setShowAllQuiet(false);
                    }}
                    className={`min-h-[36px] px-1.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap flex items-center justify-center gap-1 transition-colors ${
                      active
                        ? 'bg-[#FF6A00] text-white shadow-sm'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                    }`}
                  >
                    <span>{chip.label}</span>
                    <span
                      className={`text-[10px] font-mono tabular-nums ${
                        active ? 'text-white/90' : 'text-[#8A93A0] dark:text-[var(--dark-text-muted)]'
                      }`}
                    >
                      {chip.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {mutedUndo && (
              <div className="rounded-xl bg-[#08246B] dark:bg-[var(--dark-elevated)] text-white px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs">
                <span className="min-w-0 leading-snug break-words">
                  Muted reconnect reminders for <strong>{mutedUndo.label}</strong>.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    unmuteAlertKey(mutedUndo.key);
                    setMutedUndo(null);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#FF6A00] text-white font-semibold shrink-0"
                >
                  Undo
                </button>
              </div>
            )}

            {/* Active Reconnect Cards */}
            {filteredQuiet.length === 0 ? (
              <div className="rounded-2xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-6 text-center space-y-1">
                <p className="text-sm font-semibold text-[#08246B] dark:text-white">
                  You&apos;re all caught up here
                </p>
                <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  No overdue regular contacts in this filter right now.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {displayedQuiet.map((item: QuietContact) => {
                  const display = formatDisplayNameOrPhone(item.name, item.number);
                  const qMuteKey = `quiet:${item.contactKey}`;
                  const profile = contacts[item.contactKey];
                  const urgencyColor =
                    item.overdueRatio >= 3
                      ? 'text-[#EF4444]'
                      : item.overdueRatio >= 2
                        ? 'text-[#F59E0B]'
                        : 'text-[#10B981]';

                  const triggerQuietCall = () => {
                    const pts = recordQuietReconnect(item.contactKey, display).awardedPoints;
                    if (pts > 0) showNotice(`+${pts} pts earned! Reconnect goal updated.`, 'success');
                    onCallBack(item.number);
                  };

                  const triggerSnooze = (days: number, label: string) => {
                    snoozeQuietContact(item.contactKey, days * 86_400_000);
                    setOpenSnoozeKey(null);
                    showNotice(`Snoozed ${display} for ${label}.`);
                  };

                  const metaParts = [
                    item.typicalIntervalDays !== null
                      ? `Every ~${item.typicalIntervalDays}d`
                      : `${item.callCount} calls`,
                    item.tag || null,
                    item.isFavorite ? 'VIP' : null,
                  ].filter(Boolean);

                  const snoozeOpen = openSnoozeKey === item.contactKey;
                  return (
                    <div key={item.contactKey} className="py-3 space-y-2">
                      <div className="flex items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectContact(item.number);
                          }}
                          className="min-w-0 flex-1 text-left flex items-center gap-2.5"
                        >
                          <ContactAvatar
                            name={item.name}
                            number={item.number}
                            size="md"
                          />
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                              {display}
                            </p>
                            <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums truncate">
                              <span className={`font-semibold ${urgencyColor}`}>{item.daysSinceLast}d ago</span>
                              {metaParts.length > 0 ? ` · ${metaParts.join(' · ')}` : ''}
                            </p>
                          </div>
                        </button>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              openWishComposer({
                                contactNumber: item.number,
                                contactName: display,
                                contactKey: item.contactKey,
                                tag: item.tag,
                                occasionType: 'reconnect',
                                occasionKey: `reconnect:${weekKey}`,
                                occasionName: 'Check-in',
                                telegramUsername: profile?.telegramUsername,
                                instagramUsername: profile?.instagramUsername,
                              })
                            }
                            aria-label={`Message ${display}`}
                            className="min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1"
                          >
                            <MessageSquare size={13} className="text-[#FF6A00]" />
                            Hi
                          </button>
                          <button
                            type="button"
                            onClick={triggerQuietCall}
                            aria-label={`Call ${display}`}
                            className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1"
                          >
                            <Phone size={13} />
                            Call
                          </button>
                          <button
                            type="button"
                            aria-expanded={snoozeOpen}
                            aria-label={`More options for ${display}`}
                            onClick={() =>
                              setOpenSnoozeKey((prev) =>
                                prev === item.contactKey ? null : item.contactKey,
                              )
                            }
                            className={`min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center transition-colors ${
                              snoozeOpen
                                ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                                : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                            }`}
                          >
                            <MoreHorizontal size={15} />
                          </button>
                        </div>
                      </div>

                      {snoozeOpen && (
                        <div className="flex flex-wrap items-center gap-1.5 pl-1">
                          {[
                            { days: 1, label: 'Snooze 1d' },
                            { days: 7, label: 'Snooze 1w' },
                            { days: 30, label: 'Snooze 1m' },
                          ].map((opt) => (
                            <button
                              key={opt.days}
                              type="button"
                              onClick={() => triggerSnooze(opt.days, opt.label.replace('Snooze ', ''))}
                              className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]"
                            >
                              {opt.label}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              muteAlertKey(qMuteKey);
                              setOpenSnoozeKey(null);
                              setMutedUndo({ key: qMuteKey, label: display });
                            }}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#DC2626] dark:text-[#F87171] hover:border-[#DC2626]/50 flex items-center gap-1"
                          >
                            <BellOff size={12} />
                            Don&apos;t remind
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {filteredQuiet.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllQuiet((prev) => !prev)}
                className="w-full min-h-[38px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]"
              >
                {showAllQuiet
                  ? 'Show top 5'
                  : `Show more (${filteredQuiet.length - 5} more)`}
              </button>
            )}

            {/* Collapsed Dormant (90+ days) drawer */}
            {quietAnalysis.dormant.length > 0 && (
              <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setDormantOpen((prev) => !prev)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                >
                  <span>Dormant (90+ days)</span>
                  {dormantOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                </button>
                {dormantOpen && (
                  <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-t border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5">
                    {quietAnalysis.dormant.map((item) => {
                      const display = formatDisplayNameOrPhone(item.name, item.number);
                      return (
                        <div
                          key={item.contactKey}
                          className="py-2.5 flex items-center justify-between gap-2"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectContact(item.number);
                            }}
                            className="min-w-0 text-left"
                          >
                            <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                              {display}
                            </p>
                            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Last call {item.daysSinceLast} days ago
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => onCallBack(item.number)}
                            className="min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 shrink-0"
                          >
                            <Phone size={12} className="text-[#FF6A00]" />
                            Call
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {mutedAlertKeys.length > 0 && (
              <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5">
                    <BellOff size={13} className="text-[#FF6A00]" />
                    Muted alerts ({mutedAlertKeys.length})
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {mutedAlertKeys.map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => unmuteAlertKey(key)}
                      className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5"
                    >
                      <span className="text-left break-words">
                        {formatMutedAlertLabel(key, contacts, upcomingHolidays)}
                      </span>
                      <span className="text-[#FF6A00] shrink-0">Unmute</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        </CategoryPanel>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const rendered = (
    <>
      {modalContent}
      <QuickReplyModal
        target={quickReplyTarget}
        onClose={() => setQuickReplyTarget(null)}
      />
    </>
  );

  if (typeof document === 'undefined') return rendered;
  return createPortal(rendered, document.body);
}
