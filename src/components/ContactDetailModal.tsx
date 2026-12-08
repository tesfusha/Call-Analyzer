import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Cake,
  CalendarHeart,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Crown,
  Download,
  Flame,
  Lock,
  MessageSquare,
  Pencil,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PhoneOutgoing,
  Plus,
  Share2,
  Star,
  Tag,
  Trash2,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { CategoryPanel, CategoryTabs, type CategoryItem } from '@/src/components/CategoryTabs';
import { ContactAvatar } from '@/src/components/ContactAvatar';
import { CustomSelect } from '@/src/components/CustomSelect';
import { SimpleScheduleTimePicker } from '@/src/components/SimpleScheduleTimePicker';
import { SpecialEventsEditor } from '@/src/components/SpecialEventsEditor';
import {
  cleanContactNote,
  computeBestCallTimeInsight,
  daysUntilAnnualDate,
  getContactKey,
  mergeTagOptions,
  resolveLinkedContactPhones,
  summarizeLinkedPhoneCalls,
} from '@/src/lib/contacts';
import { detectCarrier, estimateCallCostEtb, formatEtb } from '@/src/lib/ethiopia';
import {
  buildBirthdayWish,
  buildHolidayWish,
  formatEthiopianShort,
  getEthiopianMonthName,
  getHolidaysInGregorianYearOrUpcoming,
} from '@/src/lib/ethiopianCalendar';
import { downloadTextFile, shareContactVcard } from '@/src/lib/export';
import { formatDateTime, formatDuration, isPhoneLikeName } from '@/src/lib/format';
import { buildEmptyContactStatus, computeContactStatuses } from '@/src/lib/gamification';
import { buildContactMilestoneShareRecord } from '@/src/lib/milestoneShare';
import {
  buildScheduledCallIcs,
  formatScheduledCountdown,
  formatScheduledLabel,
  parseDateTimeLocalValue,
  toDateTimeLocalValue,
  validateScheduledTime,
} from '@/src/lib/schedule';
import { formatDisplayNameOrPhone, sanitizeSocialUsername } from '@/src/lib/security';
import { findLongGapReturnCalls, getEatWeekKey } from '@/src/lib/reminders';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';
import { useCalls } from '@/src/store/CallsContext';
import type {
  CalendarKind,
  CallDirection,
  CallRecord,
  ContactBirthday,
  ContactEvent,
  ContactMilestoneRecord,
  ContactProfile,
} from '@/src/types/call';

const GREGORIAN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function DirectionIcon({ direction }: { direction: CallDirection }) {
  if (direction === 'incoming') return <PhoneIncoming size={13} className="text-[#4FA3F7] shrink-0" />;
  if (direction === 'outgoing') return <PhoneOutgoing size={13} className="text-[#FF6A00] shrink-0" />;
  if (direction === 'missed') return <PhoneMissed size={13} className="text-[#EF4444] shrink-0" />;
  return <PhoneMissed size={13} className="text-[#8A93A0] shrink-0" />;
}

function formatCallDirectionLabel(direction: CallDirection): string {
  switch (direction) {
    case 'incoming':
      return 'Incoming';
    case 'outgoing':
      return 'Outgoing';
    case 'rejected':
      return 'Rejected';
    case 'blocked':
      return 'Blocked';
    case 'voicemail':
      return 'Voicemail';
    default:
      return 'Missed';
  }
}

export const ContactDetailModal = memo(function ContactDetailModal({
  contactNumber,
  onClose,
  onSelectCall,
  onCallBack,
  onOpenContact,
  onShareMilestone,
}: {
  contactNumber: string | null;
  onClose: () => void;
  onSelectCall: (call: CallRecord) => void;
  onCallBack: (number: string) => void;
  onOpenContact?: (number: string) => void;
  onShareMilestone?: (milestone: ContactMilestoneRecord) => void;
}) {
  const {
    calls,
    contacts,
    scheduledCalls,
    favorites,
    tariffs,
    calendarPrefs,
    availableTags,
    addCustomTag,
    toggleFavorite,
    upsertContactProfile,
    removeContactProfile,
    addContactPhoneNumber,
    updateContactPhoneNumber,
    setPrimaryContactPhone,
    scheduleCall,
    completeScheduledCall,
    snoozeScheduledCall,
    contactStatuses,
    contactMilestones,
    sentWishes,
    alertTypePrefs,
    reminderPrefs,
    dismissedMissedIds,
    dismissLongGapCall,
    openWishComposer,
    showNotice,
  } = useCalls();

  const contactKey = contactNumber ? getContactKey(contactNumber) : '';
  const profile = contactKey ? contacts[contactKey] : undefined;

  useLockBodyScroll(Boolean(contactNumber));
  const prefersReducedMotion = useReducedMotion();
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const [numberFilter, setNumberFilter] = useState<'all' | string>('all');

  const resolvedNameHint = useMemo(() => {
    if (!contactNumber) return '';
    if (profile?.name?.trim()) return profile.name.trim();
    const match = calls.find((c) => getContactKey(c.number) === contactKey && c.name?.trim());
    return match?.name?.trim() || '';
  }, [contactNumber, contactKey, profile?.name, calls]);

  const linkedPhones = useMemo(() => {
    if (!contactNumber) return [];
    return resolveLinkedContactPhones(contactNumber, contacts, calls, resolvedNameHint);
  }, [contactNumber, contacts, calls, resolvedNameHint]);

  const linkedKeySet = useMemo(
    () => new Set(linkedPhones.map((p) => p.key)),
    [linkedPhones],
  );

  const phoneSummaries = useMemo(
    () => summarizeLinkedPhoneCalls(linkedPhones, calls, tariffs),
    [linkedPhones, calls, tariffs],
  );

  const combinedCalls = useMemo(() => {
    if (!contactNumber) return [];
    return calls
      .filter((c) => linkedKeySet.has(getContactKey(c.number)))
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [calls, contactNumber, linkedKeySet]);

  const contactScheduled = useMemo(() => {
    if (!contactNumber) return [];
    return scheduledCalls
      .filter((s) => {
        if (s.status !== 'pending') return false;
        const k = getContactKey(s.number);
        return numberFilter === 'all' ? linkedKeySet.has(k) : k === numberFilter;
      })
      .sort((a, b) => a.scheduledFor - b.scheduledFor);
  }, [scheduledCalls, contactNumber, linkedKeySet, numberFilter]);

  const contactCalls = useMemo(() => {
    if (numberFilter === 'all') return combinedCalls;
    return combinedCalls.filter((c) => getContactKey(c.number) === numberFilter);
  }, [combinedCalls, numberFilter]);

  const longGapReturn = useMemo(() => {
    if (!contactNumber || alertTypePrefs.longGapCalls === false) return null;
    const minGapDays = alertTypePrefs.longGapDays ?? 30;
    const matches = findLongGapReturnCalls(contactCalls, {
      contacts,
      favorites: Array.from(favorites),
      minGapDays,
      maxAgeDays: 14,
    });
    const match = matches[0];
    if (!match || dismissedMissedIds.has(`longgap:${match.id}`)) return null;
    return match;
  }, [
    contactNumber,
    contactCalls,
    contacts,
    favorites,
    alertTypePrefs.longGapCalls,
    alertTypePrefs.longGapDays,
    dismissedMissedIds,
  ]);

  const stats = useMemo(() => {
    let totalDuration = 0;
    let incoming = 0;
    let outgoing = 0;
    let missed = 0;
    let spendEtb = 0;
    contactCalls.forEach((c) => {
      totalDuration += c.duration;
      if (c.direction === 'incoming') incoming += 1;
      else if (c.direction === 'outgoing') outgoing += 1;
      else if (c.direction === 'missed') missed += 1;
      spendEtb += estimateCallCostEtb(c, tariffs);
    });
    const answered = incoming + outgoing;
    return {
      totalCalls: contactCalls.length,
      totalDuration,
      avgDuration: answered > 0 ? Math.round(totalDuration / answered) : 0,
      incoming,
      outgoing,
      missed,
      spendEtb: Number(spendEtb.toFixed(2)),
    };
  }, [contactCalls, tariffs]);

  const bestCallTimeInsight = useMemo(
    () => computeBestCallTimeInsight(contactCalls, linkedPhones),
    [contactCalls, linkedPhones],
  );

  const initialName = useMemo(() => {
    if (profile?.name?.trim()) return profile.name.trim();
    const linkedNamed = linkedPhones.find((p) => p.profile?.name?.trim())?.profile?.name?.trim();
    if (linkedNamed) return linkedNamed;
    const namedCall = combinedCalls.find((c) => c.name?.trim());
    return namedCall?.name?.trim() || contactNumber || '';
  }, [profile, linkedPhones, combinedCalls, contactNumber]);

  const initialTag = useMemo(() => {
    if (profile?.tag?.trim()) return profile.tag.trim();
    const linkedTagged = linkedPhones.find((p) => p.profile?.tag?.trim())?.profile?.tag?.trim();
    if (linkedTagged) return linkedTagged;
    const taggedCall = combinedCalls.find((c) => c.tag?.trim());
    return taggedCall?.tag?.trim() || '';
  }, [profile, linkedPhones, combinedCalls]);

  const [activeCategory, setActiveCategory] = useState<'overview' | 'profile' | 'history'>('overview');
  const [name, setName] = useState('');
  const [tag, setTag] = useState('');
  const [notes, setNotes] = useState('');
  const [hasBirthday, setHasBirthday] = useState(false);
  const [bdayCalendar, setBdayCalendar] = useState<CalendarKind>('gregorian');
  const [bdayMonth, setBdayMonth] = useState(1);
  const [bdayDay, setBdayDay] = useState(1);
  const [bdayDayText, setBdayDayText] = useState('1');
  const [bdayYear, setBdayYear] = useState('');
  const [events, setEvents] = useState<ContactEvent[]>([]);
  const [newEvtTitle, setNewEvtTitle] = useState('');
  const [newEvtCalendar, setNewEvtCalendar] = useState<CalendarKind>('ethiopian');
  const [newEvtMonth, setNewEvtMonth] = useState(1);
  const [newEvtDay, setNewEvtDay] = useState(1);
  const [telegramUsername, setTelegramUsername] = useState('');
  const [instagramUsername, setInstagramUsername] = useState('');
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleAt, setScheduleAt] = useState(() =>
    toDateTimeLocalValue(Date.now() + 60 * 60_000),
  );
  const [scheduleNote, setScheduleNote] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [statusCardOpen, setStatusCardOpen] = useState(false);
  const [milestoneTrack, setMilestoneTrack] = useState<'days' | 'talk_time'>('days');
  const [historyLimit, setHistoryLimit] = useState(50);
  const [addingPhoneOpen, setAddingPhoneOpen] = useState(false);
  const [newPhoneInput, setNewPhoneInput] = useState('');
  const [newPhoneRole, setNewPhoneRole] = useState<'secondary' | 'primary'>('secondary');
  const [newPhoneNameInput, setNewPhoneNameInput] = useState('');
  const [editingPhoneKey, setEditingPhoneKey] = useState<string | null>(null);
  const [editPhoneValue, setEditPhoneValue] = useState('');
  const [confirmDeletePhoneKey, setConfirmDeletePhoneKey] = useState<string | null>(null);
  const [profileSectionsOpen, setProfileSectionsOpen] = useState({
    phones: false,
    profile: false,
    birthday: false,
    events: false,
    social: false,
  });

  useEffect(() => {
    if (!contactNumber) return;
    setNumberFilter('all');
    setStatusCardOpen(false);
    setMilestoneTrack('days');
    setHistoryLimit(50);
    setAddingPhoneOpen(false);
    setNewPhoneInput('');
    setNewPhoneRole('secondary');
    setNewPhoneNameInput('');
    setEditingPhoneKey(null);
    setEditPhoneValue('');
    setConfirmDeletePhoneKey(null);
    setProfileSectionsOpen({
      phones: false,
      profile: false,
      birthday: false,
      events: false,
      social: false,
    });
  }, [contactNumber]);

  useEffect(() => {
    if (!contactNumber) return;
    setActiveCategory('overview');
    setName(initialName);
    setTag(initialTag);
    setNotes(cleanContactNote(profile?.notes));
    if (profile?.birthday) {
      setHasBirthday(true);
      setBdayCalendar(profile.birthday.calendar);
      setBdayMonth(profile.birthday.month);
      setBdayDay(profile.birthday.day);
      setBdayDayText(String(profile.birthday.day));
      setBdayYear(profile.birthday.year ? String(profile.birthday.year) : '');
    } else {
      setHasBirthday(false);
      setBdayCalendar('gregorian');
      setBdayMonth(1);
      setBdayDay(1);
      setBdayDayText('1');
      setBdayYear('');
    }
    setEvents(profile?.events ?? []);
    setNewEvtTitle('');
    setTelegramUsername(profile?.telegramUsername ?? '');
    setInstagramUsername(profile?.instagramUsername ?? '');
    setScheduleOpen(false);
    setScheduleAt(toDateTimeLocalValue(Date.now() + 60 * 60_000));
    setScheduleNote('');
    setConfirmDelete(false);
  }, [contactNumber, initialName, initialTag, profile]);

  useEffect(() => {
    if (!contactNumber || !scheduleOpen) return;
    setScheduleAt(toDateTimeLocalValue(Date.now() + 60 * 60_000));
  }, [contactNumber, scheduleOpen]);

  useEffect(() => {
    if (!contactNumber) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [contactNumber, onClose]);

  useBackHandler({
    id: 'contact-detail-modal',
    active: Boolean(contactNumber),
    priority: 50,
    onBack: onClose,
    hasUnsavedChanges: () =>
      Boolean(
        contactNumber &&
          (name !== initialName ||
            tag !== initialTag ||
            notes !== cleanContactNote(profile?.notes) ||
            hasBirthday !== Boolean(profile?.birthday) ||
            (hasBirthday &&
              (bdayCalendar !== (profile?.birthday?.calendar ?? 'gregorian') ||
                bdayMonth !== (profile?.birthday?.month ?? 1) ||
                bdayDay !== (profile?.birthday?.day ?? 1) ||
                bdayYear !== (profile?.birthday?.year ? String(profile.birthday.year) : ''))) ||
            JSON.stringify(events) !== JSON.stringify(profile?.events ?? []) ||
            telegramUsername !== (profile?.telegramUsername ?? '') ||
            instagramUsername !== (profile?.instagramUsername ?? '') ||
            Boolean(newEvtTitle.trim()) ||
            Boolean(scheduleNote.trim())),
      ),
    unsavedMessage: 'Discard unsaved contact profile edits?',
  });

  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [activeCategory, contactNumber]);

  const todaysHoliday = useMemo(() => {
    if (!contactNumber) return null;
    return (
      getHolidaysInGregorianYearOrUpcoming(
        new Date(),
        0,
        calendarPrefs.defaultLang,
      ).find((h) => h.isToday) ?? null
    );
  }, [contactNumber, calendarPrefs.defaultLang]);

  const safeNumber = contactNumber ?? '';
  const selectedPhoneSummary =
    numberFilter !== 'all'
      ? phoneSummaries.find((p) => p.key === numberFilter)
      : undefined;
  const activeNumber =
    selectedPhoneSummary?.number ||
    contactCalls[0]?.number ||
    profile?.number ||
    safeNumber;
  const activeKey = selectedPhoneSummary?.key || contactKey;
  const displayName = formatDisplayNameOrPhone(name, safeNumber);
  const isFav =
    Boolean(contactNumber) &&
    (favorites.has(safeNumber) || favorites.has(contactKey));

  const bdayCountdown = hasBirthday
    ? daysUntilAnnualDate(bdayMonth, bdayDay, bdayCalendar)
    : null;
  const isContactBirthdayToday = hasBirthday && bdayCountdown === 0;
  const canShowWishToday = isContactBirthdayToday || todaysHoliday !== null;

  const contactStatus = useMemo(() => {
    if (!contactKey) {
      return buildEmptyContactStatus('', '', displayName, tag);
    }
    if (numberFilter === 'all' && linkedPhones.length > 1 && combinedCalls.length > 0) {
      const normalizedCalls = combinedCalls.map((c) => ({ ...c, number: safeNumber }));
      const syntheticProfile: ContactProfile = profile
        ? { ...profile, name: displayName, tag }
        : {
            key: contactKey,
            number: safeNumber,
            name: displayName,
            tag,
            birthday: null,
            events: [],
            notes: '',
            updatedAt: Date.now(),
          };
      const statuses = computeContactStatuses(
        normalizedCalls,
        { [contactKey]: syntheticProfile },
        reminderPrefs?.missedCallReminderDelayMinutes ?? 10,
      );
      return (
        statuses[contactKey] ??
        buildEmptyContactStatus(contactKey, safeNumber, displayName, tag)
      );
    }
    return (
      contactStatuses[activeKey] ??
      buildEmptyContactStatus(activeKey, activeNumber, displayName, tag)
    );
  }, [
    contactKey,
    numberFilter,
    linkedPhones.length,
    combinedCalls,
    safeNumber,
    profile,
    displayName,
    tag,
    reminderPrefs?.missedCallReminderDelayMinutes,
    contactStatuses,
    activeKey,
    activeNumber,
  ]);

  const primaryPhoneKey =
    phoneSummaries.find((p) => p.profile?.isPrimary === true)?.key ??
    phoneSummaries[0]?.key ??
    contactKey;
  const primaryPhoneNumber =
    phoneSummaries.find((p) => p.key === primaryPhoneKey)?.number ||
    profile?.number ||
    safeNumber;

  const hasRealContactName =
    Boolean(displayName.trim()) && !isPhoneLikeName(displayName, safeNumber);

  const handleAddPhoneSubmit = () => {
    const cleanNum = newPhoneInput.trim();
    if (!cleanNum) {
      showNotice('Enter a phone number to add.');
      return;
    }
    const targetName = hasRealContactName
      ? displayName.trim()
      : newPhoneNameInput.trim();
    if (!targetName || isPhoneLikeName(targetName, safeNumber)) {
      showNotice('Enter a contact name so both phone numbers stay linked together.');
      return;
    }
    const created = addContactPhoneNumber(targetName, cleanNum, {
      makePrimary: newPhoneRole === 'primary',
      tag: tag.trim(),
      ensureBaseNumber: profile?.number || safeNumber,
      siblingKeys: linkedPhones.map((p) => p.key),
    });
    if (!created) return;
    if (!hasRealContactName) {
      setName(targetName);
    }
    setNewPhoneInput('');
    setNewPhoneNameInput('');
    setNewPhoneRole('secondary');
    setAddingPhoneOpen(false);
    if (newPhoneRole === 'primary' && onOpenContact) {
      onOpenContact(created.number);
    }
  };

  const handleSaveEditedPhone = (oldKey: string) => {
    const cleanNext = editPhoneValue.trim();
    if (!cleanNext) {
      showNotice('Enter a valid phone number.');
      return;
    }
    const updated = updateContactPhoneNumber(oldKey, cleanNext, {
      fallbackName: displayName,
      fallbackTag: tag,
    });
    if (!updated) return;
    setEditingPhoneKey(null);
    setEditPhoneValue('');
    setConfirmDeletePhoneKey(null);
    if (numberFilter === oldKey && updated.key !== oldKey) {
      setNumberFilter(updated.key);
    }
    if (oldKey === contactKey && updated.key !== oldKey && onOpenContact) {
      onOpenContact(updated.number);
    }
  };

  const handleTogglePhonePrimary = (itemKey: string, makePrimary: boolean) => {
    const linkedNumbers = phoneSummaries.map((p) => ({ key: p.key, number: p.number }));
    setPrimaryContactPhone(itemKey, makePrimary, {
      contactName: displayName,
      tag: tag.trim(),
      linkedNumbers,
    });
    setEditingPhoneKey(null);
    setConfirmDeletePhoneKey(null);
  };

  const handleDeletePhoneEntry = (itemKey: string) => {
    const remaining = phoneSummaries.filter((p) => p.key !== itemKey);
    removeContactProfile(itemKey);
    setEditingPhoneKey(null);
    setConfirmDeletePhoneKey(null);
    if (numberFilter === itemKey) {
      setNumberFilter('all');
    }
    if (itemKey === contactKey) {
      if (remaining.length > 0 && onOpenContact) {
        onOpenContact(remaining[0].number);
      } else {
        onClose();
      }
    }
  };

  const handleSaveProfile = () => {
    if (!contactNumber) return;
    const cleanTag = tag.trim();
    if (cleanTag) {
      addCustomTag(cleanTag);
    }
    const birthday: ContactBirthday | null = hasBirthday
      ? {
          calendar: bdayCalendar,
          month: Math.max(1, Math.min(bdayCalendar === 'ethiopian' ? 13 : 12, bdayMonth)),
          day: Math.max(1, Math.min(bdayCalendar === 'ethiopian' ? 30 : 31, bdayDay)),
          year: bdayYear.trim() ? Number(bdayYear) || undefined : undefined,
        }
      : null;

    const pendingDraftEvent: ContactEvent[] = newEvtTitle.trim()
      ? [
          {
            id: `evt-${Date.now()}`,
            title: newEvtTitle.trim(),
            calendar: newEvtCalendar,
            month: Math.max(1, Math.min(newEvtCalendar === 'ethiopian' ? 13 : 12, newEvtMonth)),
            day: Math.max(1, Math.min(newEvtCalendar === 'ethiopian' ? 30 : 31, newEvtDay)),
          },
        ]
      : [];

    const cleanTg = sanitizeSocialUsername(telegramUsername);
    const cleanIg = sanitizeSocialUsername(instagramUsername);
    const nextName = name.trim() || contactNumber;

    const nextProfile: ContactProfile = {
      key: contactKey,
      number: profile?.number || contactCalls[0]?.number || contactNumber,
      name: nextName,
      tag: cleanTag,
      birthday,
      events: [...events, ...pendingDraftEvent],
      notes: notes.trim(),
      telegramUsername: cleanTg || undefined,
      instagramUsername: cleanIg || undefined,
      ...(profile?.isPrimary ? { isPrimary: true } : {}),
      updatedAt: Date.now(),
    };
    upsertContactProfile(nextProfile);

    // Keep linked sibling phone profiles synced if the person's name or tag was updated.
    if (linkedPhones.length > 1 && !isPhoneLikeName(nextName, contactNumber)) {
      linkedPhones.forEach((lp) => {
        if (lp.key === contactKey || !lp.profile) return;
        if (lp.profile.name !== nextName || lp.profile.tag !== cleanTag) {
          upsertContactProfile({
            ...lp.profile,
            name: nextName,
            tag: cleanTag || lp.profile.tag,
            updatedAt: Date.now(),
          });
        }
      });
    }

    showNotice(
      cleanTag
        ? `Saved ${nextProfile.name} (${cleanTag}).`
        : `Saved ${nextProfile.name}'s profile.`,
    );
    onClose();
  };

  const displayedTagChips = useMemo(
    () => mergeTagOptions(availableTags, tag.trim() ? [tag.trim()] : []),
    [availableTags, tag],
  );

  const handleAddEvent = () => {
    if (!newEvtTitle.trim()) return;
    const maxD = newEvtCalendar === 'ethiopian' ? (newEvtMonth === 13 ? 6 : 30) : 31;
    const item: ContactEvent = {
      id: `evt-${Date.now()}`,
      title: newEvtTitle.trim(),
      calendar: newEvtCalendar,
      month: Math.max(1, Math.min(newEvtCalendar === 'ethiopian' ? 13 : 12, newEvtMonth)),
      day: Math.max(1, Math.min(maxD, newEvtDay)),
    };
    setEvents((prev) => [...prev, item]);
    setNewEvtTitle('');
  };

  const suggestedWish = isContactBirthdayToday
    ? buildBirthdayWish(displayName, 'Birthday', tag)
    : todaysHoliday
      ? buildHolidayWish(todaysHoliday.name, displayName, tag)
      : '';

  const handleCopyWish = async () => {
    if (!suggestedWish) return;
    try {
      await navigator.clipboard.writeText(suggestedWish);
      showNotice('Wish message copied.');
    } catch {
      showNotice('Clipboard unavailable in this browser.');
    }
  };

  const handleShareContact = async () => {
    if (!contactNumber) return;
    const mode = await shareContactVcard({
      name: displayName,
      number: contactCalls[0]?.number || contactNumber,
      tag: tag.trim() || null,
      note: notes.trim() || null,
    });
    if (mode === 'copied') {
      showNotice('Contact copied to clipboard.', 'success');
    } else if (mode === 'native') {
      showNotice('Contact card saved & ready to share.', 'success');
    } else {
      showNotice(`Shared ${displayName}.`, 'success');
    }
  };

  const maxBdayMonth = bdayCalendar === 'ethiopian' ? 13 : 12;

  const categories: Array<CategoryItem<'overview' | 'profile' | 'history'>> = [
    { key: 'overview', label: 'Overview', icon: User },
    { key: 'profile', label: 'Profile & Events', icon: Cake },
    { key: 'history', label: 'Call History', icon: Phone, count: combinedCalls.length },
  ];

  const activeHeading =
    activeCategory === 'overview'
      ? 'Contact Overview & Actions'
      : activeCategory === 'profile'
        ? 'Profile, Birthday & Special Events'
        : 'Call History with Contact';

  const modalContent = (
    <AnimatePresence>
      {contactNumber && (
        <motion.div
          key="contact-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.08 : 0.14 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="contact-detail-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[85vh] h-[85dvh] sm:h-[650px] max-h-[90vh] max-h-[90dvh] overflow-hidden shadow-xl will-change-transform"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Contact details for ${formatDisplayNameOrPhone(displayName, contactNumber)}`}
          >
            {/* Pinned Header + Tabs */}
            <div className="shrink-0 p-5 pb-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <ContactAvatar name={displayName} number={contactNumber} size="xl" />
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <h2 className="text-lg font-bold text-[#08246B] dark:text-white leading-snug break-words">
                        {formatDisplayNameOrPhone(displayName, contactNumber)}
                      </h2>
                      {tag.trim() && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00] break-words">
                          <Tag size={12} className="shrink-0" />
                          <span>{tag.trim()}</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-mono tabular-nums leading-snug break-words">
                      {linkedPhones.length > 1 && numberFilter === 'all'
                        ? `${linkedPhones.length} saved numbers · ${Array.from(new Set(phoneSummaries.map((p) => p.carrier))).join(' / ')}`
                        : `${activeNumber} · ${detectCarrier(activeNumber)}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(contactNumber)}
                    aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
                  >
                    <Star
                      size={18}
                      className={isFav ? 'text-[#FF6A00] fill-[#FF6A00]' : 'text-[#8A93A0] dark:text-[var(--dark-text-secondary)]'}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close contact details"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {linkedPhones.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Filter by saved phone number"
                  className="flex items-center gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={numberFilter === 'all'}
                    onClick={() => setNumberFilter('all')}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                      numberFilter === 'all'
                        ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-xs'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                    }`}
                  >
                    All ({combinedCalls.length})
                  </button>
                  {phoneSummaries.map((phone) => {
                    const selected = numberFilter === phone.key;
                    const carrierTone =
                      phone.carrier === 'ETC'
                        ? 'text-[#FF6A00]'
                        : phone.carrier === 'SFC'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-[#4FA3F7]';
                    const shortDigits =
                      phone.number.length > 7
                        ? `${phone.number.slice(0, 4)}…${phone.number.slice(-3)}`
                        : phone.number;
                    return (
                      <button
                        key={phone.key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setNumberFilter(selected ? 'all' : phone.key)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium tabular-nums whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                          selected
                            ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-xs'
                            : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                        }`}
                        title={`Filter stats to ${phone.number}`}
                      >
                        <span className={`text-[11px] font-bold ${carrierTone}`}>
                          {phone.carrier}
                        </span>
                        <span className="font-mono">{shortDigits}</span>
                        <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                          ({phone.totalCalls})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <CategoryTabs
                items={categories}
                activeKey={activeCategory}
                onChange={setActiveCategory}
                ariaLabel="Contact profile categories"
                variant="inset"
              />
            </div>

            {/* Dedicated Scrollable Body */}
            <div
              ref={bodyScrollRef}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] p-5 pb-[calc(4.5rem+var(--ca-inset-bottom))] sm:pb-6"
            >
              <CategoryPanel activeKey={activeCategory} label={activeHeading} transitionStyle="fade">
                <div className="pb-2 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]">
                  <h3 className="text-sm font-bold text-[#08246B] dark:text-white">
                    {activeHeading}
                  </h3>
                </div>
                {activeCategory === 'overview' && (
          <div className="space-y-4">
        {longGapReturn && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/8 px-3 py-2 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 min-w-0">
              {longGapReturn.direction === 'missed' ? (
                <PhoneMissed size={14} className="text-[#FF6A00] shrink-0" />
              ) : (
                <PhoneIncoming size={14} className="text-[#10B981] shrink-0" />
              )}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                  Back in touch ·{' '}
                  {longGapReturn.direction === 'missed' ? 'Missed call' : 'Called you'}
                </p>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums">
                  {formatDateTime(longGapReturn.timestamp)}
                  {longGapReturn.duration > 0 ? ` · ${formatDuration(longGapReturn.duration)}` : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                title="Send a reconnect message"
                aria-label={`Called after ${longGapReturn.gapDays} ${longGapReturn.gapDays === 1 ? 'Day' : 'Days'} — send a reconnect message`}
                onClick={() =>
                  openWishComposer({
                    contactNumber: contactCalls[0]?.number || contactNumber,
                    contactName: formatDisplayNameOrPhone(displayName, contactNumber),
                    contactKey,
                    tag: tag.trim() || undefined,
                    occasionType: 'reconnect',
                    occasionKey: `reconnect:${contactKey}`,
                    occasionName: 'Back in Touch',
                    telegramUsername: profile?.telegramUsername,
                    instagramUsername: profile?.instagramUsername,
                  })
                }
                className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold tabular-nums whitespace-nowrap transition-colors"
              >
                {longGapReturn.gapDays} {longGapReturn.gapDays === 1 ? 'Day' : 'Days'}
              </button>
              <button
                type="button"
                onClick={() => dismissLongGapCall(longGapReturn.id)}
                aria-label="Dismiss back in touch notice"
                className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <X size={13} />
              </button>
            </div>
          </div>
        )}
        {/* Action Strip */}
        {(() => {
          const currentYear = new Date().getFullYear();
          const occType = isContactBirthdayToday
            ? 'birthday'
            : todaysHoliday
              ? 'holiday'
              : 'reconnect';
          const occKey = isContactBirthdayToday
            ? `bday-${contactKey}`
            : todaysHoliday
              ? todaysHoliday.key
              : `reconnect:${getEatWeekKey()}`;
          const occName = isContactBirthdayToday
            ? 'Birthday'
            : todaysHoliday
              ? todaysHoliday.name
              : 'Check-in';
          const wishOpened = sentWishes.some(
            (w) =>
              w.contactKey === contactKey &&
              w.occasionKey === occKey &&
              w.year === currentYear,
          );
          return (
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
                <button
                  type="button"
                  onClick={() => onCallBack(activeNumber)}
                  className="min-h-[54px] sm:min-h-[42px] px-1.5 sm:px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] sm:text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap"
                >
                  <Phone size={15} className="shrink-0" />
                  <span>Call</span>
                </button>
                <button
                  type="button"
                  onClick={() => setScheduleOpen((prev) => !prev)}
                  aria-label="Schedule call"
                  className={`min-h-[54px] sm:min-h-[42px] px-1.5 sm:px-3.5 py-2 rounded-xl border text-[11px] sm:text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap transition-colors ${
                    scheduleOpen
                      ? 'border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                      : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                  }`}
                >
                  <Clock size={15} className="text-[#FF6A00] shrink-0" />
                  <span className="sm:hidden">Schedule</span>
                  <span className="hidden sm:inline">Schedule call</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleShareContact()}
                  className="min-h-[54px] sm:min-h-[42px] px-1.5 sm:px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] sm:text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap"
                >
                  <Share2 size={15} className="text-[#FF6A00] shrink-0" />
                  <span>Share</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openWishComposer({
                      contactNumber: contactCalls[0]?.number || contactNumber,
                      contactName: displayName,
                      contactKey,
                      tag: tag.trim() || undefined,
                      occasionType: occType,
                      occasionKey: occKey,
                      occasionName: occName,
                      telegramUsername: sanitizeSocialUsername(telegramUsername) || undefined,
                      instagramUsername: sanitizeSocialUsername(instagramUsername) || undefined,
                    })
                  }
                  aria-label={
                    isContactBirthdayToday
                      ? 'Send Birthday Wish'
                      : todaysHoliday
                        ? `Send ${todaysHoliday.name} Wish`
                        : 'Send Wish'
                  }
                  className={`min-h-[54px] sm:min-h-[42px] px-1.5 sm:px-3.5 py-2 rounded-xl border text-[11px] sm:text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap ${
                    canShowWishToday
                      ? 'border-[#FF6A00]/40 bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                      : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]'
                  }`}
                >
                  <MessageSquare size={15} className="text-[#FF6A00] shrink-0" />
                  <span>Send Wish</span>
                  {wishOpened && (
                    <Check size={12} className="hidden sm:inline text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </button>
              </div>

              {canShowWishToday && (
                <button
                  type="button"
                  onClick={() => void handleCopyWish()}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Copy size={13} />
                  {isContactBirthdayToday
                    ? 'Copy Birthday Wish'
                    : todaysHoliday
                      ? `Copy ${todaysHoliday.name} Wish`
                      : 'Copy Wish'}
                </button>
              )}
            </div>
          );
        })()}

        {scheduleOpen && (
          <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                Schedule a call with {displayName}
              </span>
              <button
                type="button"
                onClick={() => setScheduleOpen(false)}
                className="text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"
              >
                Cancel
              </button>
            </div>

            <SimpleScheduleTimePicker
              value={scheduleAt}
              onChange={setScheduleAt}
              variant="surface"
              ariaLabel="Scheduled call date and time"
              resetKey={scheduleOpen}
            />

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={scheduleNote}
                onChange={(e) => setScheduleNote(e.target.value)}
                placeholder="Note / topic (optional)"
                className="flex-1 min-h-[40px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
              />
              <button
                type="button"
                onClick={() => {
                  const parsed = parseDateTimeLocalValue(scheduleAt);
                  const checked = validateScheduledTime(parsed);
                  if (checked.ok === false) {
                    showNotice(checked.reason, 'warning');
                    return;
                  }
                  const created = scheduleCall({
                    number: contactCalls[0]?.number || contactNumber,
                    name: displayName,
                    scheduledFor: checked.scheduledFor,
                    note: scheduleNote.trim() || null,
                  });
                  if (!created) return;
                  setScheduleNote('');
                  setScheduleOpen(false);
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold whitespace-nowrap shrink-0"
              >
                Schedule Call
              </button>
            </div>
          </div>
        )}

        {contactScheduled.length > 0 && (
          <div className="rounded-2xl bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/10 border border-[#FF6A00]/30 p-3.5 space-y-2">
            <p className="text-xs font-semibold text-[#FF6A00]">
              Scheduled calls ({contactScheduled.length})
            </p>
            <div className="divide-y divide-[#FF6A00]/20">
              {contactScheduled.map((item) => (
                <div key={item.id} className="py-2 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#08246B] dark:text-white tabular-nums">
                      {formatScheduledCountdown(item.scheduledFor)} · {formatScheduledLabel(item)}
                    </p>
                    {item.note && (
                      <p className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">{item.note}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => snoozeScheduledCall(item.id, 15)}
                      className="min-h-[32px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white"
                    >
                      +15m
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const delivery = await downloadTextFile(
                          `call-${item.id}.ics`,
                          buildScheduledCallIcs(item),
                          'text/calendar;charset=utf-8',
                          `Call Reminder (${displayName})`,
                        );
                        showNotice(
                          delivery === 'native'
                            ? 'Calendar file saved to Downloads & ready to open.'
                            : 'Saved .ics calendar file.',
                        );
                      }}
                      aria-label="Download calendar invite"
                      className="min-h-[32px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white flex items-center"
                    >
                      <Download size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => completeScheduledCall(item.id)}
                      aria-label="Mark scheduled call done"
                      className="min-h-[32px] px-2 rounded-lg bg-[#FF6A00] text-white text-[11px] font-semibold flex items-center gap-1"
                    >
                      <Check size={12} />
                      Done
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* KPI Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5">
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              {linkedPhones.length > 1 && numberFilter === 'all' ? 'All numbers calls' : 'Total calls'}
            </p>
            <p className="text-lg font-bold tabular-nums text-[#08246B] dark:text-white">
              {stats.totalCalls}
            </p>
            <p className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums">
              {stats.incoming} in · {stats.outgoing} out · {stats.missed} missed
            </p>
          </div>
          <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5">
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Talk time</p>
            <p className="text-lg font-bold tabular-nums text-[#08246B] dark:text-white">
              {formatDuration(stats.totalDuration)}
            </p>
            <p className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums">
              Avg {formatDuration(stats.avgDuration)}
            </p>
          </div>
          <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5">
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Est. spend</p>
            <p className="text-lg font-bold tabular-nums text-[#FF6A00]">
              {formatEtb(stats.spendEtb)}
            </p>
            <p className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">Outgoing airtime</p>
          </div>
          <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5">
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Last call</p>
            <p className="text-sm font-bold tabular-nums text-[#08246B] dark:text-white leading-snug break-words">
              {contactCalls[0] ? formatDateTime(contactCalls[0].timestamp) : 'No calls'}
            </p>
            {contactCalls[0] && (
              <p className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] leading-snug break-words">
                {formatEthiopianShort(contactCalls[0].timestamp)} EC
              </p>
            )}
          </div>
        </div>

        {bestCallTimeInsight && (
          <div className="rounded-xl bg-[#EEF2F6]/70 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Clock size={14} className="text-[#FF6A00] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Best time to reach
                </p>
                <p className="text-xs font-semibold text-[#08246B] dark:text-white tabular-nums break-words">
                  {bestCallTimeInsight.summaryText}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-medium text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums shrink-0">
              {bestCallTimeInsight.overallAnswerRate}% overall ({bestCallTimeInsight.answeredCount}/{bestCallTimeInsight.totalCalls})
            </span>
          </div>
        )}

        {/* Phone Numbers Manager (Add, Edit, Delete & Primary / Secondary) */}
        {phoneSummaries.length > 0 && (() => {
          const totalCombinedCalls = phoneSummaries.reduce((sum, p) => sum + p.totalCalls, 0);
          const detectedNewCarrier = newPhoneInput.trim() ? detectCarrier(newPhoneInput.trim()) : null;
          return (
            <div className="rounded-2xl bg-[#EEF2F6]/80 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug">
                    {phoneSummaries.length > 1
                      ? `Phone Numbers (${phoneSummaries.length})`
                      : 'Phone Numbers'}
                  </p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                    {phoneSummaries.length > 1 && totalCombinedCalls > 0
                      ? phoneSummaries
                          .map((p) => {
                            const share = Math.round((p.totalCalls / totalCombinedCalls) * 100);
                            return `${p.carrier} ${share}%`;
                          })
                          .join(' · ')
                      : 'Add, edit, or choose primary & secondary'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {numberFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setNumberFilter('all')}
                      className="min-h-[34px] px-2 text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap"
                    >
                      Show all
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setAddingPhoneOpen((prev) => !prev);
                      setEditingPhoneKey(null);
                      setConfirmDeletePhoneKey(null);
                    }}
                    className={`min-h-[36px] px-2.5 py-1 rounded-lg border text-xs font-semibold flex items-center gap-1 whitespace-nowrap transition-colors ${
                      addingPhoneOpen
                        ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                        : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#FF6A00] hover:border-[#FF6A00]'
                    }`}
                  >
                    <Plus size={13} />
                    <span>{addingPhoneOpen ? 'Close' : 'Add number'}</span>
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {addingPhoneOpen && (
                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.1 : 0.15 }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-2.5">
                      {!hasRealContactName && (
                        <label className="block space-y-1">
                          <span className="text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Contact name (links both numbers together)
                          </span>
                          <input
                            type="text"
                            value={newPhoneNameInput}
                            onChange={(e) => setNewPhoneNameInput(e.target.value)}
                            placeholder="e.g. Abel Tesfaye"
                            className="w-full rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                          />
                        </label>
                      )}

                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            New phone number
                          </span>
                          {detectedNewCarrier && (
                            <span
                              className={`text-[11px] font-bold ${
                                detectedNewCarrier === 'ETC'
                                  ? 'text-[#FF6A00]'
                                  : detectedNewCarrier === 'SFC'
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : 'text-[#4FA3F7]'
                              }`}
                            >
                              {detectedNewCarrier}
                            </span>
                          )}
                        </div>
                        <input
                          type="tel"
                          value={newPhoneInput}
                          onChange={(e) => setNewPhoneInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddPhoneSubmit();
                            }
                          }}
                          placeholder="09… or 07… / +251…"
                          className="w-full rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div
                          role="radiogroup"
                          aria-label="New phone number priority"
                          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"
                        >
                          <button
                            type="button"
                            role="radio"
                            aria-checked={newPhoneRole === 'secondary'}
                            onClick={() => setNewPhoneRole('secondary')}
                            className={`min-h-[32px] px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition-colors ${
                              newPhoneRole === 'secondary'
                                ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-xs'
                                : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                            }`}
                          >
                            Secondary
                          </button>
                          <button
                            type="button"
                            role="radio"
                            aria-checked={newPhoneRole === 'primary'}
                            onClick={() => setNewPhoneRole('primary')}
                            className={`min-h-[32px] px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition-colors ${
                              newPhoneRole === 'primary'
                                ? 'bg-white dark:bg-[var(--dark-surface)] text-[#FF6A00] shadow-xs'
                                : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                            }`}
                          >
                            Primary
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5 ml-auto">
                          <button
                            type="button"
                            onClick={() => {
                              setAddingPhoneOpen(false);
                              setNewPhoneInput('');
                            }}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={handleAddPhoneSubmit}
                            className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                          >
                            Save number
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {phoneSummaries.length > 1 && totalCombinedCalls > 0 && (
                <div
                  className="h-2 w-full rounded-full bg-white dark:bg-[var(--dark-surface)] overflow-hidden flex gap-0.5"
                  aria-hidden="true"
                >
                  {phoneSummaries.map((item, idx) => {
                    const share = (item.totalCalls / totalCombinedCalls) * 100;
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
                        key={item.key}
                        className={`h-full transition-[width] duration-200 ${barColor} ${
                          numberFilter !== 'all' && numberFilter !== item.key ? 'opacity-35' : ''
                        }`}
                        style={{ width: `${Math.max(4, share)}%` }}
                      />
                    );
                  })}
                </div>
              )}

              <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                {phoneSummaries.map((item) => {
                  const isSelected = phoneSummaries.length > 1 && numberFilter === item.key;
                  const isRowPrimary = item.key === primaryPhoneKey;
                  const isEditingThis = editingPhoneKey === item.key;
                  const isConfirmingDelete = confirmDeletePhoneKey === item.key;
                  const sharePct =
                    totalCombinedCalls > 0
                      ? Math.round((item.totalCalls / totalCombinedCalls) * 100)
                      : 0;
                  const carrierColor =
                    item.carrier === 'ETC'
                      ? 'text-[#FF6A00]'
                      : item.carrier === 'SFC'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-[#4FA3F7]';
                  return (
                    <div
                      key={item.key}
                      className={`transition-colors ${
                        isSelected ? 'bg-[#FFF0E6]/60 dark:bg-[#FF6A00]/12' : ''
                      }`}
                    >
                      <div className="px-3 py-2.5 flex items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (phoneSummaries.length > 1) {
                              setNumberFilter(isSelected ? 'all' : item.key);
                            }
                          }}
                          className="min-w-0 flex-1 text-left space-y-0.5 py-0.5"
                        >
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className={`text-[11px] font-bold uppercase tracking-wide ${carrierColor}`}>
                              {item.carrier}
                            </span>
                            <span className="text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white">
                              {item.number}
                            </span>
                            <span
                              className={`text-[10px] font-semibold ${
                                isRowPrimary
                                  ? 'text-[#FF6A00]'
                                  : 'text-[#8A93A0] dark:text-[var(--dark-text-muted)]'
                              }`}
                            >
                              · {isRowPrimary ? 'Primary' : 'Secondary'}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                            {item.totalCalls} {item.totalCalls === 1 ? 'call' : 'calls'}
                            {phoneSummaries.length > 1 && totalCombinedCalls > 0 ? ` (${sharePct}%)` : ''}
                            {item.totalDuration > 0 ? ` · ${formatDuration(item.totalDuration)}` : ''}
                            {item.spendEtb > 0 ? ` · ${formatEtb(item.spendEtb)}` : ''}
                          </p>
                          {item.totalCalls > 0 && (
                            <p className="text-[10px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums">
                              {item.incoming} in · {item.outgoing} out · {item.missed} missed
                              {item.lastTimestamp > 0 ? ` · Last ${formatDateTime(item.lastTimestamp)}` : ''}
                            </p>
                          )}
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (isEditingThis) {
                                setEditingPhoneKey(null);
                                setConfirmDeletePhoneKey(null);
                              } else {
                                setEditingPhoneKey(item.key);
                                setEditPhoneValue(item.number);
                                setConfirmDeletePhoneKey(null);
                                setAddingPhoneOpen(false);
                              }
                            }}
                            aria-expanded={isEditingThis}
                            aria-label={`Manage ${item.number}`}
                            className={`min-h-[38px] min-w-[38px] px-2 rounded-lg border flex items-center justify-center transition-colors ${
                              isEditingThis
                                ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                                : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00] hover:text-[#FF6A00]'
                            }`}
                            title="Edit, set primary/secondary, or delete"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onCallBack(item.number)}
                            aria-label={`Call ${item.number}`}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
                          >
                            <Phone size={12} />
                            Call
                          </button>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isEditingThis && (
                          <motion.div
                            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={{ duration: prefersReducedMotion ? 0.1 : 0.15 }}
                            className="overflow-hidden"
                          >
                            <div className="px-3 pb-3 pt-2.5 border-t border-[#DDE4EA]/80 dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]/70 space-y-2.5">
                              <div className="flex items-center gap-2">
                                <input
                                  type="tel"
                                  value={editPhoneValue}
                                  aria-label={`Edit phone number ${item.number}`}
                                  onChange={(e) => setEditPhoneValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      handleSaveEditedPhone(item.key);
                                    }
                                  }}
                                  className="flex-1 min-w-0 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSaveEditedPhone(item.key)}
                                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
                                >
                                  Save
                                </button>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                  {!isRowPrimary ? (
                                    <button
                                      type="button"
                                      onClick={() => handleTogglePhonePrimary(item.key, true)}
                                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[#FF6A00]/50 bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white text-xs font-semibold whitespace-nowrap transition-colors"
                                    >
                                      Make Primary
                                    </button>
                                  ) : phoneSummaries.length > 1 ? (
                                    <button
                                      type="button"
                                      onClick={() => handleTogglePhonePrimary(item.key, false)}
                                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white hover:border-[#FF6A00] text-xs font-semibold whitespace-nowrap transition-colors"
                                    >
                                      Make Secondary
                                    </button>
                                  ) : (
                                    <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                                      Primary number
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-1.5">
                                  {item.profile ? (
                                    isConfirmingDelete ? (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => handleDeletePhoneEntry(item.key)}
                                          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                                        >
                                          Confirm delete
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeletePhoneKey(null)}
                                          className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap"
                                        >
                                          Cancel
                                        </button>
                                      </>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeletePhoneKey(item.key)}
                                        className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#FCA5A5] dark:border-[#EF4444]/40 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#FEE2E2]/40 dark:hover:bg-[#EF4444]/10 inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                                      >
                                        <Trash2 size={12} />
                                        <span>Delete</span>
                                      </button>
                                    )
                                  ) : (
                                    <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                                      Call log only · Save to edit
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Relationship Status Strip: Day Streaks, Talk Milestones, Score & Badges (Collapsible by default) */}
        {(() => {
          const hasAnySpecial =
            contactStatus.hasDaySpecialRecognition || contactStatus.hasSpecialRecognition;
          const totalEarned = contactStatus.earnedDayBadgesCount + contactStatus.earnedBadgesCount;
          const totalPossible = contactStatus.dayBadges.length + contactStatus.badges.length;
          const statusTier = hasAnySpecial
            ? { label: 'Special Recognition', tone: 'text-amber-600 dark:text-amber-400' }
            : contactStatus.currentStreak >= 3
              ? { label: contactStatus.currentDayTierLabel ?? 'Active Streak', tone: 'text-[#FF6A00]' }
              : contactStatus.earnedBadgesCount > 0
                ? { label: contactStatus.currentTierLabel ?? 'Milestone', tone: 'text-emerald-600 dark:text-emerald-400' }
                : contactStatus.totalTalkSeconds > 0
                  ? { label: 'Connected', tone: 'text-[#FF6A00]' }
                  : { label: 'Quiet', tone: 'text-[#8A93A0] dark:text-[var(--dark-text-muted)]' };
          const showEncouragement =
            alertTypePrefs.streakEncouragementEnabled !== false &&
            Boolean(contactStatus.streakEncouragementText);
          const activeBadges =
            milestoneTrack === 'days' ? contactStatus.dayBadges : contactStatus.badges;
          const activeEarnedCount =
            milestoneTrack === 'days'
              ? contactStatus.earnedDayBadgesCount
              : contactStatus.earnedBadgesCount;

          return (
            <div className="rounded-2xl bg-[#EEF2F6]/80 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
              <button
                type="button"
                aria-expanded={statusCardOpen}
                onClick={() => setStatusCardOpen((prev) => !prev)}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#DDE4EA]/40 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      hasAnySpecial
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                        : totalEarned > 0 || contactStatus.currentStreak > 0
                          ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]'
                          : 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white border border-[#DDE4EA] dark:border-[var(--dark-border)]'
                    }`}
                  >
                    {hasAnySpecial ? (
                      <Crown size={16} />
                    ) : contactStatus.currentStreak > 0 ? (
                      <Flame size={16} />
                    ) : (
                      <Clock size={16} />
                    )}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                      <span className={`text-[11px] font-bold uppercase tracking-wide ${statusTier.tone}`}>
                        {statusTier.label}
                      </span>
                      <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                        {contactStatus.statusHeadline}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words">
                      {statusCardOpen
                        ? contactStatus.statusSubtext
                        : `${contactStatus.currentStreak}d streak · ${formatDuration(contactStatus.totalTalkSeconds)} total · Best ${contactStatus.longestStreak}d`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    <p className="text-xs font-mono font-bold tabular-nums text-[#FF6A00] flex items-center justify-end gap-1">
                      <Trophy size={12} />
                      <span>{contactStatus.contactScore} pts</span>
                    </p>
                    <p className="text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {totalEarned}/{totalPossible} tiers
                    </p>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-150 ${
                      statusCardOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {statusCardOpen && (
                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.1 : 0.15 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-3 border-t border-[#DDE4EA]/80 dark:border-[var(--dark-border)] space-y-3.5">
                      {showEncouragement && contactStatus.streakEncouragementText && (
                        <div
                          className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2.5 ${
                            contactStatus.currentStreak >= 31 || contactStatus.streakAtRiskToday
                              ? 'bg-amber-500/10 border-amber-500/35 text-amber-800 dark:text-amber-200'
                              : 'bg-[#FFF0E6]/75 dark:bg-[#FF6A00]/10 border-[#FF6A00]/30 text-[#08246B] dark:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {contactStatus.currentStreak >= 31 ? (
                              <Crown size={14} className="text-amber-500 shrink-0" />
                            ) : (
                              <Flame size={14} className="text-[#FF6A00] shrink-0" />
                            )}
                            <p className="text-[11px] font-medium leading-snug break-words">
                              {contactStatus.streakEncouragementText}
                            </p>
                          </div>
                          {contactStatus.streakAtRiskToday && (
                            <button
                              type="button"
                              onClick={() => onCallBack(activeNumber)}
                              className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                            >
                              <Phone size={11} />
                              <span>Call</span>
                            </button>
                          )}
                        </div>
                      )}

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="py-1.5">
                          <p className="text-sm font-mono font-bold tabular-nums text-[#FF6A00]">
                            {contactStatus.currentStreak}d
                          </p>
                          <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Day Streak
                          </p>
                        </div>
                        <div className="py-1.5 border-x border-[#DDE4EA]/80 dark:border-[var(--dark-border)]">
                          <p className="text-sm font-mono font-bold tabular-nums text-[#08246B] dark:text-white">
                            {formatDuration(contactStatus.totalTalkSeconds)}
                          </p>
                          <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Total Talk
                          </p>
                        </div>
                        <div className="py-1.5">
                          <p className="text-sm font-mono font-bold tabular-nums text-[#08246B] dark:text-white">
                            {contactStatus.longestStreak}d
                          </p>
                          <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Best Streak
                          </p>
                        </div>
                      </div>

                      {/* Clean 2-track switcher: Day Streaks | Talk Time */}
                      <div
                        role="tablist"
                        aria-label="Contact milestone track"
                        className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={milestoneTrack === 'days'}
                          onClick={() => setMilestoneTrack('days')}
                          className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                            milestoneTrack === 'days'
                              ? 'bg-[#FF6A00] text-white'
                              : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                          }`}
                        >
                          <Flame size={12} />
                          <span>Day Streaks ({contactStatus.earnedDayBadgesCount}/{contactStatus.dayBadges.length})</span>
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={milestoneTrack === 'talk_time'}
                          onClick={() => setMilestoneTrack('talk_time')}
                          className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                            milestoneTrack === 'talk_time'
                              ? 'bg-[#FF6A00] text-white'
                              : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                          }`}
                        >
                          <Clock size={12} />
                          <span>Talk Time ({contactStatus.earnedBadgesCount}/{contactStatus.badges.length})</span>
                        </button>
                      </div>

                      {milestoneTrack === 'days' ? (
                        contactStatus.hasDaySpecialRecognition ? (
                          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                              <Crown size={13} className="text-amber-500 shrink-0" />
                              <span>1+ month Special Recognition achieved</span>
                            </span>
                            <span className="text-[11px] font-mono font-bold tabular-nums text-amber-700 dark:text-amber-300">
                              {contactStatus.currentStreak > 0
                                ? `${contactStatus.currentStreak}d active`
                                : `Best ${contactStatus.longestStreak}d`}
                            </span>
                          </div>
                        ) : contactStatus.nextDayMilestoneDays !== null &&
                          contactStatus.nextDayMilestoneLabel &&
                          contactStatus.daysUntilNextDayMilestone !== null ? (
                          (() => {
                            const pct = Math.min(
                              100,
                              Math.round(
                                (contactStatus.currentStreak / contactStatus.nextDayMilestoneDays) * 100,
                              ),
                            );
                            return (
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                                  <span>
                                    Next day streak: {contactStatus.nextDayMilestoneLabel}
                                  </span>
                                  <span className="font-mono font-semibold text-[#08246B] dark:text-white">
                                    {contactStatus.currentStreak}/{contactStatus.nextDayMilestoneDays}d · {contactStatus.daysUntilNextDayMilestone}d left
                                  </span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-white dark:bg-[var(--dark-surface)] overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-[#FF6A00] transition-[width] duration-200"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })()
                        ) : null
                      ) : contactStatus.hasSpecialRecognition ? (
                        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                            <Crown size={13} className="text-amber-500 shrink-0" />
                            <span>3+ hrs Special Recognition achieved</span>
                          </span>
                          <span className="text-[11px] font-mono font-bold tabular-nums text-amber-700 dark:text-amber-300">
                            {formatDuration(contactStatus.totalTalkSeconds)}
                          </span>
                        </div>
                      ) : contactStatus.nextMilestoneLabel && contactStatus.secondsToNextMilestone !== null ? (
                        (() => {
                          const targetSeconds =
                            contactStatus.totalTalkSeconds + contactStatus.secondsToNextMilestone;
                          const pct =
                            targetSeconds > 0
                              ? Math.min(
                                  100,
                                  Math.round((contactStatus.totalTalkSeconds / targetSeconds) * 100),
                                )
                              : 0;
                          return (
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                                <span>
                                  Next talk milestone: {contactStatus.nextMilestoneLabel}
                                </span>
                                <span className="font-mono font-semibold text-[#08246B] dark:text-white">
                                  {formatDuration(contactStatus.totalTalkSeconds)} · {formatDuration(contactStatus.secondsToNextMilestone)} left
                                </span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-white dark:bg-[var(--dark-surface)] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#FF6A00] transition-[width] duration-200"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })()
                      ) : null}

                      <div className="space-y-2 pt-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5">
                            <Award size={13} className="text-[#FF6A00]" />
                            {milestoneTrack === 'days'
                              ? `Day Streak Badges (${activeEarnedCount}/${activeBadges.length})`
                              : `Talk Time Badges (${activeEarnedCount}/${activeBadges.length})`}
                          </p>
                          {onShareMilestone &&
                            (totalEarned > 0 ||
                              contactStatus.currentStreak > 0 ||
                              contactStatus.totalTalkSeconds > 0) && (() => {
                              const topTrackBadge = [...activeBadges]
                                .reverse()
                                .find((b) => b.earned);
                              const shareRecord = buildContactMilestoneShareRecord(
                                contactStatus,
                                contactMilestones,
                                topTrackBadge,
                              );
                              if (!shareRecord) return null;
                              return (
                                <button
                                  type="button"
                                  onClick={() => onShareMilestone(shareRecord)}
                                  className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white flex items-center gap-1 whitespace-nowrap transition-colors"
                                >
                                  <Share2 size={11} />
                                  <span>{totalEarned > 0 ? 'Share Milestone' : 'Share Summary'}</span>
                                </button>
                              );
                            })()}
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {activeBadges.map((badge) => {
                            const handleBadgeClick = () => {
                              if (!badge.earned || !onShareMilestone) return;
                              const record = buildContactMilestoneShareRecord(
                                contactStatus,
                                contactMilestones,
                                badge,
                              );
                              if (record) onShareMilestone(record);
                            };
                            const isInteractive = badge.earned && Boolean(onShareMilestone);
                            const isSpecial = Boolean(badge.isSpecialRecognition);
                            return (
                              <button
                                key={badge.id}
                                type="button"
                                disabled={!isInteractive}
                                onClick={handleBadgeClick}
                                className={`text-left rounded-xl border px-2.5 py-2 space-y-0.5 transition-colors ${
                                  badge.earned
                                    ? isSpecial
                                      ? 'bg-amber-500/12 border-amber-500/60 hover:border-amber-500'
                                      : 'bg-white dark:bg-[var(--dark-surface)] border-[#FF6A00]/45 hover:border-[#FF6A00]'
                                    : 'bg-white/50 dark:bg-[var(--dark-surface)]/50 border-[#DDE4EA] dark:border-[var(--dark-border)] opacity-70 cursor-default'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <span
                                    className={`text-xs font-mono font-bold tabular-nums ${
                                      badge.earned && isSpecial
                                        ? 'text-amber-700 dark:text-amber-300'
                                        : 'text-[#08246B] dark:text-white'
                                    }`}
                                  >
                                    {badge.shortLabel ??
                                      (badge.kind === 'days'
                                        ? `${badge.days}d`
                                        : `${badge.minutes ?? badge.days}m`)}
                                  </span>
                                  {badge.earned ? (
                                    isSpecial ? (
                                      <Crown size={12} className="text-amber-500 shrink-0" />
                                    ) : (
                                      <Check size={12} className="text-[#10B981] shrink-0" />
                                    )
                                  ) : (
                                    <Lock size={11} className="text-[#8A93A0] shrink-0" />
                                  )}
                                </div>
                                <p className="text-[11px] font-semibold text-[#08246B] dark:text-white leading-tight break-words">
                                  {badge.title}
                                </p>
                                <p className="text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-tight break-words">
                                  {badge.earned
                                    ? `+${badge.points} pts${badge.unlockedEatDate ? ` · ${badge.unlockedEatDate}` : ''}`
                                    : `+${badge.points} pts goal`}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <p className="text-[10px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums">
                        Score breakdown: {formatDuration(contactStatus.totalTalkSeconds)} talk time · {contactStatus.quickCallbacksCount} quick callback{contactStatus.quickCallbacksCount === 1 ? '' : 's'} · {contactStatus.taggedOrNotedCallsCount} tagged/noted call{contactStatus.taggedOrNotedCallsCount === 1 ? '' : 's'} · EAT (UTC+3)
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })()}
          </div>
        )}

        {/* Profile, Tags, Birthday & Events Editor (Collapsible Accordion Sections) */}
        {activeCategory === 'profile' && (() => {
          const allProfileOpen =
            profileSectionsOpen.phones &&
            profileSectionsOpen.profile &&
            profileSectionsOpen.birthday &&
            profileSectionsOpen.events &&
            profileSectionsOpen.social;
          const toggleProfileSection = (key: keyof typeof profileSectionsOpen) =>
            setProfileSectionsOpen((prev) => ({ ...prev, [key]: !prev[key] }));
          const bdaySummary = hasBirthday
            ? `${bdayCalendar === 'ethiopian' ? getEthiopianMonthName(bdayMonth, 'english') : GREGORIAN_MONTHS[bdayMonth - 1]} ${bdayDay}${bdayCountdown !== null ? (bdayCountdown === 0 ? ' · Today!' : ` · In ${bdayCountdown}d`) : ''}`
            : 'Not set';
          const socialParts = [
            sanitizeSocialUsername(telegramUsername) ? `@${sanitizeSocialUsername(telegramUsername)}` : '',
            sanitizeSocialUsername(instagramUsername) ? `IG @${sanitizeSocialUsername(instagramUsername)}` : '',
            notes.trim() ? 'Notes added' : '',
          ].filter(Boolean);
          const socialSummary = socialParts.length > 0 ? socialParts.join(' · ') : 'Optional';

          return (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Tap any section below to expand or collapse
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setProfileSectionsOpen({
                      phones: !allProfileOpen,
                      profile: !allProfileOpen,
                      birthday: !allProfileOpen,
                      events: !allProfileOpen,
                      social: !allProfileOpen,
                    })
                  }
                  className="min-h-[28px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors shrink-0"
                >
                  {allProfileOpen ? 'Collapse all' : 'Expand all'}
                </button>
              </div>

              {/* Section 0: Phone Numbers (Add, Edit, Primary/Secondary, Delete) */}
              <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={profileSectionsOpen.phones}
                  onClick={() => toggleProfileSection('phones')}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Phone size={15} className="text-[#FF6A00] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                        Phone Numbers ({phoneSummaries.length})
                      </p>
                      <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                        Primary: {primaryPhoneNumber}
                        {phoneSummaries.length > 1 ? ` · +${phoneSummaries.length - 1} secondary` : ''}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${
                      profileSectionsOpen.phones ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {profileSectionsOpen.phones && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0.1 : 0.16 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3">
                        <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                          {phoneSummaries.map((item) => {
                            const isRowPrimary = item.key === primaryPhoneKey;
                            const isEditingThis = editingPhoneKey === item.key;
                            const isConfirmingDelete = confirmDeletePhoneKey === item.key;
                            const carrierColor =
                              item.carrier === 'ETC'
                                ? 'text-[#FF6A00]'
                                : item.carrier === 'SFC'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-[#4FA3F7]';
                            return (
                              <div key={item.key} className="px-3 py-2.5 space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                      <span className={`text-[11px] font-bold uppercase ${carrierColor}`}>
                                        {item.carrier}
                                      </span>
                                      <span className="text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white">
                                        {item.number}
                                      </span>
                                      <span
                                        className={`text-[10px] font-semibold ${
                                          isRowPrimary
                                            ? 'text-[#FF6A00]'
                                            : 'text-[#8A93A0] dark:text-[var(--dark-text-muted)]'
                                        }`}
                                      >
                                        · {isRowPrimary ? 'Primary' : 'Secondary'}
                                      </span>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    {!isRowPrimary ? (
                                      <button
                                        type="button"
                                        onClick={() => handleTogglePhonePrimary(item.key, true)}
                                        className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white text-[11px] font-semibold whitespace-nowrap transition-colors"
                                      >
                                        Make Primary
                                      </button>
                                    ) : phoneSummaries.length > 1 ? (
                                      <button
                                        type="button"
                                        onClick={() => handleTogglePhonePrimary(item.key, false)}
                                        className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00] text-[11px] font-semibold whitespace-nowrap transition-colors"
                                      >
                                        Make Secondary
                                      </button>
                                    ) : null}
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (isEditingThis) {
                                          setEditingPhoneKey(null);
                                          setConfirmDeletePhoneKey(null);
                                        } else {
                                          setEditingPhoneKey(item.key);
                                          setEditPhoneValue(item.number);
                                          setConfirmDeletePhoneKey(null);
                                        }
                                      }}
                                      aria-label={`Edit ${item.number}`}
                                      className={`min-h-[34px] min-w-[34px] px-2 rounded-lg border flex items-center justify-center transition-colors ${
                                        isEditingThis
                                          ? 'border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                                          : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]'
                                      }`}
                                    >
                                      <Pencil size={12} />
                                    </button>
                                  </div>
                                </div>

                                {isEditingThis && (
                                  <div className="pt-2 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)] space-y-2">
                                    <div className="flex items-center gap-2">
                                      <input
                                        type="tel"
                                        value={editPhoneValue}
                                        onChange={(e) => setEditPhoneValue(e.target.value)}
                                        className="flex-1 min-w-0 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-1.5 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleSaveEditedPhone(item.key)}
                                        className="min-h-[36px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap"
                                      >
                                        Save
                                      </button>
                                    </div>
                                    {item.profile && (
                                      <div className="flex justify-end gap-1.5">
                                        {isConfirmingDelete ? (
                                          <>
                                            <button
                                              type="button"
                                              onClick={() => handleDeletePhoneEntry(item.key)}
                                              className="min-h-[34px] px-3 py-1 rounded-lg bg-[#DC2626] text-xs font-semibold text-white whitespace-nowrap"
                                            >
                                              Confirm delete
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => setConfirmDeletePhoneKey(null)}
                                              className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap"
                                            >
                                              Cancel
                                            </button>
                                          </>
                                        ) : (
                                          <button
                                            type="button"
                                            onClick={() => setConfirmDeletePhoneKey(item.key)}
                                            className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#FCA5A5] dark:border-[#EF4444]/40 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] inline-flex items-center gap-1 whitespace-nowrap"
                                          >
                                            <Trash2 size={12} />
                                            <span>Delete number</span>
                                          </button>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="space-y-2 pt-1">
                          <div className="flex items-center gap-2">
                            <input
                              type="tel"
                              value={newPhoneInput}
                              onChange={(e) => setNewPhoneInput(e.target.value)}
                              placeholder="Add phone number (09… or 07…)"
                              className="flex-1 min-w-0 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                            <button
                              type="button"
                              onClick={handleAddPhoneSubmit}
                              disabled={!newPhoneInput.trim()}
                              className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-45 text-xs font-semibold text-white flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                            >
                              <Plus size={13} />
                              <span>Add</span>
                            </button>
                          </div>
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Save new number as:
                            </span>
                            <button
                              type="button"
                              onClick={() => setNewPhoneRole('secondary')}
                              className={`font-semibold transition-colors ${
                                newPhoneRole === 'secondary'
                                  ? 'text-[#08246B] dark:text-white underline'
                                  : 'text-[#8A93A0] dark:text-[var(--dark-text-muted)]'
                              }`}
                            >
                              Secondary
                            </button>
                            <span className="text-[#8A93A0]" aria-hidden="true">·</span>
                            <button
                              type="button"
                              onClick={() => setNewPhoneRole('primary')}
                              className={`font-semibold transition-colors ${
                                newPhoneRole === 'primary'
                                  ? 'text-[#FF6A00] underline'
                                  : 'text-[#8A93A0] dark:text-[var(--dark-text-muted)]'
                              }`}
                            >
                              Primary
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Section 1: Profile & Relationship Tag */}
              <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={profileSectionsOpen.profile}
                  onClick={() => toggleProfileSection('profile')}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <User size={15} className="text-[#FF6A00] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                        Profile &amp; Relationship Tag
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                        {displayName}
                        {tag.trim() ? ` · ${tag.trim()}` : ' · No tag'}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${
                      profileSectionsOpen.profile ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {profileSectionsOpen.profile && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="block space-y-1">
                          <span className="text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Display name
                          </span>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Contact name"
                            className="w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                          />
                        </label>

                        <div className="space-y-2 sm:col-span-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Relationship / role tag
                            </span>
                            {tag.trim() ? (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00]">
                                <Tag size={12} className="shrink-0" />
                                <span>Selected: {tag.trim()}</span>
                                <button
                                  type="button"
                                  onClick={() => setTag('')}
                                  aria-label="Clear selected tag"
                                  className="ml-0.5 p-0.5 rounded hover:bg-[#FF6A00]/15"
                                >
                                  <X size={12} />
                                </button>
                              </span>
                            ) : (
                              <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                                No tag selected
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {displayedTagChips.map((preset) => {
                              const selected = tag.trim().toLowerCase() === preset.toLowerCase();
                              return (
                                <button
                                  key={preset}
                                  type="button"
                                  onClick={() => setTag(selected ? '' : preset)}
                                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                                    selected
                                      ? 'bg-[#FF6A00] text-white'
                                      : 'bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                                  }`}
                                >
                                  <Tag size={11} className="shrink-0" />
                                  <span>{preset}</span>
                                  {selected && <Check size={12} className="shrink-0" />}
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={tag}
                              aria-label="Custom tag name"
                              onChange={(e) => setTag(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && tag.trim()) {
                                  e.preventDefault();
                                  const saved = addCustomTag(tag);
                                  if (saved) setTag(saved);
                                }
                              }}
                              placeholder="Type custom tag (e.g. Graphics Designer)..."
                              className="flex-1 min-w-0 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                            <button
                              type="button"
                              disabled={!tag.trim()}
                              onClick={() => {
                                const saved = addCustomTag(tag);
                                if (saved) {
                                  setTag(saved);
                                  showNotice(`Tag "${saved}" added. Tap Save to apply.`);
                                }
                              }}
                              className="min-h-[38px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] disabled:opacity-45 text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap shrink-0"
                            >
                              <Plus size={13} />
                              Add tag
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Section 2: Birthday */}
              <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={profileSectionsOpen.birthday}
                  onClick={() => toggleProfileSection('birthday')}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Cake size={15} className="text-[#FF6A00] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                        Birthday
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums">
                        {bdaySummary}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${
                      profileSectionsOpen.birthday ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {profileSectionsOpen.birthday && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          {bdayCountdown !== null ? (
                            <span className="text-xs font-medium text-[#FF6A00] tabular-nums">
                              {bdayCountdown === 0 ? 'Today!' : `In ${bdayCountdown} days`}
                            </span>
                          ) : (
                            <span className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              No birthday saved yet
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => setHasBirthday((prev) => !prev)}
                            className="min-h-[34px] px-3 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white"
                          >
                            {hasBirthday ? 'Remove birthday' : 'Set birthday'}
                          </button>
                        </div>

                        {hasBirthday && (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            <CustomSelect
                              ariaLabel="Birthday calendar system"
                              value={bdayCalendar}
                              variant="surface"
                              fullWidth
                              compact
                              options={[
                                { value: 'gregorian', label: 'Gregorian' },
                                { value: 'ethiopian', label: 'Ethiopian' },
                              ]}
                              onChange={(val) => {
                                const nextCal = val as CalendarKind;
                                setBdayCalendar(nextCal);
                                if (nextCal === 'gregorian' && bdayMonth > 12) setBdayMonth(12);
                                const nextMax = nextCal === 'ethiopian' ? 30 : 31;
                                if (bdayDay > nextMax) {
                                  setBdayDay(nextMax);
                                  setBdayDayText(String(nextMax));
                                }
                              }}
                            />
                            <CustomSelect
                              ariaLabel="Birthday month"
                              value={String(bdayMonth)}
                              variant="surface"
                              fullWidth
                              compact
                              options={Array.from({ length: maxBdayMonth }, (_, idx) => idx + 1).map((m) => ({
                                value: String(m),
                                label:
                                  bdayCalendar === 'ethiopian'
                                    ? getEthiopianMonthName(m, 'english')
                                    : GREGORIAN_MONTHS[m - 1],
                              }))}
                              onChange={(val) => setBdayMonth(Number(val))}
                            />
                            <input
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9]*"
                              maxLength={2}
                              value={bdayDayText}
                              onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, '').slice(0, 2);
                                setBdayDayText(digits);
                                if (digits !== '') {
                                  const maxD = bdayCalendar === 'ethiopian' ? (bdayMonth === 13 ? 6 : 30) : 31;
                                  const clamped = Math.max(1, Math.min(maxD, Number(digits)));
                                  setBdayDay(clamped);
                                }
                              }}
                              onBlur={() => {
                                const maxD = bdayCalendar === 'ethiopian' ? (bdayMonth === 13 ? 6 : 30) : 31;
                                const parsed = Number(bdayDayText);
                                const safe = parsed >= 1 ? Math.min(maxD, parsed) : Math.max(1, Math.min(maxD, bdayDay));
                                setBdayDay(safe);
                                setBdayDayText(String(safe));
                              }}
                              aria-label="Birthday day"
                              placeholder="Day"
                              className="rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white"
                            />
                            <input
                              type="number"
                              value={bdayYear}
                              onChange={(e) => setBdayYear(e.target.value)}
                              aria-label="Birth year optional"
                              placeholder="Year (opt.)"
                              className="rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white"
                            />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Section 3: Special Events & Anniversaries */}
              <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={profileSectionsOpen.events}
                  onClick={() => toggleProfileSection('events')}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CalendarHeart size={15} className="text-[#FF6A00] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                        Special Events &amp; Anniversaries
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums">
                        {events.length === 0
                          ? 'No special events yet'
                          : `${events.length} event${events.length === 1 ? '' : 's'} saved`}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${
                      profileSectionsOpen.events ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {profileSectionsOpen.events && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
                        <SpecialEventsEditor
                          events={events}
                          onRemoveEvent={(id) => setEvents((prev) => prev.filter((item) => item.id !== id))}
                          newTitle={newEvtTitle}
                          onNewTitleChange={setNewEvtTitle}
                          newCalendar={newEvtCalendar}
                          onNewCalendarChange={setNewEvtCalendar}
                          newMonth={newEvtMonth}
                          onNewMonthChange={setNewEvtMonth}
                          newDay={newEvtDay}
                          onNewDayChange={setNewEvtDay}
                          onAddEvent={handleAddEvent}
                          variant="surface"
                          hideHeader
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Section 4: Social & Contact Notes */}
              <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={profileSectionsOpen.social}
                  onClick={() => toggleProfileSection('social')}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MessageSquare size={15} className="text-[#FF6A00] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                        Social &amp; Contact Notes
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                        {socialSummary}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${
                      profileSectionsOpen.social ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {profileSectionsOpen.social && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <label className="block space-y-1">
                            <span className="text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Telegram username (optional)
                            </span>
                            <input
                              type="text"
                              value={telegramUsername}
                              onChange={(e) => setTelegramUsername(e.target.value)}
                              placeholder="@username"
                              className="w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Instagram username (optional)
                            </span>
                            <input
                              type="text"
                              value={instagramUsername}
                              onChange={(e) => setInstagramUsername(e.target.value)}
                              placeholder="@username"
                              className="w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                          </label>
                        </div>

                        <label className="block space-y-1">
                          <span className="text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Contact notes
                          </span>
                          <textarea
                            rows={2}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Personal or work context..."
                            className="w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white resize-none focus:outline-none focus:border-[#FF6A00]"
                          />
                        </label>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })()}

        {/* Contact's Call History */}
        {activeCategory === 'history' && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              All calls with {displayName} ({contactCalls.length})
            </h3>
            {linkedPhones.length > 1 && (
              <span className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums">
                {numberFilter === 'all'
                  ? `Showing all ${linkedPhones.length} numbers`
                  : `Filtered: ${activeNumber}`}
              </span>
            )}
          </div>
          {contactCalls.length === 0 ? (
            <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]">
              No calls logged with this number yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden">
                {contactCalls.slice(0, historyLimit).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectCall(c)}
                    className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#08246B] dark:text-white tabular-nums">
                        <DirectionIcon direction={c.direction} />
                        <span>{formatCallDirectionLabel(c.direction)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatDateTime(c.timestamp)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                          {formatEthiopianShort(c.timestamp)} EC
                        </span>
                      </div>
                      {((linkedPhones.length > 1 && numberFilter === 'all') || c.note) && (
                        <p className="text-[11px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words">
                          {[
                            linkedPhones.length > 1 && numberFilter === 'all'
                              ? `${c.number} (${detectCarrier(c.number)})`
                              : '',
                            c.note ? c.note : '',
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-mono tabular-nums text-[#08246B] dark:text-white">
                        {c.duration > 0 ? formatDuration(c.duration) : '0s'}
                      </p>
                      {c.direction === 'outgoing' && c.duration > 0 && (
                        <p className="text-[11px] font-mono tabular-nums text-[#FF6A00]">
                          {formatEtb(estimateCallCostEtb(c, tariffs))}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              {contactCalls.length > historyLimit && (
                <button
                  type="button"
                  onClick={() => setHistoryLimit((n) => n + 100)}
                  className="w-full min-h-[40px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                >
                  Show more calls ({contactCalls.length - historyLimit} remaining)
                </button>
              )}
            </div>
          )}
        </div>
        )}
        </CategoryPanel>
            </div>

            {activeCategory === 'profile' && (
              <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-5 pt-3.5 pb-[calc(0.875rem+var(--ca-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/90 dark:bg-[var(--dark-canvas)]/90">
                {profile ? (
                  confirmDelete ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          removeContactProfile(profile.key);
                          setConfirmDelete(false);
                          onClose();
                        }}
                        className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white whitespace-nowrap"
                      >
                        Confirm delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="min-h-[42px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#FCA5A5] dark:border-[#EF4444]/40 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#FEE2E2]/40 dark:hover:bg-[#EF4444]/10 flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  )
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[42px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    className="min-h-[42px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Check size={14} />
                    Save
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
});
