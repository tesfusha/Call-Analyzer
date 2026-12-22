// One user's persisted state: its shape, defaults and how it is loaded and sanitized.
// Moved unchanged from src/store/CallsContext.tsx (Phase 1 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).

import {
  LEGACY_SAMPLE_FAVORITE_KEYS,
  getContactKey,
  isLegacySampleCall,
  isLegacySampleContactProfile,
  isLegacySampleScheduledCall,
} from '@/src/lib/contacts';
import type {
  TariffConfig,
} from '@/src/lib/ethiopia';
import {
  idbSetScopedBatch,
  migrateUserLocalStorageToIdb,
} from '@/src/lib/idbStorage';
import {
  getEatWeekKey,
} from '@/src/lib/reminders';
import {
  DEFAULT_ALERT_TYPE_PREFS,
  DEFAULT_CALENDAR_PREFS,
  DEFAULT_CALLS_TAB_STATE,
  DEFAULT_RECONNECT_PROGRESS,
  DEFAULT_REMINDER_PREFS,
  DEFAULT_SETTINGS_SECTIONS,
  DEFAULT_SIM_CARRIERS,
  DEFAULT_SIM_LABELS,
  DEFAULT_SIM_SYNC_PREFS,
  DEFAULT_STREAKS,
  DEFAULT_TARIFFS,
  DEFAULT_VOICE_BUNDLES,
} from '@/src/store/defaults';
import {
  healCallRecord,
  healContactProfile,
  healScheduledCall,
  sanitizeAlertTypePrefs,
  sanitizeBadges,
  sanitizeCalendarPrefs,
  sanitizeCallsTabState,
  sanitizeContactMilestones,
  sanitizeExpandedSettingsSections,
  sanitizePointsHistory,
  sanitizeReconnectProgress,
  sanitizeReminderPrefs,
  sanitizeSentWishes,
  sanitizeSimCarriers,
  sanitizeSimLabels,
  sanitizeSimSyncPrefs,
  sanitizeSnoozedQuietUntil,
  sanitizeStreaks,
  sanitizeTariffs,
  sanitizeVoiceBundles,
  sanitizeWishTemplates,
} from '@/src/store/sanitizers';
import type {
  AlertTypePrefs,
  BadgeRecord,
  CalendarPrefs,
  CallRecord,
  CallsTabState,
  ContactMilestoneRecord,
  ContactProfile,
  PointsHistoryEntry,
  ReconnectProgressRecord,
  ReminderPrefs,
  ScheduledCall,
  SentWishRecord,
  SettingsSectionId,
  SimCarriers,
  SimLabels,
  SimSyncPrefs,
  StreakRecord,
  VoiceBundles,
  WishTemplateMap,
} from '@/src/types/call';
import type {
  LinkedTelegramMeta,
} from './sessionCache';
import {
  PHOTO_CLEARED_SENTINEL,
} from './storageKeys';

export type PendingRegistration = {
  phone: string;
  termsAccepted: boolean;
  termsAcceptedAt: number;
};

export type AutoLockMinutes = 0 | 1 | 5 | 15;

export const DEFAULT_AUTO_LOCK_MINUTES: AutoLockMinutes = 5;

export function sanitizeAutoLockMinutes(raw: unknown): AutoLockMinutes {
  if (raw === 0 || raw === 1 || raw === 5 || raw === 15) return raw;
  return DEFAULT_AUTO_LOCK_MINUTES;
}

export type ScopedUserSnapshot = {
  calls: CallRecord[];
  contacts: Record<string, ContactProfile>;
  scheduledCalls: ScheduledCall[];
  favoritesArray: string[];
  dismissedMissedArray: string[];
  mutedAlertKeys: string[];
  tariffs: TariffConfig;
  simLabels: SimLabels;
  simCarriers: SimCarriers;
  simSyncPrefs: SimSyncPrefs;
  calendarPrefs: CalendarPrefs;
  reminderPrefs: ReminderPrefs;
  alertTypePrefs: AlertTypePrefs;
  alertSnoozedDate: string | null;
  readAlertKeys: string[];
  voiceBundles: VoiceBundles;
  callLogSyncEnabled: boolean;
  includeHiddenCallNumbers: boolean;
  profileName: string;
  userPhone: string | null;
  userPhoneExplicitlySet: boolean;
  userPhotoUrl: string | null;
  userPhotoExplicitlySet: boolean;
  userBio: string;
  profileUpdatedAt: number;
  notificationsEnabled: boolean;
  pinHash: string;
  autoLockMinutes: AutoLockMinutes;
  streaks: StreakRecord;
  badges: BadgeRecord[];
  pointsHistory: PointsHistoryEntry[];
  contactMilestones: ContactMilestoneRecord[];
  callsTabState: CallsTabState;
  wishTemplates: WishTemplateMap;
  sentWishes: SentWishRecord[];
  snoozedQuietUntil: Record<string, number>;
  reconnectProgress: ReconnectProgressRecord;
  expandedSettingsSections: SettingsSectionId[];
  linkedTelegram: LinkedTelegramMeta | null;
};

export type HydratedScopedUserData = {
  snapshot: ScopedUserSnapshot;
  pendingReg: PendingRegistration | null;
};

export function createEmptySnapshot(): ScopedUserSnapshot {
  return {
    calls: [],
    contacts: {},
    scheduledCalls: [],
    favoritesArray: [],
    dismissedMissedArray: [],
    mutedAlertKeys: [],
    tariffs: { ...DEFAULT_TARIFFS },
    simLabels: { ...DEFAULT_SIM_LABELS },
    simCarriers: { ...DEFAULT_SIM_CARRIERS },
    simSyncPrefs: { ...DEFAULT_SIM_SYNC_PREFS },
    calendarPrefs: { ...DEFAULT_CALENDAR_PREFS },
    reminderPrefs: { ...DEFAULT_REMINDER_PREFS },
    alertTypePrefs: { ...DEFAULT_ALERT_TYPE_PREFS },
    alertSnoozedDate: null,
    readAlertKeys: [],
    voiceBundles: sanitizeVoiceBundles(DEFAULT_VOICE_BUNDLES),
    callLogSyncEnabled: false,
    includeHiddenCallNumbers: true,
    profileName: '',
    userPhone: null,
    userPhoneExplicitlySet: false,
    userPhotoUrl: null,
    userPhotoExplicitlySet: false,
    userBio: '',
    profileUpdatedAt: 0,
    notificationsEnabled: true,
    pinHash: '',
    autoLockMinutes: DEFAULT_AUTO_LOCK_MINUTES,
    streaks: { ...DEFAULT_STREAKS },
    badges: [],
    pointsHistory: [],
    contactMilestones: [],
    callsTabState: { ...DEFAULT_CALLS_TAB_STATE },
    wishTemplates: {},
    sentWishes: [],
    snoozedQuietUntil: {},
    reconnectProgress: { ...DEFAULT_RECONNECT_PROGRESS, weekKey: getEatWeekKey() },
    expandedSettingsSections: [...DEFAULT_SETTINGS_SECTIONS],
    linkedTelegram: null,
  };
}

export async function readScopedUserStateAsync(uid: string): Promise<HydratedScopedUserData> {
  const data = await migrateUserLocalStorageToIdb(uid);
  const pick = <T,>(key: string, fallback: T): T =>
    Object.prototype.hasOwnProperty.call(data, key) && data[key] !== undefined
      ? (data[key] as T)
      : fallback;

  const rawContacts = pick<Record<string, ContactProfile>>('contacts', {});
  const healedContacts: Record<string, ContactProfile> = {};
  let removedSampleContacts = false;
  if (rawContacts && typeof rawContacts === 'object') {
    Object.entries(rawContacts).forEach(([k, profile]) => {
      if (profile && typeof profile === 'object') {
        const healed = healContactProfile(profile);
        if (isLegacySampleContactProfile(healed)) {
          removedSampleContacts = true;
          return;
        }
        healedContacts[k] = healed;
      }
    });
  }

  const rawCalls = pick<CallRecord[]>('calls', []);
  const rawScheduled = pick<ScheduledCall[]>('scheduledCalls', []);
  const rawFavorites = pick<string[]>('favorites', []);
  const rawDismissed = pick<string[]>('dismissedMissed', []);
  const rawMuted = pick<string[]>('mutedAlerts', []);
  const rawProfile = pick<string>('profile', '');
  const rawPhone = pick<string | null | undefined>('userPhone', undefined);
  const rawPhoto = pick<string | null | undefined>('photoUrl', undefined);
  const rawBio = pick<string>('userBio', '');
  const rawProfileUpdatedAt = pick<number>('profileUpdatedAt', 0);
  const rawPinHash = pick<string>('pinHash', '');
  const rawAutoLockMinutes = pick<unknown>('autoLockMinutes', DEFAULT_AUTO_LOCK_MINUTES);
  const rawStreaks = pick<StreakRecord>('streaks', DEFAULT_STREAKS);
  const rawBadges = pick<BadgeRecord[]>('badges', []);
  const rawPointsHistory = pick<PointsHistoryEntry[]>('pointsHistory', []);
  const rawContactMilestones = pick<ContactMilestoneRecord[]>('contactMilestones', []);
  const rawCallsTabState = pick<CallsTabState>('callsTabState', DEFAULT_CALLS_TAB_STATE);
  const rawAlertTypePrefs = pick<Partial<AlertTypePrefs>>('alertTypePrefs', {});
  const rawAlertSnoozedDate = pick<string | null>('alertSnoozedDate', null);
  const rawReadAlertKeys = pick<string[]>('readAlertKeys', []);
  const rawWishTemplates = pick<WishTemplateMap>('wishTemplates', {});
  const rawSentWishes = pick<SentWishRecord[]>('sentWishes', []);
  const rawSnoozedQuietUntil = pick<Record<string, number>>('snoozedQuietUntil', {});
  const rawReconnectProgress = pick<ReconnectProgressRecord>(
    'reconnectProgress',
    DEFAULT_RECONNECT_PROGRESS,
  );
  const rawExpandedSections = pick<SettingsSectionId[]>(
    'expandedSettingsSections',
    DEFAULT_SETTINGS_SECTIONS,
  );
  const rawLinkedTelegram = pick<LinkedTelegramMeta | null>('linkedTelegram', null);
  const linkedTelegram: LinkedTelegramMeta | null =
    rawLinkedTelegram &&
    typeof rawLinkedTelegram === 'object' &&
    typeof rawLinkedTelegram.telegramId === 'number' &&
    Number.isFinite(rawLinkedTelegram.telegramId) &&
    rawLinkedTelegram.telegramId > 0
      ? {
          telegramId: Math.round(rawLinkedTelegram.telegramId),
          username:
            typeof rawLinkedTelegram.username === 'string' && rawLinkedTelegram.username.trim()
              ? rawLinkedTelegram.username.trim()
              : null,
          displayName:
            typeof rawLinkedTelegram.displayName === 'string' && rawLinkedTelegram.displayName.trim()
              ? rawLinkedTelegram.displayName.trim()
              : 'Telegram User',
          linkedAt:
            typeof rawLinkedTelegram.linkedAt === 'number' &&
            Number.isFinite(rawLinkedTelegram.linkedAt)
              ? Math.round(rawLinkedTelegram.linkedAt)
              : Date.now(),
        }
      : null;
  const rawPendingReg = pick<PendingRegistration | null>('pendingRegistration', null);
  const pendingReg =
    rawPendingReg && typeof rawPendingReg === 'object' && typeof rawPendingReg.phone === 'string'
      ? rawPendingReg
      : null;

  const allHealedCalls = Array.isArray(rawCalls) ? rawCalls.map(healCallRecord) : [];
  const cleanedCalls = allHealedCalls.filter((call) => !isLegacySampleCall(call));
  const removedSampleCalls = cleanedCalls.length !== allHealedCalls.length;

  const allHealedScheduled = Array.isArray(rawScheduled)
    ? rawScheduled.map(healScheduledCall)
    : [];
  const cleanedScheduled = allHealedScheduled.filter((s) => !isLegacySampleScheduledCall(s));
  const removedSampleScheduled = cleanedScheduled.length !== allHealedScheduled.length;

  const remainingCallKeys = new Set(cleanedCalls.map((c) => getContactKey(c.number)));
  const rawFavArray = Array.isArray(rawFavorites) ? rawFavorites : [];
  const cleanedFavorites =
    removedSampleContacts || removedSampleCalls
      ? rawFavArray.filter((fav) => {
          const favKey = getContactKey(fav);
          return (
            !LEGACY_SAMPLE_FAVORITE_KEYS.has(favKey) ||
            remainingCallKeys.has(favKey) ||
            Boolean(healedContacts[favKey])
          );
        })
      : rawFavArray;
  const removedSampleFavorites = cleanedFavorites.length !== rawFavArray.length;

  if (
    removedSampleContacts ||
    removedSampleCalls ||
    removedSampleScheduled ||
    removedSampleFavorites
  ) {
    const cleanupEntries: Array<{ key: string; value: unknown }> = [];
    if (removedSampleContacts) cleanupEntries.push({ key: 'contacts', value: healedContacts });
    if (removedSampleCalls) cleanupEntries.push({ key: 'calls', value: cleanedCalls });
    if (removedSampleScheduled) {
      cleanupEntries.push({ key: 'scheduledCalls', value: cleanedScheduled });
    }
    if (removedSampleFavorites) {
      cleanupEntries.push({ key: 'favorites', value: cleanedFavorites });
    }
    void idbSetScopedBatch(uid, cleanupEntries);
  }

  return {
    snapshot: {
      calls: cleanedCalls,
      contacts: healedContacts,
      scheduledCalls: cleanedScheduled,
      favoritesArray: cleanedFavorites,
      dismissedMissedArray: Array.isArray(rawDismissed) ? rawDismissed : [],
      mutedAlertKeys: Array.isArray(rawMuted) ? rawMuted : [],
      tariffs: sanitizeTariffs({
        ...DEFAULT_TARIFFS,
        ...(pick<Partial<TariffConfig>>('tariffs', {}) || {}),
      }),
      simLabels: sanitizeSimLabels({
        ...DEFAULT_SIM_LABELS,
        ...(pick<Partial<SimLabels>>('simLabels', {}) || {}),
      }),
      simCarriers: sanitizeSimCarriers({
        ...DEFAULT_SIM_CARRIERS,
        ...(pick<Partial<SimCarriers>>('simCarriers', {}) || {}),
      }),
      simSyncPrefs: sanitizeSimSyncPrefs({
        ...DEFAULT_SIM_SYNC_PREFS,
        ...(pick<Partial<SimSyncPrefs>>('simSyncPrefs', {}) || {}),
      }),
      calendarPrefs: sanitizeCalendarPrefs({
        ...DEFAULT_CALENDAR_PREFS,
        ...(pick<Partial<CalendarPrefs>>('calendarPrefs', {}) || {}),
      }),
      reminderPrefs: sanitizeReminderPrefs({
        ...DEFAULT_REMINDER_PREFS,
        ...(pick<Partial<ReminderPrefs>>('reminderPrefs', {}) || {}),
      }),
      alertTypePrefs: sanitizeAlertTypePrefs(rawAlertTypePrefs),
      alertSnoozedDate:
        typeof rawAlertSnoozedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(rawAlertSnoozedDate)
          ? rawAlertSnoozedDate
          : null,
      readAlertKeys: Array.isArray(rawReadAlertKeys)
        ? Array.from(
            new Set(
              rawReadAlertKeys.filter((k): k is string => typeof k === 'string' && k.trim().length > 0),
            ),
          ).slice(0, 600)
        : [],
      voiceBundles: sanitizeVoiceBundles(
        pick<Partial<VoiceBundles>>('voiceBundles', DEFAULT_VOICE_BUNDLES),
      ),
      callLogSyncEnabled: Boolean(pick<boolean>('callLogSyncEnabled', false)),
      includeHiddenCallNumbers: pick<boolean>('includeHiddenCallNumbers', true) !== false,
      profileName: typeof rawProfile === 'string' ? rawProfile : '',
      userPhone:
        typeof rawPhone === 'string' && rawPhone !== PHOTO_CLEARED_SENTINEL && rawPhone.trim().length > 0
          ? rawPhone.trim()
          : null,
      userPhoneExplicitlySet:
        rawPhone === PHOTO_CLEARED_SENTINEL ||
        (typeof rawPhone === 'string' && rawPhone.trim().length > 0),
      userPhotoUrl:
        typeof rawPhoto === 'string' && rawPhoto !== PHOTO_CLEARED_SENTINEL && rawPhoto.trim().length > 0
          ? rawPhoto.trim()
          : null,
      userPhotoExplicitlySet: rawPhoto === PHOTO_CLEARED_SENTINEL || (typeof rawPhoto === 'string' && rawPhoto.trim().length > 0),
      userBio: typeof rawBio === 'string' ? rawBio : '',
      profileUpdatedAt:
        typeof rawProfileUpdatedAt === 'number' && Number.isFinite(rawProfileUpdatedAt) && rawProfileUpdatedAt > 0
          ? Math.round(rawProfileUpdatedAt)
          : 0,
      notificationsEnabled: Boolean(pick<boolean>('notifications', true)),
      pinHash: typeof rawPinHash === 'string' ? rawPinHash : '',
      autoLockMinutes: sanitizeAutoLockMinutes(rawAutoLockMinutes),
      streaks: sanitizeStreaks(rawStreaks),
      badges: sanitizeBadges(rawBadges),
      pointsHistory: sanitizePointsHistory(rawPointsHistory),
      contactMilestones: sanitizeContactMilestones(rawContactMilestones),
      callsTabState: sanitizeCallsTabState(rawCallsTabState),
      wishTemplates: sanitizeWishTemplates(rawWishTemplates),
      sentWishes: sanitizeSentWishes(rawSentWishes),
      snoozedQuietUntil: sanitizeSnoozedQuietUntil(rawSnoozedQuietUntil),
      reconnectProgress: sanitizeReconnectProgress(rawReconnectProgress),
      expandedSettingsSections: sanitizeExpandedSettingsSections(rawExpandedSections),
      linkedTelegram,
    },
    pendingReg,
  };
}
