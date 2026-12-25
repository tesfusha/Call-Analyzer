import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { User } from 'firebase/auth';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  getRedirectResult,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  updateProfile,
} from 'firebase/auth';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getDocsFromServer,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  type DeviceCallLogStats,
  type NativeActiveSimInfo,
  type NativeAlarmReliabilityStatus,
  type NativeBiometricStatus,
  type NotificationActionEvent,
  type NotificationCategory,
  type NotificationMeta,
  acknowledgeNativeSyncedCalls,
  authenticateNativeBiometric,
  cancelNativeNotification,
  clearNativeBiometricLogin,
  consumeDeliveredNativeNotificationKeys,
  fetchNativeRecentCalls,
  getCallLogSyncPermissionStatus,
  getDeviceCallLogStats,
  getNativeActiveSims,
  getNativeAlarmReliabilityStatus,
  getNativeBiometricStatus,
  getNativeNotificationPermission,
  hasNativeBiometricPlugin,
  hasNativeCallLogPlugin,
  hasNativeCallLogSyncPlugin,
  hasNativeGoogleAuth,
  hasNativeNotificationsPlugin,
  isNativeCapacitor,
  requestNativeNotificationPermission,
  runNativeGoogleSignIn,
  runNativeSignOut,
  runNativeSilentGoogleSignIn,
  saveNativeBiometricLogin,
  scheduleNativeNotification,
  scheduleNativeNotificationDetailed,
  setNativeBiometricUnlockEnabled,
  showNativeNotification,
  subscribeNativeAppLifecycle,
  subscribeNativeAppResume,
  subscribeNativeCallLog,
  subscribeNativeNotificationActions,
  syncNativeCallLogIncremental,
  syncNativeHomeWidget,
  syncNativeStatusBar,
  unlockNativeBiometricLogin,
  updateNativeMissedCallSettings,
  updateNativeMorningSummarySettings,
  supportsBackgroundAlerts,
  updateBackgroundAlerts,
  type BackgroundAlertPlan,
} from '@/src/lib/capacitor';
import { buildHomeWidgetSnapshot } from '@/src/lib/homeWidget';
import {
  loadUiLang,
  saveUiLang,
  translateUi,
  uiLangToCalendarLang,
  type UiLang,
  type UiStringKey,
} from '@/src/lib/i18n';
import {
  DEFAULT_RELATIONSHIP_TAGS,
  LEGACY_SAMPLE_FAVORITE_KEYS,
  canSyncAllPhoneContacts,
  getContactKey,
  getUpcomingContactEvents,
  isLegacySampleCall,
  isLegacySampleContactProfile,
  isLegacySampleScheduledCall,
  loadAllPhoneContactsIfGranted,
  mergeTagOptions,
} from '@/src/lib/contacts';
import {
  DEFAULT_HOLIDAY_NOTIFICATION_HOUR,
  buildHolidayUserGreeting,
  buildYesterdayCallSummary,
  clampMorningSummaryHour,
  computeHolidayMorningTriggerMs,
  toLocalYmd,
} from '@/src/lib/dailyDigest';
import { isPhoneLikeName } from '@/src/lib/format';
import {
  buildBirthdayWish,
  buildHolidayWish,
  getHolidaysInGregorianYearOrUpcoming,
} from '@/src/lib/ethiopianCalendar';
import {
  applyDetectedSimsToConfig,
  filterCallsByEnabledSims,
  formatCarrierShort,
  isHiddenCallerNumber,
  normaliseEthPhone,
  swapSimSlotsConfig,
  type TariffConfig,
} from '@/src/lib/ethiopia';
import {
  OperationType,
  auth,
  clampStr,
  db,
  googleProvider,
  handleFirestoreError,
  isFirestoreOfflineError,
  signInWithGooglePopupSync,
} from '@/src/lib/firebase';
import {
  buildSampleCalls,
  mergeCallWithoutOverwrite,
  type ParsedImportPackage,
} from '@/src/lib/import';
import {
  applyDailyAppOpen,
  computeContactStatuses,
  computeScoreFromHistory,
  createTagOrNotePointEntry,
  detectQuickMissedCallbacks,
  eatDateDiffDays,
  getEffectiveStreak,
  mergePointsHistory,
  reconcileBadges,
  reconcileContactMilestones,
  toEatDateString,
} from '@/src/lib/gamification';
import { POINTS_CONFIG } from '@/src/lib/gamificationConstants';
import {
  findLongGapReturnCalls,
  findUnansweredOutgoingCalls,
  getEatWeekKey,
  isWithinQuietHours,
  backgroundContacts,
  quietContacts,
  quietMessage,
} from '@/src/lib/reminders';
import {
  isScheduleDelivered,
  validateScheduledTime,
} from '@/src/lib/schedule';
import {
  clearPinLockoutState,
  formatDisplayNameOrPhone,
  getPinLockoutDelayMs,
  hashPin,
  readPinLockoutState,
  verifyPin,
  writePinLockoutState,
} from '@/src/lib/security';
import { APP_CONTACT_EMAIL, APP_VERSION_NAME, GUIDE_SEEN_KEY, WHATS_NEW_SEEN_KEY } from '@/src/lib/appInfo';
import { buildAdmin2DemoShowcase, isDemoRecordingAccountEmail } from '@/src/lib/demoShowcase';
import {
  CLOUD_CALLS_CHANGED,
  clearCloudCallLogBatches,
  computeCallsSyncFingerprint,
  hasCloudCallBatchCache,
  pullCallDeletionEntries,
  pullCallLogsFromCloud,
  pushCallDeletionEntries,
  pushCallLogsToCloud,
  resetCloudCallBatchCache,
  type CloudCallSyncProgress,
} from '@/src/lib/callLogCloudSync';
import {
  buildCloudCallSet,
  callDeletionKey,
  createCallIndex,
  emptyCallDeletions,
  mergeCallDeletionEntries,
  mergeCallFromCloud,
  sameDeletionEntries,
  sanitizeCallDeletions,
  splitCloudCalls,
  withoutDeletedCalls,
  type CallDeletions,
} from '@/src/lib/callLogMerge';
import { deleteUserCloudData } from '@/src/lib/accountDeletion';
import { fetchFirestoreReleaseConfig, isSafeHttpsUrl } from '@/src/lib/updateChecker';
import {
  getConfiguredApiBaseUrl,
  isStaticOnlyClient,
  resolveApiUrl,
} from '@/src/lib/apiBase';
import firebaseConfig from '@/firebase-applet-config.json';
import {
  clearLegacyUserLocalStorage,
  idbClearUser,
  idbDeleteScoped,
  idbGetAllScopedForUser,
  idbGetScoped,
  idbSetScoped,
  idbSetScopedBatch,
  migrateUserLocalStorageToIdb,
  getScopedWithLegacyMigration,
} from '@/src/lib/idbStorage';
import { triggerHaptic, type HapticKind } from '@/src/lib/haptics';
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
  AppReleaseConfig,
  AppReleaseInput,
  AuthProviderType,
  BadgeRecord,
  BroadcastAudience,
  BroadcastDisplayMode,
  BroadcastInput,
  BroadcastKind,
  BroadcastMessage,
  BottomNavStyle,
  CalendarPrefs,
  CallPatch,
  CallRecord,
  CallsTabState,
  ContactMilestoneRecord,
  ContactProfile,
  ContactStreakStatus,
  DailyActiveRecord,
  DateHeaderStyle,
  InAppNotificationPop,
  PointsHistoryEntry,
  QuickActionsStyle,
  ReconnectProgressRecord,
  RegisteredUserRecord,
  ReminderPrefs,
  SavedContactsLayout,
  ScheduledCall,
  SentWishRecord,
  SettingsSectionId,
  SimCarriers,
  SimLabels,
  SimSyncPrefs,
  StreakRecord,
  TabKey,
  TimeRange,
  VoiceBundles,
  WishChannel,
  WishComposerContext,
  WishTemplateMap,
} from '@/src/types/call';

export { DEFAULT_ALERT_TYPE_PREFS, DEFAULT_CALENDAR_PREFS, DEFAULT_REMINDER_PREFS };

const THEME_KEY = 'callanalyzer.theme.v3';
const LEGACY_THEME_KEY = 'callanalyzer.theme.v2';
const LEGACY_PREFERRED_DARK_THEME_KEY = 'callanalyzer.preferredDarkTheme.v1';
const FONT_SCALE_KEY = 'callanalyzer.fontSize.v1';
const FONT_FAMILY_KEY = 'callanalyzer.fontFamily.v1';
const DATE_HEADER_STYLE_KEY = 'callanalyzer.dateHeaderStyle.v1';
const QUICK_ACTIONS_STYLE_KEY = 'callanalyzer.quickActionsStyle.v1';
const SAVED_CONTACTS_LAYOUT_KEY = 'callanalyzer.savedContactsLayout.v1';
const BOTTOM_NAV_STYLE_KEY = 'callanalyzer.bottomNavStyle.v1';
const BOTTOM_NAV_LABELS_KEY = 'callanalyzer.bottomNavLabels.v1';
const DEFAULTS_MIGRATION_V109_KEY = 'callanalyzer.defaults_migration.v109';
const PHOTO_CLEARED_SENTINEL = '__none__';
const DISMISSED_BROADCASTS_PREFIX = 'callanalyzer.dismissedBroadcasts.v1.';
const SEEN_BROADCAST_POPS_PREFIX = 'callanalyzer.seenBroadcastPops.v1.';
const CUSTOM_TAGS_KEY = 'callanalyzer.customTags.v1';

function applyOneTimeDefaultsMigration(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    if (localStorage.getItem(DEFAULTS_MIGRATION_V109_KEY) === '1') return;
    localStorage.setItem(FONT_SCALE_KEY, 'large');
    localStorage.setItem(FONT_FAMILY_KEY, 'outfit');
    localStorage.setItem(DATE_HEADER_STYLE_KEY, 'calls-strip');
    localStorage.setItem('callanalyzer.ui_sounds.v1', '0');
    localStorage.setItem(QUICK_ACTIONS_STYLE_KEY, 'speed-dial');
    localStorage.setItem(DEFAULTS_MIGRATION_V109_KEY, '1');
  } catch {
    // ignore storage errors
  }
}

const LEGACY_UNSCOPED_KEYS = [
  'callanalyzer.calls.v1',
  'callanalyzer.favorites.v1',
  'callanalyzer.profile.v1',
  'callanalyzer.tariffs.v1',
  'callanalyzer.dismissedMissed.v1',
  'callanalyzer.contacts.v1',
  'callanalyzer.notifications.v1',
  'callanalyzer.scheduledCalls.v1',
  'callanalyzer.simLabels.v1',
  'callanalyzer.calendarPrefs.v1',
  'callanalyzer.reminderPrefs.v1',
  'callanalyzer.privacyMode.v1',
  'callanalyzer.pinHash.v1',
  'callanalyzer.voiceBundles.v1',
  'callanalyzer.welcomeDismissed.v2',
] as const;

const SCOPED_SUFFIXES = [
  'calls',
  'contacts',
  'scheduledCalls',
  'favorites',
  'dismissedMissed',
  'mutedAlerts',
  'tariffs',
  'simLabels',
  'simCarriers',
  'simSyncPrefs',
  'calendarPrefs',
  'reminderPrefs',
  'voiceBundles',
  'profile',
  'userPhone',
  'photoUrl',
  'userBio',
  'profileUpdatedAt',
  'notifications',
  'privacyMode',
  'pinHash',
  'pinLockout',
  'welcomeDismissed',
  'pendingRegistration',
  'streaks',
  'badges',
  'pointsHistory',
  'contactMilestones',
  'callsTabState',
  'wishTemplates',
  'sentWishes',
  'snoozedQuietUntil',
  'reconnectProgress',
  'expandedSettingsSections',
  'linkedTelegram',
] as const;

function userStorageKey(uid: string, suffix: (typeof SCOPED_SUFFIXES)[number]): string {
  return `callanalyzer.u.${uid}.${suffix}`;
}

export type ThemePreference = 'system' | 'light' | 'dark-gray';
export type ThemeMode = 'light' | 'dark-gray';
export type FontSizeScale = 'small' | 'default' | 'large' | 'xlarge';
export type FontFamilyOption = 'jakarta' | 'outfit' | 'manrope' | 'space' | 'dm';
export type NotificationPermissionStatus = 'granted' | 'denied' | 'prompt' | 'unsupported';
export type SyncStatus =
  | 'signed-out'
  | 'guest'
  | 'unverified'
  | 'syncing'
  | 'synced'
  | 'offline'
  | 'error';
export type AuthPromptMode = 'closed' | 'signin' | 'signup';

export type CreateAccountInput = {
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreedToTerms: boolean;
};

export type AuthActionResult = {
  ok: boolean;
  error?: string;
};

type PendingRegistration = {
  phone: string;
  termsAccepted: boolean;
  termsAcceptedAt: number;
};

function detectAuthProvider(user: User): AuthProviderType {
  return user.providerData.some((p) => p.providerId === 'google.com') ? 'google' : 'password';
}

export type CachedSessionProvider = AuthProviderType | 'telegram';

export type TelegramAuthUser = {
  telegramId: number;
  uid: string;
  displayName: string;
  firstName: string;
  lastName: string | null;
  username: string | null;
  verifiedAt: number;
};

export type TelegramLoginStartResult = {
  ok: boolean;
  nonce?: string;
  pollToken?: string;
  botUsername?: string;
  botFirstName?: string | null;
  deepLinkUrl?: string;
  nativeAppUrl?: string;
  expiresAt?: number;
  error?: string;
};

export type TelegramLoginPollResult = {
  status: 'pending' | 'approved' | 'cancelled' | 'expired' | 'error';
  user?: TelegramAuthUser;
  sessionToken?: string;
  error?: string;
};

export type LinkedTelegramMeta = {
  telegramId: number;
  username: string | null;
  displayName: string;
  linkedAt: number;
};

export type CachedSessionMeta = {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  emailVerified: boolean;
  providerId: CachedSessionProvider | null;
  projectId?: string | null;
  telegramId?: number | null;
  telegramUsername?: string | null;
  telegramSessionToken?: string | null;
};

type ProjectUidMigrationRecord = {
  oldUid: string;
  fromProjectId: string;
  capturedAt: number;
};

const CACHED_SESSION_KEY = 'callanalyzer.cachedSession.v1';
const SESSION_HINT_KEY = 'callanalyzer.sessionHint.v1';
const PROJECT_UID_MIGRATION_KEY = 'callanalyzer.projectUidMigration.v1';

function readProjectUidMigrationMap(): Record<string, ProjectUidMigrationRecord> {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(PROJECT_UID_MIGRATION_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<ProjectUidMigrationRecord>>;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, ProjectUidMigrationRecord> = {};
    for (const [emailKey, rec] of Object.entries(parsed)) {
      if (
        emailKey &&
        rec &&
        typeof rec.oldUid === 'string' &&
        rec.oldUid.trim() &&
        !rec.oldUid.startsWith('tg:')
      ) {
        out[emailKey.toLowerCase()] = {
          oldUid: rec.oldUid.trim(),
          fromProjectId: typeof rec.fromProjectId === 'string' ? rec.fromProjectId : 'legacy',
          capturedAt: typeof rec.capturedAt === 'number' ? rec.capturedAt : Date.now(),
        };
      }
    }
    return out;
  } catch {
    return {};
  }
}

function writeProjectUidMigrationMap(map: Record<string, ProjectUidMigrationRecord>): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const entries = Object.entries(map)
      .sort((a, b) => b[1].capturedAt - a[1].capturedAt)
      .slice(0, 10);
    if (entries.length === 0) {
      localStorage.removeItem(PROJECT_UID_MIGRATION_KEY);
      return;
    }
    localStorage.setItem(PROJECT_UID_MIGRATION_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore storage errors
  }
}

function captureLegacyUidForEmail(
  email: string | null | undefined,
  oldUid: string,
  fromProjectId: string | null | undefined,
): void {
  const cleanEmail = (email ?? '').trim().toLowerCase();
  const cleanUid = oldUid.trim();
  if (!cleanEmail || !cleanUid || cleanUid.startsWith('tg:')) return;
  const map = readProjectUidMigrationMap();
  map[cleanEmail] = {
    oldUid: cleanUid,
    fromProjectId: (fromProjectId ?? '').trim() || 'legacy',
    capturedAt: Date.now(),
  };
  writeProjectUidMigrationMap(map);
}

function peekLegacyUidForEmail(
  email: string | null | undefined,
  newUid: string,
): ProjectUidMigrationRecord | null {
  const cleanEmail = (email ?? '').trim().toLowerCase();
  if (!cleanEmail) return null;
  const map = readProjectUidMigrationMap();
  const rec = map[cleanEmail];
  if (!rec || !rec.oldUid || rec.oldUid === newUid) return null;
  return rec;
}

function clearLegacyUidForEmail(email: string | null | undefined): void {
  const cleanEmail = (email ?? '').trim().toLowerCase();
  if (!cleanEmail) return;
  const map = readProjectUidMigrationMap();
  if (!map[cleanEmail]) return;
  delete map[cleanEmail];
  writeProjectUidMigrationMap(map);
}

function readCachedSessionMeta(): CachedSessionMeta | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(CACHED_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedSessionMeta>;
    if (
      !parsed ||
      typeof parsed.uid !== 'string' ||
      !parsed.uid.trim() ||
      parsed.emailVerified !== true
    ) {
      return null;
    }
    const providerId: CachedSessionProvider | null =
      parsed.providerId === 'google' ||
      parsed.providerId === 'password' ||
      parsed.providerId === 'telegram'
        ? parsed.providerId
        : null;
    const storedProjectId =
      typeof parsed.projectId === 'string' && parsed.projectId.trim()
        ? parsed.projectId.trim()
        : null;
    const currentProjectId = (firebaseConfig.projectId ?? '').trim();

    // If this cached Firebase session came from a previous Firebase project,
    // preserve its { email -> oldUid } pointer so local IndexedDB data auto-migrates
    // the moment the user signs into the new Firebase project with the same email.
    if (providerId !== 'telegram' && currentProjectId && storedProjectId !== currentProjectId) {
      captureLegacyUidForEmail(parsed.email, parsed.uid.trim(), storedProjectId);
      localStorage.removeItem(CACHED_SESSION_KEY);
      return null;
    }

    return {
      uid: parsed.uid.trim(),
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : null,
      email: typeof parsed.email === 'string' ? parsed.email : null,
      photoURL: typeof parsed.photoURL === 'string' ? parsed.photoURL : null,
      emailVerified: true,
      providerId,
      projectId: storedProjectId,
      telegramId:
        typeof parsed.telegramId === 'number' && Number.isFinite(parsed.telegramId)
          ? parsed.telegramId
          : null,
      telegramUsername:
        typeof parsed.telegramUsername === 'string' ? parsed.telegramUsername : null,
      telegramSessionToken:
        typeof parsed.telegramSessionToken === 'string' ? parsed.telegramSessionToken : null,
    };
  } catch {
    return null;
  }
}

function writeCachedSessionMeta(meta: CachedSessionMeta | null): void {
  try {
    if (typeof localStorage === 'undefined') return;
    if (!meta || !meta.emailVerified || !meta.uid) {
      localStorage.removeItem(CACHED_SESSION_KEY);
      return;
    }
    localStorage.setItem(CACHED_SESSION_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage errors
  }
}

function writeSessionHintStorage(signedIn: boolean): void {
  try {
    if (typeof localStorage === 'undefined') return;
    if (signedIn) {
      localStorage.setItem(SESSION_HINT_KEY, '1');
    } else {
      localStorage.removeItem(SESSION_HINT_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function mapFirebaseAuthError(error: unknown, fallback: string): string {
  const code = (error as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Check your details or use Forgot password.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled yet in Firebase Console Authentication.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/network-request-failed':
      return isNativeCapacitor()
        ? 'Network error connecting to Firebase. Check your Wi-Fi/mobile data and confirm INTERNET permission is enabled in the APK.'
        : 'Network error. Check your connection and try again.';
    default:
      return fallback;
  }
}

const DEVICE_META_SCOPE = '__device__';

type AppSeenMeta = {
  guideSeen: boolean;
  whatsNewVersion: string | null;
};

export type ImportCounts = {
  added: number;
  duplicates: number;
  merged?: number;
  addedIds?: string[];
};

export type BackupRestoreCounts = {
  callsAdded: number;
  callsDuplicates: number;
  callsMerged: number;
  contactsAdded: number;
  contactsUpdated: number;
  scheduledAdded: number;
  tagsAdded: number;
  restoredSections: string[];
};

export type ScheduleCallInput = {
  number: string;
  name?: string | null;
  scheduledFor: number;
  note?: string | null;
  sourceCallId?: string | null;
};

export type UpdateUserProfileInput = {
  displayName: string;
  phone?: string | null;
  bio?: string | null;
  photoURL?: string | null;
};

export type ChangePasswordInput = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type NotificationActionTarget = {
  tab?: TabKey;
  openReminders?: 'action' | 'wishes' | 'quiet';
  contactNumber?: string;
  analyticsRange?: TimeRange;
  analyticsHighlight?: boolean;
  openHelpSupport?: 'bot' | 'admin';
  openUpdateCheck?: boolean;
  openCareerChatPeer?: { uid: string; name: string };
};

type CallsContextValue = {
  calls: CallRecord[];
  contacts: Record<string, ContactProfile>;
  scheduledCalls: ScheduledCall[];
  favorites: Set<string>;
  dismissedMissedIds: Set<string>;
  mutedAlertKeys: string[];
  mutedAlertSet: Set<string>;
  tariffs: TariffConfig;
  simLabels: SimLabels;
  simCarriers: SimCarriers;
  simSyncPrefs: SimSyncPrefs;
  detectedNativeSims: NativeActiveSimInfo[];
  calendarPrefs: CalendarPrefs;
  uiLang: UiLang;
  setUiLang: (lang: UiLang) => void;
  t: (key: UiStringKey, vars?: Record<string, string | number>) => string;
  reminderPrefs: ReminderPrefs;
  alertTypePrefs: AlertTypePrefs;
  setAlertTypePrefs: (next: AlertTypePrefs) => void;
  alertSnoozedDate: string | null;
  isAlertsSnoozedToday: boolean;
  snoozeAlertsForToday: () => void;
  resumeSnoozedAlertsToday: () => void;
  readAlertKeys: string[];
  readAlertSet: Set<string>;
  markAllAlertsRead: (keys: string[]) => void;
  guideSeen: boolean;
  whatsNewSeenVersion: string | null;
  seenMetaReady: boolean;
  markGuideSeen: () => void;
  markWhatsNewSeen: (version: string) => void;
  voiceBundles: VoiceBundles;
  theme: ThemeMode;
  themePreference: ThemePreference;
  systemIsDark: boolean;
  fontSizeScale: FontSizeScale;
  setFontSizeScale: (scale: FontSizeScale) => void;
  fontFamily: FontFamilyOption;
  setFontFamily: (family: FontFamilyOption) => void;
  dateHeaderStyle: DateHeaderStyle;
  setDateHeaderStyle: (style: DateHeaderStyle) => void;
  quickActionsStyle: QuickActionsStyle;
  setQuickActionsStyle: (style: QuickActionsStyle) => void;
  savedContactsLayout: SavedContactsLayout;
  setSavedContactsLayout: (layout: SavedContactsLayout) => void;
  bottomNavStyle: BottomNavStyle;
  setBottomNavStyle: (style: BottomNavStyle) => void;
  bottomNavShowLabels: boolean;
  setBottomNavShowLabels: (show: boolean) => void;
  activeBroadcasts: BroadcastMessage[];
  refreshActiveBroadcasts: () => Promise<BroadcastMessage[]>;
  dismissedBroadcastIds: string[];
  dismissBroadcast: (id: string) => void;
  popNotifications: InAppNotificationPop[];
  pushPopNotification: (item: Omit<InAppNotificationPop, 'createdAtMs'>) => void;
  dismissPopNotification: (id: string) => void;
  pendingAdminChatThreadUid: string | null;
  setPendingAdminChatThreadUid: (uid: string | null) => void;
  unreadCareerCount: number;
  setUnreadCareerCount: (count: number) => void;
  pendingCareerChatPeer: { uid: string; name: string } | null;
  setPendingCareerChatPeer: (peer: { uid: string; name: string } | null) => void;
  activeCareerChatPeerUid: string | null;
  setActiveCareerChatPeerUid: (uid: string | null) => void;
  deliverSystemNotification: (
    idKey: string,
    title: string,
    body: string,
    meta?: NotificationMeta,
  ) => Promise<boolean>;
  profileName: string;
  userPhotoUrl: string | null;
  userBio: string;
  notificationsEnabled: boolean;
  notificationPermission: NotificationPermissionStatus;
  nativeAlarmReliability: NativeAlarmReliabilityStatus;
  refreshNativeAlarmReliability: () => Promise<NativeAlarmReliabilityStatus>;
  refreshNotificationPermission: () => Promise<NotificationPermissionStatus>;
  requestAlertPermissions: () => Promise<NotificationPermissionStatus>;
  sendTestAlertNotification: (
    customBody?: string,
    delaySeconds?: number,
    options?: { title?: string; category?: NotificationCategory },
  ) => Promise<boolean>;
  pinEnabled: boolean;
  isLocked: boolean;
  pinLockoutUntil: number;
  autoLockMinutes: AutoLockMinutes;
  setAutoLockMinutes: (minutes: AutoLockMinutes) => void;
  verifyIdentityForPinReset: (password?: string) => Promise<AuthActionResult>;
  biometricAvailable: boolean;
  biometricUnlockEnabled: boolean;
  biometricSavedLogin: {
    uid: string | null;
    email: string;
    provider: 'password' | 'google';
    displayName: string | null;
  } | null;
  refreshBiometricStatus: () => Promise<void>;
  toggleBiometricUnlock: (enabled: boolean) => Promise<boolean>;
  enableBiometricLogin: (password?: string) => Promise<AuthActionResult>;
  disableBiometricLogin: () => Promise<void>;
  signInWithBiometric: () => Promise<AuthActionResult>;
  unlockWithBiometric: () => Promise<boolean>;
  authUser: User | null;
  cachedSession: CachedSessionMeta | null;
  isTelegramSession: boolean;
  telegramAccount: {
    telegramId: number;
    username: string | null;
    displayName: string;
    uid: string;
  } | null;
  linkedTelegram: LinkedTelegramMeta | null;
  authLoading: boolean;
  skipOfflineBootWait: () => void;
  isGuest: boolean;
  needsEmailVerification: boolean;
  authProvider: AuthProviderType | null;
  userPhone: string | null;
  notificationActionTarget: NotificationActionTarget | null;
  clearNotificationActionTarget: () => void;
  authPromptMode: AuthPromptMode;
  authPromptReason: string | null;
  openAuthPrompt: (mode?: 'signin' | 'signup', reason?: string) => void;
  closeAuthPrompt: () => void;
  enterGuestMode: () => void;
  exitGuestMode: () => void;
  isAdmin: boolean;
  isDemoRecordingAccount: boolean;
  loadDemoShowcaseData: (options?: { silent?: boolean }) => void;
  clearDemoShowcaseData: () => void;
  serverClockOffsetMs: number;
  syncStatus: SyncStatus;
  lastSyncedAt: number | null;
  notice: string | null;
  showNotice: (msg: string, haptic?: HapticKind | false) => void;
  signInWithGoogle: () => Promise<AuthActionResult>;
  startTelegramLogin: (mode?: 'login' | 'link') => Promise<TelegramLoginStartResult>;
  pollTelegramLogin: (nonce: string, pollToken: string) => Promise<TelegramLoginPollResult>;
  completeTelegramSignIn: (
    user: TelegramAuthUser,
    sessionToken?: string | null,
  ) => Promise<AuthActionResult>;
  connectGoogleFromTelegram: () => Promise<AuthActionResult>;
  signInWithEmail: (email: string, password: string) => Promise<AuthActionResult>;
  createAccountWithEmail: (input: CreateAccountInput) => Promise<AuthActionResult>;
  resendVerificationEmail: () => Promise<AuthActionResult>;
  checkEmailVerification: () => Promise<boolean>;
  sendPasswordReset: (email: string) => Promise<AuthActionResult>;
  signOutAccount: () => Promise<void>;
  deleteAllLocalData: () => Promise<void>;
  deleteUserAccount: (password?: string) => Promise<AuthActionResult>;
  syncNow: (options?: { silent?: boolean }) => Promise<boolean>;
  callLogSyncEnabled: boolean;
  callLogCloudSyncing: boolean;
  callLogCloudSyncProgress: CloudCallSyncProgress | null;
  lastCallLogCloudSyncAt: number | null;
  setCallLogSyncEnabled: (enabled: boolean) => Promise<void>;
  syncCallLogsWithCloud: (options?: {
    silent?: boolean;
    forcePush?: boolean;
    /** Read the cloud again even if it was read a moment ago. */
    refresh?: boolean;
    /** Started by a change on this device, so only the changed part is sent. */
    localChange?: boolean;
  }) => Promise<void>;
  clearCloudCallLogs: () => Promise<void>;
  canSyncPhoneCalls: boolean;
  includeHiddenCallNumbers: boolean;
  setIncludeHiddenCallNumbers: (enabled: boolean) => Promise<void>;
  deviceCallLogStats: DeviceCallLogStats | null;
  refreshDeviceCallLogStats: () => Promise<DeviceCallLogStats | null>;
  syncPhoneCalls: (options?: { fullResync?: boolean; silent?: boolean }) => Promise<void>;
  syncPhoneContacts: () => Promise<void>;
  fetchRegisteredUsers: () => Promise<RegisteredUserRecord[]>;
  subscribeRegisteredUsers: (
    onUsers: (users: RegisteredUserRecord[]) => void,
    onError?: (err: unknown) => void,
  ) => () => void;
  fetchDailyActiveRecords: () => Promise<DailyActiveRecord[]>;
  subscribeDailyActiveRecords: (
    onRecords: (records: DailyActiveRecord[]) => void,
    onError?: (err: unknown) => void,
  ) => () => void;
  fetchAllBroadcasts: () => Promise<BroadcastMessage[]>;
  createBroadcast: (input: BroadcastInput) => Promise<BroadcastMessage>;
  updateBroadcast: (id: string, input: BroadcastInput) => Promise<void>;
  toggleBroadcastActive: (id: string, active: boolean) => Promise<void>;
  deleteBroadcast: (id: string) => Promise<void>;
  fetchLatestReleaseConfig: () => Promise<AppReleaseConfig | null>;
  saveLatestReleaseConfig: (input: AppReleaseInput) => Promise<AppReleaseConfig>;
  setAppPin: (pin: string) => Promise<void>;
  clearAppPin: () => void;
  unlockWithPin: (pin: string) => Promise<boolean>;
  lockApp: () => void;
  availableTags: string[];
  customTags: string[];
  streaks: StreakRecord;
  effectiveStreaks: StreakRecord;
  badges: BadgeRecord[];
  pointsHistory: PointsHistoryEntry[];
  score: number;
  contactStatuses: Record<string, ContactStreakStatus>;
  topContactStatuses: ContactStreakStatus[];
  contactMilestones: ContactMilestoneRecord[];
  pendingMilestoneCelebration: ContactMilestoneRecord | null;
  markContactMilestoneCelebrated: (milestoneId: string) => void;
  dismissAllPendingMilestones: () => void;
  rebuildScore: () => number;
  unseenNewCallIds: string[];
  sessionNewCallIds: Set<string>;
  markCallsTabOpened: () => void;
  markCallSeen: (callId: string) => void;
  clearSessionNewCalls: () => void;
  addCustomTag: (tag: string) => string;
  importCalls: (records: CallRecord[]) => ImportCounts;
  importBackupPackage: (pkg: ParsedImportPackage) => BackupRestoreCounts;
  patchCall: (id: string, patch: CallPatch, options?: { applyTagToContact?: boolean }) => void;
  removeCall: (id: string) => void;
  clearCalls: () => void;
  mergeContacts: (sourceNumber: string, targetNumber: string, targetName: string) => void;
  upsertContactProfile: (profile: ContactProfile) => void;
  removeContactProfile: (keyOrNumber: string) => void;
  addContactPhoneNumber: (
    contactName: string,
    newNumber: string,
    options?: {
      makePrimary?: boolean;
      tag?: string;
      ensureBaseNumber?: string;
      siblingKeys?: string[];
    },
  ) => ContactProfile | null;
  updateContactPhoneNumber: (
    oldKeyOrNumber: string,
    newNumber: string,
    options?: {
      fallbackName?: string;
      fallbackTag?: string;
    },
  ) => ContactProfile | null;
  setPrimaryContactPhone: (
    keyOrNumber: string,
    makePrimary: boolean,
    options?: {
      contactName?: string;
      tag?: string;
      linkedNumbers?: Array<{ key: string; number: string }>;
    },
  ) => void;
  importContactProfiles: (profiles: ContactProfile[]) => { added: number; updated: number };
  getContactProfile: (number: string) => ContactProfile | null;
  scheduleCall: (input: ScheduleCallInput) => ScheduledCall | null;
  completeScheduledCall: (id: string) => void;
  snoozeScheduledCall: (
    id: string,
    minutes: number,
    customNextTime?: number,
    skipNativeAlarm?: boolean,
  ) => void;
  removeScheduledCall: (id: string) => void;
  dismissMissedCall: (id: string) => void;
  dismissLongGapCall: (callId: string) => void;
  muteAlertKey: (key: string) => void;
  unmuteAlertKey: (key: string) => void;
  updateUserProfile: (input: UpdateUserProfileInput) => Promise<AuthActionResult>;
  changeUserPassword: (input: ChangePasswordInput) => Promise<AuthActionResult>;
  setTariffs: (next: TariffConfig) => void;
  setSimLabels: (next: SimLabels) => void;
  setSimCarriers: (next: SimCarriers) => void;
  setSimSyncPrefs: (next: SimSyncPrefs) => Promise<void>;
  redetectActiveSims: (options?: { silent?: boolean }) => Promise<NativeActiveSimInfo[]>;
  swapSimSlots: () => void;
  setCalendarPrefs: (next: CalendarPrefs) => void;
  setReminderPrefs: (next: ReminderPrefs) => void;
  setVoiceBundles: (next: VoiceBundles) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  toggleFavorite: (number: string) => void;
  setThemeMode: (mode: ThemePreference) => void;
  toggleTheme: () => void;
  wishTemplates: WishTemplateMap;
  sentWishes: SentWishRecord[];
  snoozedQuietUntil: Record<string, number>;
  reconnectProgress: ReconnectProgressRecord;
  expandedSettingsSections: SettingsSectionId[];
  setExpandedSettingsSections: (sections: SettingsSectionId[]) => void;
  wishComposerRequest: WishComposerContext | null;
  openWishComposer: (ctx: WishComposerContext) => void;
  closeWishComposer: () => void;
  saveWishTemplate: (templateKey: string, templateText: string) => void;
  recordWishOpened: (input: {
    contactKey: string;
    occasionKey: string;
    year: number;
    channel: WishChannel;
    occasionName?: string;
    contactName?: string;
  }) => { awardedPoints: number };
  snoozeQuietContact: (contactKey: string, durationMs: number | null) => void;
  recordQuietReconnect: (contactKey: string, contactLabel?: string) => { awardedPoints: number };
};

const CallsContext = createContext<CallsContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function removeStorageKey(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore storage errors
  }
}

function clearLegacyUnscopedKeys() {
  LEGACY_UNSCOPED_KEYS.forEach(removeStorageKey);
}

async function clearUserScopedStorage(uid: string): Promise<void> {
  await idbClearUser(uid);
  clearLegacyUserLocalStorage(uid);
  SCOPED_SUFFIXES.forEach((suffix) => removeStorageKey(userStorageKey(uid, suffix)));
}

export type AutoLockMinutes = 0 | 1 | 5 | 15;

const DEFAULT_AUTO_LOCK_MINUTES: AutoLockMinutes = 5;

/** How long a full read of the cloud call copy is trusted when the app is just reopened. */
const CLOUD_CALLS_REFRESH_MS = 10 * 60_000;

function sanitizeAutoLockMinutes(raw: unknown): AutoLockMinutes {
  if (raw === 0 || raw === 1 || raw === 5 || raw === 15) return raw;
  return DEFAULT_AUTO_LOCK_MINUTES;
}

type ScopedUserSnapshot = {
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

type HydratedScopedUserData = {
  snapshot: ScopedUserSnapshot;
  pendingReg: PendingRegistration | null;
};

function createEmptySnapshot(): ScopedUserSnapshot {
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

async function readScopedUserStateAsync(uid: string): Promise<HydratedScopedUserData> {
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

async function mergeTelegramWorkspaceIntoGoogleUid(
  fromUid: string,
  toUid: string,
  telegramMeta?: LinkedTelegramMeta | null,
): Promise<{ callsAdded: number; contactsMerged: number }> {
  if (!fromUid || !toUid || fromUid === toUid) {
    return { callsAdded: 0, contactsMerged: 0 };
  }
  const [sourceData, targetData, rawTargetMap] = await Promise.all([
    readScopedUserStateAsync(fromUid),
    readScopedUserStateAsync(toUid),
    idbGetAllScopedForUser(toUid),
  ]);
  const src = sourceData.snapshot;
  const tgt = targetData.snapshot;

  const mergedCalls = [...tgt.calls];
  const index = createCallIndex(mergedCalls);
  let callsAdded = 0;
  src.calls.forEach((rawSrc) => {
    const rec = healCallRecord(rawSrc);
    const matchIdx = index.find(rec);
    if (matchIdx !== undefined) {
      const { merged, changed } = mergeCallWithoutOverwrite(mergedCalls[matchIdx], rec);
      if (changed) mergedCalls[matchIdx] = merged;
    } else {
      const nextIdx = mergedCalls.length;
      const uniqueRec = index.withFreeId(rec);
      mergedCalls.push(uniqueRec);
      index.add(uniqueRec, nextIdx);
      callsAdded += 1;
    }
  });
  mergedCalls.sort((a, b) => b.timestamp - a.timestamp);

  const mergedContacts: Record<string, ContactProfile> = { ...src.contacts };
  let contactsMerged = 0;
  Object.entries(tgt.contacts).forEach(([k, tProf]) => {
    const sProf = mergedContacts[k];
    if (!sProf) {
      mergedContacts[k] = tProf;
      return;
    }
    mergedContacts[k] = {
      ...sProf,
      ...tProf,
      name:
        tProf.name && !isPhoneLikeName(tProf.name)
          ? tProf.name
          : sProf.name || tProf.name,
      tag: tProf.tag || sProf.tag,
      notes: tProf.notes || sProf.notes,
      events: tProf.events?.length ? tProf.events : sProf.events,
      birthday: tProf.birthday || sProf.birthday,
      telegramUsername: tProf.telegramUsername || sProf.telegramUsername,
      instagramUsername: tProf.instagramUsername || sProf.instagramUsername,
      updatedAt: Math.max(sProf.updatedAt ?? 0, tProf.updatedAt ?? 0),
    };
  });
  contactsMerged = Math.max(0, Object.keys(mergedContacts).length - Object.keys(tgt.contacts).length);

  const schedMap = new Map<string, ScheduledCall>();
  src.scheduledCalls.forEach((s) => schedMap.set(s.id, s));
  tgt.scheduledCalls.forEach((s) => schedMap.set(s.id, s));

  const resolvedLinkedTelegram = telegramMeta ?? tgt.linkedTelegram ?? src.linkedTelegram ?? null;

  const entries: Array<{ key: string; value: unknown }> = [
    ...(resolvedLinkedTelegram ? [{ key: 'linkedTelegram', value: resolvedLinkedTelegram }] : []),
    { key: 'calls', value: mergedCalls },
    { key: 'contacts', value: mergedContacts },
    { key: 'scheduledCalls', value: Array.from(schedMap.values()) },
    { key: 'favorites', value: Array.from(new Set([...tgt.favoritesArray, ...src.favoritesArray])) },
    {
      key: 'dismissedMissed',
      value: Array.from(new Set([...tgt.dismissedMissedArray, ...src.dismissedMissedArray])),
    },
    {
      key: 'mutedAlerts',
      value: Array.from(new Set([...tgt.mutedAlertKeys, ...src.mutedAlertKeys])),
    },
    {
      key: 'readAlertKeys',
      value: Array.from(new Set([...tgt.readAlertKeys, ...src.readAlertKeys])).slice(0, 600),
    },
  ];

  const hasTargetKey = (k: string) =>
    Object.prototype.hasOwnProperty.call(rawTargetMap, k) && rawTargetMap[k] !== undefined;

  if (!tgt.profileName.trim() && src.profileName.trim()) {
    entries.push({ key: 'profile', value: src.profileName });
  }
  if (!tgt.userPhone && src.userPhone) {
    entries.push({ key: 'userPhone', value: src.userPhone });
  }
  if (!tgt.userPhotoUrl && src.userPhotoUrl) {
    entries.push({ key: 'photoUrl', value: src.userPhotoUrl });
  }
  if (!tgt.userBio.trim() && src.userBio.trim()) {
    entries.push({ key: 'userBio', value: src.userBio });
  }
  if (!hasTargetKey('tariffs')) entries.push({ key: 'tariffs', value: src.tariffs });
  if (!hasTargetKey('simLabels')) entries.push({ key: 'simLabels', value: src.simLabels });
  if (!hasTargetKey('simCarriers')) entries.push({ key: 'simCarriers', value: src.simCarriers });
  if (!hasTargetKey('simSyncPrefs')) entries.push({ key: 'simSyncPrefs', value: src.simSyncPrefs });
  if (!hasTargetKey('calendarPrefs')) entries.push({ key: 'calendarPrefs', value: src.calendarPrefs });
  if (!hasTargetKey('reminderPrefs')) entries.push({ key: 'reminderPrefs', value: src.reminderPrefs });
  if (!hasTargetKey('alertTypePrefs')) entries.push({ key: 'alertTypePrefs', value: src.alertTypePrefs });
  if (!hasTargetKey('voiceBundles')) entries.push({ key: 'voiceBundles', value: src.voiceBundles });
  if (!hasTargetKey('pinHash') && src.pinHash) {
    entries.push({ key: 'pinHash', value: src.pinHash });
    entries.push({ key: 'autoLockMinutes', value: src.autoLockMinutes });
  }
  if (src.pointsHistory.length > 0) {
    entries.push({
      key: 'pointsHistory',
      value: mergePointsHistory(tgt.pointsHistory, src.pointsHistory),
    });
  }
  if (Object.keys(src.wishTemplates).length > 0) {
    entries.push({
      key: 'wishTemplates',
      value: { ...src.wishTemplates, ...tgt.wishTemplates },
    });
  }

  await idbSetScopedBatch(toUid, entries);
  return { callsAdded, contactsMerged };
}

export function CallsProvider({ children }: { children: ReactNode }) {
  const [calls, setCalls] = useState<CallRecord[]>([]);
  const [contacts, setContacts] = useState<Record<string, ContactProfile>>({});
  const [scheduledCalls, setScheduledCalls] = useState<ScheduledCall[]>([]);
  const [favoritesArray, setFavoritesArray] = useState<string[]>([]);
  const [dismissedMissedArray, setDismissedMissedArray] = useState<string[]>([]);
  const [mutedAlertKeys, setMutedAlertKeys] = useState<string[]>([]);
  const [tariffs, setTariffsState] = useState<TariffConfig>({ ...DEFAULT_TARIFFS });
  const [simLabels, setSimLabelsState] = useState<SimLabels>({ ...DEFAULT_SIM_LABELS });
  const [simCarriers, setSimCarriersState] = useState<SimCarriers>({ ...DEFAULT_SIM_CARRIERS });
  const [simSyncPrefs, setSimSyncPrefsState] = useState<SimSyncPrefs>({ ...DEFAULT_SIM_SYNC_PREFS });
  const [detectedNativeSims, setDetectedNativeSims] = useState<NativeActiveSimInfo[]>([]);
  const [calendarPrefs, setCalendarPrefsState] = useState<CalendarPrefs>({
    ...DEFAULT_CALENDAR_PREFS,
  });
  const [uiLang, setUiLangState] = useState<UiLang>(() => loadUiLang());
  const [reminderPrefs, setReminderPrefsState] = useState<ReminderPrefs>({
    ...DEFAULT_REMINDER_PREFS,
  });
  const [alertTypePrefs, setAlertTypePrefsState] = useState<AlertTypePrefs>({
    ...DEFAULT_ALERT_TYPE_PREFS,
  });
  const [alertSnoozedDate, setAlertSnoozedDate] = useState<string | null>(null);
  const [readAlertKeys, setReadAlertKeys] = useState<string[]>([]);
  const [todayEat, setTodayEat] = useState<string>(() => toEatDateString());
  const [seenMetaReady, setSeenMetaReady] = useState<boolean>(false);
  const [guideSeen, setGuideSeen] = useState<boolean>(false);
  const [whatsNewSeenVersion, setWhatsNewSeenVersion] = useState<string | null>(null);
  const [voiceBundles, setVoiceBundlesState] = useState<VoiceBundles>(() =>
    sanitizeVoiceBundles(DEFAULT_VOICE_BUNDLES),
  );
  const [streaks, setStreaksState] = useState<StreakRecord>({ ...DEFAULT_STREAKS });
  const [badges, setBadgesState] = useState<BadgeRecord[]>([]);
  const [pointsHistory, setPointsHistoryState] = useState<PointsHistoryEntry[]>([]);
  const [contactMilestones, setContactMilestonesState] = useState<ContactMilestoneRecord[]>([]);
  const [callsTabState, setCallsTabState] = useState<CallsTabState>({ ...DEFAULT_CALLS_TAB_STATE });
  const [wishTemplates, setWishTemplatesState] = useState<WishTemplateMap>({});
  const [sentWishes, setSentWishesState] = useState<SentWishRecord[]>([]);
  const [snoozedQuietUntil, setSnoozedQuietUntilState] = useState<Record<string, number>>({});
  const [reconnectProgress, setReconnectProgressState] = useState<ReconnectProgressRecord>(() => ({
    ...DEFAULT_RECONNECT_PROGRESS,
    weekKey: getEatWeekKey(),
  }));
  const [expandedSettingsSections, setExpandedSettingsSectionsState] = useState<SettingsSectionId[]>(
    () => [...DEFAULT_SETTINGS_SECTIONS],
  );
  const [linkedTelegram, setLinkedTelegramState] = useState<LinkedTelegramMeta | null>(null);
  const pendingTelegramMergeRef = useRef<{
    fromUid: string;
    telegram: LinkedTelegramMeta;
  } | null>(null);
  const [wishComposerRequest, setWishComposerRequest] = useState<WishComposerContext | null>(null);
  const notifiedLongGapIdsRef = useRef<Set<string>>(new Set());
  const [sessionNewCallIdsList, setSessionNewCallIdsList] = useState<string[]>([]);
  const prevCallsTabOpenedAtRef = useRef<number>(0);
  const callsTabActiveRef = useRef<boolean>(true);
  const [systemIsDark, setSystemIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>(() => {
    removeStorageKey(LEGACY_THEME_KEY);
    removeStorageKey(LEGACY_PREFERRED_DARK_THEME_KEY);
    const saved = readJson<string | null>(THEME_KEY, null);
    if (saved === 'light') return 'light';
    if (saved === 'dark' || saved === 'dark-gray') return 'dark-gray';
    if (saved === 'system') return 'system';
    return 'system';
  });
  const [fontSizeScale, setFontSizeScaleState] = useState<FontSizeScale>(() => {
    applyOneTimeDefaultsMigration();
    try {
      const saved = localStorage.getItem(FONT_SCALE_KEY);
      if (saved === 'small' || saved === 'large' || saved === 'xlarge' || saved === 'default') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'large';
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e?: MediaQueryListEvent) => {
      const nextSystemDark = e ? e.matches : mql.matches;
      setSystemIsDark(nextSystemDark);
      if (themePreferenceRef.current === 'system') {
        stateRef.current = {
          ...stateRef.current,
          theme: nextSystemDark ? 'dark-gray' : 'light',
        };
      }
    };
    const handleVisibilityOrFocus = () => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        handleChange();
      }
    };
    handleChange();
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleChange);
      return () => {
        mql.removeEventListener('change', handleChange);
        window.removeEventListener('focus', handleVisibilityOrFocus);
        document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      };
    }
    mql.addListener(handleChange);
    return () => {
      mql.removeListener(handleChange);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fontScale = fontSizeScale;
    root.style.fontSize =
      fontSizeScale === 'xlarge'
        ? '19px'
        : fontSizeScale === 'large'
          ? '17.5px'
          : fontSizeScale === 'small'
            ? '14.5px'
            : '16px';
    try {
      localStorage.setItem(FONT_SCALE_KEY, fontSizeScale);
    } catch {
      // ignore
    }
  }, [fontSizeScale]);

  const setFontSizeScale = useCallback((scale: FontSizeScale) => {
    triggerHaptic('tap');
    setFontSizeScaleState(scale);
  }, []);

  const [fontFamily, setFontFamilyState] = useState<FontFamilyOption>(() => {
    applyOneTimeDefaultsMigration();
    try {
      const saved = (localStorage.getItem(FONT_FAMILY_KEY) || '').replace(/^"|"$/g, '');
      if (
        saved === 'jakarta' ||
        saved === 'outfit' ||
        saved === 'manrope' ||
        saved === 'space' ||
        saved === 'dm'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'outfit';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fontFamily = fontFamily;
    try {
      localStorage.setItem(FONT_FAMILY_KEY, fontFamily);
    } catch {
      // ignore
    }
  }, [fontFamily]);

  const setFontFamily = useCallback((family: FontFamilyOption) => {
    triggerHaptic('tap');
    setFontFamilyState(family);
  }, []);

  const [dateHeaderStyle, setDateHeaderStyleState] = useState<DateHeaderStyle>(() => {
    try {
      const saved = localStorage.getItem(DATE_HEADER_STYLE_KEY);
      if (
        saved === 'calls-strip' ||
        saved === 'sub-bar' ||
        saved === 'header' ||
        saved === 'hidden'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'calls-strip';
  });

  const setDateHeaderStyle = useCallback((style: DateHeaderStyle) => {
    triggerHaptic('tap');
    setDateHeaderStyleState(style);
    try {
      localStorage.setItem(DATE_HEADER_STYLE_KEY, style);
    } catch {
      // ignore
    }
  }, []);

  const [quickActionsStyle, setQuickActionsStyleState] = useState<QuickActionsStyle>(() => {
    applyOneTimeDefaultsMigration();
    try {
      const saved = localStorage.getItem(QUICK_ACTIONS_STYLE_KEY);
      if (
        saved === 'sheet' ||
        saved === 'morph' ||
        saved === 'top-strip' ||
        saved === 'speed-dial'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'speed-dial';
  });

  const setQuickActionsStyle = useCallback((style: QuickActionsStyle) => {
    triggerHaptic('tap');
    setQuickActionsStyleState(style);
    try {
      localStorage.setItem(QUICK_ACTIONS_STYLE_KEY, style);
    } catch {
      // ignore
    }
  }, []);

  const [savedContactsLayout, setSavedContactsLayoutState] = useState<SavedContactsLayout>(() => {
    try {
      const saved = localStorage.getItem(SAVED_CONTACTS_LAYOUT_KEY);
      if (saved === 'compact' || saved === 'labeled') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'compact';
  });

  const setSavedContactsLayout = useCallback((layout: SavedContactsLayout) => {
    triggerHaptic('tap');
    setSavedContactsLayoutState(layout);
    try {
      localStorage.setItem(SAVED_CONTACTS_LAYOUT_KEY, layout);
    } catch {
      // ignore
    }
  }, []);

  const [bottomNavStyle, setBottomNavStyleState] = useState<BottomNavStyle>(() => {
    try {
      const saved = localStorage.getItem(BOTTOM_NAV_STYLE_KEY);
      if (
        saved === 'classic' ||
        saved === 'floating' ||
        saved === 'auto-hide' ||
        saved === 'compact-scroll'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'auto-hide';
  });

  const setBottomNavStyle = useCallback((style: BottomNavStyle) => {
    triggerHaptic('tap');
    setBottomNavStyleState(style);
    try {
      localStorage.setItem(BOTTOM_NAV_STYLE_KEY, style);
    } catch {
      // ignore
    }
  }, []);

  const [bottomNavShowLabels, setBottomNavShowLabelsState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(BOTTOM_NAV_LABELS_KEY);
      if (saved === '0') return false;
      if (saved === '1') return true;
    } catch {
      // ignore
    }
    return true;
  });

  const setBottomNavShowLabels = useCallback((show: boolean) => {
    triggerHaptic('tap');
    setBottomNavShowLabelsState(show);
    try {
      localStorage.setItem(BOTTOM_NAV_LABELS_KEY, show ? '1' : '0');
    } catch {
      // ignore
    }
  }, []);

  const [customTags, setCustomTags] = useState<string[]>(() =>
    readJson<string[]>(CUSTOM_TAGS_KEY, []).filter(
      (item) => typeof item === 'string' && item.trim().length > 0,
    ),
  );

  const addCustomTag = useCallback((rawTag: string): string => {
    const clean = clampStr(rawTag, 48);
    if (!clean) return '';
    setCustomTags((prev) => {
      const next = mergeTagOptions(prev, [clean]);
      writeJson(CUSTOM_TAGS_KEY, next);
      return next;
    });
    return clean;
  }, []);

  const availableTags = useMemo(
    () =>
      mergeTagOptions(
        DEFAULT_RELATIONSHIP_TAGS,
        customTags,
        Object.values(contacts).map((c) => c.tag),
        calls.map((c) => c.tag),
      ),
    [calls, contacts, customTags],
  );

  const theme: ThemeMode = useMemo(() => {
    if (themePreference === 'system') {
      return systemIsDark ? 'dark-gray' : 'light';
    }
    return themePreference;
  }, [themePreference, systemIsDark]);
  const themePreferenceRef = useRef<ThemePreference>(themePreference);
  const lastLocalThemeChangeAtRef = useRef<number>(0);
  useEffect(() => {
    themePreferenceRef.current = themePreference;
  }, [themePreference]);
  const [profileName, setProfileNameState] = useState<string>('');
  const [userPhotoUrl, setUserPhotoUrlState] = useState<string | null>(null);
  const [userBio, setUserBioState] = useState<string>('');
  const lastLocalProfileChangeAtRef = useRef<number>(0);
  const localProfileUpdatedAtRef = useRef<number>(0);
  const [notificationsEnabled, setNotificationsEnabledState] = useState<boolean>(true);
  const [callLogSyncEnabled, setCallLogSyncEnabledState] = useState<boolean>(false);
  const [includeHiddenCallNumbers, setIncludeHiddenCallNumbersState] = useState<boolean>(true);
  const [deviceCallLogStats, setDeviceCallLogStats] = useState<DeviceCallLogStats | null>(null);
  const [callLogCloudSyncing, setCallLogCloudSyncing] = useState<boolean>(false);
  const [callLogCloudSyncProgress, setCallLogCloudSyncProgress] =
    useState<CloudCallSyncProgress | null>(null);
  const [lastCallLogCloudSyncAt, setLastCallLogCloudSyncAt] = useState<number | null>(null);
  const lastPushedCallsFingerprintRef = useRef<string>('');
  const callLogCloudSyncingRef = useRef<boolean>(false);
  const lastCloudCallsPullAtRef = useRef<number>(0);
  const cloudOnlyCallsRef = useRef<CallRecord[]>([]);
  const lastSyncedDeletionEntriesRef = useRef<Record<string, number>>({});
  const accountDeletingRef = useRef<boolean>(false);
  const callDeletionsRef = useRef<{ uid: string; value: CallDeletions } | null>(null);

  const loadCallDeletions = useCallback(async (uid: string): Promise<CallDeletions> => {
    if (callDeletionsRef.current?.uid !== uid) {
      const stored = sanitizeCallDeletions(await idbGetScoped<unknown>(uid, 'callDeletions'));
      if (callDeletionsRef.current?.uid !== uid) callDeletionsRef.current = { uid, value: stored };
    }
    return callDeletionsRef.current.value;
  }, []);

  const updateCallDeletions = useCallback(
    async (uid: string, change: (current: CallDeletions) => CallDeletions): Promise<CallDeletions> => {
      await loadCallDeletions(uid);
      const next = change(callDeletionsRef.current?.value ?? emptyCallDeletions());
      callDeletionsRef.current = { uid, value: next };
      await idbSetScoped(uid, 'callDeletions', next);
      return next;
    },
    [loadCallDeletions],
  );

  const resetCloudCallSession = useCallback(() => {
    resetCloudCallBatchCache();
    lastPushedCallsFingerprintRef.current = '';
    lastCloudCallsPullAtRef.current = 0;
    cloudOnlyCallsRef.current = [];
    lastSyncedDeletionEntriesRef.current = {};
    callDeletionsRef.current = null;
  }, []);
  const [notificationPermission, setNotificationPermission] =
    useState<NotificationPermissionStatus>('prompt');
  const [nativeAlarmReliability, setNativeAlarmReliability] = useState<NativeAlarmReliabilityStatus>(
    () => ({
      ready: false,
      notifications: 'unsupported',
      exactAlarm: isNativeCapacitor() ? 'denied' : 'granted',
      batteryOptimizationIgnored: !isNativeCapacitor(),
      oemFamily: isNativeCapacitor() ? 'Android' : 'Web',
      isAggressiveOem: false,
    }),
  );
  const [pinHash, setPinHash] = useState<string>('');
  const pinHashRef = useRef<string>('');
  pinHashRef.current = pinHash;
  const [autoLockMinutes, setAutoLockMinutesState] = useState<AutoLockMinutes>(
    DEFAULT_AUTO_LOCK_MINUTES,
  );
  const autoLockMinutesRef = useRef<AutoLockMinutes>(DEFAULT_AUTO_LOCK_MINUTES);
  autoLockMinutesRef.current = autoLockMinutes;
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const isLockedRef = useRef<boolean>(false);
  isLockedRef.current = isLocked;
  const internalNativeDialogDepthRef = useRef<number>(0);
  const lastInternalDialogClosedAtRef = useRef<number>(0);
  const backgroundedAtRef = useRef<number | null>(null);
  const lastActivityAtRef = useRef<number>(Date.now());
  const skipInitialLockOnFreshSignInRef = useRef<boolean>(false);
  const [pinLockoutUntil, setPinLockoutUntil] = useState<number>(0);
  const [biometricStatus, setBiometricStatus] = useState<NativeBiometricStatus | null>(null);
  const biometricStatusRef = useRef<NativeBiometricStatus | null>(null);
  biometricStatusRef.current = biometricStatus;
  const lastPasswordCredRef = useRef<{ uid: string; email: string; password: string } | null>(null);
  const [popNotifications, setPopNotifications] = useState<InAppNotificationPop[]>([]);
  const [pendingAdminChatThreadUid, setPendingAdminChatThreadUid] = useState<string | null>(null);
  const [unreadCareerCount, setUnreadCareerCount] = useState<number>(0);
  const [pendingCareerChatPeer, setPendingCareerChatPeer] = useState<{
    uid: string;
    name: string;
  } | null>(null);
  const [activeCareerChatPeerUid, setActiveCareerChatPeerUid] = useState<string | null>(null);
  const [notificationActionTarget, setNotificationActionTarget] =
    useState<NotificationActionTarget | null>(null);
  const nativeScheduledSigRef = useRef<Map<string, string>>(new Map());
  const notificationPermissionRef = useRef<NotificationPermissionStatus>(notificationPermission);
  notificationPermissionRef.current = notificationPermission;
  const pushPopNotificationRef = useRef<
    ((item: Omit<InAppNotificationPop, 'createdAtMs'>) => void) | null
  >(null);
  const clearNotificationActionTarget = useCallback(() => {
    setNotificationActionTarget(null);
  }, []);

  const [cachedSession, setCachedSessionState] = useState<CachedSessionMeta | null>(() =>
    readCachedSessionMeta(),
  );
  const cachedSessionRef = useRef<CachedSessionMeta | null>(cachedSession);
  cachedSessionRef.current = cachedSession;
  const setCachedSession = useCallback((meta: CachedSessionMeta | null) => {
    cachedSessionRef.current = meta;
    setCachedSessionState(meta);
    writeCachedSessionMeta(meta);
  }, []);
  const preHydratedRef = useRef<{
    uid: string;
    pendingReg: PendingRegistration | null;
    bioStatus: NativeBiometricStatus | null;
  } | null>(null);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(() => {
    try {
      return (
        typeof localStorage !== 'undefined' &&
        (localStorage.getItem(SESSION_HINT_KEY) === '1' || readCachedSessionMeta() !== null)
      );
    } catch {
      return false;
    }
  });
  const skipOfflineBootWait = useCallback(() => {
    const cached = cachedSessionRef.current;
    if (cached?.emailVerified && hydratedUidRef.current !== cached.uid) {
      // Wait for local IndexedDB lock state to finish loading before revealing workspace
      return;
    }
    setAuthLoading(false);
    if (cached?.emailVerified && hydratedUidRef.current === cached.uid) {
      setSyncStatus('offline');
    }
  }, []);
  const getActiveVerifiedUid = useCallback((): string | null => {
    const user = auth.currentUser;
    if (user?.emailVerified) return user.uid;
    const cached = cachedSessionRef.current;
    if (cached?.emailVerified && hydratedUidRef.current === cached.uid) {
      return cached.uid;
    }
    return null;
  }, []);
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const isGuestRef = useRef<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const isAdminRef = useRef<boolean>(false);
  const [serverClockOffsetMs, setServerClockOffsetMs] = useState<number>(0);
  const lastClockCalibratedAtRef = useRef<number>(0);
  const [verifyRefreshKey, setVerifyRefreshKey] = useState<number>(0);
  const [userPhone, setUserPhone] = useState<string | null>(null);
  const accountMetaRef = useRef<{
    phone: string | null;
    bio: string | null;
    photoURL: string | null;
    photoExplicitlySet: boolean;
    termsAccepted: boolean | null;
    termsAcceptedAt: number | null;
  }>({
    phone: null,
    bio: null,
    photoURL: null,
    photoExplicitlySet: false,
    termsAccepted: null,
    termsAcceptedAt: null,
  });
  const userDocDiagRef = useRef<{
    exists: boolean;
    hasUid: boolean;
    uidMatches: boolean;
    emailMatches: boolean;
    existingKeys: string[];
    hasLegacyKeys: boolean;
    existingShape?: {
      theme: string | null;
      tariffsKeys: string[];
      simLabelsKeys: string[];
      calendarPrefsKeys: string[];
      reminderKeys: string[];
      voiceBundleKeys: string[];
      sim1BundleKeys: string[];
      sim2BundleKeys: string[];
      syncedAtType: string;
    };
  }>({
    exists: false,
    hasUid: false,
    uidMatches: false,
    emailMatches: false,
    existingKeys: [],
    hasLegacyKeys: false,
  });
  const [authPromptMode, setAuthPromptMode] = useState<AuthPromptMode>('closed');
  const [authPromptReason, setAuthPromptReason] = useState<string | null>(null);
  const [hydratedUid, setHydratedUid] = useState<string | null>(null);
  const hydratedUidRef = useRef<string | null>(null);
  const workspaceReadyRef = useRef<{ uid: string; promise: Promise<void> } | null>(null);
  const dailyAlertCacheRef = useRef<{ key: string; ids: Set<string> } | null>(null);
  const nativeDailyDeliveredRef = useRef<Set<string>>(new Set());
  const nativeHolidaySigRef = useRef<Map<string, string>>(new Map());
  const nativeAlerts = isNativeCapacitor() && supportsBackgroundAlerts();
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('signed-out');
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [noticeState, setNoticeState] = useState<{ text: string; id: number } | null>(null);
  const notice = noticeState?.text ?? null;

  useEffect(() => {
    isGuestRef.current = isGuest;
  }, [isGuest]);

  useEffect(() => {
    isAdminRef.current = isAdmin;
  }, [isAdmin]);

  const activeEmailForDemoCheck = authUser?.email ?? cachedSession?.email ?? null;
  const isDemoRecordingAccount = !isGuest && isDemoRecordingAccountEmail(activeEmailForDemoCheck);
  const isDemoRecordingAccountRef = useRef<boolean>(isDemoRecordingAccount);
  const demoAutoSeededUidRef = useRef<string | null>(null);

  useEffect(() => {
    isDemoRecordingAccountRef.current = isDemoRecordingAccount;
  }, [isDemoRecordingAccount]);

  // Refs to read latest local state inside auth bootstrap & action writers
  const stateRef = useRef({
    calls,
    contacts,
    scheduledCalls,
    favoritesArray,
    dismissedMissedArray,
    mutedAlertKeys,
    tariffs,
    simLabels,
    simCarriers,
    simSyncPrefs,
    calendarPrefs,
    reminderPrefs,
    alertTypePrefs,
    alertSnoozedDate,
    readAlertKeys,
    voiceBundles,
    callLogSyncEnabled,
    includeHiddenCallNumbers,
    theme,
    profileName,
    userPhotoUrl,
    userBio,
    notificationsEnabled,
    streaks,
    badges,
    pointsHistory,
    contactMilestones,
    callsTabState,
    wishTemplates,
    sentWishes,
    snoozedQuietUntil,
    reconnectProgress,
    expandedSettingsSections,
  });

  useEffect(() => {
    stateRef.current = {
      calls,
      contacts,
      scheduledCalls,
      favoritesArray,
      dismissedMissedArray,
      mutedAlertKeys,
      tariffs,
      simLabels,
      simCarriers,
      simSyncPrefs,
      calendarPrefs,
      reminderPrefs,
      alertTypePrefs,
      alertSnoozedDate,
      readAlertKeys,
      voiceBundles,
      callLogSyncEnabled,
      includeHiddenCallNumbers,
      theme,
      profileName,
      userPhotoUrl,
      userBio,
      notificationsEnabled,
      streaks,
      badges,
      pointsHistory,
      contactMilestones,
      callsTabState,
      wishTemplates,
      sentWishes,
      snoozedQuietUntil,
      reconnectProgress,
      expandedSettingsSections,
    };
  }, [
    calls,
    contacts,
    scheduledCalls,
    favoritesArray,
    dismissedMissedArray,
    mutedAlertKeys,
    tariffs,
    simLabels,
    simCarriers,
    simSyncPrefs,
    calendarPrefs,
    reminderPrefs,
    alertTypePrefs,
    alertSnoozedDate,
    readAlertKeys,
    voiceBundles,
    callLogSyncEnabled,
    includeHiddenCallNumbers,
    theme,
    profileName,
    userPhotoUrl,
    userBio,
    notificationsEnabled,
    streaks,
    badges,
    pointsHistory,
    contactMilestones,
    callsTabState,
    wishTemplates,
    sentWishes,
    snoozedQuietUntil,
    reconnectProgress,
    expandedSettingsSections,
  ]);

  useEffect(() => {
    const isDark = theme === 'dark-gray';
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('dark-gray', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';

    const activeColor = isDark ? '#111214' : '#FFFFFF';
    void syncNativeStatusBar(isDark, activeColor);

    const metas = document.querySelectorAll('meta[name="theme-color"]');
    if (themePreference === 'system') {
      metas.forEach((meta) => {
        const media = meta.getAttribute('media') || '';
        if (media.includes('light')) {
          meta.setAttribute('content', '#FFFFFF');
        } else if (media.includes('dark')) {
          meta.setAttribute('content', '#111214');
        } else {
          meta.setAttribute('content', activeColor);
        }
      });
      writeJson(THEME_KEY, 'system');
    } else {
      metas.forEach((meta) => {
        meta.setAttribute('content', activeColor);
      });
      writeJson(THEME_KEY, themePreference);
    }

    let cancelled = false;
    let cleanupResume: (() => void) | null = null;
    if (isNativeCapacitor()) {
      void subscribeNativeAppResume(() => {
        void syncNativeStatusBar(isDark, activeColor);
      }).then((unsub) => {
        if (cancelled) {
          unsub();
        } else {
          cleanupResume = unsub;
        }
      });
    }
    return () => {
      cancelled = true;
      cleanupResume?.();
    };
  }, [theme, themePreference]);

  const applySnapshotToState = useCallback((snap: ScopedUserSnapshot) => {
    setCalls(snap.calls);
    setContacts(snap.contacts);
    setScheduledCalls(snap.scheduledCalls);
    setFavoritesArray(snap.favoritesArray);
    setDismissedMissedArray(snap.dismissedMissedArray);
    setMutedAlertKeys(snap.mutedAlertKeys);
    setTariffsState(snap.tariffs);
    setSimLabelsState(snap.simLabels);
    setSimCarriersState(snap.simCarriers);
    setSimSyncPrefsState(snap.simSyncPrefs);
    setCalendarPrefsState(snap.calendarPrefs);
    setReminderPrefsState(snap.reminderPrefs);
    setAlertTypePrefsState(snap.alertTypePrefs);
    setAlertSnoozedDate(snap.alertSnoozedDate);
    setReadAlertKeys(snap.readAlertKeys);
    setVoiceBundlesState(snap.voiceBundles);
    setCallLogSyncEnabledState(snap.callLogSyncEnabled);
    setIncludeHiddenCallNumbersState(snap.includeHiddenCallNumbers);
    setProfileNameState(snap.profileName);
    setUserPhotoUrlState(snap.userPhotoUrl);
    setUserBioState(snap.userBio);
    setNotificationsEnabledState(snap.notificationsEnabled);
    setPinHash(snap.pinHash);
    setAutoLockMinutesState(snap.autoLockMinutes);
    setIsLocked(Boolean(snap.pinHash));
    setStreaksState(snap.streaks);
    setBadgesState(snap.badges);
    setPointsHistoryState(snap.pointsHistory);
    setContactMilestonesState(snap.contactMilestones);
    setCallsTabState(snap.callsTabState);
    setWishTemplatesState(snap.wishTemplates);
    setSentWishesState(snap.sentWishes);
    setSnoozedQuietUntilState(snap.snoozedQuietUntil);
    setReconnectProgressState(snap.reconnectProgress);
    setExpandedSettingsSectionsState(snap.expandedSettingsSections);
    setLinkedTelegramState(snap.linkedTelegram);
    prevCallsTabOpenedAtRef.current = snap.callsTabState.lastOpenedAt;
    setSessionNewCallIdsList(snap.callsTabState.unseenCallIds);
    stateRef.current = {
      calls: snap.calls,
      contacts: snap.contacts,
      scheduledCalls: snap.scheduledCalls,
      favoritesArray: snap.favoritesArray,
      dismissedMissedArray: snap.dismissedMissedArray,
      mutedAlertKeys: snap.mutedAlertKeys,
      tariffs: snap.tariffs,
      simLabels: snap.simLabels,
      simCarriers: snap.simCarriers,
      simSyncPrefs: snap.simSyncPrefs,
      calendarPrefs: snap.calendarPrefs,
      reminderPrefs: snap.reminderPrefs,
      alertTypePrefs: snap.alertTypePrefs,
      alertSnoozedDate: snap.alertSnoozedDate,
      readAlertKeys: snap.readAlertKeys,
      voiceBundles: snap.voiceBundles,
      callLogSyncEnabled: snap.callLogSyncEnabled,
      includeHiddenCallNumbers: snap.includeHiddenCallNumbers,
      theme: stateRef.current.theme,
      profileName: snap.profileName,
      userPhotoUrl: snap.userPhotoUrl,
      userBio: snap.userBio,
      notificationsEnabled: snap.notificationsEnabled,
      streaks: snap.streaks,
      badges: snap.badges,
      pointsHistory: snap.pointsHistory,
      contactMilestones: snap.contactMilestones,
      callsTabState: snap.callsTabState,
      wishTemplates: snap.wishTemplates,
      sentWishes: snap.sentWishes,
      snoozedQuietUntil: snap.snoozedQuietUntil,
      reconnectProgress: snap.reconnectProgress,
      expandedSettingsSections: snap.expandedSettingsSections,
    };
  }, []);

  const canPersistScoped = (uid: string | null): uid is string =>
    Boolean(
      uid &&
        hydratedUidRef.current === uid &&
        (auth.currentUser?.uid === uid ||
          (cachedSessionRef.current?.uid === uid && cachedSessionRef.current.emailVerified)),
    );

  useEffect(() => {
    if (!canPersistScoped(hydratedUid)) return;
    const uid = hydratedUid;
    const timer = window.setTimeout(() => {
      if (canPersistScoped(uid)) {
        void idbSetScoped(uid, 'calls', calls);
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [calls, hydratedUid]);
  useEffect(() => {
    if (!canPersistScoped(hydratedUid)) return;
    const uid = hydratedUid;
    const timer = window.setTimeout(() => {
      if (canPersistScoped(uid)) {
        void idbSetScoped(uid, 'contacts', contacts);
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [contacts, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'scheduledCalls', scheduledCalls);
    }
  }, [scheduledCalls, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'favorites', favoritesArray);
    }
  }, [favoritesArray, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'dismissedMissed', dismissedMissedArray);
    }
  }, [dismissedMissedArray, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'mutedAlerts', mutedAlertKeys);
    }
  }, [mutedAlertKeys, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'tariffs', tariffs);
    }
  }, [tariffs, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'simLabels', simLabels);
    }
  }, [simLabels, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'simCarriers', simCarriers);
    }
  }, [simCarriers, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'simSyncPrefs', simSyncPrefs);
    }
  }, [simSyncPrefs, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'calendarPrefs', calendarPrefs);
    }
  }, [calendarPrefs, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'reminderPrefs', reminderPrefs);
    }
  }, [reminderPrefs, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'voiceBundles', voiceBundles);
    }
  }, [voiceBundles, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'callLogSyncEnabled', callLogSyncEnabled);
    }
  }, [callLogSyncEnabled, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'includeHiddenCallNumbers', includeHiddenCallNumbers);
    }
  }, [includeHiddenCallNumbers, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'profile', profileName);
    }
  }, [profileName, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      const valueToStore =
        userPhotoUrl && userPhotoUrl.trim().length > 0
          ? userPhotoUrl.trim()
          : accountMetaRef.current.photoExplicitlySet
            ? PHOTO_CLEARED_SENTINEL
            : null;
      if (valueToStore !== null) {
        void idbSetScoped(hydratedUid, 'photoUrl', valueToStore);
      }
    }
  }, [userPhotoUrl, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'userBio', userBio);
    }
  }, [userBio, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'notifications', notificationsEnabled);
    }
  }, [notificationsEnabled, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'streaks', streaks);
    }
  }, [streaks, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'badges', badges);
    }
  }, [badges, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'pointsHistory', pointsHistory);
    }
  }, [pointsHistory, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'contactMilestones', contactMilestones);
    }
  }, [contactMilestones, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'callsTabState', callsTabState);
    }
  }, [callsTabState, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'alertTypePrefs', alertTypePrefs);
    }
  }, [alertTypePrefs, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'alertSnoozedDate', alertSnoozedDate);
    }
  }, [alertSnoozedDate, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'readAlertKeys', readAlertKeys);
    }
  }, [readAlertKeys, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'wishTemplates', wishTemplates);
    }
  }, [wishTemplates, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'sentWishes', sentWishes);
    }
  }, [sentWishes, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'snoozedQuietUntil', snoozedQuietUntil);
    }
  }, [snoozedQuietUntil, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'reconnectProgress', reconnectProgress);
    }
  }, [reconnectProgress, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid)) {
      void idbSetScoped(hydratedUid, 'expandedSettingsSections', expandedSettingsSections);
    }
  }, [expandedSettingsSections, hydratedUid]);
  useEffect(() => {
    if (canPersistScoped(hydratedUid) && linkedTelegram) {
      void idbSetScoped(hydratedUid, 'linkedTelegram', linkedTelegram);
    }
  }, [linkedTelegram, hydratedUid]);

  // Keep EAT today date fresh so "Snooze for today" automatically resets at EAT midnight
  useEffect(() => {
    const syncToday = () => setTodayEat(toEatDateString());
    syncToday();
    const intervalId = window.setInterval(syncToday, 60_000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') syncToday();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  // Load & migrate Guide / What's New seen flags from IndexedDB (and legacy localStorage)
  useEffect(() => {
    let cancelled = false;
    const hydrateSeenMeta = async () => {
      try {
        const stored = await idbGetScoped<AppSeenMeta>(DEVICE_META_SCOPE, 'appSeenMeta');
        let legacyGuide = false;
        let legacyWhatsNew: string | null = null;
        try {
          legacyGuide = localStorage.getItem(GUIDE_SEEN_KEY) === '1';
          const v = localStorage.getItem(WHATS_NEW_SEEN_KEY);
          if (v && v.trim()) legacyWhatsNew = v.trim();
        } catch {
          // ignore localStorage errors
        }
        const resolved: AppSeenMeta = {
          guideSeen: Boolean(stored?.guideSeen || legacyGuide),
          whatsNewVersion: stored?.whatsNewVersion || legacyWhatsNew || null,
        };
        if (
          !stored ||
          stored.guideSeen !== resolved.guideSeen ||
          stored.whatsNewVersion !== resolved.whatsNewVersion
        ) {
          await idbSetScoped(DEVICE_META_SCOPE, 'appSeenMeta', resolved);
        }
        if (legacyGuide) removeStorageKey(GUIDE_SEEN_KEY);
        if (legacyWhatsNew) removeStorageKey(WHATS_NEW_SEEN_KEY);
        if (!cancelled) {
          setGuideSeen(resolved.guideSeen);
          setWhatsNewSeenVersion(resolved.whatsNewVersion);
          setSeenMetaReady(true);
        }
      } catch {
        if (!cancelled) {
          setSeenMetaReady(true);
        }
      }
    };
    void hydrateSeenMeta();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!noticeState) return;
    const timer = setTimeout(() => setNoticeState(null), 3000);
    return () => clearTimeout(timer);
  }, [noticeState]);

  const showNotice = useCallback((msg: string, haptic: HapticKind | false = 'tap') => {
    if (haptic !== false) triggerHaptic(haptic);
    setNoticeState({ text: msg, id: Date.now() + Math.random() });
  }, []);

  const registryActiveTotalsRef = useRef<{
    uid: string;
    dateEat: string;
    todaySec: number;
    totalSec: number;
  } | null>(null);
  const pendingActiveSecRef = useRef<number>(0);
  const lastPresencePingAtRef = useRef<number>(0);
  const presenceFlushInFlightRef = useRef<boolean>(false);
  const syncRegistryInFlightRef = useRef<{ uid: string; promise: Promise<void> } | null>(null);
  const clientPlatform: 'android' | 'web' = isNativeCapacitor() ? 'android' : 'web';
  const clientAppVersion = clampStr(APP_VERSION_NAME, 24);

  const calibrateServerClockOffset = useCallback(
    async (regRef: ReturnType<typeof doc>, writeStartMs: number, writeEndMs: number) => {
      if (!isAdminRef.current) return;
      const now = Date.now();
      if (now - lastClockCalibratedAtRef.current < 120_000) return;
      lastClockCalibratedAtRef.current = now;
      try {
        const snap = await getDocFromServer(regRef);
        const rawTs = snap.data()?.lastActiveAt;
        const serverMs =
          rawTs instanceof Timestamp
            ? rawTs.toMillis()
            : rawTs && typeof (rawTs as { toMillis?: () => number }).toMillis === 'function'
              ? (rawTs as { toMillis: () => number }).toMillis()
              : null;
        if (typeof serverMs === 'number' && Number.isFinite(serverMs)) {
          const localMidMs = Math.round((writeStartMs + writeEndMs) / 2);
          const rawOffset = serverMs - localMidMs;
          setServerClockOffsetMs(Math.abs(rawOffset) >= 15_000 ? rawOffset : 0);
        }
      } catch {
        // Leave prior offset unchanged if server calibration fails offline
      }
    },
    [],
  );

  const syncUserRegistry = useCallback(
    async (
      user: User,
      preferredDisplayName?: string,
      phoneOverride?: string | null,
      photoOverride?: string | null,
      bioOverride?: string | null,
    ) => {
      if (syncRegistryInFlightRef.current?.uid === user.uid) {
        return syncRegistryInFlightRef.current.promise;
      }

      const run = (async () => {
        const regRef = doc(db, 'userRegistry', user.uid);
        const displayName = clampStr(preferredDisplayName || user.displayName || '', 120);
        const email = clampStr(user.email || '', 254);
        const resolvedPhotoRaw =
          photoOverride !== undefined
            ? photoOverride
            : accountMetaRef.current.photoExplicitlySet
              ? accountMetaRef.current.photoURL
              : accountMetaRef.current.photoURL ?? user.photoURL ?? null;
        const photoURL = resolvedPhotoRaw ? clampStr(resolvedPhotoRaw, 500) : null;
        const authProvider = detectAuthProvider(user);
        const cleanPhone =
          phoneOverride !== undefined
            ? phoneOverride
              ? clampStr(phoneOverride.trim(), 40)
              : null
            : accountMetaRef.current.phone;
        const cleanBio =
          bioOverride !== undefined
            ? bioOverride
              ? clampStr(bioOverride.trim(), 160)
              : null
            : accountMetaRef.current.bio;
        const todayEat = toEatDateString();

        const updateExistingRegistryDoc = async (existingData: Record<string, unknown>) => {
          const existingPhone =
            typeof existingData.phone === 'string' && existingData.phone.trim()
              ? clampStr(existingData.phone.trim(), 40)
              : null;
          const existingBio =
            typeof existingData.bio === 'string' && existingData.bio.trim()
              ? clampStr(existingData.bio.trim(), 160)
              : null;
          const prevDateEat =
            typeof existingData.activeDateEat === 'string' ? existingData.activeDateEat : todayEat;
          const prevTodaySec =
            prevDateEat === todayEat &&
            typeof existingData.todayActiveSeconds === 'number' &&
            Number.isFinite(existingData.todayActiveSeconds)
              ? Math.max(0, Math.min(86400, Math.round(existingData.todayActiveSeconds)))
              : 0;
          const prevTotalSec =
            typeof existingData.totalActiveSeconds === 'number' &&
            Number.isFinite(existingData.totalActiveSeconds)
              ? Math.max(0, Math.min(315360000, Math.round(existingData.totalActiveSeconds)))
              : 0;
          const writeStartMs = Date.now();
          const updatePayload = {
            displayName,
            email,
            phone: phoneOverride !== undefined ? cleanPhone : (cleanPhone ?? existingPhone ?? null),
            bio: bioOverride !== undefined ? cleanBio : (cleanBio ?? existingBio ?? null),
            authProvider,
            photoURL,
            lastActiveAt: serverTimestamp(),
            todayActiveSeconds: prevTodaySec,
            totalActiveSeconds: prevTotalSec,
            activeDateEat: todayEat,
            appVersion: clientAppVersion,
            platform: clientPlatform,
          };
          try {
            await updateDoc(regRef, updatePayload);
          } catch (regUpdateErr) {
            if ((regUpdateErr as { code?: string })?.code === 'permission-denied') {
              const { bio: _omitBio, ...compatUpdatePayload } = updatePayload;
              await updateDoc(regRef, compatUpdatePayload);
            } else {
              throw regUpdateErr;
            }
          }
          const writeEndMs = Date.now();
          registryActiveTotalsRef.current = {
            uid: user.uid,
            dateEat: todayEat,
            todaySec: prevTodaySec,
            totalSec: prevTotalSec,
          };
          lastPresencePingAtRef.current = writeEndMs;
          void calibrateServerClockOffset(regRef, writeStartMs, writeEndMs);
        };

        try {
          const regSnap = await getDocFromServer(regRef).catch(() => getDoc(regRef));
          if (!regSnap.exists()) {
            try {
              const writeStartMs = Date.now();
              const createPayload = {
                uid: user.uid,
                displayName,
                email,
                phone: cleanPhone ?? null,
                bio: cleanBio ?? null,
                authProvider,
                photoURL,
                registeredAt: serverTimestamp(),
                lastActiveAt: serverTimestamp(),
                todayActiveSeconds: 0,
                totalActiveSeconds: 0,
                activeDateEat: todayEat,
                appVersion: clientAppVersion,
                platform: clientPlatform,
              };
              try {
                await setDoc(regRef, createPayload);
              } catch (regCreateErr) {
                if ((regCreateErr as { code?: string })?.code === 'permission-denied') {
                  const { bio: _omitBio, ...compatCreatePayload } = createPayload;
                  await setDoc(regRef, compatCreatePayload);
                } else {
                  throw regCreateErr;
                }
              }
              const writeEndMs = Date.now();
              registryActiveTotalsRef.current = {
                uid: user.uid,
                dateEat: todayEat,
                todaySec: 0,
                totalSec: 0,
              };
              lastPresencePingAtRef.current = writeEndMs;
              void calibrateServerClockOffset(regRef, writeStartMs, writeEndMs);
            } catch (createErr) {
              // If local cache missed an existing server document, setDoc triggers update rules and
              // fails immutable registeredAt check — re-read from server and update instead.
              const serverRetrySnap = await getDocFromServer(regRef).catch(() => null);
              if (serverRetrySnap?.exists()) {
                await updateExistingRegistryDoc(serverRetrySnap.data() as Record<string, unknown>);
              } else {
                throw createErr;
              }
            }
          } else {
            await updateExistingRegistryDoc(regSnap.data() as Record<string, unknown>);
          }
        } catch (error) {
          if (isFirestoreOfflineError(error)) {
            return;
          }
          console.warn('userRegistry sync failed:', error);
          handleFirestoreError(error, OperationType.WRITE, `userRegistry/${user.uid}`);
        }
      })();

      syncRegistryInFlightRef.current = { uid: user.uid, promise: run };
      try {
        await run;
      } finally {
        if (syncRegistryInFlightRef.current?.promise === run) {
          syncRegistryInFlightRef.current = null;
        }
      }
    },
    [calibrateServerClockOffset, clientAppVersion, clientPlatform],
  );

  const flushUserPresence = useCallback(
    async (user: User, deltaSeconds = 0) => {
      const cleanDelta = Math.max(0, Math.min(300, Math.round(deltaSeconds)));
      if (cleanDelta > 0) {
        pendingActiveSecRef.current = Math.min(86400, pendingActiveSecRef.current + cleanDelta);
      }
      if (!user || !user.emailVerified) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      if (presenceFlushInFlightRef.current) return;

      presenceFlushInFlightRef.current = true;
      const regRef = doc(db, 'userRegistry', user.uid);
      try {
        const todayEat = toEatDateString();
        if (registryActiveTotalsRef.current?.uid !== user.uid) {
          const snap = await getDocFromServer(regRef).catch(() => getDoc(regRef));
          if (!snap.exists()) {
            await syncUserRegistry(user, stateRef.current.profileName || user.displayName || '');
            return;
          }
          const raw = snap.data() as Record<string, unknown>;
          const prevDateEat = typeof raw.activeDateEat === 'string' ? raw.activeDateEat : todayEat;
          const prevTodaySec =
            prevDateEat === todayEat &&
            typeof raw.todayActiveSeconds === 'number' &&
            Number.isFinite(raw.todayActiveSeconds)
              ? Math.max(0, Math.min(86400, Math.round(raw.todayActiveSeconds)))
              : 0;
          const prevTotalSec =
            typeof raw.totalActiveSeconds === 'number' && Number.isFinite(raw.totalActiveSeconds)
              ? Math.max(0, Math.min(315360000, Math.round(raw.totalActiveSeconds)))
              : 0;
          registryActiveTotalsRef.current = {
            uid: user.uid,
            dateEat: todayEat,
            todaySec: prevTodaySec,
            totalSec: prevTotalSec,
          };
        }

        const base = registryActiveTotalsRef.current!;
        const deltaToSend = Math.min(86400, pendingActiveSecRef.current);
        const baseToday = base.dateEat === todayEat ? base.todaySec : 0;
        const nextTodaySec = Math.min(86400, baseToday + deltaToSend);
        const nextTotalSec = Math.min(315360000, base.totalSec + deltaToSend);

        const writeStartMs = Date.now();
        await updateDoc(regRef, {
          lastActiveAt: serverTimestamp(),
          todayActiveSeconds: nextTodaySec,
          totalActiveSeconds: nextTotalSec,
          activeDateEat: todayEat,
          appVersion: clientAppVersion,
          platform: clientPlatform,
        });
        const writeEndMs = Date.now();

        pendingActiveSecRef.current = Math.max(0, pendingActiveSecRef.current - deltaToSend);
        registryActiveTotalsRef.current = {
          uid: user.uid,
          dateEat: todayEat,
          todaySec: nextTodaySec,
          totalSec: nextTotalSec,
        };
        lastPresencePingAtRef.current = writeEndMs;
        void calibrateServerClockOffset(regRef, writeStartMs, writeEndMs);
      } catch (error) {
        const code = (error as { code?: string })?.code ?? '';
        if (code === 'not-found') {
          await syncUserRegistry(user, stateRef.current.profileName || user.displayName || '');
        } else if (!isFirestoreOfflineError(error)) {
          console.warn('userRegistry presence flush failed:', error);
        }
      } finally {
        presenceFlushInFlightRef.current = false;
      }
    },
    [calibrateServerClockOffset, clientAppVersion, clientPlatform, syncUserRegistry],
  );

  const dailyActiveRecordedRef = useRef<string | null>(null);

  const recordDailyActiveClient = useCallback(async (user: User) => {
    if (!user || !user.emailVerified) return;
    const todayEat = toEatDateString();
    const cacheVal = `${user.uid}:${todayEat}`;
    if (dailyActiveRecordedRef.current === cacheVal) return;

    const storageKey = `callanalyzer.dailyActiveDate.${user.uid}`;
    try {
      if (localStorage.getItem(storageKey) === todayEat) {
        dailyActiveRecordedRef.current = cacheVal;
        return;
      }
    } catch {
      // ignore storage errors
    }

    dailyActiveRecordedRef.current = cacheVal;
    const docId = `${todayEat}_${user.uid}`;
    try {
      await setDoc(doc(db, 'dailyActive', docId), {
        uid: user.uid,
        date: todayEat,
        openedAt: serverTimestamp(),
      });
      try {
        localStorage.setItem(storageKey, todayEat);
      } catch {
        // ignore storage errors
      }
    } catch (error) {
      const code = (error as { code?: string })?.code ?? '';
      if (code === 'permission-denied') {
        // Document already exists for today (updates are disallowed by rules).
        try {
          localStorage.setItem(storageKey, todayEat);
        } catch {
          // ignore storage errors
        }
      } else {
        // Offline or transient error: allow retry on next app open.
        if (dailyActiveRecordedRef.current === cacheVal) {
          dailyActiveRecordedRef.current = null;
        }
      }
    }
  }, []);

  const persistWorkspaceToCloud = useCallback(
    async (
      user: User,
      overrides?: Partial<{
        theme: ThemeMode;
        profileName: string;
        phone: string | null;
        bio: string | null;
        photoURL: string | null;
        termsAccepted: boolean;
        termsAcceptedAt: number | null;
        notificationsEnabled: boolean;
        tariffs: TariffConfig;
        simLabels: SimLabels;
        calendarPrefs: CalendarPrefs;
        reminderPrefs: ReminderPrefs;
        voiceBundles: VoiceBundles;
        callLogSyncEnabled: boolean;
      }>,
      options?: { silentOnPermissionDenied?: boolean },
    ): Promise<boolean> => {
      if (!user || !user.emailVerified) return false;

      const s = stateRef.current;
      const meta = accountMetaRef.current;
      const nextPhone = overrides?.phone !== undefined ? overrides.phone : meta.phone;
      const nextBio = overrides?.bio !== undefined ? overrides.bio : meta.bio;
      const hasExplicitPhoto =
        overrides?.photoURL !== undefined || meta.photoExplicitlySet;
      const nextPhotoURL =
        overrides?.photoURL !== undefined
          ? overrides.photoURL
          : meta.photoExplicitlySet
            ? meta.photoURL
            : meta.photoURL ?? s.userPhotoUrl ?? user.photoURL ?? null;
      const nextTermsAccepted =
        overrides?.termsAccepted !== undefined ? overrides.termsAccepted : meta.termsAccepted;
      const nextTermsAcceptedAt =
        overrides?.termsAcceptedAt !== undefined
          ? overrides.termsAcceptedAt
          : meta.termsAcceptedAt;

      const rawDisplayName = overrides?.profileName ?? (s.profileName || user.displayName || '');
      const rawTheme = overrides?.theme ?? s.theme;
      const safeTheme: ThemeMode = rawTheme === 'light' ? 'light' : 'dark-gray';
      const cleanEmail = clampStr((user.email || '').trim(), 254);
      const cleanDisplayName = clampStr(
        typeof rawDisplayName === 'string' ? rawDisplayName : '',
        120,
      );
      const cleanPhone: string | null | undefined =
        overrides?.phone !== undefined
          ? typeof nextPhone === 'string' && nextPhone.trim().length > 0
            ? clampStr(nextPhone.trim(), 40)
            : null
          : typeof nextPhone === 'string' && nextPhone.trim().length > 0
            ? clampStr(nextPhone.trim(), 40)
            : undefined;
      const cleanBio: string | null | undefined =
        overrides?.bio !== undefined
          ? typeof nextBio === 'string' && nextBio.trim().length > 0
            ? clampStr(nextBio.trim(), 160)
            : null
          : typeof nextBio === 'string' && nextBio.trim().length > 0
            ? clampStr(nextBio.trim(), 160)
            : undefined;
      const cleanPhotoURL: string | null | undefined = hasExplicitPhoto
        ? typeof nextPhotoURL === 'string' && nextPhotoURL.trim().length > 0
          ? clampStr(nextPhotoURL.trim(), 500)
          : null
        : typeof nextPhotoURL === 'string' && nextPhotoURL.trim().length > 0
          ? clampStr(nextPhotoURL.trim(), 500)
          : undefined;
      const cleanTermsAccepted =
        typeof nextTermsAccepted === 'boolean' ? nextTermsAccepted : undefined;
      const cleanTermsAcceptedAt =
        typeof nextTermsAcceptedAt === 'number' &&
        Number.isFinite(nextTermsAcceptedAt) &&
        nextTermsAcceptedAt >= 0
          ? Math.round(nextTermsAcceptedAt)
          : undefined;
      const cleanTariffs = sanitizeTariffs(overrides?.tariffs ?? s.tariffs);
      const cleanSimLabels = sanitizeSimLabels(overrides?.simLabels ?? s.simLabels);
      const cleanCalendarPrefs = sanitizeCalendarPrefs(overrides?.calendarPrefs ?? s.calendarPrefs);
      const cleanReminderPrefs = sanitizeReminderPrefs(overrides?.reminderPrefs ?? s.reminderPrefs);
      const cleanVoiceBundles = sanitizeVoiceBundles(overrides?.voiceBundles ?? s.voiceBundles);
      const cleanCallLogSyncEnabled = Boolean(
        overrides?.callLogSyncEnabled ?? s.callLogSyncEnabled,
      );
      const cleanNotificationsEnabled = Boolean(
        overrides?.notificationsEnabled ?? s.notificationsEnabled,
      );

      const payload = {
        uid: user.uid,
        displayName: cleanDisplayName,
        email: cleanEmail,
        ...(cleanPhone !== undefined ? { phone: cleanPhone } : {}),
        ...(cleanBio !== undefined ? { bio: cleanBio } : {}),
        ...(cleanPhotoURL !== undefined ? { photoURL: cleanPhotoURL } : {}),
        ...(cleanTermsAccepted !== undefined ? { termsAccepted: cleanTermsAccepted } : {}),
        ...(cleanTermsAcceptedAt !== undefined ? { termsAcceptedAt: cleanTermsAcceptedAt } : {}),
        theme: safeTheme,
        notificationsEnabled: cleanNotificationsEnabled,
        tariffs: cleanTariffs,
        simLabels: cleanSimLabels,
        calendarPrefs: cleanCalendarPrefs,
        reminderPrefs: cleanReminderPrefs,
        voiceBundles: cleanVoiceBundles,
        callLogSyncEnabled: cleanCallLogSyncEnabled,
        syncedAt: serverTimestamp(),
      };

      const path = `users/${user.uid}`;
      const userDocRef = doc(db, 'users', user.uid);
      const diag = userDocDiagRef.current;
      const useUpdateDoc = diag.exists && !diag.hasLegacyKeys && diag.hasUid && diag.uidMatches;
      let writeMode: 'updateDoc' | 'setDoc' = useUpdateDoc ? 'updateDoc' : 'setDoc';
      const attempts: string[] = [];

      const errCodeOf = (err: unknown): string => {
        const raw = (err as { code?: unknown })?.code;
        return typeof raw === 'string' ? raw : 'unknown';
      };

      const isPermDenied = (err: unknown): boolean => {
        const code = errCodeOf(err).toLowerCase();
        const msg = (err instanceof Error ? err.message : String(err ?? '')).toLowerCase();
        return code.includes('permission-denied') || msg.includes('missing or insufficient permissions');
      };

      const writeCanonicalPayload = async (
        docPayload: Record<string, unknown>,
        preferUpdate: boolean,
        label: string,
      ): Promise<string[]> => {
        if (preferUpdate) {
          try {
            const { uid: _omitUid, ...updatePayload } = docPayload;
            writeMode = 'updateDoc';
            await updateDoc(userDocRef, updatePayload);
            attempts.push(`${label}:updateDoc:ok`);
            return Object.keys(docPayload);
          } catch (updateErr) {
            const code = errCodeOf(updateErr);
            attempts.push(`${label}:updateDoc:${code}`);
            if (code === 'not-found') {
              writeMode = 'setDoc';
              await setDoc(userDocRef, docPayload);
              attempts.push(`${label}:setDoc-after-notfound:ok`);
              return Object.keys(docPayload);
            }
            if (isPermDenied(updateErr)) {
              try {
                await user.getIdToken(true);
              } catch {
                // ignore token refresh errors and still attempt canonical write
              }
              writeMode = 'setDoc';
              try {
                await setDoc(userDocRef, docPayload);
                attempts.push(`${label}:setDoc-after-perm:ok`);
                return Object.keys(docPayload);
              } catch (setErr) {
                attempts.push(`${label}:setDoc-after-perm:${errCodeOf(setErr)}`);
                throw setErr;
              }
            }
            throw updateErr;
          }
        }
        writeMode = 'setDoc';
        try {
          await setDoc(userDocRef, docPayload);
          attempts.push(`${label}:setDoc:ok`);
          return Object.keys(docPayload);
        } catch (setErr) {
          attempts.push(`${label}:setDoc:${errCodeOf(setErr)}`);
          throw setErr;
        }
      };

      const buildTargetedOverrideUpdate = (includeExtended: boolean): Record<string, unknown> | null => {
        if (!overrides) return null;
        const patch: Record<string, unknown> = { syncedAt: serverTimestamp() };
        let hasFields = false;
        if (overrides.profileName !== undefined) {
          patch.displayName = cleanDisplayName;
          hasFields = true;
        }
        if (overrides.phone !== undefined) {
          patch.phone = cleanPhone ?? null;
          hasFields = true;
        }
        if (includeExtended && overrides.bio !== undefined) {
          patch.bio = cleanBio ?? null;
          hasFields = true;
        }
        if (overrides.photoURL !== undefined) {
          patch.photoURL = cleanPhotoURL ?? null;
          hasFields = true;
        }
        if (overrides.termsAccepted !== undefined && cleanTermsAccepted !== undefined) {
          patch.termsAccepted = cleanTermsAccepted;
          hasFields = true;
        }
        if (overrides.termsAcceptedAt !== undefined && cleanTermsAcceptedAt !== undefined) {
          patch.termsAcceptedAt = cleanTermsAcceptedAt;
          hasFields = true;
        }
        if (overrides.theme !== undefined) {
          patch.theme = safeTheme;
          hasFields = true;
        }
        if (overrides.notificationsEnabled !== undefined) {
          patch.notificationsEnabled = cleanNotificationsEnabled;
          hasFields = true;
        }
        if (overrides.tariffs !== undefined) {
          patch.tariffs = cleanTariffs;
          hasFields = true;
        }
        if (overrides.simLabels !== undefined) {
          patch.simLabels = cleanSimLabels;
          hasFields = true;
        }
        if (overrides.calendarPrefs !== undefined) {
          patch.calendarPrefs = cleanCalendarPrefs;
          hasFields = true;
        }
        if (overrides.reminderPrefs !== undefined) {
          patch.reminderPrefs = cleanReminderPrefs;
          hasFields = true;
        }
        if (overrides.voiceBundles !== undefined) {
          patch.voiceBundles = cleanVoiceBundles;
          hasFields = true;
        }
        if (includeExtended && overrides.callLogSyncEnabled !== undefined) {
          patch.callLogSyncEnabled = cleanCallLogSyncEnabled;
          hasFields = true;
        }
        return hasFields ? patch : null;
      };

      try {
        setSyncStatus('syncing');
        let writtenKeys: string[] | null = null;
        let lastErr: unknown = null;

        // Fast path: when updating an existing clean workspace doc with specific overrides
        // (e.g. toggling Voice Package & Bundle Tracker), send only the changed fields + syncedAt.
        if (useUpdateDoc && overrides) {
          const targetedPrimary = buildTargetedOverrideUpdate(true);
          if (targetedPrimary) {
            try {
              writeMode = 'updateDoc';
              await updateDoc(userDocRef, targetedPrimary);
              attempts.push('targeted-primary:updateDoc:ok');
              writtenKeys = Array.from(
                new Set([...diag.existingKeys, ...Object.keys(targetedPrimary)]),
              );
            } catch (targetedErr) {
              attempts.push(`targeted-primary:updateDoc:${errCodeOf(targetedErr)}`);
              lastErr = targetedErr;
              if (!isPermDenied(targetedErr) && errCodeOf(targetedErr) !== 'not-found') {
                throw targetedErr;
              }
            }
          }
        }

        if (!writtenKeys) {
          try {
            writtenKeys = await writeCanonicalPayload(payload, useUpdateDoc, 'primary');
          } catch (primaryErr) {
            if (!isPermDenied(primaryErr)) {
              throw primaryErr;
            }

            let recoveredKeys: string[] | null = null;
            lastErr = primaryErr;

          // Fallback 1: omit optional `bio` field in case live rules haven't propagated it yet.
          if (!recoveredKeys && 'bio' in payload) {
            const { bio: _omitBio, ...noBioPayload } = payload;
            try {
              recoveredKeys = await writeCanonicalPayload(noBioPayload, false, 'no-bio');
            } catch (err) {
              lastErr = err;
            }
          }

          // Fallback 2: targeted updateDoc with only changed override fields (avoids rewriting unrelated nested maps).
          if (!recoveredKeys && diag.exists) {
            const targetedNoBio = buildTargetedOverrideUpdate(false);
            if (targetedNoBio) {
              try {
                writeMode = 'updateDoc';
                await updateDoc(userDocRef, targetedNoBio);
                attempts.push('targeted-no-bio:updateDoc:ok');
                recoveredKeys = Array.from(new Set([...diag.existingKeys, ...Object.keys(targetedNoBio)]));
              } catch (err) {
                attempts.push(`targeted-no-bio:updateDoc:${errCodeOf(err)}`);
                lastErr = err;
              }
            }
          }

          // Fallback 3: legacy-schema-compatible setDoc (maps dark-gray -> dark, omits optional bio, callLogSyncEnabled & newer reminderPrefs keys).
          if (!recoveredKeys) {
            const {
              onlySavedContactsReminder: _omitSavedOnly,
              weeklyReconnectGoal: _omitGoal,
              ...legacyReminderPrefs
            } = cleanReminderPrefs;
            const {
              bio: _omitBio2,
              callLogSyncEnabled: _omitCallLogSync,
              ...basePayload
            } = payload;
            const legacyCompatPayload: Record<string, unknown> = {
              ...basePayload,
              theme: safeTheme === 'light' ? 'light' : 'dark',
              reminderPrefs: legacyReminderPrefs,
              syncedAt: serverTimestamp(),
            };
            try {
              recoveredKeys = await writeCanonicalPayload(legacyCompatPayload, false, 'legacy-compat');
            } catch (err) {
              lastErr = err;
            }
          }

          if (!recoveredKeys) {
            throw lastErr;
          }
          writtenKeys = recoveredKeys;
          }
        }
        userDocDiagRef.current = {
          exists: true,
          hasUid: true,
          uidMatches: true,
          emailMatches: true,
          existingKeys: writtenKeys,
          hasLegacyKeys: false,
          existingShape: userDocDiagRef.current.existingShape,
        };
        setSyncStatus('synced');
        setLastSyncedAt(Date.now());
        return true;
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          setSyncStatus('offline');
          return false;
        }
        if (options?.silentOnPermissionDenied && isPermDenied(error)) {
          console.warn('Workspace cloud sync skipped (kept saved locally):', attempts.join(', '));
          setSyncStatus('synced');
          return false;
        }
        const preflightFailures: string[] = [];
        if (!/^[a-zA-Z0-9_-]{1,128}$/.test(user.uid)) preflightFailures.push('uidPattern');
        if (auth.currentUser?.uid !== user.uid) preflightFailures.push('authUidMismatch');
        if (!user.emailVerified) preflightFailures.push('emailNotVerified');
        if (cleanDisplayName.length > 120) preflightFailures.push('displayNameLen');
        if (cleanEmail.length > 254) preflightFailures.push('emailLen');
        if (typeof cleanPhone === 'string' && cleanPhone.length > 40) preflightFailures.push('phoneLen');
        if (typeof cleanBio === 'string' && cleanBio.length > 160) preflightFailures.push('bioLen');
        if (typeof cleanPhotoURL === 'string' && cleanPhotoURL.length > 500) preflightFailures.push('photoLen');
        if (!['dark', 'dark-gray', 'light'].includes(safeTheme)) preflightFailures.push('theme');
        if (
          !Number.isFinite(cleanTariffs.sim1RatePerMin) ||
          cleanTariffs.sim1RatePerMin < 0 ||
          cleanTariffs.sim1RatePerMin > 1000
        ) {
          preflightFailures.push('tariffs.sim1RatePerMin');
        }
        if (
          !Number.isFinite(cleanTariffs.sim2RatePerMin) ||
          cleanTariffs.sim2RatePerMin < 0 ||
          cleanTariffs.sim2RatePerMin > 1000
        ) {
          preflightFailures.push('tariffs.sim2RatePerMin');
        }
        if (!['per-second', 'per-minute'].includes(cleanTariffs.billingMode)) {
          preflightFailures.push('tariffs.billingMode');
        }
        if (
          !Number.isFinite(cleanTariffs.monthlyBudgetEtb) ||
          cleanTariffs.monthlyBudgetEtb < 0 ||
          cleanTariffs.monthlyBudgetEtb > 1_000_000
        ) {
          preflightFailures.push('tariffs.monthlyBudgetEtb');
        }
        if (!cleanSimLabels.sim1Label || cleanSimLabels.sim1Label.length > 40) {
          preflightFailures.push('sim1Label');
        }
        if (!cleanSimLabels.sim2Label || cleanSimLabels.sim2Label.length > 40) {
          preflightFailures.push('sim2Label');
        }
        if (!['english', 'amharic'].includes(cleanCalendarPrefs.defaultLang)) {
          preflightFailures.push('calendarPrefs.defaultLang');
        }
        if (typeof cleanCalendarPrefs.defaultGeezNumerals !== 'boolean') {
          preflightFailures.push('calendarPrefs.defaultGeezNumerals');
        }
        if (!['ec-first', 'both'].includes(cleanCalendarPrefs.dateDisplay)) {
          preflightFailures.push('calendarPrefs.dateDisplay');
        }
        if (
          !Number.isFinite(cleanReminderPrefs.callbackDelayMinutes) ||
          cleanReminderPrefs.callbackDelayMinutes < 5 ||
          cleanReminderPrefs.callbackDelayMinutes > 1440
        ) {
          preflightFailures.push('reminderPrefs.callbackDelayMinutes');
        }
        if (![5, 7, 10].includes(cleanReminderPrefs.missedCallReminderDelayMinutes)) {
          preflightFailures.push('missedCallReminderDelayMinutes');
        }
        if (
          !Number.isFinite(cleanReminderPrefs.eventLeadDays) ||
          cleanReminderPrefs.eventLeadDays < 0 ||
          cleanReminderPrefs.eventLeadDays > 60
        ) {
          preflightFailures.push('reminderPrefs.eventLeadDays');
        }
        if (
          !Number.isFinite(cleanReminderPrefs.quietContactDays) ||
          cleanReminderPrefs.quietContactDays < 3 ||
          cleanReminderPrefs.quietContactDays > 180
        ) {
          preflightFailures.push('reminderPrefs.quietContactDays');
        }
        if (
          !Number.isFinite(cleanReminderPrefs.quietStartHour) ||
          cleanReminderPrefs.quietStartHour < 0 ||
          cleanReminderPrefs.quietStartHour > 23
        ) {
          preflightFailures.push('reminderPrefs.quietStartHour');
        }
        if (
          !Number.isFinite(cleanReminderPrefs.quietEndHour) ||
          cleanReminderPrefs.quietEndHour < 0 ||
          cleanReminderPrefs.quietEndHour > 23
        ) {
          preflightFailures.push('reminderPrefs.quietEndHour');
        }
        (['sim1', 'sim2'] as const).forEach((slotKey) => {
          const slot = cleanVoiceBundles[slotKey];
          if (typeof slot.enabled !== 'boolean') preflightFailures.push(`voiceBundles.${slotKey}.enabled`);
          if (typeof slot.name !== 'string' || slot.name.length > 60) {
            preflightFailures.push(`voiceBundles.${slotKey}.name`);
          }
          if (!Number.isFinite(slot.totalMinutes) || slot.totalMinutes < 0 || slot.totalMinutes > 100_000) {
            preflightFailures.push(`voiceBundles.${slotKey}.totalMinutes`);
          }
          if (!Number.isFinite(slot.priceEtb) || slot.priceEtb < 0 || slot.priceEtb > 1_000_000) {
            preflightFailures.push(`voiceBundles.${slotKey}.priceEtb`);
          }
          if (!Number.isFinite(slot.startedAt) || slot.startedAt < 0) {
            preflightFailures.push(`voiceBundles.${slotKey}.startedAt`);
          }
          if (!Number.isFinite(slot.expiresAt) || slot.expiresAt < 0) {
            preflightFailures.push(`voiceBundles.${slotKey}.expiresAt`);
          }
        });
        const tokenRes = await user.getIdTokenResult().catch(() => null);
        const tokenEmail =
          typeof tokenRes?.claims?.email === 'string' ? tokenRes.claims.email : null;
        if (tokenEmail && tokenEmail.toLowerCase() !== cleanEmail.toLowerCase()) {
          preflightFailures.push('tokenEmailMismatch');
        }
        let pingProbe = 'skipped';
        let registryPingProbe = 'skipped';
        if (isPermDenied(error) && diag.exists) {
          try {
            await updateDoc(userDocRef, { syncedAt: serverTimestamp() });
            pingProbe = 'ok';
          } catch (probeErr) {
            pingProbe = errCodeOf(probeErr);
          }
          try {
            await updateDoc(doc(db, 'userRegistry', user.uid), { lastActiveAt: serverTimestamp() });
            registryPingProbe = 'ok';
          } catch (regProbeErr) {
            registryPingProbe = errCodeOf(regProbeErr);
          }
        }
        console.error(
          'Workspace write diagnostic:',
          JSON.stringify({
            writeMode,
            preflightFailures,
            pingProbe,
            registryPingProbe,
            overrideKeys: overrides ? Object.keys(overrides) : [],
            attempts,
            voiceBundlesMeta: {
              sim1: {
                enabled: cleanVoiceBundles.sim1.enabled,
                nameLen: cleanVoiceBundles.sim1.name.length,
                totalMinutes: cleanVoiceBundles.sim1.totalMinutes,
                priceEtb: cleanVoiceBundles.sim1.priceEtb,
                startedAt: cleanVoiceBundles.sim1.startedAt,
                expiresAt: cleanVoiceBundles.sim1.expiresAt,
              },
              sim2: {
                enabled: cleanVoiceBundles.sim2.enabled,
                nameLen: cleanVoiceBundles.sim2.name.length,
                totalMinutes: cleanVoiceBundles.sim2.totalMinutes,
                priceEtb: cleanVoiceBundles.sim2.priceEtb,
                startedAt: cleanVoiceBundles.sim2.startedAt,
                expiresAt: cleanVoiceBundles.sim2.expiresAt,
              },
            },
            tokenDiag: tokenRes
              ? {
                  emailVerified: tokenRes.claims?.email_verified ?? null,
                  hasTokenEmail: Boolean(tokenEmail),
                  tokenEmailMatches:
                    Boolean(tokenEmail) &&
                    tokenEmail!.toLowerCase() === cleanEmail.toLowerCase(),
                  signInProvider: tokenRes.signInProvider ?? null,
                }
              : null,
            docDiag: {
              exists: diag.exists,
              hasUid: diag.hasUid,
              uidMatches: diag.uidMatches,
              emailMatches: diag.emailMatches,
              hasLegacyKeys: diag.hasLegacyKeys,
              existingKeyCount: diag.existingKeys.length,
              existingShape: diag.existingShape,
            },
            calendarPrefs: cleanCalendarPrefs,
            reminderKeys: Object.keys(cleanReminderPrefs),
            simLabelsLens: [cleanSimLabels.sim1Label.length, cleanSimLabels.sim2Label.length],
            theme: safeTheme,
          }),
        );
        setSyncStatus('error');
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [],
  );

  const ensureWorkspaceReady = useCallback(async (uid: string) => {
    const entry = workspaceReadyRef.current;
    if (entry && entry.uid === uid) {
      await entry.promise;
    }
  }, []);

  const openAuthPrompt = useCallback((mode: 'signin' | 'signup' = 'signin', reason?: string) => {
    setAuthPromptReason(reason ?? null);
    setAuthPromptMode(mode);
  }, []);

  const closeAuthPrompt = useCallback(() => {
    setAuthPromptMode('closed');
    setAuthPromptReason(null);
  }, []);

  const enterGuestMode = useCallback(() => {
    hydratedUidRef.current = null;
    setHydratedUid(null);
    workspaceReadyRef.current = null;
    isAdminRef.current = false;
    setIsAdmin(false);
    setPinLockoutUntil(0);
    accountMetaRef.current = {
      phone: null,
      bio: null,
      photoURL: null,
      photoExplicitlySet: false,
      termsAccepted: null,
      termsAcceptedAt: null,
    };
    userDocDiagRef.current = {
      exists: false,
      hasUid: false,
      uidMatches: false,
      emailMatches: false,
      existingKeys: [],
      hasLegacyKeys: false,
    };
    setUserPhone(null);

    // Strictly in-memory demo call log preview — zero saved contacts, never persisted,
    // and completely cleared the moment the user signs in or exits guest mode.
    const demoCalls = buildSampleCalls();

    applySnapshotToState({
      ...createEmptySnapshot(),
      calls: demoCalls,
      contacts: {},
      scheduledCalls: [],
      favoritesArray: [],
      profileName: 'Guest Preview',
    });
    setIsGuest(true);
    setAuthPromptMode('closed');
    setAuthPromptReason(null);
    setSyncStatus('guest');
    setLastSyncedAt(null);
    showNotice(
      uiLang === 'am'
        ? 'በእንግዳ ሁኔታ ጊዜያዊ ሙከራ እየታየ ነው።'
        : 'Viewing temporary demo in Guest mode.',
    );
  }, [applySnapshotToState, showNotice, uiLang]);

  const exitGuestMode = useCallback(() => {
    setIsGuest(false);
    setAuthPromptMode('closed');
    setAuthPromptReason(null);
    applySnapshotToState(createEmptySnapshot());
    setSyncStatus('signed-out');
    setLastSyncedAt(null);
  }, [applySnapshotToState]);

  const requireSignedInUser = useCallback(
    (actionReason?: string): User | null => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified) {
        if (cachedSessionRef.current?.providerId === 'telegram') {
          showNotice(
            uiLang === 'am'
              ? 'ይህን የCloud ተግባር ለመጠቀም በSettings ውስጥ Google መለያ ያገናኙ።'
              : 'Connect a Google account in Settings to use Cloud Sync & Career features.',
            'warning',
          );
          return null;
        }
        if (cachedSessionRef.current?.emailVerified) {
          showNotice('Reconnect to the internet to complete this cloud action.', 'warning');
          return null;
        }
        if (isGuestRef.current) {
          openAuthPrompt(
            'signin',
            actionReason ?? 'Login or create an account to save or import your own data.',
          );
        } else {
          showNotice('Sign in to your verified account to modify data.');
        }
        return null;
      }
      return user;
    },
    [openAuthPrompt, showNotice, uiLang],
  );

  const requireLocalAccountUid = useCallback(
    (actionReason?: string): string | null => {
      const uid = getActiveVerifiedUid();
      if (uid) return uid;
      if (isGuestRef.current) {
        openAuthPrompt(
          'signin',
          actionReason ?? 'Login or create an account to save or import your own data.',
        );
      } else {
        showNotice('Sign in to your verified account to modify data.');
      }
      return null;
    },
    [getActiveVerifiedUid, openAuthPrompt, showNotice],
  );

  // Firebase Auth listener + strictly isolated UID-scoped IndexedDB hydration + account settings sync
  useEffect(() => {
    let unsubWorkspace: (() => void) | null = null;
    let unsubAdmin: (() => void) | null = null;
    let cancelled = false;
    let activeRun = 0;

    const cleanupListeners = () => {
      unsubWorkspace?.();
      unsubWorkspace = null;
      unsubAdmin?.();
      unsubAdmin = null;
    };

    clearLegacyUnscopedKeys();

    const isNavigatorOffline = () =>
      typeof navigator !== 'undefined' && navigator.onLine === false;

    const applyHydratedScope = (
      uid: string,
      scoped: HydratedScopedUserData['snapshot'],
      pendingReg: PendingRegistration | null,
      bioStatus: NativeBiometricStatus | null,
      photoFallback: string | null,
      preserveExistingSessionState: boolean,
    ) => {
      applySnapshotToState(scoped);
      if (bioStatus) {
        biometricStatusRef.current = bioStatus;
        setBiometricStatus(bioStatus);
        if (bioStatus.hasSavedLogin) {
          void clearNativeBiometricLogin().catch(() => {});
        }
      }
      if (!preserveExistingSessionState) {
        const skipLockOnce = skipInitialLockOnFreshSignInRef.current;
        skipInitialLockOnFreshSignInRef.current = false;
        lastActivityAtRef.current = Date.now();
        backgroundedAtRef.current = null;
        setIsLocked(
          !skipLockOnce &&
            (Boolean(scoped.pinHash) || Boolean(bioStatus?.available && bioStatus?.unlockEnabled)),
        );
      }
      const storedLockout = readPinLockoutState(userStorageKey(uid, 'pinLockout'));
      setPinLockoutUntil(storedLockout.lockUntil > Date.now() ? storedLockout.lockUntil : 0);
      localProfileUpdatedAtRef.current = scoped.profileUpdatedAt;
      const initialHydratedPhone =
        pendingReg?.phone ?? (scoped.userPhoneExplicitlySet ? scoped.userPhone : null);
      const initialHydratedPhoto = scoped.userPhotoExplicitlySet
        ? scoped.userPhotoUrl
        : (scoped.userPhotoUrl ?? photoFallback ?? null);
      accountMetaRef.current = {
        phone: initialHydratedPhone,
        bio: scoped.userBio?.trim() || null,
        photoURL: initialHydratedPhoto,
        photoExplicitlySet: scoped.userPhotoExplicitlySet,
        termsAccepted: pendingReg ? pendingReg.termsAccepted : null,
        termsAcceptedAt: pendingReg ? pendingReg.termsAcceptedAt : null,
      };
      setUserPhone(initialHydratedPhone);
      setUserPhotoUrlState(initialHydratedPhoto);
      setUserBioState(scoped.userBio || '');

      hydratedUidRef.current = uid;
      setHydratedUid(uid);
    };

    let authSettled = false;

    // Pre-hydrate verified cached account immediately from IndexedDB so offline/lie-fi boot opens in <50ms
    const bootCached = readCachedSessionMeta();
    if (bootCached?.emailVerified) {
      void (async () => {
        const bioPromise = hasNativeBiometricPlugin()
          ? Promise.race([
              getNativeBiometricStatus(bootCached.uid),
              new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 250)),
            ])
          : Promise.resolve(null);
        const [{ snapshot: scoped, pendingReg }, bioStatus] = await Promise.all([
          readScopedUserStateAsync(bootCached.uid),
          bioPromise,
        ]);
        if (cancelled || authSettled || isGuestRef.current) return;
        preHydratedRef.current = { uid: bootCached.uid, pendingReg, bioStatus };
        applyHydratedScope(bootCached.uid, scoped, pendingReg, bioStatus, bootCached.photoURL, false);
        setSyncStatus(isNavigatorOffline() ? 'offline' : 'syncing');
        setAuthLoading(false);
      })();
    }

    // Never hang boot waiting on Firebase Auth iframe or lie-fi network stalls
    const offlineFastUnblockTimer = window.setTimeout(() => {
      if (!cancelled && !authSettled) {
        const cached = cachedSessionRef.current;
        if (cached?.emailVerified && hydratedUidRef.current !== cached.uid) {
          // Local IndexedDB pre-hydration handles authLoading(false) as soon as pinHash/biometric state is loaded
          return;
        }
        setAuthLoading(false);
        if (cached?.emailVerified && hydratedUidRef.current === cached.uid) {
          setSyncStatus('offline');
        }
      }
    }, 450);

    // Complete any pending Google Sign-In redirect flow only when online on web
    if (!isNativeCapacitor() && !isNavigatorOffline()) {
      void getRedirectResult(auth)
        .then((redirectRes) => {
          if (cancelled || !redirectRes?.user) return;
          setIsGuest(false);
          setAuthPromptMode('closed');
          setAuthPromptReason(null);
          showNotice(
            `Signed in as ${redirectRes.user.displayName || redirectRes.user.email || 'Google user'}.`,
          );
        })
        .catch((err) => {
          if (cancelled) return;
          const code = (err as { code?: string })?.code ?? '';
          if (code && code !== 'auth/no-auth-event' && code !== 'auth/cancelled-popup-request') {
            showNotice(`Google Sign-In could not finish (${code}). Please try again or use Email Login.`);
          }
        });
    }

    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      authSettled = true;
      window.clearTimeout(offlineFastUnblockTimer);
      const myRun = ++activeRun;
      cleanupListeners();

      if (!user) {
        const currentCached = cachedSessionRef.current;
        if (
          currentCached?.providerId === 'telegram' &&
          currentCached.emailVerified &&
          currentCached.uid
        ) {
          if (hydratedUidRef.current !== currentCached.uid) {
            const bioPromise = hasNativeBiometricPlugin()
              ? Promise.race([
                  getNativeBiometricStatus(currentCached.uid),
                  new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 600)),
                ])
              : Promise.resolve(null);
            const [{ snapshot: scoped, pendingReg: loadedPendingReg }, bioStatus] =
              await Promise.all([readScopedUserStateAsync(currentCached.uid), bioPromise]);
            if (
              cancelled ||
              myRun !== activeRun ||
              cachedSessionRef.current?.uid !== currentCached.uid
            ) {
              return;
            }
            applyHydratedScope(
              currentCached.uid,
              {
                ...scoped,
                profileName: scoped.profileName || currentCached.displayName || '',
              },
              loadedPendingReg,
              bioStatus,
              null,
              false,
            );
          }
          setIsGuest(false);
          setAuthPromptMode('closed');
          setAuthPromptReason(null);
          const isBootstrappedCachedAdmin =
            currentCached.providerId !== 'telegram' &&
            currentCached.emailVerified === true &&
            typeof currentCached.email === 'string' &&
            currentCached.email.trim().toLowerCase() === APP_CONTACT_EMAIL.toLowerCase();
          isAdminRef.current = isBootstrappedCachedAdmin;
          setIsAdmin(isBootstrappedCachedAdmin);
          setAuthUser(null);
          setSyncStatus('offline');
          setAuthLoading(false);
          return;
        }

        // Only clear native alarms once Firebase has confirmed sign-out. During
        // cold startup authUser can still be null after local data is hydrated.
        if (isNativeCapacitor()) void updateBackgroundAlerts(null).catch(console.error);
        writeSessionHintStorage(false);
        setCachedSession(null);
        preHydratedRef.current = null;
        hydratedUidRef.current = null;
        setHydratedUid(null);
        workspaceReadyRef.current = null;
        isAdminRef.current = false;
        setIsAdmin(false);
        setPinLockoutUntil(0);
        accountMetaRef.current = {
          phone: null,
          bio: null,
          photoURL: null,
          photoExplicitlySet: false,
          termsAccepted: null,
          termsAcceptedAt: null,
        };
        userDocDiagRef.current = {
          exists: false,
          hasUid: false,
          uidMatches: false,
          emailMatches: false,
          existingKeys: [],
          hasLegacyKeys: false,
        };
        setUserPhone(null);
        setUserPhotoUrlState(null);
        setUserBioState('');
        if (!isGuestRef.current) {
          applySnapshotToState(createEmptySnapshot());
          setSyncStatus('signed-out');
        }
        clearLegacyUnscopedKeys();
        setLastSyncedAt(null);
        setAuthUser(null);
        setAuthLoading(false);
        return;
      }

      writeSessionHintStorage(true);

      if (!user.emailVerified) {
        if (isNativeCapacitor()) void updateBackgroundAlerts(null).catch(console.error);
        setCachedSession(null);
        preHydratedRef.current = null;
        hydratedUidRef.current = null;
        setHydratedUid(null);
        workspaceReadyRef.current = null;
        isAdminRef.current = false;
        setIsAdmin(false);
        setPinLockoutUntil(0);
        setIsGuest(false);
        setAuthPromptMode('closed');
        setAuthPromptReason(null);
        applySnapshotToState(createEmptySnapshot());
        setSyncStatus('unverified');
        setAuthUser(user);
        setAuthLoading(false);
        return;
      }

      const uid = user.uid;
      const pendingTgMerge = pendingTelegramMergeRef.current;
      pendingTelegramMergeRef.current = null;
      let mergedTgSummary: { callsAdded: number; contactsMerged: number } | null = null;
      if (pendingTgMerge && pendingTgMerge.fromUid && pendingTgMerge.fromUid !== uid) {
        try {
          mergedTgSummary = await mergeTelegramWorkspaceIntoGoogleUid(
            pendingTgMerge.fromUid,
            uid,
            pendingTgMerge.telegram,
          );
          skipInitialLockOnFreshSignInRef.current = true;
          preHydratedRef.current = null;
          hydratedUidRef.current = null;
        } catch {
          // Best-effort merge; continue signing into Google cleanly
        }
      }

      // Automatic zero-loss IndexedDB migration for returning users whose previous
      // Firebase project UID was captured for this same verified email address.
      let migratedLegacySummary: { callsAdded: number; contactsMerged: number } | null = null;
      const legacyUidRec = peekLegacyUidForEmail(user.email, uid);
      if (legacyUidRec && legacyUidRec.oldUid !== uid) {
        try {
          migratedLegacySummary = await mergeTelegramWorkspaceIntoGoogleUid(
            legacyUidRec.oldUid,
            uid,
            null,
          );
          clearLegacyUidForEmail(user.email);
          preHydratedRef.current = null;
          hydratedUidRef.current = null;
        } catch {
          // Best-effort migration; keep record so next sign-in can retry
        }
      }

      setCachedSession({
        uid,
        displayName: user.displayName ?? null,
        email: user.email ?? null,
        photoURL: user.photoURL ?? null,
        emailVerified: true,
        providerId: detectAuthProvider(user),
        projectId: (firebaseConfig.projectId ?? '').trim() || null,
      });

      const cachedPreHydration =
        preHydratedRef.current?.uid === uid && hydratedUidRef.current === uid
          ? preHydratedRef.current
          : null;
      preHydratedRef.current = null;

      let pendingReg: PendingRegistration | null = cachedPreHydration?.pendingReg ?? null;
      let initialHydratedPhone = accountMetaRef.current.phone;
      let initialHydratedPhoto = accountMetaRef.current.photoURL;
      let initialHydratedName = stateRef.current.profileName || user.displayName || '';
      let initialHydratedBio = stateRef.current.userBio?.trim() || null;

      setIsGuest(false);
      setAuthPromptMode('closed');
      setAuthPromptReason(null);
      clearLegacyUnscopedKeys();

      if (!cachedPreHydration) {
        hydratedUidRef.current = null;
        setHydratedUid(null);
        const initialBootstrappedAdmin =
          typeof user.email === 'string' &&
          user.email.trim().toLowerCase() === APP_CONTACT_EMAIL.toLowerCase();
        isAdminRef.current = initialBootstrappedAdmin;
        setIsAdmin(initialBootstrappedAdmin);

        // Clear any previous/guest state first, then hydrate ONLY this logged-in user's IndexedDB cache
        applySnapshotToState(createEmptySnapshot());
        const bioPromise = hasNativeBiometricPlugin()
          ? Promise.race([
              getNativeBiometricStatus(uid),
              new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 600)),
            ])
          : Promise.resolve(null);
        const [{ snapshot: scoped, pendingReg: loadedPendingReg }, bioStatus] = await Promise.all([
          readScopedUserStateAsync(uid),
          bioPromise,
        ]);
        if (cancelled || myRun !== activeRun || auth.currentUser?.uid !== uid) {
          return;
        }
        pendingReg = loadedPendingReg;
        applyHydratedScope(uid, scoped, pendingReg, bioStatus, user.photoURL ?? null, false);
        initialHydratedPhone = accountMetaRef.current.phone;
        initialHydratedPhoto = accountMetaRef.current.photoURL;
        initialHydratedName = scoped.profileName || user.displayName || '';
        initialHydratedBio = scoped.userBio?.trim() || null;
      }

      if (mergedTgSummary) {
        showNotice(
          uiLang === 'am'
            ? 'Google ተገናኝቷል! የTelegram ጥሪዎችዎ እና እውቂያዎችዎ ተዋህደዋል።'
            : 'Google connected! Your Telegram calls & contacts are preserved.',
          'success',
        );
      } else if (
        migratedLegacySummary &&
        (migratedLegacySummary.callsAdded > 0 || migratedLegacySummary.contactsMerged > 0)
      ) {
        showNotice(
          uiLang === 'am'
            ? `የቀድሞ መረጃዎ ተመልሷል (${migratedLegacySummary.callsAdded} ጥሪዎች፣ ${migratedLegacySummary.contactsMerged} እውቂያዎች)።`
            : `Restored your saved local data (${migratedLegacySummary.callsAdded} calls, ${migratedLegacySummary.contactsMerged} contacts).`,
          'success',
        );
      }

      setAuthUser(user);
      setAuthLoading(false);
      setSyncStatus(isNavigatorOffline() ? 'offline' : 'syncing');

      // Request persistent browser storage so IndexedDB is protected from eviction.
      if (
        typeof navigator !== 'undefined' &&
        navigator.storage &&
        typeof navigator.storage.persist === 'function'
      ) {
        void navigator.storage.persist().catch(() => {});
      }

      if (!isNavigatorOffline()) {
        // Record once-per-day active client open in /dailyActive/{yyyy-MM-dd}_{uid}
        // and immediately update /userRegistry/{uid}.lastActiveAt regardless of workspace doc load.
        void recordDailyActiveClient(user);
        void syncUserRegistry(
          user,
          initialHydratedName,
          initialHydratedPhone,
          initialHydratedPhoto,
          initialHydratedBio,
        ).catch(() => {});
      }

      let resolveWorkspaceReady!: () => void;
      const readyPromise = new Promise<void>((resolve) => {
        resolveWorkspaceReady = resolve;
      });
      workspaceReadyRef.current = { uid, promise: readyPromise };

      // Verify /admins/{uid} allowlist from Firestore server (plus verified bootstrapped owner admin)
      const isBootstrappedAdminAccount =
        typeof user.email === 'string' &&
        user.email.trim().toLowerCase() === APP_CONTACT_EMAIL.toLowerCase();
      if (isBootstrappedAdminAccount) {
        isAdminRef.current = true;
        setIsAdmin(true);
      }
      const adminDocRef = doc(db, 'admins', uid);
      if (!isNavigatorOffline()) {
        void getDocFromServer(adminDocRef)
          .catch(() => getDoc(adminDocRef))
          .then((adminSnap) => {
            if (!cancelled && myRun === activeRun) {
              const allowed = isBootstrappedAdminAccount || adminSnap.exists();
              isAdminRef.current = allowed;
              setIsAdmin(allowed);
            }
          })
          .catch(() => {
            if (!cancelled && myRun === activeRun) {
              isAdminRef.current = isBootstrappedAdminAccount;
              setIsAdmin(isBootstrappedAdminAccount);
            }
          });
      }

      unsubAdmin = onSnapshot(
        adminDocRef,
        (adminSnap) => {
          if (cancelled || myRun !== activeRun) return;
          const allowed = isBootstrappedAdminAccount || adminSnap.exists();
          isAdminRef.current = allowed;
          setIsAdmin(allowed);
        },
        () => {
          // Ignore snapshot listener error if offline or denied; getDocFromServer handles initial check.
        },
      );

      let currentOp: OperationType = OperationType.GET;
      let currentPath = `users/${uid}`;
      const userDocRef = doc(db, 'users', uid);

      const attachWorkspaceSnapshotListener = () => {
        if (cancelled || myRun !== activeRun) return;
        unsubWorkspace?.();
        unsubWorkspace = onSnapshot(
          userDocRef,
          (snap) => {
            if (!snap.exists()) return;
            const data = snap.data() as Record<string, unknown>;
            const snapKeys = Object.keys(data);
            const allowedSnapKeys = new Set([
              'uid',
              'displayName',
              'email',
              'phone',
              'bio',
              'photoURL',
              'termsAccepted',
              'termsAcceptedAt',
              'theme',
              'notificationsEnabled',
              'tariffs',
              'simLabels',
              'calendarPrefs',
              'reminderPrefs',
              'voiceBundles',
              'callLogSyncEnabled',
              'syncedAt',
            ]);
            if (!snap.metadata.hasPendingWrites) {
              userDocDiagRef.current = {
                exists: true,
                hasUid: Object.prototype.hasOwnProperty.call(data, 'uid'),
                uidMatches: data.uid === uid,
                emailMatches:
                  typeof data.email === 'string' &&
                  typeof user.email === 'string' &&
                  data.email.toLowerCase() === user.email.toLowerCase(),
                existingKeys: snapKeys,
                hasLegacyKeys: snapKeys.some((k) => !allowedSnapKeys.has(k)),
                existingShape: {
                  theme: typeof data.theme === 'string' ? data.theme : null,
                  tariffsKeys:
                    data.tariffs && typeof data.tariffs === 'object'
                      ? Object.keys(data.tariffs as Record<string, unknown>)
                      : [],
                  simLabelsKeys:
                    data.simLabels && typeof data.simLabels === 'object'
                      ? Object.keys(data.simLabels as Record<string, unknown>)
                      : [],
                  calendarPrefsKeys:
                    data.calendarPrefs && typeof data.calendarPrefs === 'object'
                      ? Object.keys(data.calendarPrefs as Record<string, unknown>)
                      : [],
                  reminderKeys:
                    data.reminderPrefs && typeof data.reminderPrefs === 'object'
                      ? Object.keys(data.reminderPrefs as Record<string, unknown>)
                      : [],
                  voiceBundleKeys:
                    data.voiceBundles && typeof data.voiceBundles === 'object'
                      ? Object.keys(data.voiceBundles as Record<string, unknown>)
                      : [],
                  sim1BundleKeys:
                    data.voiceBundles &&
                    typeof data.voiceBundles === 'object' &&
                    (data.voiceBundles as Record<string, unknown>).sim1 &&
                    typeof (data.voiceBundles as Record<string, unknown>).sim1 === 'object'
                      ? Object.keys(
                          (data.voiceBundles as Record<string, unknown>).sim1 as Record<
                            string,
                            unknown
                          >,
                        )
                      : [],
                  sim2BundleKeys:
                    data.voiceBundles &&
                    typeof data.voiceBundles === 'object' &&
                    (data.voiceBundles as Record<string, unknown>).sim2 &&
                    typeof (data.voiceBundles as Record<string, unknown>).sim2 === 'object'
                      ? Object.keys(
                          (data.voiceBundles as Record<string, unknown>).sim2 as Record<
                            string,
                            unknown
                          >,
                        )
                      : [],
                  syncedAtType: data.syncedAt instanceof Timestamp ? 'timestamp' : typeof data.syncedAt,
                },
              };
            }
            const recentlyChangedThemeLocally = Date.now() - lastLocalThemeChangeAtRef.current < 5000;
            const recentlyChangedProfileLocally = Date.now() - lastLocalProfileChangeAtRef.current < 6000;
            const snapSyncedAtMs =
              data.syncedAt instanceof Timestamp
                ? data.syncedAt.toMillis()
                : data.syncedAt &&
                    typeof (data.syncedAt as { toMillis?: () => number }).toMillis === 'function'
                  ? (data.syncedAt as { toMillis: () => number }).toMillis()
                  : 0;
            const localProfileIsNewer =
              localProfileUpdatedAtRef.current > 0 &&
              localProfileUpdatedAtRef.current > snapSyncedAtMs + 2000;
            if (
              !snap.metadata.hasPendingWrites &&
              !recentlyChangedThemeLocally &&
              themePreferenceRef.current !== 'system' &&
              (data.theme === 'dark' || data.theme === 'dark-gray' || data.theme === 'light')
            ) {
              const incomingTheme: ThemeMode = data.theme === 'light' ? 'light' : 'dark-gray';
              themePreferenceRef.current = incomingTheme;
              stateRef.current = { ...stateRef.current, theme: incomingTheme };
              setThemePreferenceState(incomingTheme);
            }
            if (
              !snap.metadata.hasPendingWrites &&
              !recentlyChangedProfileLocally &&
              !localProfileIsNewer
            ) {
              if (typeof data.displayName === 'string' && data.displayName.trim()) {
                setProfileNameState(data.displayName);
              }
              if (Object.prototype.hasOwnProperty.call(data, 'phone')) {
                const incomingPhone =
                  typeof data.phone === 'string' && data.phone.trim() ? data.phone.trim() : null;
                accountMetaRef.current.phone = incomingPhone;
                setUserPhone(incomingPhone);
              }
              if (Object.prototype.hasOwnProperty.call(data, 'bio')) {
                const incomingBio =
                  typeof data.bio === 'string' && data.bio.trim() ? data.bio.trim() : '';
                accountMetaRef.current.bio = incomingBio || null;
                setUserBioState(incomingBio);
              }
              if (Object.prototype.hasOwnProperty.call(data, 'photoURL')) {
                const incomingPhoto =
                  typeof data.photoURL === 'string' && data.photoURL.trim()
                    ? data.photoURL.trim()
                    : null;
                accountMetaRef.current.photoURL = incomingPhoto;
                accountMetaRef.current.photoExplicitlySet = true;
                setUserPhotoUrlState(incomingPhoto);
              }
            }
            if (typeof data.termsAccepted === 'boolean') {
              accountMetaRef.current.termsAccepted = data.termsAccepted;
            }
            if (typeof data.termsAcceptedAt === 'number') {
              accountMetaRef.current.termsAcceptedAt = data.termsAcceptedAt;
            }
            if (typeof data.notificationsEnabled === 'boolean') {
              setNotificationsEnabledState(data.notificationsEnabled);
            }
            if (data.tariffs && typeof data.tariffs === 'object') {
              setTariffsState(sanitizeTariffs(data.tariffs as TariffConfig));
            }
            if (data.simLabels && typeof data.simLabels === 'object') {
              setSimLabelsState(sanitizeSimLabels(data.simLabels as SimLabels));
            }
            if (data.calendarPrefs && typeof data.calendarPrefs === 'object') {
              setCalendarPrefsState(sanitizeCalendarPrefs(data.calendarPrefs as CalendarPrefs));
            }
            if (data.reminderPrefs && typeof data.reminderPrefs === 'object') {
              setReminderPrefsState(sanitizeReminderPrefs(data.reminderPrefs as ReminderPrefs));
            }
            if (data.voiceBundles && typeof data.voiceBundles === 'object') {
              setVoiceBundlesState(sanitizeVoiceBundles(data.voiceBundles as Partial<VoiceBundles>));
            }
            if (typeof data.callLogSyncEnabled === 'boolean') {
              setCallLogSyncEnabledState(data.callLogSyncEnabled);
              stateRef.current = {
                ...stateRef.current,
                callLogSyncEnabled: data.callLogSyncEnabled,
              };
            }
            setSyncStatus('synced');
            setLastSyncedAt(Date.now());
          },
          (error) => {
            if (isFirestoreOfflineError(error)) {
              setSyncStatus('offline');
              return;
            }
            setSyncStatus('error');
            handleFirestoreError(error, OperationType.GET, `users/${uid}`);
          },
        );
      };

      try {
        if (isNavigatorOffline()) {
          resolveWorkspaceReady();
          setSyncStatus('offline');
          attachWorkspaceSnapshotListener();
          return;
        }

        const local = stateRef.current;
        const userSnap = await Promise.race([
          getDoc(userDocRef),
          new Promise<never>((_, reject) =>
            window.setTimeout(() => reject(new Error('FIRESTORE_GETDOC_TIMEOUT')), 3500),
          ),
        ]);

        if (cancelled || myRun !== activeRun) {
          resolveWorkspaceReady();
          return;
        }

        if (!userSnap.exists()) {
          currentOp = OperationType.CREATE;
          currentPath = `users/${uid}`;
          await persistWorkspaceToCloud(user, {
            profileName: local.profileName || user.displayName || '',
            ...(pendingReg
              ? {
                  phone: pendingReg.phone,
                  termsAccepted: pendingReg.termsAccepted,
                  termsAcceptedAt: pendingReg.termsAcceptedAt,
                }
              : {}),
          });
          await syncUserRegistry(
            user,
            local.profileName || user.displayName || '',
            pendingReg?.phone ?? null,
          );
          if (pendingReg) {
            void idbDeleteScoped(uid, 'pendingRegistration');
            removeStorageKey(userStorageKey(uid, 'pendingRegistration'));
          }
        } else {
          const data = userSnap.data() as Record<string, unknown>;

          const rawTheme = data.theme;
          const recentlyChangedThemeLocally = Date.now() - lastLocalThemeChangeAtRef.current < 5000;
          const nextTheme: ThemeMode =
            !recentlyChangedThemeLocally &&
            themePreferenceRef.current !== 'system' &&
            (rawTheme === 'dark' || rawTheme === 'dark-gray' || rawTheme === 'light')
              ? rawTheme === 'light'
                ? 'light'
                : 'dark-gray'
              : local.theme;
          const cloudSyncedAtMs =
            data.syncedAt instanceof Timestamp
              ? data.syncedAt.toMillis()
              : data.syncedAt &&
                  typeof (data.syncedAt as { toMillis?: () => number }).toMillis === 'function'
                ? (data.syncedAt as { toMillis: () => number }).toMillis()
                : 0;
          const localProfileIsNewer =
            localProfileUpdatedAtRef.current > 0 &&
            localProfileUpdatedAtRef.current > cloudSyncedAtMs + 2000;
          const nextName =
            localProfileIsNewer && local.profileName?.trim()
              ? local.profileName
              : typeof data.displayName === 'string' && data.displayName
                ? data.displayName
                : local.profileName || user.displayName || '';
          const nextNotifs =
            typeof data.notificationsEnabled === 'boolean'
              ? data.notificationsEnabled
              : local.notificationsEnabled;
          const nextTariffs =
            data.tariffs && typeof data.tariffs === 'object'
              ? sanitizeTariffs(data.tariffs as TariffConfig)
              : local.tariffs;
          const nextSimLabels =
            data.simLabels && typeof data.simLabels === 'object'
              ? sanitizeSimLabels(data.simLabels as SimLabels)
              : local.simLabels;
          const nextCalPrefs =
            data.calendarPrefs && typeof data.calendarPrefs === 'object'
              ? sanitizeCalendarPrefs(data.calendarPrefs as CalendarPrefs)
              : local.calendarPrefs;
          const nextRemPrefs =
            data.reminderPrefs && typeof data.reminderPrefs === 'object'
              ? sanitizeReminderPrefs(data.reminderPrefs as ReminderPrefs)
              : local.reminderPrefs;
          const nextBundles =
            data.voiceBundles && typeof data.voiceBundles === 'object'
              ? sanitizeVoiceBundles(data.voiceBundles as Partial<VoiceBundles>)
              : local.voiceBundles;

          const resolvedPhone =
            pendingReg?.phone ??
            (localProfileIsNewer
              ? accountMetaRef.current.phone
              : typeof data.phone === 'string' && data.phone.trim()
                ? data.phone.trim()
                : accountMetaRef.current.phone);
          const resolvedBio = localProfileIsNewer
            ? local.userBio?.trim() || ''
            : typeof data.bio === 'string' && data.bio.trim()
              ? data.bio.trim()
              : local.userBio?.trim() || '';
          const hasCloudPhotoField = Object.prototype.hasOwnProperty.call(data, 'photoURL');
          const resolvedPhotoURL = localProfileIsNewer
            ? accountMetaRef.current.photoURL
            : hasCloudPhotoField
              ? typeof data.photoURL === 'string' && data.photoURL.trim()
                ? data.photoURL.trim()
                : null
              : accountMetaRef.current.photoExplicitlySet
                ? local.userPhotoUrl
                : (local.userPhotoUrl ?? user.photoURL ?? null);
          const resolvedTerms =
            pendingReg?.termsAccepted ??
            (typeof data.termsAccepted === 'boolean' ? data.termsAccepted : null);
          const resolvedTermsAt =
            pendingReg?.termsAcceptedAt ??
            (typeof data.termsAcceptedAt === 'number' ? data.termsAcceptedAt : null);
          const allowedWorkspaceKeys = new Set([
            'uid',
            'displayName',
            'email',
            'phone',
            'bio',
            'photoURL',
            'termsAccepted',
            'termsAcceptedAt',
            'theme',
            'notificationsEnabled',
            'tariffs',
            'simLabels',
            'calendarPrefs',
            'reminderPrefs',
            'voiceBundles',
            'callLogSyncEnabled',
            'syncedAt',
          ]);
          const existingKeys = Object.keys(data);
          const hasLegacyFields = existingKeys.some((k) => !allowedWorkspaceKeys.has(k));
          userDocDiagRef.current = {
            exists: true,
            hasUid: Object.prototype.hasOwnProperty.call(data, 'uid'),
            uidMatches: data.uid === uid,
            emailMatches:
              typeof data.email === 'string' &&
              typeof user.email === 'string' &&
              data.email.toLowerCase() === user.email.toLowerCase(),
            existingKeys,
            hasLegacyKeys: hasLegacyFields,
            existingShape: {
              theme: typeof data.theme === 'string' ? data.theme : null,
              tariffsKeys:
                data.tariffs && typeof data.tariffs === 'object'
                  ? Object.keys(data.tariffs as Record<string, unknown>)
                  : [],
              simLabelsKeys:
                data.simLabels && typeof data.simLabels === 'object'
                  ? Object.keys(data.simLabels as Record<string, unknown>)
                  : [],
              calendarPrefsKeys:
                data.calendarPrefs && typeof data.calendarPrefs === 'object'
                  ? Object.keys(data.calendarPrefs as Record<string, unknown>)
                  : [],
              reminderKeys:
                data.reminderPrefs && typeof data.reminderPrefs === 'object'
                  ? Object.keys(data.reminderPrefs as Record<string, unknown>)
                  : [],
              voiceBundleKeys:
                data.voiceBundles && typeof data.voiceBundles === 'object'
                  ? Object.keys(data.voiceBundles as Record<string, unknown>)
                  : [],
              sim1BundleKeys:
                data.voiceBundles &&
                typeof data.voiceBundles === 'object' &&
                (data.voiceBundles as Record<string, unknown>).sim1 &&
                typeof (data.voiceBundles as Record<string, unknown>).sim1 === 'object'
                  ? Object.keys(
                      (data.voiceBundles as Record<string, unknown>).sim1 as Record<
                        string,
                        unknown
                      >,
                    )
                  : [],
              sim2BundleKeys:
                data.voiceBundles &&
                typeof data.voiceBundles === 'object' &&
                (data.voiceBundles as Record<string, unknown>).sim2 &&
                typeof (data.voiceBundles as Record<string, unknown>).sim2 === 'object'
                  ? Object.keys(
                      (data.voiceBundles as Record<string, unknown>).sim2 as Record<
                        string,
                        unknown
                      >,
                    )
                  : [],
              syncedAtType: data.syncedAt instanceof Timestamp ? 'timestamp' : typeof data.syncedAt,
            },
          };

          accountMetaRef.current = {
            phone: resolvedPhone,
            bio: resolvedBio || null,
            photoURL: resolvedPhotoURL,
            photoExplicitlySet: hasCloudPhotoField || accountMetaRef.current.photoExplicitlySet,
            termsAccepted: resolvedTerms,
            termsAcceptedAt: resolvedTermsAt,
          };
          setUserPhone(resolvedPhone);
          setUserBioState(resolvedBio);
          setUserPhotoUrlState(resolvedPhotoURL);

          if (themePreferenceRef.current !== 'system' && Date.now() - lastLocalThemeChangeAtRef.current >= 5000) {
            setThemePreferenceState(nextTheme);
          }
          if (nextName) setProfileNameState(nextName);
          setNotificationsEnabledState(nextNotifs);
          setTariffsState(nextTariffs);
          setSimLabelsState(nextSimLabels);
          setCalendarPrefsState(nextCalPrefs);
          setReminderPrefsState(nextRemPrefs);
          const nextCallLogSyncEnabled =
            typeof data.callLogSyncEnabled === 'boolean'
              ? data.callLogSyncEnabled
              : local.callLogSyncEnabled;

          setVoiceBundlesState(nextBundles);
          setCallLogSyncEnabledState(nextCallLogSyncEnabled);
          stateRef.current = {
            ...stateRef.current,
            tariffs: nextTariffs,
            simLabels: nextSimLabels,
            calendarPrefs: nextCalPrefs,
            reminderPrefs: nextRemPrefs,
            voiceBundles: nextBundles,
            callLogSyncEnabled: nextCallLogSyncEnabled,
            theme:
              themePreferenceRef.current !== 'system' && Date.now() - lastLocalThemeChangeAtRef.current >= 5000
                ? nextTheme
                : stateRef.current.theme,
            profileName: nextName || stateRef.current.profileName,
            userPhotoUrl: resolvedPhotoURL,
            userBio: resolvedBio,
            notificationsEnabled: nextNotifs,
          };

          if (Boolean(pendingReg) || hasLegacyFields) {
            currentOp = OperationType.UPDATE;
            currentPath = `users/${uid}`;
            await persistWorkspaceToCloud(user, {
              theme: nextTheme,
              profileName: nextName,
              phone: resolvedPhone,
              bio: resolvedBio || null,
              photoURL: resolvedPhotoURL,
              ...(typeof resolvedTerms === 'boolean' ? { termsAccepted: resolvedTerms } : {}),
              termsAcceptedAt: resolvedTermsAt,
              notificationsEnabled: nextNotifs,
              tariffs: nextTariffs,
              simLabels: nextSimLabels,
              calendarPrefs: nextCalPrefs,
              reminderPrefs: nextRemPrefs,
              voiceBundles: nextBundles,
              callLogSyncEnabled: nextCallLogSyncEnabled,
            });
          }

          await syncUserRegistry(user, nextName, resolvedPhone, resolvedPhotoURL);
          if (pendingReg) {
            void idbDeleteScoped(uid, 'pendingRegistration');
            removeStorageKey(userStorageKey(uid, 'pendingRegistration'));
          }
        }

        resolveWorkspaceReady();

        if (cancelled || myRun !== activeRun) return;

        // Real-time listener for account settings only (calls, contacts & schedules stay local in IndexedDB)
        attachWorkspaceSnapshotListener();
      } catch (error) {
        resolveWorkspaceReady();
        const isTimedOut = error instanceof Error && error.message === 'FIRESTORE_GETDOC_TIMEOUT';
        if (isTimedOut || isFirestoreOfflineError(error)) {
          setSyncStatus('offline');
          attachWorkspaceSnapshotListener();
          return;
        }
        setSyncStatus('error');
        if (error instanceof Error && error.message.startsWith('{"error":')) {
          throw error;
        }
        handleFirestoreError(error, currentOp, currentPath);
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(offlineFastUnblockTimer);
      cleanupListeners();
      unsubAuth();
    };
  }, [applySnapshotToState, persistWorkspaceToCloud, recordDailyActiveClient, setCachedSession, showNotice, syncUserRegistry, verifyRefreshKey]);

  const refreshNativeAlarmReliability =
    useCallback(async (): Promise<NativeAlarmReliabilityStatus> => {
      const next = await getNativeAlarmReliabilityStatus();
      setNativeAlarmReliability(next);
      return next;
    }, []);

  const refreshNotificationPermission =
    useCallback(async (): Promise<NotificationPermissionStatus> => {
      if (isNativeCapacitor()) {
        if (!hasNativeNotificationsPlugin()) {
          setNotificationPermission('unsupported');
          return 'unsupported';
        }
        const [st] = await Promise.all([
          getNativeNotificationPermission(),
          refreshNativeAlarmReliability(),
        ]);
        setNotificationPermission(st);
        return st;
      }
      if (typeof window !== 'undefined' && 'Notification' in window) {
        const p = Notification.permission;
        const mapped: NotificationPermissionStatus =
          p === 'granted' ? 'granted' : p === 'denied' ? 'denied' : 'prompt';
        setNotificationPermission(mapped);
        return mapped;
      }
      setNotificationPermission('unsupported');
      return 'unsupported';
    }, [refreshNativeAlarmReliability]);

  useEffect(() => {
    void refreshNotificationPermission();
    const handleVisibilityOrFocus = () => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        void refreshNotificationPermission();
      }
    };
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    return () => {
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [refreshNotificationPermission]);

  const requestAlertPermissions =
    useCallback(async (): Promise<NotificationPermissionStatus> => {
      if (isNativeCapacitor()) {
        if (!hasNativeNotificationsPlugin()) {
          showNotice(
            'Native AppNotifications plugin is missing in this APK build. Rebuild and install the latest APK to enable phone alerts.',
            'warning',
          );
          setNotificationPermission('unsupported');
          return 'unsupported';
        }
        const st = await requestNativeNotificationPermission();
        setNotificationPermission(st);
        if (st === 'granted') {
          setNotificationsEnabledState(true);
          const user = auth.currentUser;
          if (user && user.emailVerified) {
            await ensureWorkspaceReady(user.uid);
            void persistWorkspaceToCloud(user, { notificationsEnabled: true });
          }
          showNotice('Phone notifications allowed.', 'success');
        } else if (st === 'denied') {
          showNotice(
            'Notification permission is off. Enable it in Phone Settings -> Apps -> Call Analyzer -> Notifications.',
            'warning',
          );
        }
        return st;
      }

      if (typeof window !== 'undefined' && 'Notification' in window) {
        let perm = Notification.permission;
        if (perm === 'default') {
          perm = await Notification.requestPermission();
        }
        const mapped: NotificationPermissionStatus =
          perm === 'granted' ? 'granted' : perm === 'denied' ? 'denied' : 'prompt';
        setNotificationPermission(mapped);
        if (mapped === 'granted') {
          setNotificationsEnabledState(true);
          const user = auth.currentUser;
          if (user && user.emailVerified) {
            await ensureWorkspaceReady(user.uid);
            void persistWorkspaceToCloud(user, { notificationsEnabled: true });
          }
          showNotice('Browser alerts allowed.', 'success');
        } else if (mapped === 'denied') {
          showNotice('Browser notification permission is blocked in browser settings.', 'warning');
        }
        return mapped;
      }

      setNotificationPermission('unsupported');
      showNotice('Notifications unavailable here; in-app alerts stay active.');
      return 'unsupported';
    }, [ensureWorkspaceReady, persistWorkspaceToCloud, showNotice]);

  const deliverSystemNotification = useCallback(
    async (
      idKey: string,
      title: string,
      body: string,
      meta?: NotificationMeta,
    ): Promise<boolean> => {
      if (isNativeCapacitor()) {
        if (!hasNativeNotificationsPlugin()) return false;
        return showNativeNotification(idKey, title, body, meta);
      }
      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        new Notification(title, { body });
        return true;
      }
      return false;
    },
    [],
  );

  const sendTestAlertNotification = useCallback(
    async (
      customBody?: string,
      delaySeconds = 0,
      options?: { title?: string; category?: NotificationCategory },
    ): Promise<boolean> => {
      if (!isAdminRef.current) return false;
      const status = await requestAlertPermissions();
      if (status !== 'granted') return false;
      const category: NotificationCategory =
        options?.category ?? (delaySeconds > 0 ? 'schedule' : 'other');
      const title =
        options?.title?.trim() ||
        (delaySeconds > 0 ? 'Test Contact' : 'Call Analyzer - ETH');
      const body =
        customBody?.trim() ||
        'Missed call 7 minutes ago · Tap to call back or view details.';
      if (delaySeconds > 0) {
        const triggerAt = Date.now() + Math.round(delaySeconds * 1000);
        if (isNativeCapacitor()) {
          const result = await scheduleNativeNotificationDetailed(
            `test-alert-${triggerAt}`,
            title,
            body,
            triggerAt,
            {
              category,
              number: '0911000000',
              contactKey: '911000000',
              muteKey: 'test-alert',
            },
          );
          if (!result.scheduled) {
            showNotice('Android could not schedule the background test.', 'warning');
            return false;
          }
          const inexact = result.mode === 'inexact';
          showNotice(
            inexact
              ? 'Test scheduled. Android may delay it until you allow Alarms & reminders.'
              : `Test notification scheduled in ${Math.round(delaySeconds)}s — you can close the app to test.`,
            inexact ? 'warning' : 'success',
          );
          return true;
        }
        window.setTimeout(() => {
          void deliverSystemNotification(`test-alert-${triggerAt}`, title, body, {
            category,
            number: '0911000000',
            contactKey: '911000000',
            muteKey: 'test-alert',
          });
        }, Math.round(delaySeconds * 1000));
        showNotice(
          `Test notification scheduled in ${Math.round(delaySeconds)}s.`,
          'success',
        );
        return true;
      }

      const sent = await deliverSystemNotification(`test-alert-${Date.now()}`, title, body, {
        category,
        muteKey: 'test-alert',
      });
      if (sent) {
        showNotice('Notification sent.', 'success');
      } else {
        showNotice('Could not display system notification.');
      }
      return sent;
    },
    [deliverSystemNotification, requestAlertPermissions, showNotice],
  );

  const isAlertsSnoozedToday = useMemo(
    () => Boolean(alertSnoozedDate && alertSnoozedDate === todayEat),
    [alertSnoozedDate, todayEat],
  );

  // Reconcile pending user-scheduled call reminders with Android AlarmClock and drain delivered keys
  useEffect(() => {
    if (!isNativeCapacitor() || !hasNativeNotificationsPlugin()) return;
    if (!hydratedUid) return;

    let cancelled = false;
    const syncNativeAlarms = async () => {
      const deliveredKeys = await consumeDeliveredNativeNotificationKeys();
      if (cancelled) return;
      const deliveredSet = new Set(deliveredKeys);
      if (deliveredSet.size > 0) {
        deliveredKeys.forEach((k) => {
          if (k.startsWith('morning-summary-') || k.startsWith('daily-holiday-')) {
            nativeDailyDeliveredRef.current.add(k);
          }
        });
        const deliveredAt = Date.now();
        setScheduledCalls((prev) => {
          let changed = false;
          const next = prev.map((item) => {
            if (isScheduleDelivered(item, deliveredSet) && !item.notifiedAt) {
              changed = true;
              return { ...item, notifiedAt: deliveredAt };
            }
            return item;
          });
          return changed ? next : prev;
        });
      }

      const mutedSet = new Set(mutedAlertKeys);
      const now = Date.now();
      const activeIds = new Set<string>();
      const sigMap = nativeScheduledSigRef.current;

      for (const item of scheduledCalls) {
        const isMuted =
          mutedSet.has(`sched:${item.id}`) ||
          mutedSet.has(`contact:${getContactKey(item.number)}`);
        const shouldSchedule =
          notificationsEnabled &&
          alertTypePrefs.scheduledCalls &&
          item.status === 'pending' &&
          !item.notifiedAt &&
          !isScheduleDelivered(item, deliveredSet) &&
          !isMuted &&
          item.scheduledFor > now + 1_500;

        if (!shouldSchedule) continue;
        activeIds.add(item.id);

        const label = formatDisplayNameOrPhone(item.name, item.number);
        const title = `Call reminder: ${label}`;
        const body = item.note?.trim() || `Scheduled call to ${item.number}`;
        const sig = `${item.scheduledFor}|${title}|${body}|${nativeAlarmReliability.exactAlarm}`;
        if (sigMap.get(item.id) === sig) continue;

        sigMap.set(item.id, sig);
        void scheduleNativeNotificationDetailed(item.id, title, body, item.scheduledFor, {
          category: 'schedule',
          number: item.number,
          contactKey: getContactKey(item.number),
          eventId: item.id,
          muteKey: `sched:${item.id}`,
        }).then((res) => {
          if (cancelled) return;
          if (!res.scheduled && sigMap.get(item.id) === sig) {
            sigMap.delete(item.id);
          }
        });
      }

      for (const [id] of Array.from(sigMap.entries())) {
        if (!activeIds.has(id)) {
          sigMap.delete(id);
          const matching = scheduledCalls.find((s) => s.id === id);
          if (!matching || matching.status !== 'pending' || !notificationsEnabled || !alertTypePrefs.scheduledCalls ||
            mutedSet.has(`sched:${id}`) || mutedSet.has(`contact:${getContactKey(matching.number)}`)) {
            void cancelNativeNotification(id);
          }
        }
      }
    };

    void syncNativeAlarms();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void syncNativeAlarms();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [
    hydratedUid,
    scheduledCalls,
    mutedAlertKeys,
    notificationsEnabled,
    alertTypePrefs.scheduledCalls,
    nativeAlarmReliability.exactAlarm,
  ]);

  // Trigger callback reminders (in-app pop toast + system notification) when scheduled time arrives
  useEffect(() => {
    const mutedSet = new Set(mutedAlertKeys);
    const nativeMode = isNativeCapacitor() && hasNativeNotificationsPlugin();
    let cancelled = false;

    const checkDue = async () => {
      const now = Date.now();
      // Give Android AlarmManager.setAlarmClock (or WorkManager/inexact fallback) room
      // to deliver natively first so we avoid duplicate notifications on resume.
      const graceMs = nativeMode
        ? nativeAlarmReliability.exactAlarm === 'granted'
          ? 5_000
          : 15_000
        : 0;
      const candidates = scheduledCalls.filter(
        (item) =>
          item.status === 'pending' &&
          item.scheduledFor + graceMs <= now &&
          !item.notifiedAt,
      );
      if (candidates.length === 0) return;

      let deliveredSet = new Set<string>();
      if (nativeMode) {
        const keys = await consumeDeliveredNativeNotificationKeys();
        if (cancelled) return;
        deliveredSet = new Set(keys);
      }

      const updatedItems: ScheduledCall[] = candidates.map((item) => ({
        ...item,
        notifiedAt: now,
      }));
      const updatedMap = new Map(updatedItems.map((i) => [i.id, i]));
      setScheduledCalls((prev) => prev.map((item) => updatedMap.get(item.id) ?? item));

      if (!alertTypePrefs.scheduledCalls || isAlertsSnoozedToday) return;

      const needsDelivery = candidates.filter(
        (item) =>
          !isScheduleDelivered(item, deliveredSet) &&
          !mutedSet.has(`sched:${item.id}`) &&
          !mutedSet.has(`contact:${getContactKey(item.number)}`),
      );
      if (needsDelivery.length === 0) return;

      for (const item of needsDelivery) {
        if (cancelled) return;
        if (nativeMode && !nativeAlerts) {
          nativeScheduledSigRef.current.delete(item.id);
          await cancelNativeNotification(item.id, { keepDisplayed: true });
          if (cancelled) return;
        }

        const label = formatDisplayNameOrPhone(item.name, item.number);
        const body = item.note?.trim() || `Scheduled call to ${item.number}`;
        showNotice(`Scheduled call reminder: ${label}`);
        pushPopNotificationRef.current?.({
          id: `sched-pop-${item.id}-${item.scheduledFor}`,
          kind: 'schedule-reminder',
          title: `Call reminder: ${label}`,
          body,
          badgeLabel: 'Call Reminder',
          actionLabel: 'Call Now',
          secondaryActionLabel: '+15m',
          scheduledCallId: item.id,
          phoneNumber: item.number,
        });

        // Android checks due alarms atomically when the delivery ledger is read.
        // Never cancel a pending retry or a snooze handled by the receiver.
        if (notificationsEnabled && (!nativeAlerts || !nativeScheduledSigRef.current.has(item.id))) {
          void deliverSystemNotification(
            item.id,
            `Call reminder: ${label}`,
            body,
            {
              category: 'schedule',
              number: item.number,
              contactKey: getContactKey(item.number),
              eventId: item.id,
              muteKey: `sched:${item.id}`,
            },
          );
        }
      }
    };

    void checkDue();
    const timer = setInterval(() => {
      void checkDue();
    }, 5_000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [
    scheduledCalls,
    mutedAlertKeys,
    notificationsEnabled,
    alertTypePrefs.scheduledCalls,
    isAlertsSnoozedToday,
    nativeAlarmReliability.exactAlarm,
    showNotice,
    deliverSystemNotification,
  ]);

  // Daily check for Birthday today, Ethiopian Holiday today, and Quiet contacts (respecting Mute, Switches & Today Snooze)
  useEffect(() => {
    if (nativeAlerts) return;
    if (!authUser?.emailVerified || !hydratedUid || hydratedUid !== authUser.uid) return;
    if (!notificationsEnabled || isWithinQuietHours(reminderPrefs) || isAlertsSnoozedToday) return;

    const uid = authUser.uid;
    let effectCancelled = false;
    const now = new Date();
    const todayDateEat = toEatDateString(now.getTime());
    const dailySuffix = `dailyAlerts.${todayDateEat}`;
    const cacheKey = `${uid}:${todayDateEat}`;

    const runDailyAlerts = async () => {
      const stored = await getScopedWithLegacyMigration<string[]>(uid, dailySuffix, []);
      if (effectCancelled || auth.currentUser?.uid !== uid || hydratedUidRef.current !== uid) {
        return;
      }

      const cachedSet =
        dailyAlertCacheRef.current?.key === cacheKey ? dailyAlertCacheRef.current.ids : null;
      const alreadySent = new Set<string>([
        ...(Array.isArray(stored) ? stored : []),
        ...(cachedSet ? Array.from(cachedSet) : []),
      ]);
      const mutedSet = new Set(mutedAlertKeys);
      const newlySent: string[] = [];

      // 1. Contact Birthdays / Special Events today
      if (alertTypePrefs.birthdays) {
        const todaysEvents = getUpcomingContactEvents(contacts, calls, 0).filter((e) => e.isToday);
        for (const evt of todaysEvents.slice(0, 2)) {
          const muteKey = `bday:${evt.contactKey}`;
          const idKey = `daily-bday-${evt.id}-${todayDateEat}`;
          if (mutedSet.has(muteKey) || alreadySent.has(idKey)) continue;
          newlySent.push(idKey);
          const wishText = buildBirthdayWish(
            evt.name,
            evt.title,
            evt.tag,
            calendarPrefs.defaultLang,
          );
          void deliverSystemNotification(
            idKey,
            `${evt.title} today: ${evt.name}`,
            `Send a birthday wish or call ${evt.name} today.`,
            {
              category: 'birthday',
              number: evt.number,
              contactKey: evt.contactKey,
              eventId: evt.id,
              muteKey,
              wishText,
              occasionType: 'birthday',
              occasionKey: evt.id,
            },
          );
        }
      }

      // 2. Top Quiet Contact (Ethiopian holiday pop greetings & morning summary run in dedicated effects below)
      if (alertTypePrefs.quietContacts) {
        const quiet = quietContacts(calls, now, reminderPrefs.quietContactDays);
        const nowMs = now.getTime();
        const topQuiet = quiet.find((q) => {
          const key = getContactKey(q.number);
          const snoozedUntil = stateRef.current.snoozedQuietUntil[key] ?? 0;
          return !mutedSet.has(`quiet:${key}`) && snoozedUntil <= nowMs;
        });
        if (topQuiet) {
          const cKey = getContactKey(topQuiet.number);
          const muteKey = `quiet:${cKey}`;
          const idKey = `daily-quiet-${cKey}-${todayDateEat}`;
          if (!alreadySent.has(idKey)) {
            newlySent.push(idKey);
            const quietLabel = formatDisplayNameOrPhone(topQuiet.name, topQuiet.number);
            void deliverSystemNotification(
              idKey,
              `Check in with ${quietLabel}`,
              quietMessage(topQuiet),
              {
                category: 'reconnect',
                number: topQuiet.number,
                contactKey: cKey,
                muteKey,
                occasionType: 'reconnect',
                occasionKey: `reconnect:${cKey}`,
              },
            );
          }
        }
      }

      if (newlySent.length > 0) {
        const merged = Array.from(new Set([...alreadySent, ...newlySent]));
        dailyAlertCacheRef.current = { key: cacheKey, ids: new Set(merged) };
        await idbSetScoped(uid, dailySuffix, merged);
      }
    };

    void runDailyAlerts();
    return () => {
      effectCancelled = true;
    };
  }, [
    authUser,
    hydratedUid,
    calls,
    contacts,
    calendarPrefs.defaultLang,
    mutedAlertKeys,
    notificationsEnabled,
    reminderPrefs,
    alertTypePrefs,
    isAlertsSnoozedToday,
    deliverSystemNotification,
  ]);

  const runWithResumeLockSuppressed = useCallback(async <T,>(fn: () => Promise<T>): Promise<T> => {
    internalNativeDialogDepthRef.current += 1;
    try {
      return await fn();
    } finally {
      internalNativeDialogDepthRef.current = Math.max(
        0,
        internalNativeDialogDepthRef.current - 1,
      );
      lastInternalDialogClosedAtRef.current = Date.now();
      backgroundedAtRef.current = null;
    }
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<AuthActionResult> => {
    try {
      if (isNativeCapacitor()) {
        if (!hasNativeGoogleAuth()) {
          const msg =
            'Google Sign-In is not enabled in this Android APK yet. Use Email Login or Create Account below.';
          showNotice(msg);
          return { ok: false, error: msg };
        }
        const nativeCred = await runWithResumeLockSuppressed(() => runNativeGoogleSignIn());
        if (!nativeCred.idToken && !nativeCred.accessToken) {
          const msg =
            'Google Sign-In returned no ID token. Confirm google-services.json includes Web OAuth Client (client_type: 3) and try again.';
          showNotice(msg);
          return { ok: false, error: msg };
        }
        const credential = GoogleAuthProvider.credential(
          nativeCred.idToken,
          nativeCred.accessToken,
        );
        const res = await signInWithCredential(auth, credential);
        setIsGuest(false);
        setAuthPromptMode('closed');
        setAuthPromptReason(null);
        showNotice(`Signed in as ${res.user.displayName || res.user.email || 'Google user'}.`);
        return { ok: true };
      }

      const res = await signInWithGooglePopupSync();
      setIsGuest(false);
      setAuthPromptMode('closed');
      setAuthPromptReason(null);
      showNotice(`Signed in as ${res.user.displayName || res.user.email || 'Google user'}.`);
      return { ok: true };
    } catch (error) {
      const code = (error as { code?: string | number })?.code ?? '';
      const rawMsg =
        error instanceof Error
          ? error.message
          : typeof error === 'string'
            ? error
            : String((error as { message?: string })?.message ?? '');
      const lower = `${code} ${rawMsg}`.toLowerCase();

      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        lower.includes('12501') ||
        lower.includes('cancel')
      ) {
        showNotice('Sign-in cancelled.');
        return { ok: false, error: 'Sign-in was cancelled.' };
      }
      if (code === 'auth/popup-blocked') {
        const msg =
          'Your browser blocked the Google sign-in popup (auth/popup-blocked). Allow popups for this site in your browser settings/address bar and tap Continue with Google again.';
        showNotice(msg);
        return { ok: false, error: msg };
      }
      if (code === 'auth/operation-not-supported-in-this-environment') {
        const msg =
          'Google Sign-In is not supported in this browser mode (auth/operation-not-supported-in-this-environment). Open the site in Chrome or Safari, or use Email Login below.';
        showNotice(msg);
        return { ok: false, error: msg };
      }
      if (code === 'auth/unauthorized-domain') {
        const msg =
          'This domain is not authorized for Google Sign-In. Add it in Firebase Auth or sign in with Email below.';
        showNotice(msg);
        return { ok: false, error: msg };
      }
      if (code === 'auth/network-request-failed' || lower.includes('network')) {
        const msg = 'Network error during Google Sign-In. Check your Wi-Fi or mobile data and try again.';
        showNotice(msg);
        return { ok: false, error: msg };
      }
      if (isNativeCapacitor() && (lower.includes('10:') || lower.includes('12500') || lower.includes('developer'))) {
        const msg =
          'Google Sign-In is missing your Android SHA-1 or google-services.json setup in Firebase Console.';
        showNotice(msg);
        return { ok: false, error: msg };
      }
      if (
        lower.includes('invalid idp response') ||
        lower.includes('audience') ||
        (isNativeCapacitor() && code === 'auth/invalid-credential')
      ) {
        const msg =
          `Google Sign-In project mismatch for "${firebaseConfig.projectId}": update android/app/google-services.json + Android SHA-1 in Firebase Console, or use Email Login below.`;
        showNotice(msg);
        return { ok: false, error: msg };
      }
      const detail =
        isNativeCapacitor() && rawMsg
          ? ` (${rawMsg.slice(0, 240)})`
          : code
            ? ` (${String(code)})`
            : '';
      const msg = `Could not complete Google Sign-In${detail}. Please try Email Login below.`;
      showNotice(msg);
      return { ok: false, error: msg };
    }
  }, [runWithResumeLockSuppressed, showNotice]);

  const startTelegramLogin = useCallback(
    async (mode: 'login' | 'link' = 'login'): Promise<TelegramLoginStartResult> => {
      if (isStaticOnlyClient() && !getConfiguredApiBaseUrl()) {
        return {
          ok: false,
          error:
            uiLang === 'am'
              ? 'ይህ APK የCloud Run Server URL አልተገናኘም። ከታች Server URL ያስገቡ ወይም በኢሜይል ይግቡ።'
              : 'No backend server URL is configured in this APK yet. Connect your Cloud Run URL below or use Email Login.',
        };
      }
      try {
        const res = await fetch(resolveApiUrl('/api/auth/telegram/start'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lang: uiLang, mode }),
        });
        const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
        if (!contentType.includes('application/json')) {
          return {
            ok: false,
            error:
              uiLang === 'am'
                ? 'የTelegram መግቢያ አገልግሎት አልተገኘም። ኢንተርኔት ወይም API Server URL ያረጋግጡ።'
                : 'Telegram login server is unreachable. Check your internet connection or API Server URL.',
          };
        }
        const data = (await res.json()) as {
          ok?: boolean;
          nonce?: string;
          pollToken?: string;
          botUsername?: string;
          botFirstName?: string | null;
          deepLinkUrl?: string;
          nativeAppUrl?: string;
          expiresAt?: number;
          error?: string;
        };
        if (!res.ok || !data.ok || !data.nonce || !data.pollToken || !data.deepLinkUrl) {
          return {
            ok: false,
            error:
              data.error ||
              (uiLang === 'am'
                ? 'የTelegram መግቢያ አልተጀመረም።'
                : 'Could not start Telegram sign-in.'),
          };
        }
        return {
          ok: true,
          nonce: data.nonce,
          pollToken: data.pollToken,
          botUsername: data.botUsername,
          botFirstName: data.botFirstName ?? null,
          deepLinkUrl: data.deepLinkUrl,
          nativeAppUrl: data.nativeAppUrl,
          expiresAt: data.expiresAt,
        };
      } catch {
        return {
          ok: false,
          error:
            uiLang === 'am'
              ? 'ኢንተርኔት አልተገኘም። ከTelegram ጋር ለመግባት ግንኙነትዎን ያረጋግጡ።'
              : 'Network error starting Telegram login. Check your internet connection and API Server URL.',
        };
      }
    },
    [uiLang],
  );

  const pollTelegramLogin = useCallback(
    async (nonce: string, pollToken: string): Promise<TelegramLoginPollResult> => {
      try {
        const res = await fetch(
          resolveApiUrl(
            `/api/auth/telegram/status?nonce=${encodeURIComponent(nonce)}&pollToken=${encodeURIComponent(pollToken)}`,
          ),
          { method: 'GET', cache: 'no-store' },
        );
        const data = (await res.json().catch(() => ({}))) as TelegramLoginPollResult;
        if (res.status === 410) {
          return { status: 'expired', error: data.error || 'Challenge expired.' };
        }
        if (!res.ok) {
          return { status: 'error', error: data.error || 'Could not verify Telegram status.' };
        }
        return {
          status: data.status ?? 'pending',
          user: data.user,
          sessionToken: data.sessionToken,
          error: data.error,
        };
      } catch {
        return { status: 'error', error: 'Network error polling Telegram login.' };
      }
    },
    [],
  );

  const completeTelegramSignIn = useCallback(
    async (
      tgUser: TelegramAuthUser,
      sessionToken?: string | null,
    ): Promise<AuthActionResult> => {
      if (!tgUser || typeof tgUser.telegramId !== 'number' || !tgUser.uid) {
        return { ok: false, error: 'Invalid Telegram account payload.' };
      }

      // If already signed into Firebase, simply link Telegram metadata to that workspace.
      const liveFirebaseUser = auth.currentUser;
      if (liveFirebaseUser && liveFirebaseUser.emailVerified) {
        const linkedMeta: LinkedTelegramMeta = {
          telegramId: tgUser.telegramId,
          username: tgUser.username ?? null,
          displayName: tgUser.displayName,
          linkedAt: tgUser.verifiedAt || Date.now(),
        };
        setLinkedTelegramState(linkedMeta);
        await idbSetScoped(liveFirebaseUser.uid, 'linkedTelegram', linkedMeta);
        setAuthPromptMode('closed');
        setAuthPromptReason(null);
        showNotice(
          uiLang === 'am'
            ? `Telegram ተገናኝቷል (${tgUser.username ? '@' + tgUser.username : tgUser.displayName})።`
            : `Telegram linked (${tgUser.username ? '@' + tgUser.username : tgUser.displayName}).`,
          'success',
        );
        return { ok: true };
      }

      const tgUid = tgUser.uid;
      skipInitialLockOnFreshSignInRef.current = true;
      setIsGuest(false);
      setAuthPromptMode('closed');
      setAuthPromptReason(null);
      clearLegacyUnscopedKeys();
      writeSessionHintStorage(true);

      const sessionMeta: CachedSessionMeta = {
        uid: tgUid,
        displayName: tgUser.displayName || 'Telegram User',
        email: null,
        photoURL: null,
        emailVerified: true,
        providerId: 'telegram',
        telegramId: tgUser.telegramId,
        telegramUsername: tgUser.username ?? null,
        telegramSessionToken: sessionToken ?? null,
      };
      setCachedSession(sessionMeta);
      preHydratedRef.current = null;
      hydratedUidRef.current = null;
      setHydratedUid(null);
      isAdminRef.current = false;
      setIsAdmin(false);

      const bioPromise = hasNativeBiometricPlugin()
        ? Promise.race([
            getNativeBiometricStatus(tgUid),
            new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 600)),
          ])
        : Promise.resolve(null);
      const [{ snapshot: scoped }, bioStatus] = await Promise.all([
        readScopedUserStateAsync(tgUid),
        bioPromise,
      ]);

      const seededProfileName = scoped.profileName.trim() || tgUser.displayName || 'Telegram User';
      if (!scoped.profileName.trim()) {
        void idbSetScoped(tgUid, 'profile', seededProfileName);
      }

      applySnapshotToState({
        ...scoped,
        profileName: seededProfileName,
      });
      if (bioStatus) {
        biometricStatusRef.current = bioStatus;
        setBiometricStatus(bioStatus);
      }
      skipInitialLockOnFreshSignInRef.current = false;
      lastActivityAtRef.current = Date.now();
      backgroundedAtRef.current = null;
      setIsLocked(false);

      const storedLockout = readPinLockoutState(userStorageKey(tgUid, 'pinLockout'));
      setPinLockoutUntil(storedLockout.lockUntil > Date.now() ? storedLockout.lockUntil : 0);
      localProfileUpdatedAtRef.current = scoped.profileUpdatedAt;
      accountMetaRef.current = {
        phone: scoped.userPhoneExplicitlySet ? scoped.userPhone : null,
        bio: scoped.userBio?.trim() || null,
        photoURL: scoped.userPhotoUrl ?? null,
        photoExplicitlySet: scoped.userPhotoExplicitlySet,
        termsAccepted: null,
        termsAcceptedAt: null,
      };
      setUserPhone(scoped.userPhoneExplicitlySet ? scoped.userPhone : null);
      setUserPhotoUrlState(scoped.userPhotoUrl ?? null);
      setUserBioState(scoped.userBio || '');

      hydratedUidRef.current = tgUid;
      setHydratedUid(tgUid);
      setAuthUser(null);
      setAuthLoading(false);
      setSyncStatus('offline');

      const handle = tgUser.username ? `@${tgUser.username}` : tgUser.displayName;
      showNotice(
        uiLang === 'am'
          ? `በTelegram ተገብቷል (${handle})። ለCloud Sync በSettings ውስጥ Google ያገናኙ።`
          : `Signed in with Telegram (${handle}). Connect Google anytime for Cloud Sync.`,
        'success',
      );
      return { ok: true };
    },
    [applySnapshotToState, setCachedSession, showNotice, uiLang],
  );

  const connectGoogleFromTelegram = useCallback(async (): Promise<AuthActionResult> => {
    const cached = cachedSessionRef.current;
    if (!auth.currentUser && cached?.providerId === 'telegram' && cached.uid) {
      pendingTelegramMergeRef.current = {
        fromUid: cached.uid,
        telegram: {
          telegramId: cached.telegramId ?? 0,
          username: cached.telegramUsername ?? null,
          displayName: cached.displayName || stateRef.current.profileName || 'Telegram User',
          linkedAt: Date.now(),
        },
      };
    }
    const res = await signInWithGoogle();
    if (!res.ok) {
      pendingTelegramMergeRef.current = null;
    }
    return res;
  }, [signInWithGoogle]);

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      const cleanEmail = email.trim();
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: 'Enter a valid email address.' };
      }
      if (!password) {
        return { ok: false, error: 'Enter your password.' };
      }
      try {
        const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
        lastPasswordCredRef.current = { uid: cred.user.uid, email: cleanEmail, password };
        setIsGuest(false);
        setAuthPromptMode('closed');
        setAuthPromptReason(null);
        if (cred.user.emailVerified) {
          showNotice(`Signed in as ${cred.user.email || 'user'}.`);
        } else {
          showNotice('Verify your email address to unlock your cloud workspace.');
        }
        return { ok: true };
      } catch (error) {
        const msg = mapFirebaseAuthError(error, 'Could not sign in with email and password.');
        showNotice(msg);
        return { ok: false, error: msg };
      }
    },
    [showNotice],
  );

  const createAccountWithEmail = useCallback(
    async (input: CreateAccountInput): Promise<AuthActionResult> => {
      const cleanEmail = input.email.trim();
      const cleanPhone = input.phone.trim();

      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: 'Enter a valid email address.' };
      }
      if (cleanPhone.replace(/\D/g, '').length < 7) {
        return { ok: false, error: 'Enter a valid phone number.' };
      }
      if (input.password.length < 6) {
        return { ok: false, error: 'Password must be at least 6 characters.' };
      }
      if (input.password !== input.confirmPassword) {
        return { ok: false, error: 'Password and confirm password do not match.' };
      }
      if (!input.agreedToTerms) {
        return {
          ok: false,
          error: 'Please agree to the privacy terms before creating an account.',
        };
      }

      try {
        // Exit any Guest sample preview immediately so newly created accounts start completely fresh
        setIsGuest(false);
        applySnapshotToState(createEmptySnapshot());

        const cred = await createUserWithEmailAndPassword(auth, cleanEmail, input.password);
        await idbClearUser(cred.user.uid);
        clearLegacyUserLocalStorage(cred.user.uid);

        const pending: PendingRegistration = {
          phone: clampStr(cleanPhone, 40),
          termsAccepted: true,
          termsAcceptedAt: Date.now(),
        };
        await idbSetScoped(cred.user.uid, 'pendingRegistration', pending);
        try {
          await sendEmailVerification(cred.user);
          showNotice('Account created! Verification email sent.');
        } catch {
          showNotice('Account created! Tap Resend email if you did not receive verification.');
        }
        return { ok: true };
      } catch (error) {
        const msg = mapFirebaseAuthError(error, 'Could not create your account right now.');
        showNotice(msg);
        return { ok: false, error: msg };
      }
    },
    [applySnapshotToState, showNotice],
  );

  const resendVerificationEmail = useCallback(async (): Promise<AuthActionResult> => {
    const current = auth.currentUser;
    if (!current) {
      return { ok: false, error: 'No pending account found.' };
    }
    try {
      await sendEmailVerification(current);
      showNotice(`Verification email resent to ${current.email ?? 'your inbox'}.`);
      return { ok: true };
    } catch (error) {
      const msg = mapFirebaseAuthError(error, 'Could not resend verification email right now.');
      showNotice(msg);
      return { ok: false, error: msg };
    }
  }, [showNotice]);

  const checkEmailVerification = useCallback(async (): Promise<boolean> => {
    const current = auth.currentUser;
    if (!current) return false;
    try {
      await current.reload();
      if (current.emailVerified) {
        await current.getIdToken(true);
        setVerifyRefreshKey((k) => k + 1);
        showNotice('Email verified! Opening your private workspace...');
        return true;
      }
      showNotice('Not verified yet. Open the verification link in your email inbox.');
      return false;
    } catch {
      showNotice('Could not check verification status right now.');
      return false;
    }
  }, [showNotice]);

  const sendPasswordReset = useCallback(
    async (email: string): Promise<AuthActionResult> => {
      const cleanEmail = email.trim();
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: 'Enter your account email first to send a reset link.' };
      }
      try {
        await sendPasswordResetEmail(auth, cleanEmail);
        showNotice(`Password reset link sent to ${cleanEmail}.`);
        return { ok: true };
      } catch (error) {
        const msg = mapFirebaseAuthError(error, 'Could not send password reset email.');
        showNotice(msg);
        return { ok: false, error: msg };
      }
    },
    [showNotice],
  );

  const signOutAccount = useCallback(async () => {
    try {
      const keepSilentGoogle =
        Boolean(biometricStatusRef.current?.hasSavedLogin) &&
        biometricStatusRef.current?.savedProvider === 'google';
      lastPasswordCredRef.current = null;
      resetCloudCallSession();
      setCallLogCloudSyncProgress(null);
      if (isNativeCapacitor()) await updateBackgroundAlerts(null).catch(console.error);
      preHydratedRef.current = null;
      writeSessionHintStorage(false);
      setCachedSession(null);
      hydratedUidRef.current = null;
      setHydratedUid(null);
      workspaceReadyRef.current = null;
      setIsAdmin(false);
      setIsLocked(false);
      setPinLockoutUntil(0);
      backgroundedAtRef.current = null;
      accountMetaRef.current = {
        phone: null,
        bio: null,
        photoURL: null,
        photoExplicitlySet: false,
        termsAccepted: null,
        termsAcceptedAt: null,
      };
      localProfileUpdatedAtRef.current = 0;
      setUserPhone(null);
      setUserPhotoUrlState(null);
      setUserBioState('');
      setIsGuest(false);
      setAuthPromptMode('closed');
      setAuthPromptReason(null);
      if (auth.currentUser) {
        await signOut(auth);
      } else {
        setAuthUser(null);
      }
      if (!keepSilentGoogle) {
        await runNativeSignOut();
      }
      if (hasNativeBiometricPlugin()) {
        const nextBio = await getNativeBiometricStatus(null);
        biometricStatusRef.current = nextBio;
        setBiometricStatus(nextBio);
      }
      dailyAlertCacheRef.current = null;
      clearLegacyUnscopedKeys();
      applySnapshotToState(createEmptySnapshot());
      setLastSyncedAt(null);
      setSyncStatus('signed-out');
      showNotice('Signed out. Your local data stays saved on this device for when you sign back in.');
    } catch {
      showNotice('Could not sign out right now.');
    }
  }, [applySnapshotToState, resetCloudCallSession, setCachedSession, showNotice]);

  const deleteAllLocalData = useCallback(async () => {
    const uid = requireLocalAccountUid();
    if (!uid) return;
    try {
      await clearUserScopedStorage(uid);
      resetCloudCallSession();
      dailyAlertCacheRef.current = null;
      setSessionNewCallIdsList([]);
      setPinLockoutUntil(0);
      applySnapshotToState(createEmptySnapshot());
      showNotice('All local data on this device has been deleted.', 'warning');
    } catch {
      showNotice('Could not delete local data right now.', 'warning');
    }
  }, [applySnapshotToState, requireLocalAccountUid, resetCloudCallSession, showNotice]);

  const syncNow = useCallback(
    async (options?: { silent?: boolean }): Promise<boolean> => {
      const user = requireSignedInUser();
      if (!user) return false;
      const silent = Boolean(options?.silent);
      let synced = false;
      try {
        synced = await persistWorkspaceToCloud(user, undefined, { silentOnPermissionDenied: true });
      } catch {
        synced = false;
      }
      let registrySynced = false;
      try {
        await syncUserRegistry(
          user,
          stateRef.current.profileName || user.displayName || '',
          accountMetaRef.current.phone,
          accountMetaRef.current.photoURL,
          accountMetaRef.current.bio,
        );
        registrySynced = true;
      } catch {
        registrySynced = false;
      }
      if (!synced && !registrySynced) {
        setSyncStatus('offline');
        if (!silent) {
          showNotice('You are offline. Settings remain saved locally on this device.', 'warning');
        }
        return false;
      }
      setSyncStatus('synced');
      if (!silent) {
        showNotice(
          stateRef.current.callLogSyncEnabled
            ? 'Account & call log cloud sync up to date.'
            : 'Account settings synced. Calls & contacts stay local on this device.',
          'success',
        );
      }
      return true;
    },
    [persistWorkspaceToCloud, requireSignedInUser, showNotice, syncUserRegistry],
  );

  const mapRegisteredUserDoc = useCallback((id: string, raw: Record<string, unknown>): RegisteredUserRecord => {
    const toMs = (val: unknown): number => {
      if (val instanceof Timestamp) return val.toMillis();
      if (val && typeof (val as { toMillis?: () => number }).toMillis === 'function') {
        return (val as { toMillis: () => number }).toMillis();
      }
      return typeof val === 'number' ? val : Date.now();
    };
    return {
      uid: String(raw.uid || id),
      displayName: typeof raw.displayName === 'string' ? raw.displayName : '',
      email: typeof raw.email === 'string' ? raw.email : '',
      phone: typeof raw.phone === 'string' ? raw.phone : null,
      authProvider:
        raw.authProvider === 'google' || raw.authProvider === 'password'
          ? (raw.authProvider as AuthProviderType)
          : null,
      photoURL: typeof raw.photoURL === 'string' ? raw.photoURL : null,
      registeredAtMs: toMs(raw.registeredAt),
      lastActiveAtMs: toMs(raw.lastActiveAt),
      todayActiveSeconds:
        typeof raw.todayActiveSeconds === 'number' && Number.isFinite(raw.todayActiveSeconds)
          ? Math.max(0, Math.round(raw.todayActiveSeconds))
          : 0,
      totalActiveSeconds:
        typeof raw.totalActiveSeconds === 'number' && Number.isFinite(raw.totalActiveSeconds)
          ? Math.max(0, Math.round(raw.totalActiveSeconds))
          : 0,
      activeDateEat: typeof raw.activeDateEat === 'string' ? raw.activeDateEat : null,
      appVersion: typeof raw.appVersion === 'string' ? raw.appVersion : null,
      platform: raw.platform === 'android' || raw.platform === 'web' ? raw.platform : null,
    };
  }, []);

  const fetchRegisteredUsers = useCallback(async (): Promise<RegisteredUserRecord[]> => {
    const user = auth.currentUser;
    if (!user || !user.emailVerified || !isAdminRef.current) {
      return [];
    }
    const path = 'userRegistry';
    try {
      const snap = await getDocsFromServer(collection(db, 'userRegistry')).catch(() =>
        getDocs(collection(db, 'userRegistry')),
      );
      return snap.docs
        .map((d) => mapRegisteredUserDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.lastActiveAtMs - a.lastActiveAtMs || b.registeredAtMs - a.registeredAtMs);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        throw new Error('Offline — connect to the internet to load registered users.');
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }, [mapRegisteredUserDoc]);

  const subscribeRegisteredUsers = useCallback(
    (onUsers: (users: RegisteredUserRecord[]) => void, onError?: (err: unknown) => void) => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        return () => {};
      }
      return onSnapshot(
        collection(db, 'userRegistry'),
        (snap) => {
          const mapped = snap.docs
            .map((d) => mapRegisteredUserDoc(d.id, d.data() as Record<string, unknown>))
            .sort((a, b) => b.lastActiveAtMs - a.lastActiveAtMs || b.registeredAtMs - a.registeredAtMs);
          onUsers(mapped);
        },
        (error) => {
          if (isFirestoreOfflineError(error)) return;
          onError?.(error);
        },
      );
    },
    [mapRegisteredUserDoc],
  );

  const mapDailyActiveDoc = useCallback((id: string, raw: Record<string, unknown>): DailyActiveRecord => {
    const toMs = (val: unknown): number => {
      if (val instanceof Timestamp) return val.toMillis();
      if (val && typeof (val as { toMillis?: () => number }).toMillis === 'function') {
        return (val as { toMillis: () => number }).toMillis();
      }
      return typeof val === 'number' ? val : 0;
    };
    return {
      id,
      uid: typeof raw.uid === 'string' ? raw.uid : '',
      date: typeof raw.date === 'string' ? raw.date : '',
      openedAtMs: toMs(raw.openedAt),
    };
  }, []);

  const fetchDailyActiveRecords = useCallback(async (): Promise<DailyActiveRecord[]> => {
    const user = auth.currentUser;
    if (!user || !user.emailVerified || !isAdminRef.current) {
      return [];
    }
    const path = 'dailyActive';
    try {
      const snap = await getDocsFromServer(collection(db, 'dailyActive')).catch(() =>
        getDocs(collection(db, 'dailyActive')),
      );
      return snap.docs
        .map((d) => mapDailyActiveDoc(d.id, d.data() as Record<string, unknown>))
        .filter((item) => Boolean(item.uid) && /^\d{4}-\d{2}-\d{2}$/.test(item.date))
        .sort((a, b) => b.date.localeCompare(a.date) || b.openedAtMs - a.openedAtMs);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        throw new Error('Offline — connect to the internet to load daily active stats.');
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }, [mapDailyActiveDoc]);

  const subscribeDailyActiveRecords = useCallback(
    (onRecords: (records: DailyActiveRecord[]) => void, onError?: (err: unknown) => void) => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        return () => {};
      }
      return onSnapshot(
        collection(db, 'dailyActive'),
        (snap) => {
          const mapped = snap.docs
            .map((d) => mapDailyActiveDoc(d.id, d.data() as Record<string, unknown>))
            .filter((item) => Boolean(item.uid) && /^\d{4}-\d{2}-\d{2}$/.test(item.date))
            .sort((a, b) => b.date.localeCompare(a.date) || b.openedAtMs - a.openedAtMs);
          onRecords(mapped);
        },
        (error) => {
          if (isFirestoreOfflineError(error)) return;
          onError?.(error);
        },
      );
    },
    [mapDailyActiveDoc],
  );

  const [activeBroadcasts, setActiveBroadcasts] = useState<BroadcastMessage[]>([]);
  const activeBroadcastsRef = useRef<BroadcastMessage[]>([]);
  activeBroadcastsRef.current = activeBroadcasts;
  const [dismissedBroadcastIds, setDismissedBroadcastIds] = useState<string[]>([]);
  const dismissedBroadcastIdsRef = useRef<string[]>([]);
  dismissedBroadcastIdsRef.current = dismissedBroadcastIds;

  const pushPopNotification = useCallback(
    (item: Omit<InAppNotificationPop, 'createdAtMs'>) => {
      const entry: InAppNotificationPop = {
        ...item,
        createdAtMs: Date.now(),
      };
      setPopNotifications((prev) => {
        if (entry.id.startsWith('admin-toast-lab-')) {
          const withoutPriorLab = prev.filter((p) => !p.id.startsWith('admin-toast-lab-'));
          return [entry, ...withoutPriorLab.slice(-4)];
        }
        const filtered = prev.filter((p) => p.id !== entry.id);
        return [...filtered.slice(-4), entry];
      });
    },
    [],
  );

  pushPopNotificationRef.current = pushPopNotification;

  const dismissPopNotification = useCallback((id: string) => {
    setPopNotifications((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // Sync Android native morning yesterday-call summary alarm settings
  useEffect(() => {
    if (!isNativeCapacitor() || !hasNativeNotificationsPlugin()) return;
    if (authLoading || !hydratedUid || isGuest || hydratedUid !== getActiveVerifiedUid()) return;

    const enabled = !isGuest && notificationsEnabled && alertTypePrefs.morningSummary !== false;
    const hour = clampMorningSummaryHour(alertTypePrefs.morningSummaryHour);
    void updateNativeMorningSummarySettings({
      enabled,
      hour,
      sim1RatePerMin: tariffs.sim1RatePerMin,
      sim2RatePerMin: tariffs.sim2RatePerMin,
      billingMode: tariffs.billingMode,
      lang: calendarPrefs.defaultLang,
    });
  }, [
    hydratedUid, authUser, authLoading, isGuest, getActiveVerifiedUid,
    notificationsEnabled,
    alertTypePrefs.morningSummary,
    alertTypePrefs.morningSummaryHour,
    tariffs.sim1RatePerMin,
    tariffs.sim2RatePerMin,
    tariffs.billingMode,
    calendarPrefs.defaultLang,
  ]);

  // Android keeps one daily alarm and recomputes the next local wake-up on boot.
  useEffect(() => {
    if (!nativeAlerts || authLoading) return;
    if (!hydratedUid || (!isGuest && hydratedUid !== getActiveVerifiedUid())) return;
    if (!notificationsEnabled || isGuest) {
      void updateBackgroundAlerts(null).catch(console.error);
      return;
    }
    const muted = new Set(mutedAlertKeys);
    const now = new Date();
    const lang = calendarPrefs.defaultLang;
    const events: BackgroundAlertPlan['events'] = [];
    if (alertTypePrefs.birthdays) {
      for (const evt of getUpcomingContactEvents(contacts, calls, 366, now)) {
        const muteKey = `bday:${evt.contactKey}`;
        if (muted.has(muteKey) || muted.has(`contact:${evt.contactKey}`)) continue;
        const date = new Date(now);
        date.setDate(date.getDate() + evt.daysUntil);
        events.push({
          date: toLocalYmd(date), title: `${evt.title} today: ${evt.name}`,
          body: `Send a wish or call ${evt.name} today.`, category: 'birthday',
          number: evt.number, contactKey: evt.contactKey, eventId: evt.id, muteKey,
          wishText: buildBirthdayWish(evt.name, evt.title, evt.tag, lang),
          occasionType: 'birthday', occasionKey: evt.id,
        });
      }
    }
    if (alertTypePrefs.holidays) {
      for (const h of getHolidaysInGregorianYearOrUpcoming(now, 365, lang)) {
        const muteKey = `holiday:${h.key}`;
        if (muted.has(muteKey)) continue;
        const { year, month, day } = h.gregorian;
        const greeting = buildHolidayUserGreeting(h, profileName || authUser?.displayName || '', lang);
        events.push({
          date: toLocalYmd(new Date(year, month - 1, day)), title: greeting.title,
          body: greeting.body, category: 'holiday', eventId: h.key, muteKey,
          wishText: buildHolidayWish(h.name, 'friend', undefined, lang),
          occasionType: 'holiday', occasionKey: h.key,
        });
      }
    }
    const longGap = alertTypePrefs.longGapCalls !== false;
    const quiet = alertTypePrefs.quietContacts;
    void updateBackgroundAlerts({
      owner: hydratedUid, events, muted: mutedAlertKeys, scheduled: alertTypePrefs.scheduledCalls,
      hour: clampMorningSummaryHour(alertTypePrefs.morningSummaryHour),
      holidayHour: DEFAULT_HOLIDAY_NOTIFICATION_HOUR, snoozedDate: alertSnoozedDate,
      longGapDays: longGap ? Math.max(7, Math.min(180, alertTypePrefs.longGapDays ?? 30)) : 0,
      people: quiet || longGap ? backgroundContacts(calls, muted, snoozedQuietUntil,
        quiet ? reminderPrefs.quietContactDays : null, longGap) : [],
    }).catch(() => showNotice('Android could not save background alerts.', 'warning'));
  }, [nativeAlerts, authLoading, authUser, isGuest, getActiveVerifiedUid, hydratedUid, todayEat, notificationsEnabled,
    contacts, calls, calendarPrefs.defaultLang, alertTypePrefs, reminderPrefs.quietContactDays,
    alertSnoozedDate, mutedAlertKeys, snoozedQuietUntil, profileName, showNotice]);

  // Pre-schedule upcoming Ethiopian holiday greetings (next 90 days) on Android AlarmManager
  useEffect(() => {
    if (!isNativeCapacitor() || !hasNativeNotificationsPlugin()) return;
    if (!hydratedUid) return;

    let cancelled = false;
    if (nativeAlerts) return;
    const syncNativeHolidayAlarms = async () => {
      const sigMap = nativeHolidaySigRef.current;
      const activeIds = new Set<string>();
      const now = new Date();
      const nowMs = now.getTime();
      const mutedSet = new Set(mutedAlertKeys);
      const userName = profileName || authUser?.displayName || '';
      const holidayHour = DEFAULT_HOLIDAY_NOTIFICATION_HOUR;

      if (notificationsEnabled && alertTypePrefs.holidays) {
        const upcomingHolidays = getHolidaysInGregorianYearOrUpcoming(
          now,
          90,
          calendarPrefs.defaultLang,
        );
        for (const holiday of upcomingHolidays) {
          const muteKey = `holiday:${holiday.key}`;
          if (mutedSet.has(muteKey)) continue;
          const triggerAtMs = computeHolidayMorningTriggerMs(holiday.gregorian, holidayHour);
          if (triggerAtMs <= nowMs + 5_000) continue;

          const dateYmd = toLocalYmd(
            new Date(holiday.gregorian.year, holiday.gregorian.month - 1, holiday.gregorian.day),
          );
          const idKey = `daily-holiday-${holiday.key}-${dateYmd}`;
          activeIds.add(idKey);

          const greeting = buildHolidayUserGreeting(holiday, userName, calendarPrefs.defaultLang);
          const sig = `${triggerAtMs}|${greeting.title}|${greeting.body}`;
          if (sigMap.get(idKey) === sig) continue;

          const scheduled = await scheduleNativeNotification(
            idKey,
            greeting.title,
            greeting.body,
            triggerAtMs,
            {
              category: 'holiday',
              eventId: holiday.key,
              muteKey,
              wishText: buildHolidayWish(
                holiday.name,
                'friend',
                undefined,
                calendarPrefs.defaultLang,
              ),
              occasionType: 'holiday',
              occasionKey: holiday.key,
            },
          );
          if (cancelled) return;
          if (scheduled) {
            sigMap.set(idKey, sig);
          }
        }
      }

      for (const idKey of Array.from(sigMap.keys())) {
        if (!activeIds.has(idKey)) {
          await cancelNativeNotification(idKey);
          sigMap.delete(idKey);
        }
      }
    };

    void syncNativeHolidayAlarms();
    return () => {
      cancelled = true;
    };
  }, [
    hydratedUid,
    notificationsEnabled,
    alertTypePrefs.holidays,
    calendarPrefs.defaultLang,
    mutedAlertKeys,
    profileName,
    authUser?.displayName,
  ]);

  // Personalized Ethiopian Holiday 7:00 AM notification + Morning yesterday call summary (Web & Android in-app)
  useEffect(() => {
    if (nativeAlerts) return;
    const scopeUid =
      authUser?.emailVerified && hydratedUid === authUser.uid
        ? authUser.uid
        : isGuest && hydratedUid === 'guest'
          ? 'guest'
          : null;
    if (!scopeUid) return;
    if (!notificationsEnabled || isWithinQuietHours(reminderPrefs) || isAlertsSnoozedToday) return;

    let effectCancelled = false;
    let holidayTimerId: number | null = null;
    let morningTimerId: number | null = null;
    const now = new Date();
    const todayDateEat = toEatDateString(now.getTime());
    const todayLocal = toLocalYmd(now);
    const dailySuffix = `dailyAlerts.${todayDateEat}`;
    const cacheKey = `${scopeUid}:${todayDateEat}`;

    const markIdsDelivered = async (existing: Set<string>, newlyAdded: string[]) => {
      if (newlyAdded.length === 0) return;
      const merged = Array.from(new Set([...existing, ...newlyAdded]));
      dailyAlertCacheRef.current = { key: cacheKey, ids: new Set(merged) };
      if (scopeUid === 'guest') {
        try {
          localStorage.setItem(`guest.${dailySuffix}`, JSON.stringify(merged));
        } catch {
          // ignore storage errors
        }
      } else {
        await idbSetScoped(scopeUid, dailySuffix, merged);
      }
    };

    const runHolidayAndMorningDigest = async () => {
      let stored: string[] = [];
      if (scopeUid === 'guest') {
        try {
          const raw = localStorage.getItem(`guest.${dailySuffix}`);
          const parsed = raw ? JSON.parse(raw) : [];
          stored = Array.isArray(parsed) ? parsed : [];
        } catch {
          stored = [];
        }
      } else {
        stored = await getScopedWithLegacyMigration<string[]>(scopeUid, dailySuffix, []);
      }
      if (effectCancelled || hydratedUidRef.current !== scopeUid) return;

      const cachedSet =
        dailyAlertCacheRef.current?.key === cacheKey ? dailyAlertCacheRef.current.ids : null;
      const alreadySent = new Set<string>([
        ...(Array.isArray(stored) ? stored : []),
        ...(cachedSet ? Array.from(cachedSet) : []),
        ...Array.from(nativeDailyDeliveredRef.current),
      ]);
      const mutedSet = new Set(mutedAlertKeys);
      const userName = profileName || authUser?.displayName || '';

      // 1. Ethiopian Holiday 7:00 AM System Notification (same delivery model as Yesterday's Call Summary)
      if (alertTypePrefs.holidays) {
        const todaysHoliday = getHolidaysInGregorianYearOrUpcoming(
          now,
          0,
          calendarPrefs.defaultLang,
        ).find((h) => h.isToday);
        if (todaysHoliday) {
          const muteKey = `holiday:${todaysHoliday.key}`;
          const eatIdKey = `daily-holiday-${todaysHoliday.key}-${todayDateEat}`;
          const localIdKey = `daily-holiday-${todaysHoliday.key}-${todayLocal}`;
          if (!mutedSet.has(muteKey) && !alreadySent.has(eatIdKey) && !alreadySent.has(localIdKey)) {
            const holidayTargetMs = new Date(
              now.getFullYear(),
              now.getMonth(),
              now.getDate(),
              DEFAULT_HOLIDAY_NOTIFICATION_HOUR,
              0,
              0,
              0,
            ).getTime();

            const triggerHolidayGreeting = async () => {
              if (effectCancelled || hydratedUidRef.current !== scopeUid) return;
              if (
                alreadySent.has(eatIdKey) ||
                alreadySent.has(localIdKey) ||
                nativeDailyDeliveredRef.current.has(eatIdKey) ||
                nativeDailyDeliveredRef.current.has(localIdKey)
              ) {
                return;
              }
              if (isWithinQuietHours(stateRef.current.reminderPrefs)) return;

              const greeting = buildHolidayUserGreeting(
                todaysHoliday,
                userName,
                calendarPrefs.defaultLang,
              );
              alreadySent.add(eatIdKey);
              alreadySent.add(localIdKey);
              nativeDailyDeliveredRef.current.add(eatIdKey);
              nativeDailyDeliveredRef.current.add(localIdKey);

              // Deliver Holiday Greeting as a real system notification (same pattern as Morning Summary)
              const deliveredSystem = await deliverSystemNotification(
                localIdKey,
                greeting.title,
                greeting.body,
                {
                  category: 'holiday',
                  eventId: todaysHoliday.key,
                  muteKey,
                  wishText: buildHolidayWish(
                    todaysHoliday.name,
                    'friend',
                    undefined,
                    calendarPrefs.defaultLang,
                  ),
                  occasionType: 'holiday',
                  occasionKey: todaysHoliday.key,
                },
              );

              // Only show the in-app pop card as a fallback when system notifications are unavailable or denied
              if (!deliveredSystem) {
                pushPopNotification({
                  id: localIdKey,
                  kind: 'holiday',
                  title: greeting.title,
                  body: greeting.body,
                  badgeLabel: greeting.badgeLabel,
                  actionLabel: greeting.actionLabel,
                  holidayKey: todaysHoliday.key,
                });
              }

              await markIdsDelivered(alreadySent, [eatIdKey, localIdKey]);
            };

            const remainingHolidayMs = holidayTargetMs - Date.now();
            if (remainingHolidayMs <= 0) {
              await triggerHolidayGreeting();
            } else {
              holidayTimerId = window.setTimeout(() => {
                void triggerHolidayGreeting();
              }, remainingHolidayMs);
            }
          }
        }
      }

      // 2. Morning Yesterday Call Summary System Notification (default 8:00 AM, skips 0-call days)
      if (alertTypePrefs.morningSummary !== false) {
        const summaryIdKey = `morning-summary-${todayLocal}`;
        if (!alreadySent.has(summaryIdKey)) {
          const targetHour = clampMorningSummaryHour(alertTypePrefs.morningSummaryHour);
          const targetMs = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate(),
            targetHour,
            0,
            0,
            0,
          ).getTime();

          const triggerMorningSummary = async () => {
            if (effectCancelled || hydratedUidRef.current !== scopeUid) return;
            if (alreadySent.has(summaryIdKey) || nativeDailyDeliveredRef.current.has(summaryIdKey)) {
              return;
            }
            if (isWithinQuietHours(stateRef.current.reminderPrefs)) return;

            const summary = buildYesterdayCallSummary(
              stateRef.current.calls,
              stateRef.current.tariffs,
              calendarPrefs.defaultLang,
              new Date(),
            );
            if (!summary) return;

            alreadySent.add(summaryIdKey);
            nativeDailyDeliveredRef.current.add(summaryIdKey);

            // Deliver Yesterday's Call Summary as a real system notification (Android notification shade / web Notification)
            const deliveredSystem = await deliverSystemNotification(
              summaryIdKey,
              summary.title,
              summary.body,
              {
                category: 'summary',
              },
            );

            // Only show the in-app pop card as a fallback when system notifications are unavailable or denied
            if (!deliveredSystem) {
              pushPopNotification({
                id: summaryIdKey,
                kind: 'morning-summary',
                title: summary.title,
                body: summary.body,
                badgeLabel: summary.badgeLabel,
                actionLabel: summary.actionLabel,
              });
            }

            await markIdsDelivered(alreadySent, [summaryIdKey]);
          };

          const remainingMs = targetMs - Date.now();
          if (remainingMs <= 0) {
            await triggerMorningSummary();
          } else {
            morningTimerId = window.setTimeout(() => {
              void triggerMorningSummary();
            }, remainingMs);
          }
        }
      }
    };

    void runHolidayAndMorningDigest();
    return () => {
      effectCancelled = true;
      if (holidayTimerId !== null) {
        window.clearTimeout(holidayTimerId);
      }
      if (morningTimerId !== null) {
        window.clearTimeout(morningTimerId);
      }
    };
  }, [
    authUser,
    isGuest,
    hydratedUid,
    calls.length,
    tariffs,
    profileName,
    calendarPrefs.defaultLang,
    mutedAlertKeys,
    notificationsEnabled,
    reminderPrefs,
    alertTypePrefs.holidays,
    alertTypePrefs.morningSummary,
    alertTypePrefs.morningSummaryHour,
    isAlertsSnoozedToday,
    deliverSystemNotification,
    pushPopNotification,
  ]);

  useEffect(() => {
    const scopeKey = `${DISMISSED_BROADCASTS_PREFIX}${authUser?.uid ?? 'guest'}`;
    try {
      const raw = localStorage.getItem(scopeKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setDismissedBroadcastIds(
            parsed.filter((item): item is string => typeof item === 'string'),
          );
          return;
        }
      }
    } catch {
      // ignore
    }
    setDismissedBroadcastIds([]);
  }, [authUser?.uid]);

  const dismissBroadcast = useCallback(
    (id: string) => {
      if (!id) return;
      const scopeKey = `${DISMISSED_BROADCASTS_PREFIX}${authUser?.uid ?? 'guest'}`;
      setDismissedBroadcastIds((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id].slice(-100);
        try {
          localStorage.setItem(scopeKey, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      dismissPopNotification(`bcast-pop-${id}`);
    },
    [authUser?.uid, dismissPopNotification],
  );

  const parseBroadcastDoc = useCallback((docId: string, raw: Record<string, unknown>): BroadcastMessage => {
    const toMs = (val: unknown): number => {
      if (val instanceof Timestamp) return val.toMillis();
      if (val && typeof (val as { toMillis?: () => number }).toMillis === 'function') {
        return (val as { toMillis: () => number }).toMillis();
      }
      return typeof val === 'number' ? val : Date.now();
    };
    const kind: BroadcastKind =
      raw.kind === 'update' ||
      raw.kind === 'announcement' ||
      raw.kind === 'tip' ||
      raw.kind === 'urgent'
        ? raw.kind
        : 'announcement';
    const displayMode: BroadcastDisplayMode =
      raw.displayMode === 'popup' ||
      raw.displayMode === 'ticker' ||
      raw.displayMode === 'ribbon'
        ? raw.displayMode
        : 'banner';
    const audience: BroadcastAudience =
      raw.audience === 'android' || raw.audience === 'web' ? raw.audience : 'all';
    return {
      id: typeof raw.id === 'string' && raw.id ? raw.id : docId,
      title: typeof raw.title === 'string' ? raw.title : '',
      message: typeof raw.message === 'string' ? raw.message : '',
      kind,
      displayMode,
      audience,
      actionLabel: typeof raw.actionLabel === 'string' ? raw.actionLabel : null,
      actionUrl: typeof raw.actionUrl === 'string' ? raw.actionUrl : null,
      active: Boolean(raw.active),
      createdBy: typeof raw.createdBy === 'string' ? raw.createdBy : '',
      createdAtMs: toMs(raw.createdAt),
      updatedAtMs: toMs(raw.updatedAt),
    };
  }, []);

  const notifyNewBroadcasts = useCallback(
    (uid: string, items: BroadcastMessage[]) => {
      if (items.length === 0) return;
      const seenKey = `${SEEN_BROADCAST_POPS_PREFIX}${uid}`;
      let seenIds: string[] = [];
      try {
        const raw = localStorage.getItem(seenKey);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) {
          seenIds = parsed.filter((x): x is string => typeof x === 'string');
        }
      } catch {
        seenIds = [];
      }
      const seenSet = new Set(seenIds);
      const dismissedSet = new Set(dismissedBroadcastIdsRef.current);
      const fresh = items.filter((b) => !seenSet.has(b.id) && !dismissedSet.has(b.id));
      if (fresh.length === 0) return;

      const updatedSeen = [...seenSet, ...fresh.map((b) => b.id)].slice(-120);
      try {
        localStorage.setItem(seenKey, JSON.stringify(updatedSeen));
      } catch {
        // ignore storage errors
      }

      const newest = fresh[0];
      if (!newest) return;

      if (
        newest.displayMode === 'banner' ||
        newest.displayMode === 'ticker' ||
        newest.displayMode === 'ribbon'
      ) {
        const badgeLabel =
          newest.kind === 'update'
            ? 'App Update'
            : newest.kind === 'tip'
              ? 'Tip'
              : newest.kind === 'urgent'
                ? 'Important'
                : 'Announcement';
        pushPopNotification({
          id: `bcast-pop-${newest.id}`,
          kind: 'broadcast',
          title: newest.title,
          body: newest.message,
          badgeLabel,
          actionLabel: newest.actionLabel?.trim() || 'Got it',
          broadcastId: newest.id,
          broadcastKind: newest.kind,
        });
      }

      if (stateRef.current.notificationsEnabled) {
        void deliverSystemNotification(`broadcast-${newest.id}`, newest.title, newest.message, {
          category: newest.kind === 'update' ? 'update' : 'broadcast',
        });
      }
    },
    [deliverSystemNotification, pushPopNotification],
  );

  const applyBroadcastSnapshot = useCallback(
    (uid: string, docs: Array<{ id: string; data: () => Record<string, unknown> }>): BroadcastMessage[] => {
      const platform: BroadcastAudience = isNativeCapacitor() ? 'android' : 'web';
      const items = docs
        .map((d) => parseBroadcastDoc(d.id, d.data()))
        .filter((b) => b.active && (b.audience === 'all' || b.audience === platform))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      activeBroadcastsRef.current = items;
      setActiveBroadcasts(items);
      notifyNewBroadcasts(uid, items);
      return items;
    },
    [notifyNewBroadcasts, parseBroadcastDoc],
  );

  const refreshActiveBroadcasts = useCallback(async (): Promise<BroadcastMessage[]> => {
    const user = auth.currentUser;
    if (!user || !user.emailVerified) {
      activeBroadcastsRef.current = [];
      setActiveBroadcasts([]);
      return [];
    }
    try {
      const q = query(collection(db, 'broadcasts'), where('active', '==', true));
      const snap = await getDocs(q);
      return applyBroadcastSnapshot(
        user.uid,
        snap.docs.map((d) => ({
          id: d.id,
          data: () => d.data() as Record<string, unknown>,
        })),
      );
    } catch (err) {
      console.warn('Could not refresh broadcasts:', err);
      return activeBroadcastsRef.current;
    }
  }, [applyBroadcastSnapshot]);

  useEffect(() => {
    if (!authUser || !authUser.emailVerified) {
      setActiveBroadcasts([]);
      return;
    }
    const uid = authUser.uid;
    const q = query(collection(db, 'broadcasts'), where('active', '==', true));
    const unsub = onSnapshot(
      q,
      (snap) => {
        applyBroadcastSnapshot(
          uid,
          snap.docs.map((d) => ({
            id: d.id,
            data: () => d.data() as Record<string, unknown>,
          })),
        );
      },
      (err) => {
        console.warn('Broadcast listener error:', err);
      },
    );

    let unsubResume: (() => void) | null = null;
    let cancelled = false;
    void subscribeNativeAppResume(() => {
      void refreshActiveBroadcasts();
    }).then((fn) => {
      if (cancelled) {
        fn();
      } else {
        unsubResume = fn;
      }
    });

    return () => {
      cancelled = true;
      unsub();
      unsubResume?.();
    };
  }, [authUser, applyBroadcastSnapshot, refreshActiveBroadcasts]);

  const fetchAllBroadcasts = useCallback(async (): Promise<BroadcastMessage[]> => {
    const user = auth.currentUser;
    if (!user || !user.emailVerified || !isAdminRef.current) {
      return [];
    }
    const path = 'broadcasts';
    try {
      const snap = await getDocs(collection(db, 'broadcasts'));
      return snap.docs
        .map((d) => parseBroadcastDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        throw new Error('Offline — connect to the internet to load broadcasts.');
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }, [parseBroadcastDoc]);

  const createBroadcast = useCallback(
    async (input: BroadcastInput): Promise<BroadcastMessage> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const title = clampStr(input.title, 100);
      const message = clampStr(input.message, 500);
      if (title.length < 2) throw new Error('Title must be at least 2 characters.');
      if (message.length < 4) throw new Error('Message must be at least 4 characters.');

      const rawLabel = input.actionLabel ? clampStr(input.actionLabel, 40) : '';
      const rawUrl = input.actionUrl ? input.actionUrl.trim().slice(0, 300) : '';
      if (rawUrl && !/^https:\/\/\S+$/i.test(rawUrl)) {
        throw new Error('Action link must start with https://');
      }

      const randomSuffix = Math.random().toString(36).slice(2, 8);
      const id = `bcast_${Date.now()}_${randomSuffix}`;
      const path = `broadcasts/${id}`;
      const actionLabel = rawLabel || null;
      const actionUrl = rawUrl || null;
      const active = input.active !== false;

      try {
        await setDoc(doc(db, 'broadcasts', id), {
          id,
          title,
          message,
          kind: input.kind,
          displayMode: input.displayMode,
          audience: input.audience,
          actionLabel,
          actionUrl,
          active,
          createdBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Reconnect to publish broadcasts.');
        }
        handleFirestoreError(error, OperationType.CREATE, path);
      }

      const nowMs = Date.now();
      const created: BroadcastMessage = {
        id,
        title,
        message,
        kind: input.kind,
        displayMode: input.displayMode,
        audience: input.audience,
        actionLabel,
        actionUrl,
        active,
        createdBy: user.uid,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
      void refreshActiveBroadcasts();
      return created;
    },
    [refreshActiveBroadcasts],
  );

  const updateBroadcast = useCallback(
    async (id: string, input: BroadcastInput): Promise<void> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const cleanId = id.trim();
      if (!cleanId) throw new Error('Broadcast ID is required.');
      const title = clampStr(input.title, 100);
      const message = clampStr(input.message, 500);
      if (title.length < 2) throw new Error('Title must be at least 2 characters.');
      if (message.length < 4) throw new Error('Message must be at least 4 characters.');

      const rawLabel = input.actionLabel ? clampStr(input.actionLabel, 40) : '';
      const rawUrl = input.actionUrl ? input.actionUrl.trim().slice(0, 300) : '';
      if (rawUrl && !/^https:\/\/\S+$/i.test(rawUrl)) {
        throw new Error('Action link must start with https://');
      }

      const path = `broadcasts/${cleanId}`;
      try {
        await updateDoc(doc(db, 'broadcasts', cleanId), {
          title,
          message,
          kind: input.kind,
          displayMode: input.displayMode,
          audience: input.audience,
          actionLabel: rawLabel || null,
          actionUrl: rawUrl || null,
          active: input.active !== false,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Reconnect to update broadcasts.');
        }
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
      void refreshActiveBroadcasts();
    },
    [refreshActiveBroadcasts],
  );

  const toggleBroadcastActive = useCallback(
    async (id: string, active: boolean): Promise<void> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const path = `broadcasts/${id}`;
      try {
        await updateDoc(doc(db, 'broadcasts', id), {
          active,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Reconnect to update broadcasts.');
        }
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
      void refreshActiveBroadcasts();
    },
    [refreshActiveBroadcasts],
  );

  const deleteBroadcast = useCallback(
    async (id: string): Promise<void> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const path = `broadcasts/${id}`;
      try {
        await deleteDoc(doc(db, 'broadcasts', id));
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Reconnect to delete broadcasts.');
        }
        handleFirestoreError(error, OperationType.DELETE, path);
      }
      void refreshActiveBroadcasts();
    },
    [refreshActiveBroadcasts],
  );

  const fetchLatestReleaseConfig = useCallback(async (): Promise<AppReleaseConfig | null> => {
    return fetchFirestoreReleaseConfig({ preferServer: true });
  }, []);

  const saveLatestReleaseConfig = useCallback(
    async (input: AppReleaseInput): Promise<AppReleaseConfig> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const versionCode = Math.round(Number(input.versionCode));
      const versionName = clampStr(input.versionName.trim(), 40);
      const apkUrl = clampStr(input.apkUrl.trim(), 300);
      const notes = clampStr(input.notes.trim(), 1000);
      const mandatory = Boolean(input.mandatory);
      const paused = Boolean(input.paused);

      if (!Number.isInteger(versionCode) || versionCode < 1 || versionCode > 100000) {
        throw new Error('Build code must be a whole number between 1 and 100000.');
      }
      if (!versionName) {
        throw new Error('Version name is required (e.g. 1.0.10).');
      }
      if (!isSafeHttpsUrl(apkUrl)) {
        throw new Error('Download / Telegram link must start with https://');
      }

      const path = 'appConfig/release';
      try {
        await setDoc(doc(db, 'appConfig', 'release'), {
          versionCode,
          versionName,
          apkUrl,
          notes,
          mandatory,
          paused,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Connect to save the latest release.');
        }
        handleFirestoreError(error, OperationType.WRITE, path);
      }

      return {
        versionCode,
        versionName,
        apkUrl,
        notes,
        mandatory,
        paused,
        updatedBy: user.uid,
        updatedAtMs: Date.now(),
      };
    },
    [],
  );

  const setAppPin = useCallback(
    async (pin: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const clean = pin.trim();
      if (!/^\d{4}$/.test(clean)) {
        showNotice('PIN must be exactly 4 digits.');
        return;
      }
      try {
        const hashed = await hashPin(clean);
        setPinHash(hashed);
        await idbSetScoped(uid, 'pinHash', hashed);
        removeStorageKey(userStorageKey(uid, 'pinHash'));
        clearPinLockoutState(userStorageKey(uid, 'pinLockout'));
        setPinLockoutUntil(0);
        lastActivityAtRef.current = Date.now();
        backgroundedAtRef.current = null;
        setIsLocked(false);
        showNotice('4-digit screen lock PIN saved.', 'success');
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Web Crypto is unavailable here. Screen lock PIN cannot be enabled.';
        showNotice(msg, 'warning');
      }
    },
    [requireLocalAccountUid, showNotice],
  );

  const setAutoLockMinutes = useCallback(
    (minutes: AutoLockMinutes) => {
      const clean = sanitizeAutoLockMinutes(minutes);
      setAutoLockMinutesState(clean);
      autoLockMinutesRef.current = clean;
      lastActivityAtRef.current = Date.now();
      const uid = getActiveVerifiedUid();
      if (uid) {
        void idbSetScoped(uid, 'autoLockMinutes', clean);
      }
      const label =
        clean === 0
          ? 'immediately when leaving'
          : `after ${clean} minute${clean === 1 ? '' : 's'} of inactivity`;
      showNotice(`Auto-lock set to ${label}.`, 'tap');
    },
    [getActiveVerifiedUid, showNotice],
  );

  const clearAppPin = useCallback(() => {
    const uid = getActiveVerifiedUid();
    setPinHash('');
    setPinLockoutUntil(0);
    if (uid) {
      void idbSetScoped(uid, 'pinHash', '');
      removeStorageKey(userStorageKey(uid, 'pinHash'));
      clearPinLockoutState(userStorageKey(uid, 'pinLockout'));
    } else {
      clearPinLockoutState('callanalyzer.guest.pinLockout');
    }
    const stillLockedByBiometric = Boolean(
      biometricStatusRef.current?.available && biometricStatusRef.current?.unlockEnabled,
    );
    setIsLocked(stillLockedByBiometric);
    showNotice('Screen lock PIN removed.', 'warning');
  }, [getActiveVerifiedUid, showNotice]);

  const unlockWithPin = useCallback(
    async (pin: string): Promise<boolean> => {
      const uid = getActiveVerifiedUid();
      const lockoutKey = uid
        ? userStorageKey(uid, 'pinLockout')
        : 'callanalyzer.guest.pinLockout';
      const lockout = readPinLockoutState(lockoutKey);
      const now = Date.now();
      if (lockout.lockUntil > now) {
        setPinLockoutUntil(lockout.lockUntil);
        triggerHaptic('warning');
        return false;
      }
      const ok = await verifyPin(pin, pinHash);
      if (ok) {
        clearPinLockoutState(lockoutKey);
        setPinLockoutUntil(0);
        lastActivityAtRef.current = Date.now();
        backgroundedAtRef.current = null;
        triggerHaptic('success');
        setIsLocked(false);
        return true;
      }
      const nextAttempts = lockout.failedAttempts + 1;
      const delay = getPinLockoutDelayMs(nextAttempts);
      const nextLockUntil = delay > 0 ? Date.now() + delay : 0;
      writePinLockoutState(lockoutKey, {
        failedAttempts: nextAttempts,
        lockUntil: nextLockUntil,
      });
      setPinLockoutUntil(nextLockUntil);
      triggerHaptic('warning');
      return false;
    },
    [getActiveVerifiedUid, pinHash],
  );

  const lockApp = useCallback(() => {
    const hasBioLock = Boolean(
      biometricStatusRef.current?.available && biometricStatusRef.current?.unlockEnabled,
    );
    if (!pinHash && !hasBioLock) {
      showNotice('Turn on Fingerprint App Lock or a 4-digit PIN in Settings → Security first.');
      return;
    }
    triggerHaptic('tap');
    setIsLocked(true);
  }, [pinHash, showNotice]);

  const refreshBiometricStatus = useCallback(async () => {
    if (!hasNativeBiometricPlugin()) {
      biometricStatusRef.current = null;
      setBiometricStatus(null);
      return;
    }
    const status = await getNativeBiometricStatus(
      auth.currentUser?.uid ??
        (cachedSessionRef.current?.emailVerified ? cachedSessionRef.current.uid : null),
    );
    biometricStatusRef.current = status;
    setBiometricStatus(status);
  }, []);

  useEffect(() => {
    void refreshBiometricStatus();
  }, [authUser?.uid, cachedSession?.uid, refreshBiometricStatus]);

  useEffect(() => {
    const activeUid =
      authUser?.emailVerified
        ? authUser.uid
        : cachedSession?.emailVerified
          ? cachedSession.uid
          : null;
    if (!activeUid || !hydratedUid || hydratedUid !== activeUid || isGuest) {
      backgroundedAtRef.current = null;
      return;
    }
    let unsub: (() => void) | null = null;
    let cancelled = false;
    lastActivityAtRef.current = Date.now();

    const hasLockProtection = () =>
      Boolean(pinHashRef.current) ||
      Boolean(biometricStatusRef.current?.available && biometricStatusRef.current?.unlockEnabled);

    const getTimeoutMs = () => {
      const mins = autoLockMinutesRef.current;
      return mins === 0 ? 1500 : mins * 60_000;
    };

    const markActivity = () => {
      if (isLockedRef.current) return;
      const now = Date.now();
      if (now - lastActivityAtRef.current >= 2000) {
        lastActivityAtRef.current = now;
      }
    };

    window.addEventListener('pointerdown', markActivity, { passive: true });
    window.addEventListener('keydown', markActivity, { passive: true });
    window.addEventListener('touchstart', markActivity, { passive: true });
    window.addEventListener('scroll', markActivity, { passive: true });

    const idleIntervalId = window.setInterval(() => {
      if (isLockedRef.current) return;
      if (internalNativeDialogDepthRef.current > 0) return;
      if (Date.now() - lastInternalDialogClosedAtRef.current < 1500) return;
      if (!hasLockProtection()) return;
      const mins = autoLockMinutesRef.current;
      if (mins <= 0) return;
      if (Date.now() - lastActivityAtRef.current >= mins * 60_000) {
        setIsLocked(true);
      }
    }, 15_000);

    void subscribeNativeAppLifecycle({
      onPause: () => {
        if (internalNativeDialogDepthRef.current > 0) return;
        if (backgroundedAtRef.current === null) {
          backgroundedAtRef.current = Date.now();
        }
      },
      onResume: () => {
        const bgAt = backgroundedAtRef.current;
        backgroundedAtRef.current = null;
        if (internalNativeDialogDepthRef.current > 0) return;
        if (Date.now() - lastInternalDialogClosedAtRef.current < 1500) return;
        const now = Date.now();
        const awayMs = bgAt !== null ? now - bgAt : 0;
        const idleMs = now - lastActivityAtRef.current;
        const thresholdMs = getTimeoutMs();
        const shouldLock =
          awayMs >= thresholdMs ||
          (autoLockMinutesRef.current > 0 && idleMs >= thresholdMs);
        if (shouldLock && hasLockProtection()) {
          setIsLocked(true);
        } else if (!isLockedRef.current) {
          lastActivityAtRef.current = now;
        }
      },
    }).then((fn) => {
      if (cancelled) {
        fn();
      } else {
        unsub = fn;
      }
    });

    return () => {
      cancelled = true;
      window.clearInterval(idleIntervalId);
      window.removeEventListener('pointerdown', markActivity);
      window.removeEventListener('keydown', markActivity);
      window.removeEventListener('touchstart', markActivity);
      window.removeEventListener('scroll', markActivity);
      unsub?.();
    };
  }, [authUser?.emailVerified, authUser?.uid, hydratedUid, isGuest]);

  const toggleBiometricUnlock = useCallback(
    async (enabled: boolean): Promise<boolean> => {
      const uid = requireLocalAccountUid();
      if (!uid) return false;
      if (!hasNativeBiometricPlugin()) {
        showNotice('Fingerprint App Lock is only available inside the Android APK.', 'warning');
        return false;
      }
      try {
        const res = await runWithResumeLockSuppressed(() =>
          setNativeBiometricUnlockEnabled(uid, enabled),
        );
        await refreshBiometricStatus();
        if (res.cancelled) {
          showNotice('Fingerprint verification cancelled.');
          return false;
        }
        showNotice(
          res.enabled ? 'Fingerprint App Lock enabled.' : 'Fingerprint App Lock disabled.',
          res.enabled ? 'success' : 'tap',
        );
        return res.enabled;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Could not update Fingerprint App Lock.';
        showNotice(msg, 'warning');
        return false;
      }
    },
    [refreshBiometricStatus, requireLocalAccountUid, runWithResumeLockSuppressed, showNotice],
  );

  const unlockWithBiometric = useCallback(async (): Promise<boolean> => {
    if (!hasNativeBiometricPlugin()) return false;
    try {
      const res = await runWithResumeLockSuppressed(() =>
        authenticateNativeBiometric({
          title: 'Unlock Call Analyzer - ETH',
          subtitle: 'Verify your fingerprint to view your calls and contacts',
          negativeButtonText: pinHashRef.current ? 'Use PIN' : 'Cancel',
        }),
      );
      if (res.authenticated) {
        const uid = getActiveVerifiedUid();
        const lockoutKey = uid
          ? userStorageKey(uid, 'pinLockout')
          : 'callanalyzer.guest.pinLockout';
        clearPinLockoutState(lockoutKey);
        setPinLockoutUntil(0);
        lastActivityAtRef.current = Date.now();
        backgroundedAtRef.current = null;
        triggerHaptic('success');
        setIsLocked(false);
        return true;
      }
      return false;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Fingerprint verification failed.';
      showNotice(msg, 'warning');
      return false;
    }
  }, [getActiveVerifiedUid, runWithResumeLockSuppressed, showNotice]);

  const enableBiometricLogin = useCallback(
    async (password?: string): Promise<AuthActionResult> => {
      const user = requireSignedInUser();
      if (!user || !user.email) {
        return { ok: false, error: 'Sign in with a verified account first.' };
      }
      if (!hasNativeBiometricPlugin()) {
        const msg = 'Fingerprint sign-in is only available inside the Android APK.';
        showNotice(msg, 'warning');
        return { ok: false, error: msg };
      }

      const providerIds = user.providerData.map((p) => p.providerId);
      const isGoogleUser =
        providerIds.includes('google.com') && !providerIds.includes('password');
      const displayName = stateRef.current.profileName || user.displayName || user.email.split('@')[0];

      try {
        if (isGoogleUser) {
          const res = await runWithResumeLockSuppressed(() =>
            saveNativeBiometricLogin({
              uid: user.uid,
              email: user.email!,
              provider: 'google',
              displayName,
            }),
          );
          await refreshBiometricStatus();
          if (res.cancelled) {
            return { ok: false, error: 'Fingerprint confirmation was cancelled.' };
          }
          if (res.saved) {
            showNotice(`Fingerprint sign-in enabled for ${user.email}.`, 'success');
            return { ok: true };
          }
          return { ok: false, error: 'Could not enable fingerprint sign-in.' };
        }

        const cleanPwd =
          password?.trim() ||
          (lastPasswordCredRef.current?.uid === user.uid &&
          lastPasswordCredRef.current.email.toLowerCase() === user.email.toLowerCase()
            ? lastPasswordCredRef.current.password
            : '');

        if (!cleanPwd) {
          return { ok: false, error: 'Enter your current password to enable fingerprint sign-in.' };
        }

        const cred = EmailAuthProvider.credential(user.email, cleanPwd);
        await reauthenticateWithCredential(user, cred);

        const res = await runWithResumeLockSuppressed(() =>
          saveNativeBiometricLogin({
            uid: user.uid,
            email: user.email!,
            provider: 'password',
            password: cleanPwd,
            displayName,
          }),
        );
        await refreshBiometricStatus();
        if (res.cancelled) {
          return { ok: false, error: 'Fingerprint confirmation was cancelled.' };
        }
        if (res.saved) {
          lastPasswordCredRef.current = { uid: user.uid, email: user.email, password: cleanPwd };
          showNotice(`Fingerprint sign-in enabled for ${user.email}.`, 'success');
          return { ok: true };
        }
        return { ok: false, error: 'Could not save encrypted fingerprint sign-in.' };
      } catch (err) {
        const msg = mapFirebaseAuthError(
          err,
          err instanceof Error ? err.message : 'Could not enable fingerprint sign-in.',
        );
        showNotice(msg, 'warning');
        return { ok: false, error: msg };
      }
    },
    [refreshBiometricStatus, requireSignedInUser, runWithResumeLockSuppressed, showNotice],
  );

  const disableBiometricLogin = useCallback(async () => {
    await clearNativeBiometricLogin();
    await refreshBiometricStatus();
    showNotice('Fingerprint sign-in removed from this device.', 'tap');
  }, [refreshBiometricStatus, showNotice]);

  const signInWithBiometric = useCallback(async (): Promise<AuthActionResult> => {
    if (!hasNativeBiometricPlugin()) {
      const msg = 'Fingerprint sign-in is only available inside the Android APK.';
      return { ok: false, error: msg };
    }
    try {
      const unlocked = await runWithResumeLockSuppressed(() => unlockNativeBiometricLogin());
      if (unlocked.cancelled || !unlocked.authenticated) {
        return { ok: false };
      }

      if (unlocked.provider === 'google') {
        let nativeCred: { idToken: string | null; accessToken: string | null } = {
          idToken: null,
          accessToken: null,
        };
        try {
          nativeCred = await runWithResumeLockSuppressed(() => runNativeSilentGoogleSignIn());
        } catch {
          nativeCred = { idToken: null, accessToken: null };
        }
        // If silent Google sign-in token expired, automatically complete with native Google Sign-In
        // right after fingerprint verification so biometric sign-in succeeds in one flow every time.
        if (!nativeCred.idToken && !nativeCred.accessToken && hasNativeGoogleAuth()) {
          try {
            nativeCred = await runWithResumeLockSuppressed(() => runNativeGoogleSignIn());
          } catch {
            nativeCred = { idToken: null, accessToken: null };
          }
        }
        if (!nativeCred.idToken && !nativeCred.accessToken) {
          const msg =
            'Google session expired. Tap Continue with Google once to refresh your sign-in.';
          showNotice(msg, 'warning');
          return { ok: false, error: msg };
        }
        const credential = GoogleAuthProvider.credential(
          nativeCred.idToken,
          nativeCred.accessToken,
        );
        skipInitialLockOnFreshSignInRef.current = true;
        const res = await signInWithCredential(auth, credential);
        lastActivityAtRef.current = Date.now();
        setIsGuest(false);
        setAuthPromptMode('closed');
        setAuthPromptReason(null);
        triggerHaptic('success');
        showNotice(`Signed in as ${res.user.displayName || res.user.email || 'Google user'}.`);
        return { ok: true };
      }

      if (!unlocked.email || !unlocked.password) {
        const msg = 'Saved fingerprint login was incomplete. Sign in with password once.';
        await clearNativeBiometricLogin();
        await refreshBiometricStatus();
        showNotice(msg, 'warning');
        return { ok: false, error: msg };
      }

      skipInitialLockOnFreshSignInRef.current = true;
      const cred = await signInWithEmailAndPassword(auth, unlocked.email, unlocked.password);
      lastPasswordCredRef.current = {
        uid: cred.user.uid,
        email: unlocked.email,
        password: unlocked.password,
      };
      lastActivityAtRef.current = Date.now();
      setIsGuest(false);
      setAuthPromptMode('closed');
      setAuthPromptReason(null);
      triggerHaptic('success');
      showNotice(`Signed in as ${cred.user.email || 'user'}.`);
      return { ok: true };
    } catch (error) {
      skipInitialLockOnFreshSignInRef.current = false;
      const msg = mapFirebaseAuthError(
        error,
        error instanceof Error ? error.message : 'Could not complete fingerprint sign-in.',
      );
      showNotice(msg, 'warning');
      return { ok: false, error: msg };
    }
  }, [refreshBiometricStatus, runWithResumeLockSuppressed, showNotice]);

  const verifyIdentityForPinReset = useCallback(
    async (password?: string): Promise<AuthActionResult> => {
      const user = auth.currentUser;
      if (!user || !user.email) {
        const cached = cachedSessionRef.current;
        if (cached?.providerId === 'telegram' && cached.uid) {
          clearPinLockoutState(userStorageKey(cached.uid, 'pinLockout'));
          setPinLockoutUntil(0);
          return { ok: true };
        }
        return { ok: false, error: 'Sign in required to verify your account.' };
      }
      const provider = detectAuthProvider(user);
      try {
        if (provider === 'google') {
          if (isNativeCapacitor() && hasNativeGoogleAuth()) {
            const nativeCred = await runWithResumeLockSuppressed(() => runNativeGoogleSignIn());
            if (!nativeCred.idToken && !nativeCred.accessToken) {
              return { ok: false, error: 'Google verification was cancelled.' };
            }
            const cred = GoogleAuthProvider.credential(
              nativeCred.idToken,
              nativeCred.accessToken,
            );
            await reauthenticateWithCredential(user, cred);
          } else {
            await reauthenticateWithPopup(user, googleProvider);
          }
          clearPinLockoutState(userStorageKey(user.uid, 'pinLockout'));
          setPinLockoutUntil(0);
          return { ok: true };
        }

        const cleanPwd = (password || '').trim();
        if (!cleanPwd) {
          return { ok: false, error: 'Enter your account password to verify your identity.' };
        }
        const cred = EmailAuthProvider.credential(user.email, cleanPwd);
        await reauthenticateWithCredential(user, cred);
        lastPasswordCredRef.current = { uid: user.uid, email: user.email, password: cleanPwd };
        clearPinLockoutState(userStorageKey(user.uid, 'pinLockout'));
        setPinLockoutUntil(0);
        return { ok: true };
      } catch (error) {
        const code = (error as { code?: string })?.code ?? '';
        if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
          return { ok: false, error: 'Incorrect account password. Try again or send a reset email.' };
        }
        if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
          return { ok: false, error: 'Google verification was cancelled.' };
        }
        return {
          ok: false,
          error: mapFirebaseAuthError(error, 'Could not verify your account right now.'),
        };
      }
    },
    [runWithResumeLockSuppressed],
  );

  const deleteUserAccount = useCallback(
    async (password?: string): Promise<AuthActionResult> => {
      const user = auth.currentUser;
      const cached = cachedSessionRef.current;
      if ((!user || !user.email) && cached?.providerId === 'telegram' && cached.uid) {
        const tgUid = cached.uid;
        try {
          if (hasNativeBiometricPlugin()) {
            try {
              await setNativeBiometricUnlockEnabled(tgUid, false);
            } catch {
              // ignore native biometric cleanup failure
            }
            if (biometricStatusRef.current?.savedUid === tgUid) {
              await clearNativeBiometricLogin();
            }
          }
          await clearUserScopedStorage(tgUid);
          clearLegacyUnscopedKeys();

          lastPasswordCredRef.current = null;
          preHydratedRef.current = null;
          writeSessionHintStorage(false);
          setCachedSession(null);
          hydratedUidRef.current = null;
          setHydratedUid(null);
          workspaceReadyRef.current = null;
          isAdminRef.current = false;
          setIsAdmin(false);
          setIsLocked(false);
          setPinLockoutUntil(0);
          backgroundedAtRef.current = null;
          dailyAlertCacheRef.current = null;
          accountMetaRef.current = {
            phone: null,
            bio: null,
            photoURL: null,
            photoExplicitlySet: false,
            termsAccepted: null,
            termsAcceptedAt: null,
          };
          setUserPhone(null);
          setUserPhotoUrlState(null);
          setUserBioState('');
          setIsGuest(false);
          setAuthPromptMode('closed');
          setAuthPromptReason(null);
          applySnapshotToState(createEmptySnapshot());
          setLastSyncedAt(null);
          setSyncStatus('signed-out');
          await refreshBiometricStatus();
          showNotice('Your Telegram workspace and all device data have been permanently deleted.', 'warning');
          return { ok: true };
        } catch {
          return { ok: false, error: 'Could not delete local Telegram workspace.' };
        }
      }

      if (!user || !user.email) {
        return { ok: false, error: 'Sign in with a verified account first.' };
      }
      const verified = await verifyIdentityForPinReset(password);
      if (!verified.ok) {
        return verified;
      }

      const uid = user.uid;
      try {
        // Stop background uploads, then remove everything this user stored in the cloud.
        // Nothing on the phone is touched if this fails, so the user can simply try again.
        accountDeletingRef.current = true;
        for (let i = 0; i < 100 && callLogCloudSyncingRef.current; i += 1) {
          await new Promise((resolve) => window.setTimeout(resolve, 100));
        }
        try {
          await deleteUserCloudData(uid);
        } catch {
          const msg =
            'Could not remove your cloud data, so nothing was deleted. Check your internet and try again.';
          showNotice(msg, 'warning');
          return { ok: false, error: msg };
        }

        // Clear native biometric settings & saved login for this UID
        if (hasNativeBiometricPlugin()) {
          try {
            await setNativeBiometricUnlockEnabled(uid, false);
          } catch {
            // ignore native biometric cleanup failure
          }
          if (biometricStatusRef.current?.savedUid === uid) {
            await clearNativeBiometricLogin();
          }
        }

        // Clear all local IndexedDB & localStorage data for this user
        await clearUserScopedStorage(uid);
        resetCloudCallSession();
        clearLegacyUnscopedKeys();

        // Delete Firebase Auth account
        await deleteUser(user);
        await runNativeSignOut();

        lastPasswordCredRef.current = null;
        preHydratedRef.current = null;
        writeSessionHintStorage(false);
        setCachedSession(null);
        hydratedUidRef.current = null;
        setHydratedUid(null);
        workspaceReadyRef.current = null;
        isAdminRef.current = false;
        setIsAdmin(false);
        setIsLocked(false);
        setPinLockoutUntil(0);
        backgroundedAtRef.current = null;
        dailyAlertCacheRef.current = null;
        accountMetaRef.current = {
          phone: null,
          bio: null,
          photoURL: null,
          photoExplicitlySet: false,
          termsAccepted: null,
          termsAcceptedAt: null,
        };
        setUserPhone(null);
        setUserPhotoUrlState(null);
        setUserBioState('');
        setIsGuest(false);
        setAuthPromptMode('closed');
        setAuthPromptReason(null);
        applySnapshotToState(createEmptySnapshot());
        setLastSyncedAt(null);
        setSyncStatus('signed-out');
        await refreshBiometricStatus();
        showNotice('Your account and all device data have been permanently deleted.', 'warning');
        return { ok: true };
      } catch (error) {
        const msg = mapFirebaseAuthError(
          error,
          'Could not delete your account right now. Please try again.',
        );
        showNotice(msg, 'warning');
        return { ok: false, error: msg };
      } finally {
        accountDeletingRef.current = false;
      }
    },
    [
      applySnapshotToState,
      refreshBiometricStatus,
      resetCloudCallSession,
      setCachedSession,
      showNotice,
      verifyIdentityForPinReset,
    ],
  );

  // Internal addCall workhorse used by both native Android sync and file/backup imports.
  // Deduplicates by normalized number + timestamp + duration (and ID) and merges
  // empty local tag/note/name/sim fields without overwriting non-empty local values.
  const addCall = useCallback(
    (input: CallRecord | CallRecord[], source: 'user' | 'phone' | 'cloud' = 'user'): ImportCounts => {
      const uid = requireLocalAccountUid(
        'Login or create an account to import your own call history.',
      );
      if (!uid) return { added: 0, duplicates: 0, merged: 0 };

      let records = Array.isArray(input) ? input : [input];
      if (source === 'user') {
        // Importing a file is a clear wish to have those calls, also ones deleted earlier.
        const keys = records.map(callDeletionKey);
        void updateCallDeletions(uid, (current) => {
          const restored = keys.filter((key) => (current.entries[key] ?? 0) > 0);
          if (restored.length === 0) return current;
          const now = Date.now();
          return {
            ...current,
            entries: mergeCallDeletionEntries(
              current.entries,
              Object.fromEntries(restored.map((key) => [key, -now])),
            ),
          };
        });
      } else if (callDeletionsRef.current?.uid === uid) {
        records = withoutDeletedCalls(records, callDeletionsRef.current.value);
      }
      if (records.length === 0) return { added: 0, duplicates: 0, merged: 0 };

      const nextCalls = [...stateRef.current.calls];
      const callIndex = createCallIndex(nextCalls);

      const contactsMap = stateRef.current.contacts;
      const fresh: CallRecord[] = [];
      const updatedExistingMap = new Map<string, CallRecord>();
      let dupCount = 0;

      records.forEach((rawRec) => {
        const rec = healCallRecord(rawRec);
        const matchIdx = callIndex.find(rec);

        if (matchIdx !== undefined) {
          dupCount += 1;
          const currentRec = nextCalls[matchIdx];
          const { merged, changed } =
            source === 'cloud'
              ? mergeCallFromCloud(currentRec, rec)
              : mergeCallWithoutOverwrite(currentRec, rec);
          if (changed) {
            nextCalls[matchIdx] = merged;
            updatedExistingMap.set(merged.id, merged);
          }
          return;
        }

        const contact = contactsMap[getContactKey(rec.number)];
        const inheritedTag = rec.tag?.trim() || (rec.editedAt ? null : contact?.tag?.trim()) || null;
        const inheritedName =
          rec.name?.trim() ||
          (contact?.name?.trim() && contact.name.trim() !== contact.number
            ? contact.name.trim()
            : null);
        const uniqueRec = callIndex.withFreeId(rec);
        const cleanRec: CallRecord =
          inheritedTag !== rec.tag || inheritedName !== rec.name
            ? { ...uniqueRec, tag: inheritedTag, name: inheritedName }
            : uniqueRec;

        if (cleanRec.tag) {
          addCustomTag(cleanRec.tag);
        }

        const insertIdx = nextCalls.length;
        nextCalls.push(cleanRec);
        callIndex.add(cleanRec, insertIdx);
        fresh.push(cleanRec);
      });

      const updatedExisting = Array.from(updatedExistingMap.values());
      if (fresh.length > 0 || updatedExisting.length > 0) {
        const orderedCalls = [...nextCalls].sort((a, b) => b.timestamp - a.timestamp);
        stateRef.current = { ...stateRef.current, calls: orderedCalls };
        setCalls(orderedCalls);
      }

      return {
        added: fresh.length,
        duplicates: dupCount,
        merged: updatedExisting.length,
        addedIds: fresh.map((c) => c.id),
      };
    },
    [addCustomTag, requireLocalAccountUid, updateCallDeletions],
  );

  const triggerLongGapAlertsForAdded = useCallback(
    (addedIds?: string[]) => {
      if (!addedIds || addedIds.length === 0) return;
      const prefs = stateRef.current.alertTypePrefs;
      if (prefs.longGapCalls === false) return;
      if (stateRef.current.alertSnoozedDate === toEatDateString()) return;

      const addedSet = new Set(addedIds);
      const minGapDays = Math.max(7, Math.min(180, Math.round(prefs.longGapDays ?? 30)));
      const matches = findLongGapReturnCalls(stateRef.current.calls, {
        contacts: stateRef.current.contacts,
        favorites: stateRef.current.favoritesArray,
        minGapDays,
        maxAgeDays: 2,
      });
      if (matches.length === 0) return;

      const mutedSet = new Set(stateRef.current.mutedAlertKeys);
      const dismissedSet = new Set(stateRef.current.dismissedMissedArray);
      const newest = matches.find(
        (m) =>
          addedSet.has(m.id) &&
          !notifiedLongGapIdsRef.current.has(m.id) &&
          !mutedSet.has(`longgap:${m.contactKey}`) &&
          !dismissedSet.has(`longgap:${m.id}`),
      );
      if (!newest || (nativeAlerts && newest.id.startsWith('android_'))) return;

      notifiedLongGapIdsRef.current.add(newest.id);

      if (
        stateRef.current.notificationsEnabled &&
        !isWithinQuietHours(stateRef.current.reminderPrefs)
      ) {
        const displayName = formatDisplayNameOrPhone(newest.name || null, newest.number);
        const verb = newest.direction === 'missed' ? 'Missed call' : 'Called you';
        void deliverSystemNotification(
          `longgap-${newest.id}`,
          `Back in touch: ${displayName}`,
          `${verb} after ${newest.gapDays} day${newest.gapDays === 1 ? '' : 's'} · Tap to view or say hi.`,
          {
            category: 'reconnect',
            number: newest.number,
            contactKey: newest.contactKey,
            eventId: newest.id,
            muteKey: `longgap:${newest.contactKey}`,
            occasionType: 'reconnect',
            occasionKey: `reconnect:${newest.contactKey}`,
          },
        );
      }
    },
    [deliverSystemNotification],
  );

  const importCalls = useCallback(
    (records: CallRecord[]): ImportCounts => {
      const counts = addCall(records);
      if (counts.added > 0 && counts.addedIds?.length) {
        triggerLongGapAlertsForAdded(counts.addedIds);
      }
      return counts;
    },
    [addCall, triggerLongGapAlertsForAdded],
  );

  const canSyncPhoneCalls =
    isNativeCapacitor() && hasNativeCallLogPlugin() && !isDemoRecordingAccount;
  const nativeSyncingRef = useRef(false);

  const loadDemoShowcaseData = useCallback(
    (options?: { silent?: boolean }) => {
      if (!isDemoRecordingAccountRef.current) {
        showNotice('Demo showcase loader is only enabled for the Admin 2 recording account.', 'warning');
        return;
      }
      const showcase = buildAdmin2DemoShowcase(new Date());
      setCalls(showcase.calls);
      setContacts(showcase.contacts);
      setScheduledCalls(showcase.scheduledCalls);
      setFavoritesArray(showcase.favoritesArray);
      setDismissedMissedArray([]);
      setMutedAlertKeys([]);
      setReadAlertKeys([]);
      setAlertSnoozedDate(null);
      setTariffsState(showcase.tariffs);
      setSimLabelsState(showcase.simLabels);
      setSimCarriersState(showcase.simCarriers);
      setVoiceBundlesState(showcase.voiceBundles);
      setStreaksState(showcase.streaks);
      setPointsHistoryState(showcase.pointsHistory);
      setReconnectProgressState(showcase.reconnectProgress);
      setProfileNameState((prev) => prev.trim() || showcase.profileName);
      setDeviceCallLogStats(null);
      stateRef.current = {
        ...stateRef.current,
        calls: showcase.calls,
        contacts: showcase.contacts,
        scheduledCalls: showcase.scheduledCalls,
        favoritesArray: showcase.favoritesArray,
        dismissedMissedArray: [],
        mutedAlertKeys: [],
        readAlertKeys: [],
        alertSnoozedDate: null,
        tariffs: showcase.tariffs,
        simLabels: showcase.simLabels,
        simCarriers: showcase.simCarriers,
        voiceBundles: showcase.voiceBundles,
        streaks: showcase.streaks,
        pointsHistory: showcase.pointsHistory,
        reconnectProgress: showcase.reconnectProgress,
      };
      if (!options?.silent) {
        showNotice(
          `Loaded ${showcase.calls.length} fresh Ethiopian demo calls, ${Object.keys(showcase.contacts).length} contacts, Dual Streaks, Birthdays & Voice Packages.`,
          'success',
        );
      }
    },
    [showNotice],
  );

  const clearDemoShowcaseData = useCallback(() => {
    if (!isDemoRecordingAccountRef.current) return;
    setCalls([]);
    setContacts({});
    setScheduledCalls([]);
    setFavoritesArray([]);
    setDismissedMissedArray([]);
    setReadAlertKeys([]);
    stateRef.current = {
      ...stateRef.current,
      calls: [],
      contacts: {},
      scheduledCalls: [],
      favoritesArray: [],
      dismissedMissedArray: [],
      readAlertKeys: [],
    };
    showNotice('Cleared demo calls & contacts. Tap "Load Demo Call Logs" anytime to reload.', 'tap');
  }, [showNotice]);

  // Auto-seed fresh showcase demo dataset once per session for Admin 2 if empty,
  // and strip any native android_* call records if any ever existed on that account.
  useEffect(() => {
    if (!isDemoRecordingAccount || !hydratedUid || hydratedUid === 'guest') return;
    const currentCalls = stateRef.current.calls;
    const hasNativeDeviceCalls = currentCalls.some((c) => c.id.startsWith('android_'));
    if (hasNativeDeviceCalls) {
      loadDemoShowcaseData({ silent: true });
      demoAutoSeededUidRef.current = hydratedUid;
      return;
    }
    if (demoAutoSeededUidRef.current === hydratedUid) return;
    demoAutoSeededUidRef.current = hydratedUid;
    if (currentCalls.length === 0) {
      loadDemoShowcaseData({ silent: true });
    }
  }, [hydratedUid, isDemoRecordingAccount, loadDemoShowcaseData]);

  const refreshDeviceCallLogStats = useCallback(async (): Promise<DeviceCallLogStats | null> => {
    if (isDemoRecordingAccountRef.current) {
      setDeviceCallLogStats(null);
      return null;
    }
    if (!isNativeCapacitor() || !hasNativeCallLogSyncPlugin()) return null;
    const stats = await getDeviceCallLogStats();
    if (stats) {
      setDeviceCallLogStats(stats);
    }
    return stats;
  }, []);

  const redetectActiveSims = useCallback(
    async (options?: { silent?: boolean }): Promise<NativeActiveSimInfo[]> => {
      if (isDemoRecordingAccountRef.current) {
        return [];
      }
      if (!isNativeCapacitor() || !hasNativeCallLogSyncPlugin()) {
        if (!options?.silent) {
          showNotice('Automatic SIM carrier detection is available inside the Android app.', 'warning');
        }
        return [];
      }
      const activeSims = await getNativeActiveSims();
      setDetectedNativeSims(activeSims);
      if (!activeSims.length) {
        if (!options?.silent) {
          showNotice('No active SIM info found. Check Phone State permission in Android settings.', 'warning');
        }
        return [];
      }

      const applied = applyDetectedSimsToConfig({
        activeSims,
        simLabels: stateRef.current.simLabels,
        simCarriers: stateRef.current.simCarriers,
        tariffs: stateRef.current.tariffs,
        voiceBundles: stateRef.current.voiceBundles,
      });

      if (applied.changed) {
        const cleanLabels = sanitizeSimLabels(applied.simLabels);
        const cleanCarriers = sanitizeSimCarriers(applied.simCarriers);
        const cleanTariffs = sanitizeTariffs(applied.tariffs);
        const cleanBundles = sanitizeVoiceBundles(applied.voiceBundles);

        stateRef.current = {
          ...stateRef.current,
          simLabels: cleanLabels,
          simCarriers: cleanCarriers,
          tariffs: cleanTariffs,
          voiceBundles: cleanBundles,
        };
        setSimLabelsState(cleanLabels);
        setSimCarriersState(cleanCarriers);
        setTariffsState(cleanTariffs);
        setVoiceBundlesState(cleanBundles);

        const uid = getActiveVerifiedUid();
        const liveUser = auth.currentUser;
        if (uid && liveUser && liveUser.emailVerified && liveUser.uid === uid) {
          void ensureWorkspaceReady(uid)
            .then(() =>
              persistWorkspaceToCloud(
                liveUser,
                {
                  simLabels: cleanLabels,
                  tariffs: cleanTariffs,
                  voiceBundles: cleanBundles,
                },
                { silentOnPermissionDenied: true },
              ),
            )
            .catch(() => {});
        }
      }

      if (!options?.silent) {
        const summary = activeSims
          .map((s) => {
            const c = s.detectedCarrier !== 'other' ? s.detectedCarrier : formatCarrierShort(s.carrierName || s.displayName || 'Unknown');
            return `${s.slot}: ${c || 'Unknown'}`;
          })
          .join(' · ');
        showNotice(`Detected ${summary}`, 'success');
      }
      return activeSims;
    },
    [ensureWorkspaceReady, getActiveVerifiedUid, persistWorkspaceToCloud, showNotice],
  );

  useEffect(() => {
    if (!hydratedUid || !isNativeCapacitor() || !hasNativeCallLogSyncPlugin()) return;
    void redetectActiveSims({ silent: true });
  }, [hydratedUid, redetectActiveSims]);

  const runPhoneCallSync = useCallback(
    async ({
      fullResync = false,
      manual = false,
      includeHiddenOverride,
      simSyncPrefsOverride,
    }: {
      fullResync?: boolean;
      manual?: boolean;
      includeHiddenOverride?: boolean;
      simSyncPrefsOverride?: SimSyncPrefs;
    } = {}) => {
      const uid = requireLocalAccountUid(
        'Login and verify your email to sync real call logs from your phone.',
      );
      if (!uid) return;
      if (isDemoRecordingAccountRef.current) {
        if (manual) {
          showNotice(
            'Admin 2 Demo Sandbox: Real phone call logs are blocked for this account. Use "Load Demo Call Logs" instead.',
            'warning',
          );
        }
        return;
      }
      if (!isNativeCapacitor() || !hasNativeCallLogPlugin()) {
        if (manual) {
          showNotice('Phone call-log sync is only available inside the Android APK.', 'warning');
        }
        return;
      }
      if (nativeSyncingRef.current) return;
      const effectiveSimSync = simSyncPrefsOverride ?? stateRef.current.simSyncPrefs;
      if (!effectiveSimSync.sim1Enabled && !effectiveSimSync.sim2Enabled) {
        if (manual) {
          showNotice(
            'Both SIM 1 and SIM 2 are paused. Enable at least one SIM in Settings → SIM & Tariffs to sync.',
            'warning',
          );
        }
        return;
      }
      nativeSyncingRef.current = true;
      const syncSuffix = 'nativeLastCallSync';

      try {
        await loadCallDeletions(uid);
        if (hasNativeCallLogSyncPlugin()) {
          const perm = await getCallLogSyncPermissionStatus();
          if (perm && perm.callLog !== 'granted') {
            if (manual) {
              showNotice(
                'Allow Call Log permission first to sync calls from your phone.',
                'warning',
              );
            }
            return;
          }

          const hasFullHistorySynced = await getScopedWithLegacyMigration<boolean>(
            uid,
            'fullHistorySyncedV5',
            false,
          );
          const effectiveFullResync = fullResync || !hasFullHistorySynced;
          const includeHiddenNumbers =
            includeHiddenOverride ?? stateRef.current.includeHiddenCallNumbers;

          let lastProgressNoticeAt = 0;
          const result = await syncNativeCallLogIncremental({
            fullResync: effectiveFullResync,
            includeHiddenNumbers,
            sim1Enabled: effectiveSimSync.sim1Enabled,
            sim2Enabled: effectiveSimSync.sim2Enabled,
            onProgress: (loadedCount, pageNum) => {
              if (manual && pageNum >= 2 && loadedCount - lastProgressNoticeAt >= 2_000) {
                lastProgressNoticeAt = loadedCount;
                showNotice(
                  `Syncing phone call logs… ${loadedCount.toLocaleString()} scanned so far`,
                  'tap',
                );
              }
            },
          });
          let counts: ImportCounts = { added: 0, duplicates: 0, merged: 0 };
          if (result.calls.length > 0) {
            counts = addCall(result.calls, 'phone');
            if (result.maxCallId > 0) {
              await acknowledgeNativeSyncedCalls(result.maxCallId);
            }
          }
          if (!hasFullHistorySynced && perm?.callLog === 'granted' && !result.reachedPageCap) {
            await idbSetScoped(uid, 'fullHistorySyncedV5', true);
          }
          void refreshDeviceCallLogStats();

          // Auto-detect active SIM 1 / SIM 2 carriers via MCC/MNC & operator name without overwriting custom labels.
          void redetectActiveSims({ silent: true });

          if (result.returnedCallIds.length > 0) {
            const currentDismissed = stateRef.current.dismissedMissedArray;
            const currentSet = new Set(currentDismissed);
            const newlyReturned = result.returnedCallIds.filter((id) => !currentSet.has(id));
            if (newlyReturned.length > 0) {
              const merged = Array.from(new Set([...newlyReturned, ...currentDismissed])).slice(0, 500);
              setDismissedMissedArray(merged);
            }
          }

          if (counts.added > 0 && counts.addedIds && counts.addedIds.length > 0) {
            const cutoff = prevCallsTabOpenedAtRef.current || stateRef.current.callsTabState.lastOpenedAt;
            const fetchedIdSet = new Set(counts.addedIds);
            const eligibleNewIds =
              cutoff > 0
                ? result.calls
                    .filter((c) => fetchedIdSet.has(c.id) && c.timestamp > cutoff)
                    .map((c) => c.id)
                : !effectiveFullResync
                  ? counts.addedIds
                  : [];

            if (eligibleNewIds.length > 0) {
              setSessionNewCallIdsList((prev) =>
                Array.from(new Set([...eligibleNewIds, ...prev])).slice(0, 500),
              );
              if (!callsTabActiveRef.current) {
                setCallsTabState((prev) => ({
                  ...prev,
                  unseenCallIds: Array.from(
                    new Set([...eligibleNewIds, ...prev.unseenCallIds]),
                  ).slice(0, 500),
                }));
              }
            }
          }

          if (counts.added > 0) {
            if (counts.addedIds?.length) {
              triggerLongGapAlertsForAdded(counts.addedIds);
            }
            showNotice(
              `Synced ${counts.added.toLocaleString()} call${counts.added === 1 ? '' : 's'} from your phone (${stateRef.current.calls.length.toLocaleString()} total).`,
              'success',
            );
          } else if (manual) {
            showNotice(
              result.calls.length > 0
                ? `Phone call logs up to date (${result.calls.length.toLocaleString()} checked · ${stateRef.current.calls.length.toLocaleString()} in app).`
                : 'Phone call logs are already up to date.',
              'tap',
            );
          }
          return;
        }

        const lastSince = fullResync
          ? 0
          : await getScopedWithLegacyMigration<number>(uid, syncSuffix, 0);
        const rawFetched = await fetchNativeRecentCalls(lastSince);
        const fetched = filterCallsByEnabledSims(rawFetched, effectiveSimSync);
        if (fetched.length === 0) {
          if (manual) {
            showNotice(
              'No calls returned from phone. Check Call Log permission in Android App Info.',
              'warning',
            );
          }
          return;
        }
        const maxTs = fetched.reduce((acc, item) => Math.max(acc, item.timestamp), lastSince);
        const counts = addCall(fetched, 'phone');
        await idbSetScoped(uid, syncSuffix, maxTs);
        if (counts.added > 0 && counts.addedIds && counts.addedIds.length > 0) {
          const cutoff = prevCallsTabOpenedAtRef.current || stateRef.current.callsTabState.lastOpenedAt;
          const fetchedIdSet = new Set(counts.addedIds);
          const eligibleNewIds =
            cutoff > 0
              ? fetched
                  .filter((c) => fetchedIdSet.has(c.id) && c.timestamp > cutoff)
                  .map((c) => c.id)
              : !fullResync
                ? counts.addedIds
                : [];
          if (eligibleNewIds.length > 0) {
            setSessionNewCallIdsList((prev) =>
              Array.from(new Set([...eligibleNewIds, ...prev])).slice(0, 500),
            );
            if (!callsTabActiveRef.current) {
              setCallsTabState((prev) => ({
                ...prev,
                unseenCallIds: Array.from(
                  new Set([...eligibleNewIds, ...prev.unseenCallIds]),
                ).slice(0, 500),
              }));
            }
          }
        }
        if (counts.added > 0) {
          if (counts.addedIds?.length) {
            triggerLongGapAlertsForAdded(counts.addedIds);
          }
          showNotice(
            `Synced ${counts.added} call${counts.added === 1 ? '' : 's'} from your phone.`,
            'success',
          );
          const latestNewMissed = fetched.find(
            (c) => c.direction === 'missed' && c.timestamp > lastSince,
          );
          if (
            !nativeAlerts && !manual &&
            latestNewMissed &&
            lastSince > 0 &&
            notificationsEnabled &&
            reminderPrefs.missedCallReminderEnabled &&
            stateRef.current.alertTypePrefs.missedCalls &&
            stateRef.current.alertSnoozedDate !== toEatDateString() &&
            !isWithinQuietHours(reminderPrefs)
          ) {
            const cKey = getContactKey(latestNewMissed.number);
            const muteKey = `missed:${cKey}`;
            if (!stateRef.current.mutedAlertKeys.includes(muteKey)) {
              const label = latestNewMissed.name?.trim() || latestNewMissed.number;
              void deliverSystemNotification(
                latestNewMissed.id,
                `Missed call from ${label}`,
                'Open Call Analyzer to call back or schedule a reminder.',
                {
                  category: 'missed',
                  number: latestNewMissed.number,
                  contactKey: cKey,
                  eventId: latestNewMissed.id,
                  muteKey,
                },
              );
            }
          }
        } else if (manual) {
          showNotice(`Phone call logs up to date (${fetched.length} checked).`, 'tap');
        }
      } catch (err) {
        const rawMsg = err instanceof Error ? err.message : String(err || 'Permission denied');
        showNotice(`Phone call sync failed: ${rawMsg}`, 'warning');
      } finally {
        nativeSyncingRef.current = false;
      }
    },
    [
      addCall,
      deliverSystemNotification,
      loadCallDeletions,
      notificationsEnabled,
      redetectActiveSims,
      reminderPrefs,
      refreshDeviceCallLogStats,
      requireLocalAccountUid,
      showNotice,
      triggerLongGapAlertsForAdded,
    ],
  );

  const syncPhoneCalls = useCallback(
    async (options?: { fullResync?: boolean; silent?: boolean }) => {
      await runPhoneCallSync({
        fullResync: options?.fullResync ?? true,
        manual: !options?.silent,
      });
    },
    [runPhoneCallSync],
  );

  const setIncludeHiddenCallNumbers = useCallback(
    async (enabled: boolean) => {
      const uid = requireLocalAccountUid('Sign in to change call-log sync preferences.');
      if (!uid) return;
      setIncludeHiddenCallNumbersState(enabled);
      stateRef.current = { ...stateRef.current, includeHiddenCallNumbers: enabled };
      await idbSetScoped(uid, 'includeHiddenCallNumbers', enabled);

      if (enabled) {
        showNotice('Including private & unknown numbers. Syncing full history...', 'tap');
        await runPhoneCallSync({
          fullResync: true,
          manual: true,
          includeHiddenOverride: true,
        });
      } else {
        setCalls((prev) => {
          const filtered = prev.filter(
            (c) => !(c.id.startsWith('android_') && isHiddenCallerNumber(c.number)),
          );
          stateRef.current = { ...stateRef.current, calls: filtered };
          return filtered;
        });
        showNotice('Private & unknown numbers hidden from synced calls.', 'tap');
        void refreshDeviceCallLogStats();
      }
    },
    [refreshDeviceCallLogStats, requireLocalAccountUid, runPhoneCallSync, showNotice],
  );

  const syncCallLogsWithCloud = useCallback(
    async (options?: {
      silent?: boolean;
      forcePush?: boolean;
      refresh?: boolean;
      localChange?: boolean;
    }) => {
      if (isDemoRecordingAccountRef.current || accountDeletingRef.current) return;
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !stateRef.current.callLogSyncEnabled) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      if (callLogCloudSyncingRef.current) return;

      callLogCloudSyncingRef.current = true;
      setCallLogCloudSyncing(true);
      setCallLogCloudSyncProgress(null);
      try {
        // Ensure parent user workspace exists before touching subcollection (Master Gate)
        await ensureWorkspaceReady(user.uid);
        if (!userDocDiagRef.current.exists) {
          await persistWorkspaceToCloud(user, undefined, { silentOnPermissionDenied: true });
        }

        const uid = user.uid;
        let deletions = await loadCallDeletions(uid);

        // 1. Read the whole cloud copy and merge it in. A failed read throws, so it can never be
        //    mistaken for an empty cloud and overwritten below.
        const pullAndMerge = async (): Promise<number | null> => {
          const cloudEntries = await pullCallDeletionEntries(uid);
          const pulled = await pullCallLogsFromCloud(uid, {
            onProgress: (progress) => setCallLogCloudSyncProgress(progress),
          });
          if (hydratedUidRef.current !== uid) throw new Error('OFFLINE');
          lastSyncedDeletionEntriesRef.current = cloudEntries;
          deletions = await updateCallDeletions(uid, (current) => ({
            ...current,
            entries: mergeCallDeletionEntries(current.entries, cloudEntries),
          }));

          const kept = withoutDeletedCalls(stateRef.current.calls, deletions);
          if (kept !== stateRef.current.calls) {
            stateRef.current = { ...stateRef.current, calls: kept };
            setCalls(kept);
          }
          const { visible, cloudOnly } = splitCloudCalls(
            pulled.calls,
            stateRef.current.calls,
            deletions,
            stateRef.current.includeHiddenCallNumbers,
          );
          cloudOnlyCallsRef.current = cloudOnly;
          if (visible.length > 0) addCall(visible, 'cloud');
          lastCloudCallsPullAtRef.current = Date.now();
          return pulled.syncedAtMs;
        };

        // A change made here only needs its own part sent, not the whole history read again.
        const needsPull =
          !hasCloudCallBatchCache(uid) ||
          Boolean(options?.forcePush || options?.refresh) ||
          (!options?.localChange &&
            Date.now() - lastCloudCallsPullAtRef.current > CLOUD_CALLS_REFRESH_MS);
        const pulledAtMs = needsPull ? await pullAndMerge() : null;

        // 2. Send deletions first, then only the batches that changed.
        if (!sameDeletionEntries(deletions.entries, lastSyncedDeletionEntriesRef.current)) {
          if (!needsPull) {
            const cloudEntries = await pullCallDeletionEntries(uid);
            deletions = await updateCallDeletions(uid, (current) => ({
              ...current,
              entries: mergeCallDeletionEntries(current.entries, cloudEntries),
            }));
          }
          await pushCallDeletionEntries(uid, deletions.entries);
          lastSyncedDeletionEntriesRef.current = deletions.entries;
        }

        const pushChanges = async (verifyFirst: boolean) => {
          const localCalls = stateRef.current.calls;
          const cloudSet = buildCloudCallSet(localCalls, cloudOnlyCallsRef.current);
          const nextFingerprint = computeCallsSyncFingerprint(localCalls);
          if (
            !options?.forcePush &&
            (cloudSet.length === 0 || nextFingerprint === lastPushedCallsFingerprintRef.current)
          ) {
            return null;
          }
          const pushed = await pushCallLogsToCloud(uid, cloudSet, {
            verifyFirst,
            onProgress: (progress) => setCallLogCloudSyncProgress(progress),
          });
          lastPushedCallsFingerprintRef.current = nextFingerprint;
          return pushed.syncedAtMs;
        };

        let pushedAtMs: number | null;
        try {
          pushedAtMs = await pushChanges(!needsPull);
        } catch (err) {
          if (!(err instanceof Error) || err.message !== CLOUD_CALLS_CHANGED) throw err;
          // Another phone or browser wrote in between: take its changes in, then send once more.
          await pullAndMerge();
          pushedAtMs = await pushChanges(false);
        }
        const syncedAtMs = pushedAtMs ?? pulledAtMs;
        if (syncedAtMs) setLastCallLogCloudSyncAt(syncedAtMs);
      } catch (err) {
        if (!options?.silent && err instanceof Error && err.message !== 'OFFLINE') {
          showNotice('Could not sync call logs to cloud right now.', 'warning');
        }
      } finally {
        callLogCloudSyncingRef.current = false;
        setCallLogCloudSyncing(false);
        setCallLogCloudSyncProgress(null);
      }
    },
    [
      addCall,
      ensureWorkspaceReady,
      loadCallDeletions,
      persistWorkspaceToCloud,
      showNotice,
      updateCallDeletions,
    ],
  );

  const setCallLogSyncEnabled = useCallback(
    async (enabled: boolean) => {
      const user = requireSignedInUser('Sign in to sync call logs between phone and web.');
      if (!user) return;
      setCallLogSyncEnabledState(enabled);
      stateRef.current = { ...stateRef.current, callLogSyncEnabled: enabled };
      void idbSetScoped(user.uid, 'callLogSyncEnabled', enabled);
      await persistWorkspaceToCloud(
        user,
        { callLogSyncEnabled: enabled },
        { silentOnPermissionDenied: true },
      );
      if (enabled) {
        showNotice('Call log cloud sync enabled. Syncing now...', 'success');
        await syncCallLogsWithCloud({ silent: true, forcePush: true });
      } else {
        showNotice('Call log cloud sync turned off. New calls stay only on this device.', 'tap');
      }
    },
    [persistWorkspaceToCloud, requireSignedInUser, showNotice, syncCallLogsWithCloud],
  );

  const clearCloudCallLogs = useCallback(async () => {
    const user = requireSignedInUser();
    if (!user) return;
    try {
      await clearCloudCallLogBatches(user.uid);
      lastPushedCallsFingerprintRef.current = '';
      cloudOnlyCallsRef.current = [];
      lastSyncedDeletionEntriesRef.current = {};
      setLastCallLogCloudSyncAt(null);
      showNotice('Cloud copy of call logs deleted. Local phone logs untouched.', 'success');
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : 'Could not clear cloud call logs.',
        'warning',
      );
    }
  }, [requireSignedInUser, showNotice]);

  // Auto-pull cloud call logs when signed in & opt-in sync is enabled (Phone -> Web)
  useEffect(() => {
    if (!authUser?.emailVerified || !hydratedUid || hydratedUid !== authUser.uid) return;
    if (!callLogSyncEnabled) return;
    const timer = window.setTimeout(() => {
      void syncCallLogsWithCloud({ silent: true });
    }, 600);
    return () => window.clearTimeout(timer);
  }, [authUser?.uid, authUser?.emailVerified, hydratedUid, callLogSyncEnabled, syncCallLogsWithCloud]);

  // Auto-push updated call logs when calls change while opt-in sync is enabled (debounced & fingerprinted)
  useEffect(() => {
    if (!authUser?.emailVerified || !hydratedUid || hydratedUid !== authUser.uid) return;
    if (!callLogSyncEnabled || calls.length === 0) return;
    const fp = computeCallsSyncFingerprint(calls);
    if (fp === lastPushedCallsFingerprintRef.current) return;
    const timer = window.setTimeout(() => {
      void syncCallLogsWithCloud({ silent: true, localChange: true });
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [authUser?.uid, authUser?.emailVerified, hydratedUid, callLogSyncEnabled, calls, syncCallLogsWithCloud]);

  // Sync missed-call & unanswered-outgoing reminder preferences + per-SIM sync flags to native Android CallLogSync
  useEffect(() => {
    if (!isNativeCapacitor() || !hasNativeCallLogSyncPlugin() || authLoading) return;
    if (authUser && hydratedUid !== authUser.uid) return;
    void updateNativeMissedCallSettings({
      enabled:
        notificationsEnabled &&
        reminderPrefs.missedCallReminderEnabled &&
        alertTypePrefs.missedCalls && Boolean(authUser) && !isGuest && (nativeAlerts || !isAlertsSnoozedToday),
      delayMinutes: reminderPrefs.missedCallReminderDelayMinutes,
      outgoingReminderEnabled:
        notificationsEnabled &&
        alertTypePrefs.unansweredOutgoingReminderEnabled !== false && Boolean(authUser) && !isGuest && (nativeAlerts || !isAlertsSnoozedToday),
      outgoingReminderDelayMinutes:
        alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10,
      quietHoursEnabled: reminderPrefs.quietHoursEnabled,
      quietStartHour: reminderPrefs.quietStartHour,
      quietEndHour: reminderPrefs.quietEndHour,
      onlySavedContacts: Boolean(reminderPrefs.onlySavedContactsReminder),
      savedNumberKeys: Array.from(new Set(Object.keys(contacts))).slice(0, 5000),
      sim1Enabled: simSyncPrefs.sim1Enabled,
      sim2Enabled: simSyncPrefs.sim2Enabled,
    });
  }, [
    authLoading, authUser, hydratedUid, isGuest, nativeAlerts,
    notificationsEnabled,
    reminderPrefs.missedCallReminderEnabled,
    reminderPrefs.missedCallReminderDelayMinutes,
    reminderPrefs.onlySavedContactsReminder,
    reminderPrefs.quietHoursEnabled,
    reminderPrefs.quietStartHour,
    reminderPrefs.quietEndHour,
    alertTypePrefs.missedCalls,
    alertTypePrefs.unansweredOutgoingReminderEnabled,
    alertTypePrefs.unansweredOutgoingReminderDelayMinutes,
    isAlertsSnoozedToday,
    contacts,
    simSyncPrefs.sim1Enabled,
    simSyncPrefs.sim2Enabled,
  ]);

  // Web/foreground check-in notifier for unanswered outgoing calls (native Android uses CallLogSyncEngine exact alarms)
  const notifiedOutgoingCheckInIdsRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (isNativeCapacitor() || isGuest || !notificationsEnabled) return;
    if (alertTypePrefs.unansweredOutgoingReminderEnabled === false) return;
    if (isAlertsSnoozedToday) return;

    const delayMinutes = alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10;
    const checkDue = () => {
      const s = stateRef.current;
      if (
        !s.notificationsEnabled ||
        s.alertTypePrefs.unansweredOutgoingReminderEnabled === false ||
        s.alertSnoozedDate === toEatDateString() ||
        isWithinQuietHours(s.reminderPrefs)
      ) {
        return;
      }
      const dueItems = findUnansweredOutgoingCalls(s.calls, {
        dismissedIds: new Set(s.dismissedMissedArray),
        contacts: s.contacts,
        delayMinutes,
        maxAgeHours: 12,
        onlySavedContacts: Boolean(s.reminderPrefs.onlySavedContactsReminder),
        onlyDue: true,
      });
      for (const item of dueItems) {
        if (notifiedOutgoingCheckInIdsRef.current.has(item.latest.id)) continue;
        const muteKey = `outgoing:${item.contactKey}`;
        if (s.mutedAlertKeys.includes(muteKey)) continue;
        notifiedOutgoingCheckInIdsRef.current.add(item.latest.id);
        const label =
          s.contacts[item.contactKey]?.name?.trim() ||
          item.latest.name?.trim() ||
          item.latest.number;
        void deliverSystemNotification(
          `outgoing_${item.latest.id}`,
          `Check on ${label}`,
          item.attemptCount > 1
            ? `No answer (${item.attemptCount} tries), last ${item.elapsedMinutes}m ago. Tap to call again.`
            : `Didn't answer ${item.elapsedMinutes}m ago. Tap to check on them.`,
          {
            category: 'missed',
            number: item.latest.number,
            contactKey: item.contactKey,
            eventId: item.latest.id,
            muteKey,
          },
        );
      }
    };

    checkDue();
    const timer = window.setInterval(checkDue, 60_000);
    return () => window.clearInterval(timer);
  }, [
    isGuest,
    notificationsEnabled,
    alertTypePrefs.unansweredOutgoingReminderEnabled,
    alertTypePrefs.unansweredOutgoingReminderDelayMinutes,
    isAlertsSnoozedToday,
    deliverSystemNotification,
  ]);

  const lastSilentContactSyncRef = useRef<number>(0);

  const syncIncomingPhoneContactsDiff = useCallback(
    (incoming: ContactProfile[]): { added: number; updated: number } => {
      if (incoming.length === 0) return { added: 0, updated: 0 };
      let added = 0;
      let updated = 0;
      const nextMap = { ...stateRef.current.contacts };
      const changedByKey = new Map<string, ContactProfile>();

      incoming.forEach((rawItem) => {
        const item = healContactProfile(rawItem);
        const key = item.key || getContactKey(item.number);
        const existing = nextMap[key];
        const incomingHasRealName = !isPhoneLikeName(item.name, item.number);
        if (!existing) {
          added += 1;
          const created: ContactProfile = { ...item, key };
          nextMap[key] = created;
          changedByKey.set(key, created);
          return;
        }

        const existingHasRealName = !isPhoneLikeName(existing.name, existing.number);
        const nameChanged =
          incomingHasRealName &&
          (!existingHasRealName || existing.name.trim() !== item.name.trim());
        const bdayAdded = Boolean(item.birthday && !existing.birthday);
        if (!nameChanged && !bdayAdded) return;

        updated += 1;
        const merged: ContactProfile = healContactProfile({
          ...existing,
          name: nameChanged ? item.name : existing.name,
          birthday: existing.birthday ?? item.birthday,
          updatedAt: Date.now(),
        });
        nextMap[key] = merged;
        changedByKey.set(key, merged);
      });

      if (added === 0 && updated === 0) {
        return { added: 0, updated: 0 };
      }

      setContacts(nextMap);
      setCalls((prev) => {
        let callsChanged = false;
        const mapped = prev.map((call) => {
          const match = changedByKey.get(getContactKey(call.number));
          if (!match || isPhoneLikeName(match.name, match.number)) return call;
          if (!isPhoneLikeName(call.name, call.number) && call.name?.trim() === match.name.trim()) {
            return call;
          }
          callsChanged = true;
          return healCallRecord({
            ...call,
            name: match.name,
          });
        });
        return callsChanged ? mapped : prev;
      });
      return { added, updated };
    },
    [],
  );

  const runSilentPhoneContactSync = useCallback(
    async (force = false) => {
      if (isDemoRecordingAccountRef.current) return;
      const activeUid =
        authUser?.emailVerified
          ? authUser.uid
          : cachedSession?.emailVerified
            ? cachedSession.uid
            : null;
      if (!activeUid || !hydratedUid || hydratedUid !== activeUid) return;
      if (!isNativeCapacitor() || !canSyncAllPhoneContacts()) return;
      const now = Date.now();
      if (!force && now - lastSilentContactSyncRef.current < 120_000) return;
      lastSilentContactSyncRef.current = now;
      const res = await loadAllPhoneContactsIfGranted();
      if (!res.granted || res.contacts.length === 0) return;
      syncIncomingPhoneContactsDiff(res.contacts);
    },
    [authUser, cachedSession, hydratedUid, syncIncomingPhoneContactsDiff],
  );

  const syncPhoneContacts = useCallback(async () => {
    if (isDemoRecordingAccountRef.current) return;
    await runSilentPhoneContactSync(true);
  }, [runSilentPhoneContactSync]);

  // Auto-sync real-time Android call logs & granted phone contacts on launch and resume
  useEffect(() => {
    if (isDemoRecordingAccount) return;
    const activeUid =
      authUser?.emailVerified
        ? authUser.uid
        : cachedSession?.emailVerified
          ? cachedSession.uid
          : null;
    if (!activeUid || !hydratedUid || hydratedUid !== activeUid) return;
    if (!isNativeCapacitor()) return;

    let cancelled = false;
    let unsubNative: (() => void) | null = null;
    let unsubContactsResume: (() => void) | null = null;

    if (canSyncAllPhoneContacts()) {
      void runSilentPhoneContactSync(true);
      void subscribeNativeAppResume(() => {
        if (!cancelled) {
          void runSilentPhoneContactSync(false);
        }
      }).then((cleanup) => {
        if (cancelled) {
          cleanup();
        } else {
          unsubContactsResume = cleanup;
        }
      });
    }

    if (hasNativeCallLogPlugin()) {
      const startSyncAndWatch = async () => {
        await runPhoneCallSync({ fullResync: false, manual: false });
        if (cancelled) return;
        const cleanup = await subscribeNativeCallLog(() => {
          if (!cancelled) {
            void runPhoneCallSync({ fullResync: false, manual: false });
          }
        });
        if (cancelled) {
          cleanup();
        } else {
          unsubNative = cleanup;
        }
      };

      void startSyncAndWatch();
    }

    return () => {
      cancelled = true;
      unsubNative?.();
      unsubContactsResume?.();
    };
  }, [authUser, cachedSession, hydratedUid, isDemoRecordingAccount, runPhoneCallSync, runSilentPhoneContactSync]);

  const importContactProfiles = useCallback(
    (incoming: ContactProfile[]): { added: number; updated: number } => {
      const uid = requireLocalAccountUid(
        'Login or create an account to import your phone contacts.',
      );
      if (!uid) return { added: 0, updated: 0 };

      let added = 0;
      let updated = 0;
      const changedProfiles: ContactProfile[] = [];
      const nextMap = { ...stateRef.current.contacts };

      const incomingByKey = new Map<string, ContactProfile>();
      incoming.forEach((rawItem) => {
        const item = healContactProfile(rawItem);
        const key = item.key || getContactKey(item.number);
        incomingByKey.set(key, item);
        const existing = nextMap[key];
        if (!existing) {
          added += 1;
          const created = { ...item, key };
          nextMap[key] = created;
          changedProfiles.push(created);
        } else {
          updated += 1;
          const mergedEvents = [...existing.events];
          item.events.forEach((evt) => {
            if (
              !mergedEvents.some(
                (e) => e.title === evt.title && e.month === evt.month && e.day === evt.day,
              )
            ) {
              mergedEvents.push(evt);
            }
          });
          const merged: ContactProfile = healContactProfile({
            ...existing,
            name: item.name && item.name !== item.number ? item.name : existing.name,
            tag: item.tag || existing.tag,
            birthday: item.birthday ?? existing.birthday,
            events: mergedEvents,
            notes: item.notes || existing.notes,
            telegramUsername: existing.telegramUsername || item.telegramUsername || undefined,
            instagramUsername: existing.instagramUsername || item.instagramUsername || undefined,
            updatedAt: Date.now(),
          });
          nextMap[key] = merged;
          changedProfiles.push(merged);
        }
      });

      setContacts(nextMap);

      setCalls((prev) =>
        prev.map((call) => {
          const match = incomingByKey.get(getContactKey(call.number));
          if (!match) return call;
          return healCallRecord({
            ...call,
            name: match.name && match.name !== match.number ? match.name : call.name,
            tag: match.tag || call.tag,
          });
        }),
      );

      return { added, updated };
    },
    [requireLocalAccountUid],
  );

  const importBackupPackage = useCallback(
    (pkg: ParsedImportPackage): BackupRestoreCounts => {
      const uid = requireLocalAccountUid(
        'Login or create an account to import calls and backups.',
      );
      if (!uid) {
        return {
          callsAdded: 0,
          callsDuplicates: 0,
          callsMerged: 0,
          contactsAdded: 0,
          contactsUpdated: 0,
          scheduledAdded: 0,
          tagsAdded: 0,
          restoredSections: [],
        };
      }

      const restoredSections: string[] = [];
      let tagsAdded = 0;

      if (pkg.tags.length > 0) {
        const existingLower = new Set(customTags.map((t) => t.trim().toLowerCase()));
        pkg.tags.forEach((tag) => {
          if (!existingLower.has(tag.trim().toLowerCase())) {
            existingLower.add(tag.trim().toLowerCase());
            tagsAdded += 1;
          }
          addCustomTag(tag);
        });
        if (tagsAdded > 0) restoredSections.push('Tags');
      }

      // Merge contacts without overwriting existing non-empty local values
      let contactsAdded = 0;
      let contactsUpdated = 0;
      if (pkg.contacts.length > 0) {
        const mergedContactsMap = { ...stateRef.current.contacts };
        const changedContacts: ContactProfile[] = [];
        pkg.contacts.forEach((rawItem) => {
          const item = healContactProfile(rawItem);
          const key = item.key || getContactKey(item.number);
          const existing = mergedContactsMap[key];
          if (!existing) {
            contactsAdded += 1;
            const created = { ...item, key };
            mergedContactsMap[key] = created;
            changedContacts.push(created);
          } else {
            const mergedEvents = [...existing.events];
            item.events.forEach((evt) => {
              if (
                !mergedEvents.some(
                  (e) => e.title === evt.title && e.month === evt.month && e.day === evt.day,
                )
              ) {
                mergedEvents.push(evt);
              }
            });
            const nextName =
              existing.name.trim() && existing.name.trim() !== existing.number
                ? existing.name
                : item.name && item.name !== item.number
                  ? item.name
                  : existing.name;
            const nextTag = existing.tag.trim() ? existing.tag : item.tag;
            const nextNotes = existing.notes.trim() ? existing.notes : item.notes;
            const nextBirthday = existing.birthday ?? item.birthday;
            const nextTelegram = existing.telegramUsername || item.telegramUsername || undefined;
            const nextInstagram = existing.instagramUsername || item.instagramUsername || undefined;

            if (
              nextName !== existing.name ||
              nextTag !== existing.tag ||
              nextNotes !== existing.notes ||
              nextBirthday !== existing.birthday ||
              nextTelegram !== existing.telegramUsername ||
              nextInstagram !== existing.instagramUsername ||
              mergedEvents.length !== existing.events.length
            ) {
              contactsUpdated += 1;
              const updatedProfile = healContactProfile({
                ...existing,
                name: nextName,
                tag: nextTag,
                notes: nextNotes,
                birthday: nextBirthday,
                events: mergedEvents,
                telegramUsername: nextTelegram,
                instagramUsername: nextInstagram,
                updatedAt: Date.now(),
              });
              mergedContactsMap[key] = updatedProfile;
              changedContacts.push(updatedProfile);
            }
          }
        });

        if (changedContacts.length > 0) {
          stateRef.current = { ...stateRef.current, contacts: mergedContactsMap };
          setContacts(mergedContactsMap);
          restoredSections.push('Contacts');
        }
      }

      // Import calls (normalized dedup + non-overwriting merge)
      const callCounts = addCall(pkg.calls);
      if (callCounts.added > 0 || (callCounts.merged ?? 0) > 0) {
        restoredSections.push('Calls');
      }

      // Merge scheduled calls (preserving status & deduplicating by contact + timestamp)
      let scheduledAdded = 0;
      if (pkg.scheduledCalls.length > 0) {
        const existingSched = stateRef.current.scheduledCalls;
        const existingKeys = new Set(
          existingSched.map((s) => `${getContactKey(s.number)}|${Math.round(s.scheduledFor)}`),
        );
        const freshScheduled: ScheduledCall[] = [];
        pkg.scheduledCalls.forEach((item) => {
          const sKey = `${getContactKey(item.number)}|${Math.round(item.scheduledFor)}`;
          if (existingKeys.has(sKey)) return;
          existingKeys.add(sKey);
          freshScheduled.push(healScheduledCall(item));
        });
        if (freshScheduled.length > 0) {
          scheduledAdded = freshScheduled.length;
          const nextScheduled = [...freshScheduled, ...existingSched].sort(
            (a, b) => a.scheduledFor - b.scheduledFor,
          );
          stateRef.current = { ...stateRef.current, scheduledCalls: nextScheduled };
          setScheduledCalls(nextScheduled);
          restoredSections.push('Scheduled Calls');
        }
      }

      // Merge local workspace sets (kept in IndexedDB only) & account settings
      const workspaceOverrides: Record<string, unknown> = {};
      if (pkg.favorites.length > 0) {
        const mergedFavs = Array.from(
          new Set([...stateRef.current.favoritesArray, ...pkg.favorites]),
        ).slice(0, 200);
        if (mergedFavs.length !== stateRef.current.favoritesArray.length) {
          setFavoritesArray(mergedFavs);
        }
      }
      if (pkg.dismissedMissedIds.length > 0) {
        const mergedDismissed = Array.from(
          new Set([...stateRef.current.dismissedMissedArray, ...pkg.dismissedMissedIds]),
        ).slice(0, 500);
        if (mergedDismissed.length !== stateRef.current.dismissedMissedArray.length) {
          setDismissedMissedArray(mergedDismissed);
        }
      }
      if (pkg.mutedAlertKeys.length > 0) {
        const mergedMuted = Array.from(
          new Set([...stateRef.current.mutedAlertKeys, ...pkg.mutedAlertKeys]),
        ).slice(0, 200);
        if (mergedMuted.length !== stateRef.current.mutedAlertKeys.length) {
          setMutedAlertKeys(mergedMuted);
        }
      }

      if (pkg.settings) {
        if (pkg.settings.tariffs) {
          const cleanTariffs = sanitizeTariffs(pkg.settings.tariffs);
          setTariffsState(cleanTariffs);
          workspaceOverrides.tariffs = cleanTariffs;
        }
        if (pkg.settings.simLabels) {
          const cleanSimLabels = sanitizeSimLabels(pkg.settings.simLabels);
          setSimLabelsState(cleanSimLabels);
          workspaceOverrides.simLabels = cleanSimLabels;
        }
        if (pkg.settings.calendarPrefs) {
          const cleanCal = sanitizeCalendarPrefs(pkg.settings.calendarPrefs);
          setCalendarPrefsState(cleanCal);
          workspaceOverrides.calendarPrefs = cleanCal;
        }
        if (pkg.settings.reminderPrefs) {
          const cleanRem = sanitizeReminderPrefs(pkg.settings.reminderPrefs);
          setReminderPrefsState(cleanRem);
          workspaceOverrides.reminderPrefs = cleanRem;
        }
        if (pkg.settings.alertTypePrefs) {
          const cleanAlertTypes = sanitizeAlertTypePrefs(pkg.settings.alertTypePrefs);
          setAlertTypePrefsState(cleanAlertTypes);
        }
        if (pkg.settings.voiceBundles) {
          const cleanBundles = sanitizeVoiceBundles(pkg.settings.voiceBundles);
          setVoiceBundlesState(cleanBundles);
          workspaceOverrides.voiceBundles = cleanBundles;
        }
        if (typeof pkg.settings.notificationsEnabled === 'boolean') {
          setNotificationsEnabledState(pkg.settings.notificationsEnabled);
          workspaceOverrides.notificationsEnabled = pkg.settings.notificationsEnabled;
        }
        if (pkg.settings.themePreference) {
          setThemePreferenceState(pkg.settings.themePreference);
          const resolvedTheme: ThemeMode =
            pkg.settings.themePreference === 'system'
              ? systemIsDark
                ? 'dark-gray'
                : 'light'
              : pkg.settings.themePreference;
          workspaceOverrides.theme = resolvedTheme;
        }
        if (pkg.settings.fontSizeScale) {
          setFontSizeScaleState(pkg.settings.fontSizeScale);
        }
        if (
          pkg.settings.fontFamily === 'jakarta' ||
          pkg.settings.fontFamily === 'outfit' ||
          pkg.settings.fontFamily === 'manrope' ||
          pkg.settings.fontFamily === 'space' ||
          pkg.settings.fontFamily === 'dm'
        ) {
          setFontFamilyState(pkg.settings.fontFamily);
        }
        if (pkg.settings.profileName && !stateRef.current.profileName.trim()) {
          setProfileNameState(pkg.settings.profileName);
          workspaceOverrides.profileName = pkg.settings.profileName;
        }
        if (Array.isArray(pkg.settings.expandedSettingsSections)) {
          const cleanSections = sanitizeExpandedSettingsSections(pkg.settings.expandedSettingsSections);
          setExpandedSettingsSectionsState(cleanSections);
          stateRef.current = { ...stateRef.current, expandedSettingsSections: cleanSections };
        }
        restoredSections.push('Settings');
      }

      const liveUser = auth.currentUser;
      if (
        Object.keys(workspaceOverrides).length > 0 &&
        liveUser?.emailVerified &&
        liveUser.uid === uid
      ) {
        void ensureWorkspaceReady(liveUser.uid)
          .then(() => persistWorkspaceToCloud(liveUser, workspaceOverrides))
          .catch(() => {});
      }

      let nextStreaksState = stateRef.current.streaks;
      if (pkg.streaks) {
        const current = stateRef.current.streaks;
        const incomingLast = pkg.streaks.lastActiveDate;
        const currentLast = current.lastActiveDate;
        let newestLastDate = currentLast || incomingLast || null;
        let mergedCurrentStreak = Math.max(current.currentStreak, pkg.streaks.currentStreak);
        if (incomingLast && currentLast) {
          const diff = eatDateDiffDays(currentLast, incomingLast);
          if (Number.isFinite(diff) && diff > 0) {
            newestLastDate = incomingLast;
            mergedCurrentStreak = pkg.streaks.currentStreak;
          } else if (Number.isFinite(diff) && diff < 0) {
            newestLastDate = currentLast;
            mergedCurrentStreak = current.currentStreak;
          }
        } else if (incomingLast && !currentLast) {
          newestLastDate = incomingLast;
          mergedCurrentStreak = pkg.streaks.currentStreak;
        }

        nextStreaksState = getEffectiveStreak({
          currentStreak: mergedCurrentStreak,
          longestStreak: Math.max(current.longestStreak, pkg.streaks.longestStreak),
          lastActiveDate: newestLastDate,
          totalActiveDays: Math.max(
            current.totalActiveDays ?? 0,
            pkg.streaks.totalActiveDays ?? 0,
          ),
        });
        stateRef.current = { ...stateRef.current, streaks: nextStreaksState };
        setStreaksState(nextStreaksState);
        restoredSections.push('Streaks');
      }

      let nextHistoryState = stateRef.current.pointsHistory;
      if (pkg.pointsHistory.length > 0) {
        const merged = mergePointsHistory(stateRef.current.pointsHistory, pkg.pointsHistory);
        nextHistoryState = merged.merged;
        stateRef.current = { ...stateRef.current, pointsHistory: nextHistoryState };
        setPointsHistoryState(nextHistoryState);
        restoredSections.push('Score');
      } else if (
        pkg.importedScore !== null &&
        pkg.importedScore > 0 &&
        stateRef.current.pointsHistory.length === 0
      ) {
        const baselineEntry: PointsHistoryEntry = {
          id: `restored_score:${pkg.importedScore}`,
          reason: 'daily_open',
          points: pkg.importedScore,
          label: 'Restored backup score',
          timestamp: Date.now(),
          eatDate: toEatDateString(),
        };
        nextHistoryState = [baselineEntry];
        stateRef.current = { ...stateRef.current, pointsHistory: nextHistoryState };
        setPointsHistoryState(nextHistoryState);
        restoredSections.push('Score');
      }

      const byBadgeId = new Map<string, BadgeRecord>();
      stateRef.current.badges.forEach((b) => byBadgeId.set(b.id, b));
      pkg.badges.forEach((b) => {
        const existing = byBadgeId.get(b.id);
        if (!existing || b.unlockedAt < existing.unlockedAt) {
          byBadgeId.set(b.id, b);
        }
      });
      const reconciled = reconcileBadges(
        nextStreaksState,
        nextHistoryState,
        Array.from(byBadgeId.values()),
      );
      if (reconciled.badges.length > 0 || pkg.badges.length > 0) {
        stateRef.current = { ...stateRef.current, badges: reconciled.badges };
        setBadgesState(reconciled.badges);
        if (pkg.badges.length > 0 || reconciled.newlyUnlocked.length > 0) {
          restoredSections.push('Badges');
        }
      }

      if (pkg.contactMilestones.length > 0) {
        const byMilestoneId = new Map<string, ContactMilestoneRecord>();
        stateRef.current.contactMilestones.forEach((m) => byMilestoneId.set(m.id, m));
        pkg.contactMilestones.forEach((m) => {
          const existing = byMilestoneId.get(m.id);
          if (!existing) {
            byMilestoneId.set(m.id, m);
          } else {
            byMilestoneId.set(m.id, {
              ...existing,
              awardedAt: Math.min(existing.awardedAt, m.awardedAt),
              celebratedAt: existing.celebratedAt ?? m.celebratedAt,
            });
          }
        });
        const mergedMilestones = Array.from(byMilestoneId.values()).sort(
          (a, b) => b.awardedAt - a.awardedAt || b.days - a.days,
        );
        stateRef.current = { ...stateRef.current, contactMilestones: mergedMilestones };
        setContactMilestonesState(mergedMilestones);
        restoredSections.push('Milestones');
      }

      if (Object.keys(pkg.wishTemplates).length > 0) {
        const mergedTemplates = sanitizeWishTemplates({
          ...pkg.wishTemplates,
          ...stateRef.current.wishTemplates,
        });
        stateRef.current = { ...stateRef.current, wishTemplates: mergedTemplates };
        setWishTemplatesState(mergedTemplates);
        restoredSections.push('Wishes');
      }

      if (pkg.sentWishes.length > 0) {
        const byWishId = new Map<string, SentWishRecord>();
        stateRef.current.sentWishes.forEach((w) => byWishId.set(w.id, w));
        pkg.sentWishes.forEach((w) => {
          if (!byWishId.has(w.id)) byWishId.set(w.id, w);
        });
        const mergedSentWishes = Array.from(byWishId.values()).sort(
          (a, b) => b.timestamp - a.timestamp,
        );
        stateRef.current = { ...stateRef.current, sentWishes: mergedSentWishes };
        setSentWishesState(mergedSentWishes);
        if (!restoredSections.includes('Wishes')) restoredSections.push('Wishes');
      }

      if (Object.keys(pkg.snoozedQuietUntil).length > 0) {
        const nowMs = Date.now();
        const mergedSnoozed: Record<string, number> = { ...stateRef.current.snoozedQuietUntil };
        Object.entries(pkg.snoozedQuietUntil).forEach(([k, until]) => {
          if (until > nowMs) {
            mergedSnoozed[k] = Math.max(mergedSnoozed[k] ?? 0, until);
          }
        });
        const cleanSnoozed = sanitizeSnoozedQuietUntil(mergedSnoozed);
        stateRef.current = { ...stateRef.current, snoozedQuietUntil: cleanSnoozed };
        setSnoozedQuietUntilState(cleanSnoozed);
        restoredSections.push('Reconnect Progress');
      }

      if (pkg.reconnectProgress && pkg.reconnectProgress.weekKey === getEatWeekKey()) {
        const current = sanitizeReconnectProgress(stateRef.current.reconnectProgress);
        const mergedKeys = Array.from(
          new Set([...current.contactedKeys, ...pkg.reconnectProgress.contactedKeys]),
        ).slice(0, 200);
        const nextReconnect: ReconnectProgressRecord = {
          weekKey: current.weekKey,
          contactedKeys: mergedKeys,
        };
        stateRef.current = { ...stateRef.current, reconnectProgress: nextReconnect };
        setReconnectProgressState(nextReconnect);
        if (!restoredSections.includes('Reconnect Progress')) {
          restoredSections.push('Reconnect Progress');
        }
      }

      return {
        callsAdded: callCounts.added,
        callsDuplicates: callCounts.duplicates,
        callsMerged: callCounts.merged ?? 0,
        contactsAdded,
        contactsUpdated,
        scheduledAdded,
        tagsAdded,
        restoredSections,
      };
    },
    [
      addCall,
      addCustomTag,
      customTags,
      ensureWorkspaceReady,
      persistWorkspaceToCloud,
      requireSignedInUser,
      systemIsDark,
    ],
  );

  const patchCall = useCallback(
    (id: string, patch: CallPatch, options?: { applyTagToContact?: boolean }) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      triggerHaptic('success');
      const existingCall = stateRef.current.calls.find((c) => c.id === id);
      if (!existingCall) return;

      const cleanTag = patch.tag !== undefined ? (patch.tag?.trim() || null) : existingCall.tag;
      if (cleanTag) {
        addCustomTag(cleanTag);
      }

      const applyToContact = Boolean(options?.applyTagToContact && patch.tag !== undefined);
      const targetKey = getContactKey(existingCall.number);
      const editedAt = Date.now();

      setCalls((prev) =>
        prev.map((call) => {
          if (call.id === id) {
            return { ...call, ...patch, tag: cleanTag, editedAt };
          }
          if (applyToContact && getContactKey(call.number) === targetKey) {
            return {
              ...call,
              tag: cleanTag,
              name: patch.name !== undefined ? patch.name || call.name : call.name,
              editedAt,
            };
          }
          return call;
        }),
      );

      if (applyToContact) {
        const prevProfile = stateRef.current.contacts[targetKey];
        const nextProfile: ContactProfile = healContactProfile({
          key: targetKey,
          number: prevProfile?.number || existingCall.number,
          name:
            (patch.name !== undefined ? patch.name?.trim() : '') ||
            prevProfile?.name ||
            existingCall.name ||
            existingCall.number,
          tag: cleanTag ?? '',
          birthday: prevProfile?.birthday ?? null,
          events: prevProfile?.events ?? [],
          notes: prevProfile?.notes ?? '',
          updatedAt: Date.now(),
        });
        setContacts((prev) => ({ ...prev, [targetKey]: nextProfile }));
      }

      const updatedCall = { ...existingCall, ...patch, tag: cleanTag };
      const tagNotePoint = createTagOrNotePointEntry(updatedCall, stateRef.current.pointsHistory);
      if (tagNotePoint) {
        const mergedHistory = mergePointsHistory(stateRef.current.pointsHistory, [tagNotePoint]).merged;
        stateRef.current = { ...stateRef.current, pointsHistory: mergedHistory };
        setPointsHistoryState(mergedHistory);
        const badgeResult = reconcileBadges(
          stateRef.current.streaks,
          mergedHistory,
          stateRef.current.badges,
        );
        if (badgeResult.badges.length !== stateRef.current.badges.length || badgeResult.newlyUnlocked.length > 0) {
          stateRef.current = { ...stateRef.current, badges: badgeResult.badges };
          setBadgesState(badgeResult.badges);
        }
        showNotice(`+${POINTS_CONFIG.CALL_TAG_OR_NOTE} pts earned for tagging/noting a call`, 'success');
      }
    },
    [addCustomTag, requireLocalAccountUid, showNotice],
  );

  const removeCall = useCallback(
    (id: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      triggerHaptic('warning');
      const removed = stateRef.current.calls.find((call) => call.id === id);
      if (removed) {
        const key = callDeletionKey(removed);
        void updateCallDeletions(uid, (current) => ({
          ...current,
          entries: mergeCallDeletionEntries(current.entries, { [key]: Date.now() }),
        }));
      }
      setCalls((prev) => prev.filter((call) => call.id !== id));
    },
    [requireLocalAccountUid, updateCallDeletions],
  );

  const clearCalls = useCallback(() => {
    const uid = requireLocalAccountUid();
    if (!uid) return;
    // Hides what is cleared from later cloud reads; the next sync re-reads the cloud so it keeps its copy.
    void updateCallDeletions(uid, (current) => ({ ...current, hiddenBefore: Date.now() }));
    resetCloudCallBatchCache(uid);
    setCalls([]);
    setDismissedMissedArray([]);
    showNotice(
      stateRef.current.callLogSyncEnabled
        ? 'Call history cleared on this device. Your cloud copy is kept until you delete it.'
        : 'Call history cleared.',
      'warning',
    );
  }, [requireLocalAccountUid, showNotice, updateCallDeletions]);

  const mergeContacts = useCallback(
    (sourceNumber: string, targetNumber: string, targetName: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const sourceNorm = normaliseEthPhone(sourceNumber);
      const cleanTargetNumber = targetNumber.trim();
      const cleanName = targetName.trim() || null;

      setCalls((prev) =>
        prev.map((call) => {
          if (
            call.number === sourceNumber ||
            normaliseEthPhone(call.number) === sourceNorm
          ) {
            return {
              ...call,
              number: cleanTargetNumber,
              name: cleanName ?? call.name,
            };
          }
          if (call.number === cleanTargetNumber && cleanName && !call.name) {
            return { ...call, name: cleanName };
          }
          return call;
        }),
      );

      showNotice(`Merged into ${cleanName ?? cleanTargetNumber}.`, 'success');
    },
    [requireLocalAccountUid, showNotice],
  );

  const upsertContactProfile = useCallback(
    (profile: ContactProfile) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      triggerHaptic('success');
      const key = profile.key || getContactKey(profile.number);
      const cleanProfile: ContactProfile = healContactProfile({
        ...profile,
        key,
        updatedAt: Date.now(),
      });
      if (cleanProfile.tag.trim()) {
        addCustomTag(cleanProfile.tag);
      }
      setContacts((prev) => ({ ...prev, [key]: cleanProfile }));

      const nextTag = cleanProfile.tag.trim() || null;
      setCalls((prev) =>
        prev.map((call) => {
          if (getContactKey(call.number) !== key) return call;
          const nextName =
            cleanProfile.name.trim() && cleanProfile.name.trim() !== cleanProfile.number
              ? cleanProfile.name.trim()
              : call.name;
          if (call.name === nextName && (call.tag || null) === nextTag) return call;
          return {
            ...call,
            name: nextName,
            tag: nextTag,
            editedAt: Date.now(),
          };
        }),
      );
    },
    [addCustomTag, requireLocalAccountUid],
  );

  const removeContactProfile = useCallback(
    (keyOrNumber: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const current = stateRef.current.contacts;
      const key = current[keyOrNumber] ? keyOrNumber : getContactKey(keyOrNumber);
      const removed = current[key];
      if (!removed) return;

      const removedName = removed.name?.trim() ?? '';
      const hasRealName = Boolean(removedName) && !isPhoneLikeName(removedName, removed.number);

      setContacts((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        // If we deleted the primary number of a multi-number contact, promote the first remaining sibling.
        if (hasRealName) {
          const lower = removedName.toLowerCase();
          const remainingSiblings = Object.values(next).filter(
            (p) =>
              p.name?.trim().toLowerCase() === lower && !isPhoneLikeName(p.name, p.number),
          );
          if (
            remainingSiblings.length > 0 &&
            !remainingSiblings.some((p) => p.isPrimary === true)
          ) {
            const promoted = remainingSiblings[0];
            next[promoted.key] = healContactProfile({
              ...promoted,
              isPrimary: true,
              updatedAt: Date.now(),
            });
          }
        }
        return next;
      });
      showNotice('Phone number removed.', 'warning');
    },
    [requireLocalAccountUid, showNotice],
  );

  const addContactPhoneNumber = useCallback(
    (
      contactName: string,
      newNumber: string,
      options?: {
        makePrimary?: boolean;
        tag?: string;
        ensureBaseNumber?: string;
        siblingKeys?: string[];
      },
    ): ContactProfile | null => {
      const uid = requireLocalAccountUid();
      if (!uid) return null;

      const cleanNumber = newNumber.trim();
      const digitsOnly = cleanNumber.replace(/\D/g, '');
      if (!cleanNumber || digitsOnly.length < 3) {
        showNotice('Enter a valid phone number.');
        return null;
      }

      const newKey = getContactKey(cleanNumber);
      if (!newKey) {
        showNotice('Enter a valid phone number.');
        return null;
      }

      const cleanName = contactName.trim();
      const lowerName =
        cleanName && !isPhoneLikeName(cleanName, cleanNumber) ? cleanName.toLowerCase() : '';
      const current = stateRef.current.contacts;
      const existing = current[newKey];

      if (
        existing &&
        lowerName &&
        existing.name?.trim() &&
        !isPhoneLikeName(existing.name, existing.number) &&
        existing.name.trim().toLowerCase() !== lowerName
      ) {
        showNotice(`This number is already saved under ${existing.name.trim()}.`, 'warning');
        return null;
      }

      const now = Date.now();
      const cleanTag = (options?.tag ?? existing?.tag ?? '').trim();
      if (cleanTag) addCustomTag(cleanTag);
      const makePrimary = Boolean(options?.makePrimary);

      const newProfile: ContactProfile = healContactProfile({
        key: newKey,
        number: cleanNumber,
        name: cleanName || existing?.name || cleanNumber,
        tag: cleanTag,
        birthday: existing?.birthday ?? null,
        events: existing?.events ?? [],
        notes: existing?.notes ?? '',
        telegramUsername: existing?.telegramUsername,
        instagramUsername: existing?.instagramUsername,
        isPrimary: makePrimary ? true : existing?.isPrimary,
        updatedAt: now,
      });

      const siblingKeySet = new Set<string>(options?.siblingKeys ?? []);
      const baseNum = options?.ensureBaseNumber?.trim() || '';
      const baseKey = baseNum ? getContactKey(baseNum) : '';
      if (baseKey && baseKey !== newKey) siblingKeySet.add(baseKey);

      setContacts((prev) => {
        const next: Record<string, ContactProfile> = { ...prev };

        // Ensure base contact is also saved under the same name so both numbers link reliably.
        if (baseKey && baseKey !== newKey && !next[baseKey] && lowerName) {
          next[baseKey] = healContactProfile({
            key: baseKey,
            number: baseNum,
            name: cleanName,
            tag: cleanTag,
            birthday: null,
            events: [],
            notes: '',
            isPrimary: !makePrimary ? true : undefined,
            updatedAt: now,
          });
        }

        // Collect all siblings sharing this contact name or passed explicitly.
        Object.values(next).forEach((p) => {
          if (p.key === newKey) return;
          const matchesName =
            lowerName &&
            p.name?.trim().toLowerCase() === lowerName &&
            !isPhoneLikeName(p.name, p.number);
          if (matchesName || siblingKeySet.has(p.key)) {
            if (makePrimary && p.isPrimary) {
              const cleared = { ...p, updatedAt: now };
              delete cleared.isPrimary;
              next[p.key] = healContactProfile(cleared);
            }
          }
        });

        next[newKey] = newProfile;
        return next;
      });

      const nextTag = cleanTag || null;
      setCalls((prev) =>
        prev.map((call) => {
          if (getContactKey(call.number) !== newKey) return call;
          const nextName =
            newProfile.name.trim() && newProfile.name.trim() !== newProfile.number
              ? newProfile.name.trim()
              : call.name;
          if (call.name === nextName && (call.tag || null) === nextTag) return call;
          return { ...call, name: nextName, tag: nextTag, editedAt: Date.now() };
        }),
      );

      triggerHaptic('success');
      showNotice(
        makePrimary
          ? `Added ${cleanNumber} as primary number.`
          : `Added ${cleanNumber} to ${newProfile.name}.`,
        'success',
      );
      return newProfile;
    },
    [addCustomTag, requireLocalAccountUid, showNotice],
  );

  const updateContactPhoneNumber = useCallback(
    (
      oldKeyOrNumber: string,
      newNumber: string,
      options?: {
        fallbackName?: string;
        fallbackTag?: string;
      },
    ): ContactProfile | null => {
      const uid = requireLocalAccountUid();
      if (!uid) return null;

      const cleanNewNumber = newNumber.trim();
      const digitsOnly = cleanNewNumber.replace(/\D/g, '');
      if (!cleanNewNumber || digitsOnly.length < 3) {
        showNotice('Enter a valid phone number.');
        return null;
      }

      const newKey = getContactKey(cleanNewNumber);
      if (!newKey) {
        showNotice('Enter a valid phone number.');
        return null;
      }

      const current = stateRef.current.contacts;
      const oldKey = current[oldKeyOrNumber] ? oldKeyOrNumber : getContactKey(oldKeyOrNumber);
      const oldProfile = current[oldKey];
      const baseName = (oldProfile?.name || options?.fallbackName || cleanNewNumber).trim();
      const baseTag = (oldProfile?.tag || options?.fallbackTag || '').trim();
      const targetExisting = newKey !== oldKey ? current[newKey] : undefined;

      if (
        targetExisting &&
        targetExisting.name?.trim() &&
        !isPhoneLikeName(targetExisting.name, targetExisting.number) &&
        !isPhoneLikeName(baseName, cleanNewNumber) &&
        targetExisting.name.trim().toLowerCase() !== baseName.toLowerCase()
      ) {
        showNotice(`That number already belongs to ${targetExisting.name.trim()}.`, 'warning');
        return null;
      }

      const now = Date.now();
      const mergedEvents = [
        ...(oldProfile?.events ?? []),
        ...(targetExisting?.events ?? []).filter(
          (ev) =>
            !(oldProfile?.events ?? []).some(
              (o) => o.title === ev.title && o.month === ev.month && o.day === ev.day,
            ),
        ),
      ];

      const updatedProfile: ContactProfile = healContactProfile({
        key: newKey,
        number: cleanNewNumber,
        name: baseName,
        tag: baseTag || targetExisting?.tag || '',
        birthday: oldProfile?.birthday ?? targetExisting?.birthday ?? null,
        events: mergedEvents,
        notes: oldProfile?.notes || targetExisting?.notes || '',
        telegramUsername: oldProfile?.telegramUsername || targetExisting?.telegramUsername,
        instagramUsername: oldProfile?.instagramUsername || targetExisting?.instagramUsername,
        isPrimary: oldProfile?.isPrimary || targetExisting?.isPrimary ? true : undefined,
        updatedAt: now,
      });

      setContacts((prev) => {
        const next = { ...prev };
        if (oldKey && oldKey !== newKey) {
          delete next[oldKey];
        }
        next[newKey] = updatedProfile;
        return next;
      });

      if (oldKey && oldKey !== newKey) {
        setFavoritesArray((prev) => {
          const hadOld = prev.some((f) => f === oldKey || getContactKey(f) === oldKey);
          if (!hadOld) return prev;
          const filtered = prev.filter((f) => f !== oldKey && getContactKey(f) !== oldKey);
          if (!filtered.includes(newKey)) filtered.push(newKey);
          return filtered;
        });

        setScheduledCalls((prev) =>
          prev.map((s) =>
            s.status === 'pending' && getContactKey(s.number) === oldKey
              ? { ...s, number: cleanNewNumber, name: updatedProfile.name }
              : s,
          ),
        );
      }

      const nextTag = updatedProfile.tag.trim() || null;
      setCalls((prev) =>
        prev.map((call) => {
          if (getContactKey(call.number) !== newKey) return call;
          const nextName =
            updatedProfile.name.trim() && updatedProfile.name.trim() !== updatedProfile.number
              ? updatedProfile.name.trim()
              : call.name;
          if (call.name === nextName && (call.tag || null) === nextTag) return call;
          return { ...call, name: nextName, tag: nextTag, editedAt: Date.now() };
        }),
      );

      triggerHaptic('success');
      showNotice(`Updated phone number to ${cleanNewNumber}.`, 'success');
      return updatedProfile;
    },
    [requireLocalAccountUid, showNotice],
  );

  const setPrimaryContactPhone = useCallback(
    (
      keyOrNumber: string,
      makePrimary: boolean,
      options?: {
        contactName?: string;
        tag?: string;
        linkedNumbers?: Array<{ key: string; number: string }>;
      },
    ) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;

      const current = stateRef.current.contacts;
      const targetKey = current[keyOrNumber] ? keyOrNumber : getContactKey(keyOrNumber);
      if (!targetKey) return;

      const existingTarget = current[targetKey];
      const linkedList = options?.linkedNumbers ?? [];
      const targetNumber =
        existingTarget?.number ||
        linkedList.find((item) => item.key === targetKey)?.number ||
        keyOrNumber;
      const resolvedName = (
        options?.contactName ||
        existingTarget?.name ||
        targetNumber
      ).trim();
      const resolvedTag = (options?.tag || existingTarget?.tag || '').trim();
      const lowerName =
        resolvedName && !isPhoneLikeName(resolvedName, targetNumber)
          ? resolvedName.toLowerCase()
          : '';

      const siblingKeys = new Set<string>();
      linkedList.forEach((item) => {
        if (item.key) siblingKeys.add(item.key);
      });
      if (lowerName) {
        Object.values(current).forEach((p) => {
          if (
            p.name?.trim().toLowerCase() === lowerName &&
            !isPhoneLikeName(p.name, p.number)
          ) {
            siblingKeys.add(p.key);
          }
        });
      }
      siblingKeys.add(targetKey);

      const otherKeys = Array.from(siblingKeys).filter((k) => k !== targetKey);
      if (!makePrimary && otherKeys.length === 0) {
        showNotice('Add another number first to make this one secondary.');
        return;
      }

      const now = Date.now();
      const promotedKey = makePrimary ? targetKey : otherKeys[0];
      const promotedNumber =
        current[promotedKey]?.number ||
        linkedList.find((item) => item.key === promotedKey)?.number ||
        promotedKey;

      setContacts((prev) => {
        const next: Record<string, ContactProfile> = { ...prev };

        // Ensure every sibling being toggled is persisted so primary/secondary ordering sticks.
        siblingKeys.forEach((k) => {
          const prevProfile = next[k];
          const num =
            prevProfile?.number ||
            linkedList.find((item) => item.key === k)?.number ||
            k;
          const isThisPrimary = k === promotedKey;
          if (!prevProfile && !isThisPrimary && k !== targetKey) return;
          const base: ContactProfile = prevProfile
            ? { ...prevProfile, updatedAt: now }
            : {
                key: k,
                number: num,
                name: resolvedName,
                tag: resolvedTag,
                birthday: null,
                events: [],
                notes: '',
                updatedAt: now,
              };
          if (isThisPrimary) {
            base.isPrimary = true;
          } else {
            delete base.isPrimary;
          }
          next[k] = healContactProfile(base);
        });

        return next;
      });

      triggerHaptic('success');
      if (makePrimary) {
        showNotice(`Set ${targetNumber} as primary number.`, 'success');
      } else {
        showNotice(`Set ${targetNumber} as secondary (${promotedNumber} is now primary).`, 'success');
      }
    },
    [requireLocalAccountUid, showNotice],
  );

  const getContactProfile = useCallback(
    (number: string): ContactProfile | null => {
      const key = getContactKey(number);
      return contacts[key] ?? null;
    },
    [contacts],
  );

  const scheduleCall = useCallback(
    (input: ScheduleCallInput): ScheduledCall | null => {
      const number = input.number.trim();
      if (!number) {
        showNotice('Enter a valid phone number.', 'warning');
        return null;
      }
      const timeCheck = validateScheduledTime(input.scheduledFor);
      if (timeCheck.ok === false) {
        showNotice(timeCheck.reason, 'warning');
        return null;
      }
      const key = getContactKey(number);
      const resolvedName = input.name?.trim() || contacts[key]?.name || null;
      const item: ScheduledCall = {
        id: `sched-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        number,
        name: resolvedName,
        scheduledFor: timeCheck.scheduledFor,
        note: input.note?.trim() || null,
        sourceCallId: input.sourceCallId ?? null,
        status: 'pending',
        notifiedAt: null,
        createdAt: Date.now(),
      };
      const uid = requireLocalAccountUid();
      if (!uid) return null;

      setScheduledCalls((prev) =>
        [item, ...prev].sort((a, b) => a.scheduledFor - b.scheduledFor),
      );
      let nextDismissed = stateRef.current.dismissedMissedArray;
      if (input.sourceCallId && !nextDismissed.includes(input.sourceCallId)) {
        nextDismissed = [...nextDismissed, input.sourceCallId];
        setDismissedMissedArray(nextDismissed);
      }

      const notifyLabel = formatDisplayNameOrPhone(resolvedName, number);

      if (isNativeCapacitor() && hasNativeNotificationsPlugin()) {
        const title = `Call reminder: ${notifyLabel}`;
        const body = item.note || `Scheduled call to ${number}`;
        const sig = `${item.scheduledFor}|${title}|${body}|${nativeAlarmReliability.exactAlarm}`;

        const scheduleNatively = async () => {
          if (!alertTypePrefs.scheduledCalls || mutedAlertKeys.includes(`contact:${getContactKey(item.number)}`)) {
            showNotice('Reminder saved. Scheduled alerts are off or this contact is muted.', 'warning');
            return;
          }
          let canDeliver = notificationsEnabled;
          if (notificationPermissionRef.current === 'prompt') {
            const st = await requestAlertPermissions();
            if (st === 'granted') {
              canDeliver = true;
            }
          }
          if (!canDeliver) {
            showNotice(
              `Saved reminder with ${notifyLabel}. Enable notifications for closed-app alerts.`,
              'warning',
            );
            return;
          }

          nativeScheduledSigRef.current.set(item.id, sig);
          const res = await scheduleNativeNotificationDetailed(
            item.id,
            title,
            body,
            item.scheduledFor,
            {
              category: 'schedule',
              number: item.number,
              contactKey: getContactKey(item.number),
              eventId: item.id,
              muteKey: `sched:${item.id}`,
            },
          );
          if (!res.scheduled && nativeScheduledSigRef.current.get(item.id) === sig) {
            nativeScheduledSigRef.current.delete(item.id);
          }
          if (!res.scheduled) {
            showNotice(
              `Saved reminder with ${notifyLabel}. Android could not confirm the background alarm.`,
              'warning',
            );
          } else if (res.mode === 'inexact') {
            showNotice(
              `Scheduled with ${notifyLabel} — allow Alarms & reminders in App Permissions so closed-app alerts ring on time.`,
              'warning',
            );
          } else {
            showNotice(`Scheduled call with ${notifyLabel}.`, 'success');
          }
          void refreshNativeAlarmReliability();
        };

        void scheduleNatively();
      } else {
        showNotice(`Scheduled call with ${notifyLabel}.`, 'success');
      }

      return item;
    },
    [
      contacts,
      mutedAlertKeys, alertTypePrefs.scheduledCalls,
      nativeAlarmReliability.exactAlarm,
      notificationsEnabled,
      refreshNativeAlarmReliability,
      requestAlertPermissions,
      requireLocalAccountUid,
      showNotice,
    ],
  );

  const completeScheduledCall = useCallback(
    (id: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      nativeScheduledSigRef.current.delete(id);
      if (isNativeCapacitor() && hasNativeNotificationsPlugin()) {
        void cancelNativeNotification(id);
      }
      setScheduledCalls((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: 'completed' } : item)),
      );
      showNotice('Scheduled call marked done.', 'success');
    },
    [requireLocalAccountUid, showNotice],
  );

  const snoozeScheduledCall = useCallback(
    (id: string, minutes: number, customNextTime?: number, skipNativeAlarm?: boolean) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const nextTime =
        typeof customNextTime === 'number' && customNextTime > 0
          ? customNextTime
          : Date.now() + minutes * 60_000;
      const existingItem = stateRef.current.scheduledCalls.find((item) => item.id === id);
      const updatedItem: ScheduledCall | null = existingItem
        ? {
            ...existingItem,
            scheduledFor: nextTime,
            status: 'pending' as const,
            notifiedAt: null,
          }
        : null;
      setScheduledCalls((prev) =>
        prev
          .map((item) =>
            item.id === id
              ? {
                  ...item,
                  scheduledFor: nextTime,
                  status: 'pending' as const,
                  notifiedAt: null,
                }
              : item,
          )
          .sort((a, b) => a.scheduledFor - b.scheduledFor),
      );
      if (updatedItem && isNativeCapacitor() && hasNativeNotificationsPlugin()) {
        const snoozeLabel = formatDisplayNameOrPhone(updatedItem.name, updatedItem.number);
        const title = `Call reminder: ${snoozeLabel}`;
        const body = updatedItem.note || `Scheduled call to ${updatedItem.number}`;
        const sig = `${nextTime}|${title}|${body}|${nativeAlarmReliability.exactAlarm}`;
        if (skipNativeAlarm) {
          nativeScheduledSigRef.current.set(id, sig);
        } else if (notificationsEnabled && alertTypePrefs.scheduledCalls &&
          !mutedAlertKeys.includes(`contact:${getContactKey(updatedItem.number)}`) &&
          !mutedAlertKeys.includes(`sched:${id}`)) {
          nativeScheduledSigRef.current.set(id, sig);
          void scheduleNativeNotificationDetailed(
            id,
            title,
            body,
            nextTime,
            {
              category: 'schedule',
              number: updatedItem.number,
              contactKey: getContactKey(updatedItem.number),
              eventId: id,
              muteKey: `sched:${id}`,
            },
          ).then((res) => {
            if (!res.scheduled && nativeScheduledSigRef.current.get(id) === sig) {
              nativeScheduledSigRef.current.delete(id);
            }
          });
        }
      }
      showNotice(customNextTime ? 'Reminder time updated.' : `Snoozed reminder by ${minutes} minutes.`, 'tap');
    },
    [
      nativeAlarmReliability.exactAlarm, alertTypePrefs.scheduledCalls, mutedAlertKeys,
      notificationsEnabled,
      requireLocalAccountUid,
      showNotice,
    ],
  );

  const removeScheduledCall = useCallback(
    (id: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      nativeScheduledSigRef.current.delete(id);
      if (isNativeCapacitor() && hasNativeNotificationsPlugin()) {
        void cancelNativeNotification(id);
      }
      setScheduledCalls((prev) => prev.filter((item) => item.id !== id));
      showNotice('Scheduled call removed.', 'warning');
    },
    [requireLocalAccountUid, showNotice],
  );

  const dismissMissedCall = useCallback(
    (id: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const current = stateRef.current.dismissedMissedArray;
      if (current.includes(id)) return;
      triggerHaptic('tap');
      const next = [...current, id];
      setDismissedMissedArray(next);
    },
    [requireLocalAccountUid],
  );

  const dismissLongGapCall = useCallback(
    (callId: string) => {
      const token = `longgap:${callId}`;
      setReadAlertKeys((prev) =>
        prev.includes(token) ? prev : [token, ...prev].slice(0, 600),
      );
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const current = stateRef.current.dismissedMissedArray;
      if (current.includes(token)) return;
      triggerHaptic('tap');
      setDismissedMissedArray([token, ...current].slice(0, 500));
    },
    [requireLocalAccountUid],
  );

  const muteAlertKey = useCallback(
    (rawKey: string) => {
      const key = clampStr(rawKey.trim(), 128);
      if (!key) return;
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const current = stateRef.current.mutedAlertKeys;
      if (current.includes(key)) return;
      triggerHaptic('tap');
      const next = [key, ...current].slice(0, 200);
      setMutedAlertKeys(next);
      showNotice('Muted alerts for this contact/event.');
    },
    [requireLocalAccountUid, showNotice],
  );

  const unmuteAlertKey = useCallback(
    (rawKey: string) => {
      const key = rawKey.trim();
      if (!key) return;
      const uid = requireLocalAccountUid();
      if (!uid) return;
      triggerHaptic('tap');
      const next = stateRef.current.mutedAlertKeys.filter((item) => item !== key);
      setMutedAlertKeys(next);
      showNotice('Alerts unmuted.', 'success');
    },
    [requireLocalAccountUid, showNotice],
  );

  const updateUserProfile = useCallback(
    async (input: UpdateUserProfileInput): Promise<AuthActionResult> => {
      const liveFirebaseUser = auth.currentUser?.emailVerified ? auth.currentUser : null;
      const telegramCached =
        !liveFirebaseUser && cachedSessionRef.current?.providerId === 'telegram'
          ? cachedSessionRef.current
          : null;
      const targetUid = liveFirebaseUser?.uid ?? telegramCached?.uid ?? null;
      if (!targetUid) {
        requireSignedInUser('Sign in to update your profile.');
        return { ok: false, error: 'Sign in required.' };
      }

      const cleanName = clampStr(input.displayName.trim(), 120);
      if (!cleanName) {
        return { ok: false, error: 'Username cannot be empty.' };
      }
      const cleanPhone =
        input.phone !== undefined
          ? input.phone?.trim()
            ? clampStr(input.phone.trim(), 40)
            : null
          : accountMetaRef.current.phone;
      const cleanBio =
        input.bio !== undefined
          ? input.bio?.trim()
            ? clampStr(input.bio.trim(), 160)
            : null
          : accountMetaRef.current.bio;
      const cleanPhoto =
        input.photoURL !== undefined
          ? input.photoURL?.trim()
            ? clampStr(input.photoURL.trim(), 500)
            : null
          : accountMetaRef.current.photoExplicitlySet
            ? accountMetaRef.current.photoURL
            : (accountMetaRef.current.photoURL ?? liveFirebaseUser?.photoURL ?? null);

      const savedAt = Date.now();
      lastLocalProfileChangeAtRef.current = savedAt;
      localProfileUpdatedAtRef.current = savedAt;
      accountMetaRef.current = {
        ...accountMetaRef.current,
        phone: cleanPhone,
        bio: cleanBio,
        photoURL: cleanPhoto,
        photoExplicitlySet: true,
      };
      stateRef.current = {
        ...stateRef.current,
        profileName: cleanName,
        userPhotoUrl: cleanPhoto,
        userBio: cleanBio ?? '',
      };
      setProfileNameState(cleanName);
      setUserPhone(cleanPhone);
      setUserBioState(cleanBio ?? '');
      setUserPhotoUrlState(cleanPhoto);

      if (telegramCached) {
        setCachedSession({
          ...telegramCached,
          displayName: cleanName,
        });
      }

      // 1) Persist immediately to per-UID IndexedDB (~5ms) so reloads & offline restarts never revert profile edits.
      await idbSetScopedBatch(targetUid, [
        { key: 'profile', value: cleanName },
        { key: 'userPhone', value: cleanPhone ?? PHOTO_CLEARED_SENTINEL },
        { key: 'photoUrl', value: cleanPhoto ?? PHOTO_CLEARED_SENTINEL },
        { key: 'userBio', value: cleanBio ?? '' },
        { key: 'profileUpdatedAt', value: savedAt },
      ]);

      showNotice('Profile updated.', 'success');

      // 2) Sync Firebase Auth, userRegistry, and users/{uid} in parallel in the background when signed into Firebase
      if (liveFirebaseUser) {
        const user = liveFirebaseUser;
        void (async () => {
          const syncWorkspace = async (): Promise<boolean> => {
            try {
              await ensureWorkspaceReady(user.uid);
              const userDocRef = doc(db, 'users', user.uid);
              if (userDocDiagRef.current.exists && !userDocDiagRef.current.hasLegacyKeys) {
                try {
                  await updateDoc(userDocRef, {
                    displayName: cleanName,
                    phone: cleanPhone,
                    bio: cleanBio,
                    photoURL: cleanPhoto,
                    syncedAt: serverTimestamp(),
                  });
                  return true;
                } catch {
                  try {
                    await updateDoc(userDocRef, {
                      displayName: cleanName,
                      phone: cleanPhone,
                      photoURL: cleanPhoto,
                      syncedAt: serverTimestamp(),
                    });
                    return true;
                  } catch {
                    return false;
                  }
                }
              }
              return await persistWorkspaceToCloud(
                user,
                {
                  profileName: cleanName,
                  phone: cleanPhone,
                  bio: cleanBio,
                  photoURL: cleanPhoto,
                },
                { silentOnPermissionDenied: true },
              ).catch(() => false);
            } catch {
              return false;
            }
          };

          const [, , workspaceRes] = await Promise.allSettled([
            updateProfile(user, {
              displayName: cleanName,
              photoURL: cleanPhoto ?? '',
            }),
            syncUserRegistry(user, cleanName, cleanPhone, cleanPhoto, cleanBio),
            syncWorkspace(),
          ]);

          if (
            workspaceRes.status === 'fulfilled' &&
            workspaceRes.value &&
            localProfileUpdatedAtRef.current === savedAt
          ) {
            setSyncStatus('synced');
            setLastSyncedAt(Date.now());
          }
        })();
      }

      return { ok: true };
    },
    [ensureWorkspaceReady, persistWorkspaceToCloud, requireSignedInUser, setCachedSession, showNotice, syncUserRegistry],
  );

  const changeUserPassword = useCallback(
    async (input: ChangePasswordInput): Promise<AuthActionResult> => {
      const user = requireSignedInUser('Sign in to change your password.');
      if (!user || !user.email) return { ok: false, error: 'Sign in required.' };

      if (detectAuthProvider(user) === 'google') {
        return {
          ok: false,
          error: 'Google accounts manage their password directly in Google Account settings.',
        };
      }
      if (!input.currentPassword) {
        return { ok: false, error: 'Enter your current password.' };
      }
      if (input.newPassword.length < 6) {
        return { ok: false, error: 'New password must be at least 6 characters.' };
      }
      if (input.newPassword !== input.confirmPassword) {
        return { ok: false, error: 'New password and confirmation do not match.' };
      }

      try {
        const cred = EmailAuthProvider.credential(user.email, input.currentPassword);
        await reauthenticateWithCredential(user, cred);
        await updatePassword(user, input.newPassword);
        lastPasswordCredRef.current = {
          uid: user.uid,
          email: user.email,
          password: input.newPassword,
        };
        if (
          hasNativeBiometricPlugin() &&
          biometricStatusRef.current?.hasSavedLogin &&
          biometricStatusRef.current?.savedUid === user.uid &&
          biometricStatusRef.current?.savedProvider === 'password'
        ) {
          try {
            const displayName =
              stateRef.current.profileName || user.displayName || user.email.split('@')[0];
            const res = await runWithResumeLockSuppressed(() =>
              saveNativeBiometricLogin({
                uid: user.uid,
                email: user.email!,
                provider: 'password',
                password: input.newPassword,
                displayName,
              }),
            );
            if (!res.saved) {
              await clearNativeBiometricLogin();
              showNotice(
                'Password updated. Re-enable Fingerprint Sign-In in Settings → Security to save your new password.',
                'warning',
              );
              await refreshBiometricStatus();
              return { ok: true };
            }
            await refreshBiometricStatus();
          } catch {
            await clearNativeBiometricLogin();
            await refreshBiometricStatus();
          }
        }
        showNotice('Password updated successfully.', 'success');
        return { ok: true };
      } catch (error) {
        const code = (error as { code?: string })?.code ?? '';
        if (
          code === 'auth/wrong-password' ||
          code === 'auth/invalid-credential'
        ) {
          return { ok: false, error: 'Current password is incorrect.' };
        }
        if (code === 'auth/requires-recent-login') {
          return { ok: false, error: 'Please sign out and sign in again before changing password.' };
        }
        return {
          ok: false,
          error: mapFirebaseAuthError(error, 'Could not update password right now.'),
        };
      }
    },
    [refreshBiometricStatus, requireSignedInUser, runWithResumeLockSuppressed, showNotice],
  );

  // Listen to native notification action button taps (Call, +15m, Snooze, Wish, Remind later, View, Clear, Mute)
  useEffect(() => {
    if (!isNativeCapacitor() || !hasNativeNotificationsPlugin()) return;
    let cancelled = false;
    let unsub: (() => void) | null = null;

    const handleAction = (event: NotificationActionEvent) => {
      const action = event.actionId;
      const targetId = event.eventId || event.idKey || '';
      const number = event.number?.trim() || '';

      if (action === 'shortcut_reminders') {
        setNotificationActionTarget({ openReminders: 'action' });
        return;
      }
      if (action === 'shortcut_analytics') {
        setNotificationActionTarget({ tab: 'analytics' });
        return;
      }
      if (action === 'shortcut_usage') {
        setNotificationActionTarget({ tab: 'usage' });
        return;
      }
      if (action === 'shortcut_calendar') {
        setNotificationActionTarget({ tab: 'calendar' });
        return;
      }

      if (action === 'call') {
        if (targetId && stateRef.current.scheduledCalls.some((s) => s.id === targetId)) {
          completeScheduledCall(targetId);
        }
        if (number) {
          if (!event.handledNatively) {
            window.location.href = `tel:${number}`;
          }
        } else {
          setNotificationActionTarget({ openReminders: 'action' });
        }
        return;
      }

      if (action === 'snooze_15m' || action === 'snooze_60m') {
        const mins = action === 'snooze_15m' ? 15 : 60;
        const baseTs =
          event.timestamp && event.timestamp > 0 ? event.timestamp : Date.now();
        const snoozeUntil = baseTs + mins * 60_000;
        if (targetId && stateRef.current.scheduledCalls.some((s) => s.id === targetId)) {
          if (event.handledNatively && snoozeUntil <= Date.now()) {
            setScheduledCalls((prev) =>
              prev
                .map((item) =>
                  item.id === targetId && item.scheduledFor < snoozeUntil
                    ? {
                        ...item,
                        scheduledFor: snoozeUntil,
                        status: 'pending' as const,
                        notifiedAt: item.notifiedAt ?? snoozeUntil,
                      }
                    : item,
                )
                .sort((a, b) => a.scheduledFor - b.scheduledFor),
            );
            return;
          }
          snoozeScheduledCall(targetId, mins, snoozeUntil, Boolean(event.handledNatively));
        } else if (number && !event.handledNatively && snoozeUntil > Date.now()) {
          scheduleCall({
            number,
            scheduledFor: snoozeUntil,
            note: event.title || 'Follow-up call',
          });
        }
        return;
      }

      if (action === 'remind_later') {
        if (!event.handledNatively) {
          const nextMs = Date.now() + 2 * 60 * 60_000;
          const idKey = `${event.idKey || event.eventId || 'remind'}-later-${nextMs}`;
          void scheduleNativeNotification(
            idKey,
            event.title || 'Reminder',
            event.body || 'Tap to view reminder details.',
            nextMs,
            {
              category: event.category ?? 'other',
              number: event.number ?? null,
              contactKey: event.contactKey ?? null,
              eventId: event.eventId ?? null,
              muteKey: event.muteKey ?? null,
              wishText: event.wishText ?? null,
              occasionType: event.occasionType ?? null,
              occasionKey: event.occasionKey ?? null,
            },
          );
        }
        showNotice('Reminder postponed by 2 hours.');
        return;
      }

      if (action === 'wish') {
        if (number) {
          const cKey = event.contactKey || getContactKey(number);
          const profile = stateRef.current.contacts[cKey];
          const resolvedName =
            profile?.name?.trim() ||
            formatDisplayNameOrPhone(event.title, number) ||
            number;
          const occasionType =
            event.occasionType ??
            (event.category === 'birthday'
              ? 'birthday'
              : event.category === 'holiday'
                ? 'holiday'
                : 'birthday');
          setWishComposerRequest({
            contactNumber: number,
            contactName: resolvedName,
            contactKey: cKey,
            tag: profile?.tag || undefined,
            occasionType,
            occasionKey: event.occasionKey || event.eventId || occasionType,
            occasionName: event.title || (occasionType === 'birthday' ? 'Birthday' : 'Celebration'),
            initialText: event.wishText || undefined,
            telegramUsername: profile?.telegramUsername,
            instagramUsername: profile?.instagramUsername,
          });
        } else {
          setNotificationActionTarget({ openReminders: 'wishes' });
        }
        return;
      }

      if (action === 'clear') {
        if (event.category === 'summary') {
          return;
        }
        if (targetId && stateRef.current.scheduledCalls.some((s) => s.id === targetId)) {
          completeScheduledCall(targetId);
        } else if (targetId) {
          dismissMissedCall(targetId);
        }
        if (event.idKey) void cancelNativeNotification(event.idKey);
        if (
          event.category !== 'update' &&
          event.category !== 'support' &&
          event.category !== 'broadcast'
        ) {
          showNotice('Reminder cleared.');
        }
        return;
      }

      if (action === 'mute') {
        const mKey =
          event.muteKey ||
          (event.contactKey ? `contact:${event.contactKey}` : event.idKey || '');
        if (mKey) {
          muteAlertKey(mKey);
        }
        if (targetId && stateRef.current.scheduledCalls.some((s) => s.id === targetId)) {
          completeScheduledCall(targetId);
        }
        if (event.idKey) void cancelNativeNotification(event.idKey);
        return;
      }

      // Default 'view' / 'open'
      if (event.category === 'summary') {
        setNotificationActionTarget({
          tab: 'analytics',
          analyticsRange: 'yesterday',
          analyticsHighlight: true,
        });
      } else if (event.category === 'update') {
        setNotificationActionTarget({ openUpdateCheck: true });
      } else if (event.category === 'support') {
        if (isAdminRef.current) {
          setNotificationActionTarget({ tab: 'admin' });
        } else {
          setNotificationActionTarget({ openHelpSupport: 'admin' });
        }
      } else if (event.category === 'career') {
        setNotificationActionTarget({
          tab: isAdminRef.current ? 'admin' : 'career',
          openCareerChatPeer: event.eventId
            ? { uid: event.eventId, name: event.contactKey || 'Career Member' }
            : undefined,
        });
      } else if (event.category === 'holiday') {
        setNotificationActionTarget({ openReminders: 'wishes' });
      } else if (number) {
        setNotificationActionTarget({ contactNumber: number });
      } else if (event.category === 'reconnect') {
        setNotificationActionTarget({ openReminders: 'quiet' });
      } else if (event.category === 'birthday') {
        setNotificationActionTarget({ openReminders: 'wishes' });
      } else {
        setNotificationActionTarget({ openReminders: 'action' });
      }
    };

    void subscribeNativeNotificationActions((event) => {
      if (!cancelled) handleAction(event);
    }).then((cleanup) => {
      if (cancelled) cleanup();
      else unsub = cleanup;
    });

    return () => {
      cancelled = true;
      unsub?.();
    };
  }, [completeScheduledCall, dismissMissedCall, muteAlertKey, scheduleCall, showNotice, snoozeScheduledCall]);

  const setTariffs = useCallback(
    (next: TariffConfig) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const clean = sanitizeTariffs(next);
      stateRef.current = { ...stateRef.current, tariffs: clean };
      setTariffsState(clean);
      const liveUser = auth.currentUser;
      if (liveUser && liveUser.emailVerified && liveUser.uid === uid) {
        void ensureWorkspaceReady(uid)
          .then(() => persistWorkspaceToCloud(liveUser, { tariffs: clean }))
          .catch(() => {});
      }
      showNotice('Tariff settings saved.', 'success');
    },
    [ensureWorkspaceReady, persistWorkspaceToCloud, requireLocalAccountUid, showNotice],
  );

  const setSimLabels = useCallback(
    (next: SimLabels) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const clean = sanitizeSimLabels(next);
      stateRef.current = { ...stateRef.current, simLabels: clean };
      setSimLabelsState(clean);
      const liveUser = auth.currentUser;
      if (liveUser && liveUser.emailVerified && liveUser.uid === uid) {
        void ensureWorkspaceReady(uid)
          .then(() => persistWorkspaceToCloud(liveUser, { simLabels: clean }))
          .catch(() => {});
      }
      showNotice('SIM labels saved.', 'success');
    },
    [ensureWorkspaceReady, persistWorkspaceToCloud, requireLocalAccountUid, showNotice],
  );

  const setSimCarriers = useCallback(
    (next: SimCarriers) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const clean = sanitizeSimCarriers(next);
      stateRef.current = { ...stateRef.current, simCarriers: clean };
      setSimCarriersState(clean);
      void idbSetScoped(uid, 'simCarriers', clean);
    },
    [requireLocalAccountUid],
  );

  const setSimSyncPrefs = useCallback(
    async (next: SimSyncPrefs) => {
      const uid = requireLocalAccountUid('Sign in to change SIM tracking preferences.');
      if (!uid) return;
      const prev = stateRef.current.simSyncPrefs;
      const clean = sanitizeSimSyncPrefs(next);
      stateRef.current = { ...stateRef.current, simSyncPrefs: clean };
      setSimSyncPrefsState(clean);
      await idbSetScoped(uid, 'simSyncPrefs', clean);

      if (isNativeCapacitor() && hasNativeCallLogSyncPlugin()) {
        const s = stateRef.current;
        void updateNativeMissedCallSettings({
          enabled:
            s.notificationsEnabled &&
            s.reminderPrefs.missedCallReminderEnabled &&
            s.alertTypePrefs.missedCalls &&
            s.alertSnoozedDate !== toEatDateString(),
          delayMinutes: s.reminderPrefs.missedCallReminderDelayMinutes,
          outgoingReminderEnabled:
            s.notificationsEnabled &&
            s.alertTypePrefs.unansweredOutgoingReminderEnabled !== false &&
            s.alertSnoozedDate !== toEatDateString(),
          outgoingReminderDelayMinutes:
            s.alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10,
          quietHoursEnabled: s.reminderPrefs.quietHoursEnabled,
          quietStartHour: s.reminderPrefs.quietStartHour,
          quietEndHour: s.reminderPrefs.quietEndHour,
          onlySavedContacts: Boolean(s.reminderPrefs.onlySavedContactsReminder),
          sim1Enabled: clean.sim1Enabled,
          sim2Enabled: clean.sim2Enabled,
        });
      }

      const sim1ReEnabled = !prev.sim1Enabled && clean.sim1Enabled;
      const sim2ReEnabled = !prev.sim2Enabled && clean.sim2Enabled;
      const sim1Paused = prev.sim1Enabled && !clean.sim1Enabled;
      const sim2Paused = prev.sim2Enabled && !clean.sim2Enabled;

      if (sim1ReEnabled || sim2ReEnabled) {
        const resumedLabel = sim1ReEnabled && sim2ReEnabled ? 'SIM 1 & SIM 2' : sim1ReEnabled ? 'SIM 1' : 'SIM 2';
        showNotice(`${resumedLabel} resumed — calls restored and syncing.`, 'success');
        if (isNativeCapacitor() && hasNativeCallLogSyncPlugin()) {
          await runPhoneCallSync({
            fullResync: true,
            manual: false,
            simSyncPrefsOverride: clean,
          });
        }
      } else if (sim1Paused || sim2Paused) {
        const pausedLabel = sim1Paused && sim2Paused ? 'SIM 1 & SIM 2' : sim1Paused ? 'SIM 1' : 'SIM 2';
        showNotice(`${pausedLabel} paused — hidden in app & skipped during phone sync.`, 'tap');
      }
    },
    [requireLocalAccountUid, runPhoneCallSync, showNotice],
  );

  const swapSimSlots = useCallback(() => {
    const uid = requireLocalAccountUid();
    if (!uid) return;
    const swapped = swapSimSlotsConfig({
      simLabels: stateRef.current.simLabels,
      simCarriers: stateRef.current.simCarriers,
      tariffs: stateRef.current.tariffs,
      voiceBundles: stateRef.current.voiceBundles,
      simSyncPrefs: stateRef.current.simSyncPrefs,
    });
    const cleanLabels = sanitizeSimLabels(swapped.simLabels);
    const cleanCarriers = sanitizeSimCarriers(swapped.simCarriers);
    const cleanTariffs = sanitizeTariffs(swapped.tariffs);
    const cleanBundles = sanitizeVoiceBundles(swapped.voiceBundles);
    const cleanSyncPrefs = sanitizeSimSyncPrefs(swapped.simSyncPrefs);

    stateRef.current = {
      ...stateRef.current,
      simLabels: cleanLabels,
      simCarriers: cleanCarriers,
      tariffs: cleanTariffs,
      voiceBundles: cleanBundles,
      simSyncPrefs: cleanSyncPrefs,
    };
    setSimLabelsState(cleanLabels);
    setSimCarriersState(cleanCarriers);
    setTariffsState(cleanTariffs);
    setVoiceBundlesState(cleanBundles);
    setSimSyncPrefsState(cleanSyncPrefs);
    void idbSetScoped(uid, 'simCarriers', cleanCarriers);
    void idbSetScoped(uid, 'simSyncPrefs', cleanSyncPrefs);

    const liveUser = auth.currentUser;
    if (liveUser && liveUser.emailVerified && liveUser.uid === uid) {
      void ensureWorkspaceReady(uid)
        .then(() =>
          persistWorkspaceToCloud(liveUser, {
            simLabels: cleanLabels,
            tariffs: cleanTariffs,
            voiceBundles: cleanBundles,
          }),
        )
        .catch(() => {});
    }
    showNotice('Swapped SIM 1 and SIM 2 carriers, rates & packages.', 'success');
  }, [ensureWorkspaceReady, persistWorkspaceToCloud, requireLocalAccountUid, showNotice]);

  const setCalendarPrefs = useCallback(
    (next: CalendarPrefs) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const clean = sanitizeCalendarPrefs(next);
      stateRef.current = { ...stateRef.current, calendarPrefs: clean };
      setCalendarPrefsState(clean);
      const liveUser = auth.currentUser;
      if (liveUser && liveUser.emailVerified && liveUser.uid === uid) {
        void ensureWorkspaceReady(uid)
          .then(() => persistWorkspaceToCloud(liveUser, { calendarPrefs: clean }))
          .catch(() => {});
      }
      showNotice('Calendar defaults saved.', 'success');
    },
    [ensureWorkspaceReady, persistWorkspaceToCloud, requireLocalAccountUid, showNotice],
  );

  const setUiLang = useCallback(
    (next: UiLang) => {
      const normalized: UiLang = next === 'am' ? 'am' : 'en';
      triggerHaptic('tap');
      saveUiLang(normalized);
      setUiLangState(normalized);
      const targetCalLang = uiLangToCalendarLang(normalized);
      if (stateRef.current.calendarPrefs.defaultLang !== targetCalLang) {
        const updatedCal = sanitizeCalendarPrefs({
          ...stateRef.current.calendarPrefs,
          defaultLang: targetCalLang,
        });
        stateRef.current = { ...stateRef.current, calendarPrefs: updatedCal };
        setCalendarPrefsState(updatedCal);
        const liveUser = auth.currentUser;
        const uid = getActiveVerifiedUid();
        if (liveUser && liveUser.emailVerified && uid && liveUser.uid === uid) {
          void ensureWorkspaceReady(uid)
            .then(() => persistWorkspaceToCloud(liveUser, { calendarPrefs: updatedCal }))
            .catch(() => {});
        }
      }
      showNotice(
        normalized === 'am'
          ? 'ቋንቋ ወደ አማርኛ ተቀይሯል።'
          : 'App language switched to English.',
        'success',
      );
    },
    [ensureWorkspaceReady, getActiveVerifiedUid, persistWorkspaceToCloud, showNotice],
  );

  const t = useCallback(
    (key: UiStringKey, vars?: Record<string, string | number>) =>
      translateUi(uiLang, key, vars),
    [uiLang],
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = uiLang === 'am' ? 'am' : 'en';
  }, [uiLang]);

  const setReminderPrefs = useCallback(
    (next: ReminderPrefs) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const clean = sanitizeReminderPrefs(next);
      stateRef.current = { ...stateRef.current, reminderPrefs: clean };
      setReminderPrefsState(clean);
      const liveUser = auth.currentUser;
      if (liveUser && liveUser.emailVerified && liveUser.uid === uid) {
        void ensureWorkspaceReady(uid)
          .then(() => persistWorkspaceToCloud(liveUser, { reminderPrefs: clean }))
          .catch(() => {});
      }
      showNotice('Reminder timing saved.', 'success');
    },
    [ensureWorkspaceReady, persistWorkspaceToCloud, requireLocalAccountUid, showNotice],
  );

  const setAlertTypePrefs = useCallback(
    (next: AlertTypePrefs) => {
      triggerHaptic('tap');
      const clean = sanitizeAlertTypePrefs(next);
      setAlertTypePrefsState(clean);
      showNotice('Alert type preferences saved.', 'success');
    },
    [showNotice],
  );

  const snoozeAlertsForToday = useCallback(() => {
    triggerHaptic('tap');
    const eatDay = toEatDateString();
    setTodayEat(eatDay);
    setAlertSnoozedDate(eatDay);
    showNotice('Alerts snoozed for today.');
  }, [showNotice]);

  const resumeSnoozedAlertsToday = useCallback(() => {
    triggerHaptic('tap');
    setAlertSnoozedDate(null);
    showNotice('Alerts resumed for today.', 'success');
  }, [showNotice]);

  const markAllAlertsRead = useCallback(
    (keys: string[]) => {
      const cleanIncoming = keys.map((k) => k.trim()).filter(Boolean);
      if (cleanIncoming.length === 0) return;
      triggerHaptic('tap');
      setReadAlertKeys((prev) => Array.from(new Set([...cleanIncoming, ...prev])).slice(0, 600));
      showNotice('All alerts marked as read.');
    },
    [showNotice],
  );

  const markGuideSeen = useCallback(() => {
    setGuideSeen(true);
    setWhatsNewSeenVersion((prev) => {
      const nextMeta: AppSeenMeta = {
        guideSeen: true,
        whatsNewVersion: prev,
      };
      void idbSetScoped(DEVICE_META_SCOPE, 'appSeenMeta', nextMeta);
      return prev;
    });
  }, []);

  const markWhatsNewSeen = useCallback((version: string) => {
    const clean = version.trim();
    if (!clean) return;
    setWhatsNewSeenVersion(clean);
    setGuideSeen((prevGuide) => {
      const nextMeta: AppSeenMeta = {
        guideSeen: prevGuide,
        whatsNewVersion: clean,
      };
      void idbSetScoped(DEVICE_META_SCOPE, 'appSeenMeta', nextMeta);
      return prevGuide;
    });
  }, []);

  const setVoiceBundles = useCallback(
    (next: VoiceBundles) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const clean = sanitizeVoiceBundles(next);
      stateRef.current = { ...stateRef.current, voiceBundles: clean };
      setVoiceBundlesState(clean);
      const liveUser = auth.currentUser;
      if (liveUser && liveUser.emailVerified && liveUser.uid === uid) {
        void ensureWorkspaceReady(uid)
          .then(() => persistWorkspaceToCloud(liveUser, { voiceBundles: clean }))
          .catch(() => {});
      }
      showNotice('Voice bundle tracker updated.', 'success');
    },
    [ensureWorkspaceReady, persistWorkspaceToCloud, requireLocalAccountUid, showNotice],
  );

  const setNotificationsEnabled = useCallback(
    (enabled: boolean) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      triggerHaptic('tap');
      stateRef.current = { ...stateRef.current, notificationsEnabled: enabled };
      setNotificationsEnabledState(enabled);
      const liveUser = auth.currentUser;
      if (liveUser && liveUser.emailVerified && liveUser.uid === uid) {
        void ensureWorkspaceReady(uid)
          .then(() => persistWorkspaceToCloud(liveUser, { notificationsEnabled: enabled }))
          .catch(() => {});
      }
    },
    [ensureWorkspaceReady, persistWorkspaceToCloud, requireLocalAccountUid],
  );

  const toggleFavorite = useCallback(
    (number: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      triggerHaptic('tap');
      const key = getContactKey(number);
      const prev = stateRef.current.favoritesArray;
      const hasRaw = prev.includes(number);
      const hasKey = prev.some((item) => getContactKey(item) === key);
      const next =
        hasRaw || hasKey
          ? prev.filter((item) => item !== number && getContactKey(item) !== key)
          : [number, ...prev];
      setFavoritesArray(next);
    },
    [requireLocalAccountUid],
  );

  const setThemeMode = useCallback(
    (mode: ThemePreference) => {
      triggerHaptic('tap');
      const liveSystemDark =
        typeof window !== 'undefined' && window.matchMedia
          ? window.matchMedia('(prefers-color-scheme: dark)').matches
          : systemIsDark;
      const resolvedNext: ThemeMode =
        mode === 'system' ? (liveSystemDark ? 'dark-gray' : 'light') : mode;
      lastLocalThemeChangeAtRef.current = Date.now();
      themePreferenceRef.current = mode;
      stateRef.current = { ...stateRef.current, theme: resolvedNext };
      setSystemIsDark(liveSystemDark);
      setThemePreferenceState(mode);
      const user = auth.currentUser;
      if (user && user.emailVerified) {
        void ensureWorkspaceReady(user.uid)
          .then(() => persistWorkspaceToCloud(user, { theme: resolvedNext }))
          .catch(() => {});
      }
    },
    [ensureWorkspaceReady, persistWorkspaceToCloud, systemIsDark],
  );

  const toggleTheme = useCallback(() => {
    triggerHaptic('tap');
    const isCurrentlyDark = stateRef.current.theme === 'dark-gray';
    const next: ThemeMode = isCurrentlyDark ? 'light' : 'dark-gray';
    lastLocalThemeChangeAtRef.current = Date.now();
    themePreferenceRef.current = next;
    stateRef.current = { ...stateRef.current, theme: next };
    setThemePreferenceState(next);
    const user = auth.currentUser;
    if (user && user.emailVerified) {
      void ensureWorkspaceReady(user.uid)
        .then(() => persistWorkspaceToCloud(user, { theme: next }))
        .catch(() => {});
    }
  }, [ensureWorkspaceReady, persistWorkspaceToCloud]);

  const setExpandedSettingsSections = useCallback((sections: SettingsSectionId[]) => {
    const clean = sanitizeExpandedSettingsSections(sections);
    stateRef.current = { ...stateRef.current, expandedSettingsSections: clean };
    setExpandedSettingsSectionsState(clean);
  }, []);

  const openWishComposer = useCallback((ctx: WishComposerContext) => {
    triggerHaptic('tap');
    setWishComposerRequest(ctx);
  }, []);

  const closeWishComposer = useCallback(() => {
    setWishComposerRequest(null);
  }, []);

  const saveWishTemplate = useCallback(
    (templateKey: string, templateText: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const cleanKey = clampStr(templateKey.trim(), 120);
      const cleanText = clampStr(templateText.trim(), 1000);
      if (!cleanKey || !cleanText) return;
      const next = { ...stateRef.current.wishTemplates, [cleanKey]: cleanText };
      stateRef.current = { ...stateRef.current, wishTemplates: next };
      setWishTemplatesState(next);
      showNotice('Saved as your default wish template.', 'success');
    },
    [requireLocalAccountUid, showNotice],
  );

  const recordWishOpened = useCallback(
    (input: {
      contactKey: string;
      occasionKey: string;
      year: number;
      channel: WishChannel;
      occasionName?: string;
      contactName?: string;
    }): { awardedPoints: number } => {
      const now = Date.now();
      const contactKey = clampStr(input.contactKey.trim(), 64);
      const occasionKey = clampStr(input.occasionKey.trim(), 120);
      const year = Math.round(input.year || new Date(now).getFullYear());
      if (!contactKey || !occasionKey) return { awardedPoints: 0 };

      const record: SentWishRecord = {
        id: `${contactKey}|${occasionKey}|${year}|${now}`,
        contactKey,
        occasionKey,
        year,
        channel: input.channel,
        timestamp: now,
      };
      const nextSent = [record, ...stateRef.current.sentWishes].slice(0, 500);
      stateRef.current = { ...stateRef.current, sentWishes: nextSent };
      setSentWishesState(nextSent);

      if (!getActiveVerifiedUid() || isGuestRef.current) {
        return { awardedPoints: 0 };
      }

      const pointId = `wish_opened:${contactKey}:${occasionKey}:${year}`;
      if (stateRef.current.pointsHistory.some((e) => e.id === pointId)) {
        return { awardedPoints: 0 };
      }

      const pointEntry: PointsHistoryEntry = {
        id: pointId,
        reason: 'wish_opened',
        points: POINTS_CONFIG.WISH_OPENED,
        label: `Sent ${input.occasionName || 'wish'} to ${input.contactName || contactKey}`,
        timestamp: now,
        eatDate: toEatDateString(now),
        meta: `${contactKey}:${occasionKey}:${year}`,
      };
      const merged = mergePointsHistory(stateRef.current.pointsHistory, [pointEntry]).merged;
      stateRef.current = { ...stateRef.current, pointsHistory: merged };
      setPointsHistoryState(merged);

      const badgeResult = reconcileBadges(
        stateRef.current.streaks,
        merged,
        stateRef.current.badges,
      );
      if (
        badgeResult.newlyUnlocked.length > 0 ||
        badgeResult.badges.length !== stateRef.current.badges.length
      ) {
        stateRef.current = { ...stateRef.current, badges: badgeResult.badges };
        setBadgesState(badgeResult.badges);
      }

      return { awardedPoints: POINTS_CONFIG.WISH_OPENED };
    },
    [],
  );

  const snoozeQuietContact = useCallback(
    (contactKey: string, durationMs: number | null) => {
      const cleanKey = clampStr(contactKey.trim(), 64);
      if (!cleanKey) return;
      triggerHaptic('tap');
      const next = { ...stateRef.current.snoozedQuietUntil };
      if (durationMs === null) {
        delete next[cleanKey];
      } else {
        next[cleanKey] = Date.now() + Math.max(60_000, Math.round(durationMs));
      }
      const clean = sanitizeSnoozedQuietUntil(next);
      stateRef.current = { ...stateRef.current, snoozedQuietUntil: clean };
      setSnoozedQuietUntilState(clean);
    },
    [],
  );

  const recordQuietReconnect = useCallback(
    (contactKey: string, contactLabel?: string): { awardedPoints: number } => {
      const now = Date.now();
      const cleanKey = clampStr(contactKey.trim(), 64);
      if (!cleanKey) return { awardedPoints: 0 };

      const weekKey = getEatWeekKey(now);
      const current =
        stateRef.current.reconnectProgress.weekKey === weekKey
          ? stateRef.current.reconnectProgress
          : { weekKey, contactedKeys: [] };

      if (!current.contactedKeys.includes(cleanKey)) {
        const nextProgress: ReconnectProgressRecord = {
          weekKey,
          contactedKeys: [cleanKey, ...current.contactedKeys].slice(0, 200),
        };
        stateRef.current = { ...stateRef.current, reconnectProgress: nextProgress };
        setReconnectProgressState(nextProgress);
      }

      if (!getActiveVerifiedUid() || isGuestRef.current) {
        return { awardedPoints: 0 };
      }

      const pointId = `reconnect_contact:${weekKey}:${cleanKey}`;
      if (stateRef.current.pointsHistory.some((e) => e.id === pointId)) {
        return { awardedPoints: 0 };
      }

      const pointEntry: PointsHistoryEntry = {
        id: pointId,
        reason: 'reconnect_contact',
        points: POINTS_CONFIG.RECONNECT_CONTACT,
        label: `Reconnected with ${contactLabel || cleanKey}`,
        timestamp: now,
        eatDate: toEatDateString(now),
        meta: cleanKey,
      };
      const merged = mergePointsHistory(stateRef.current.pointsHistory, [pointEntry]).merged;
      stateRef.current = { ...stateRef.current, pointsHistory: merged };
      setPointsHistoryState(merged);

      const badgeResult = reconcileBadges(
        stateRef.current.streaks,
        merged,
        stateRef.current.badges,
      );
      if (
        badgeResult.newlyUnlocked.length > 0 ||
        badgeResult.badges.length !== stateRef.current.badges.length
      ) {
        stateRef.current = { ...stateRef.current, badges: badgeResult.badges };
        setBadgesState(badgeResult.badges);
      }

      return { awardedPoints: POINTS_CONFIG.RECONNECT_CONTACT };
    },
    [],
  );

  const favorites = useMemo(() => new Set(favoritesArray), [favoritesArray]);
  const dismissedMissedIds = useMemo(
    () => new Set(dismissedMissedArray),
    [dismissedMissedArray],
  );

  const visibleCalls = useMemo(
    () => filterCallsByEnabledSims(calls, simSyncPrefs),
    [calls, simSyncPrefs],
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !isNativeCapacitor()) return;
    const timer = window.setTimeout(() => {
      const snapshot = buildHomeWidgetSnapshot({
        calls: visibleCalls,
        dismissedMissedIds,
        favorites,
        voiceBundles,
        simSyncPrefs,
        billingMode: tariffs.billingMode,
        uiLang,
        isDark: theme === 'dark-gray',
      });
      void syncNativeHomeWidget(snapshot);
    }, 380);
    return () => window.clearTimeout(timer);
  }, [visibleCalls, dismissedMissedIds, favorites, voiceBundles, simSyncPrefs, tariffs.billingMode, uiLang, theme, todayEat]);
  const mutedAlertSet = useMemo(() => new Set(mutedAlertKeys), [mutedAlertKeys]);
  const readAlertSet = useMemo(() => new Set(readAlertKeys), [readAlertKeys]);
  const pinEnabled = Boolean(pinHash);
  const needsEmailVerification = Boolean(authUser && !authUser.emailVerified);
  const recordDailyAppOpen = useCallback(() => {
    if (!authUser?.emailVerified || hydratedUidRef.current !== authUser.uid || isGuestRef.current) {
      return;
    }
    void recordDailyActiveClient(authUser);
    const openResult = applyDailyAppOpen(stateRef.current.streaks, stateRef.current.pointsHistory);
    let nextStreaks = stateRef.current.streaks;
    let nextHistory = stateRef.current.pointsHistory;
    if (openResult.changed) {
      nextStreaks = openResult.streaks;
      nextHistory = openResult.history;
      stateRef.current = {
        ...stateRef.current,
        streaks: nextStreaks,
        pointsHistory: nextHistory,
      };
      setStreaksState(nextStreaks);
      setPointsHistoryState(nextHistory);
    }

    const badgeResult = reconcileBadges(nextStreaks, nextHistory, stateRef.current.badges);
    if (
      badgeResult.newlyUnlocked.length > 0 ||
      badgeResult.badges.length !== stateRef.current.badges.length
    ) {
      stateRef.current = { ...stateRef.current, badges: badgeResult.badges };
      setBadgesState(badgeResult.badges);
    }
  }, [authUser, recordDailyActiveClient]);

  // Record EAT daily usage streak + real foreground active time when hydrated user visits the app
  useEffect(() => {
    if (!authUser?.emailVerified || !hydratedUid || hydratedUid !== authUser.uid || isGuest) {
      return;
    }

    // Even when the PIN/biometric screen lock is active, stamp online presence right away
    // (without accruing foreground active seconds until unlocked).
    if (isLocked) {
      if (
        (typeof document === 'undefined' || document.visibilityState === 'visible') &&
        Date.now() - lastPresencePingAtRef.current >= 5_000
      ) {
        void flushUserPresence(authUser, 0);
      }
      let unsubLockNative: (() => void) | null = null;
      let disposed = false;
      if (isNativeCapacitor()) {
        void subscribeNativeAppResume(() => {
          if (disposed) return;
          if (Date.now() - lastPresencePingAtRef.current >= 5_000) {
            void flushUserPresence(authUser, 0);
          }
        }).then((unsub) => {
          if (disposed) unsub();
          else unsubLockNative = unsub;
        });
      }
      return () => {
        disposed = true;
        unsubLockNative?.();
      };
    }

    recordDailyAppOpen();
    let visibleSinceMs: number | null =
      typeof document !== 'undefined' && document.visibilityState === 'hidden' ? null : Date.now();

    if (visibleSinceMs !== null && Date.now() - lastPresencePingAtRef.current >= 5_000) {
      void flushUserPresence(authUser, 0);
    }

    const flushVisibleElapsed = (forceFlush: boolean) => {
      if (visibleSinceMs === null) return 0;
      const now = Date.now();
      const elapsedSec = Math.min(90, Math.max(0, Math.round((now - visibleSinceMs) / 1000)));
      visibleSinceMs = now;
      if (forceFlush && (elapsedSec > 0 || now - lastPresencePingAtRef.current >= 20_000)) {
        void flushUserPresence(authUser, elapsedSec);
      }
      return elapsedSec;
    };

    const heartbeatId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        flushVisibleElapsed(true);
      }
    }, 25_000);

    const handleResume = () => {
      visibleSinceMs = Date.now();
      recordDailyAppOpen();
      if (Date.now() - lastPresencePingAtRef.current >= 5_000) {
        void flushUserPresence(authUser, 0);
      }
    };

    const handleBackground = () => {
      const elapsed = flushVisibleElapsed(false);
      visibleSinceMs = null;
      if (elapsed >= 2 || pendingActiveSecRef.current >= 2) {
        void flushUserPresence(authUser, elapsed);
      }
    };

    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        handleResume();
      } else {
        handleBackground();
      }
    };
    const onFocus = () => {
      if (visibleSinceMs === null && document.visibilityState === 'visible') {
        visibleSinceMs = Date.now();
      }
      recordDailyAppOpen();
      if (Date.now() - lastPresencePingAtRef.current >= 5_000) {
        void flushUserPresence(authUser, 0);
      }
    };
    const onPageHide = () => {
      handleBackground();
    };

    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onFocus);
    window.addEventListener('pagehide', onPageHide);

    let unsubNativeLifecycle: (() => void) | null = null;
    let disposed = false;
    if (isNativeCapacitor()) {
      void subscribeNativeAppLifecycle({
        onResume: () => {
          if (disposed) return;
          handleResume();
        },
        onPause: () => {
          if (disposed) return;
          handleBackground();
        },
      }).then((unsub) => {
        if (disposed) unsub();
        else unsubNativeLifecycle = unsub;
      });
    }

    return () => {
      disposed = true;
      unsubNativeLifecycle?.();
      window.clearInterval(heartbeatId);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('pagehide', onPageHide);
      const remaining = flushVisibleElapsed(false);
      visibleSinceMs = null;
      if (remaining >= 2) {
        void flushUserPresence(authUser, remaining);
      }
    };
  }, [authUser, flushUserPresence, hydratedUid, isGuest, isLocked, recordDailyAppOpen]);

  const contactStatuses = useMemo(
    () =>
      computeContactStatuses(
        visibleCalls,
        contacts,
        reminderPrefs.missedCallReminderDelayMinutes,
      ),
    [visibleCalls, contacts, reminderPrefs.missedCallReminderDelayMinutes],
  );

  const topContactStatuses = useMemo(
    () =>
      Object.values(contactStatuses)
        .filter((s) => s.totalTalkSeconds > 0 || s.totalConnectedDays > 0 || s.contactScore > 0)
        .sort(
          (a, b) =>
            b.totalTalkSeconds - a.totalTalkSeconds ||
            b.earnedBadgesCount - a.earnedBadgesCount ||
            b.contactScore - a.contactScore,
        ),
    [contactStatuses],
  );

  // Automatically award points for quick missed callbacks and contact streak milestones
  useEffect(() => {
    const activeUid = getActiveVerifiedUid();
    if (!activeUid || !hydratedUid || hydratedUid !== activeUid || isGuest) {
      return;
    }
    const detectedQuick = detectQuickMissedCallbacks(
      calls,
      stateRef.current.pointsHistory,
      reminderPrefs.missedCallReminderDelayMinutes,
    );
    const reconciledMilestones = reconcileContactMilestones(
      contactStatuses,
      stateRef.current.contactMilestones,
      detectedQuick.history,
    );

    const hasNewPoints =
      detectedQuick.addedPoints.length > 0 || reconciledMilestones.addedPoints.length > 0;
    const hasNewMilestones = reconciledMilestones.newlyUnlocked.length > 0;

    if (!hasNewPoints && !hasNewMilestones) {
      return;
    }

    const nextHistory = reconciledMilestones.history;
    const nextMilestones = reconciledMilestones.milestones;

    stateRef.current = {
      ...stateRef.current,
      pointsHistory: nextHistory,
      contactMilestones: nextMilestones,
    };
    if (hasNewPoints) {
      setPointsHistoryState(nextHistory);
    }
    if (hasNewMilestones) {
      setContactMilestonesState(nextMilestones);
    }

    const badgeResult = reconcileBadges(
      stateRef.current.streaks,
      nextHistory,
      stateRef.current.badges,
    );
    if (
      badgeResult.newlyUnlocked.length > 0 ||
      badgeResult.badges.length !== stateRef.current.badges.length
    ) {
      stateRef.current = { ...stateRef.current, badges: badgeResult.badges };
      setBadgesState(badgeResult.badges);
    }
  }, [
    authUser,
    cachedSession,
    getActiveVerifiedUid,
    hydratedUid,
    isGuest,
    calls,
    contactStatuses,
    reminderPrefs.missedCallReminderDelayMinutes,
  ]);

  const pendingMilestoneCelebration = useMemo(() => {
    if (isGuest || !getActiveVerifiedUid() || isLocked) return null;
    const uncelebrated = contactMilestones.filter((m) => m.celebratedAt === null);
    if (uncelebrated.length === 0) return null;
    return [...uncelebrated].sort(
      (a, b) => (b.minutes ?? b.days) - (a.minutes ?? a.days) || b.awardedAt - a.awardedAt,
    )[0] ?? null;
  }, [authUser, cachedSession, contactMilestones, getActiveVerifiedUid, isGuest, isLocked]);

  const markContactMilestoneCelebrated = useCallback((milestoneId: string) => {
    if (!milestoneId) return;
    const now = Date.now();
    const next = stateRef.current.contactMilestones.map((m) =>
      m.id === milestoneId && m.celebratedAt === null ? { ...m, celebratedAt: now } : m,
    );
    stateRef.current = { ...stateRef.current, contactMilestones: next };
    setContactMilestonesState(next);
  }, []);

  const dismissAllPendingMilestones = useCallback(() => {
    const now = Date.now();
    const next = stateRef.current.contactMilestones.map((m) =>
      m.celebratedAt === null ? { ...m, celebratedAt: now } : m,
    );
    stateRef.current = { ...stateRef.current, contactMilestones: next };
    setContactMilestonesState(next);
  }, []);

  const score = useMemo(() => computeScoreFromHistory(pointsHistory), [pointsHistory]);
  const effectiveStreaks = useMemo(() => getEffectiveStreak(streaks), [streaks]);

  const rebuildScore = useCallback((): number => {
    const detectedQuick = detectQuickMissedCallbacks(
      stateRef.current.calls,
      stateRef.current.pointsHistory,
      stateRef.current.reminderPrefs.missedCallReminderDelayMinutes,
    );
    const freshStatuses = computeContactStatuses(
      stateRef.current.calls,
      stateRef.current.contacts,
      stateRef.current.reminderPrefs.missedCallReminderDelayMinutes,
    );
    const reconciledMilestones = reconcileContactMilestones(
      freshStatuses,
      stateRef.current.contactMilestones,
      detectedQuick.history,
    );
    const nextHistory = reconciledMilestones.history;
    const nextMilestones = reconciledMilestones.milestones;
    if (
      detectedQuick.addedPoints.length > 0 ||
      reconciledMilestones.addedPoints.length > 0 ||
      reconciledMilestones.newlyUnlocked.length > 0
    ) {
      stateRef.current = {
        ...stateRef.current,
        pointsHistory: nextHistory,
        contactMilestones: nextMilestones,
      };
      setPointsHistoryState(nextHistory);
      if (reconciledMilestones.newlyUnlocked.length > 0) {
        setContactMilestonesState(nextMilestones);
      }
    }
    const badgeResult = reconcileBadges(
      stateRef.current.streaks,
      nextHistory,
      stateRef.current.badges,
    );
    if (
      badgeResult.newlyUnlocked.length > 0 ||
      badgeResult.badges.length !== stateRef.current.badges.length
    ) {
      stateRef.current = { ...stateRef.current, badges: badgeResult.badges };
      setBadgesState(badgeResult.badges);
    }
    return computeScoreFromHistory(nextHistory);
  }, []);

  const sessionNewCallIds = useMemo(
    () => new Set(sessionNewCallIdsList),
    [sessionNewCallIdsList],
  );

  const markCallsTabOpened = useCallback(() => {
    callsTabActiveRef.current = true;
    const activeUser = auth.currentUser;
    if (
      !activeUser?.emailVerified ||
      hydratedUidRef.current !== activeUser.uid ||
      isGuestRef.current
    ) {
      return;
    }
    const currentTabState = stateRef.current.callsTabState;
    if (currentTabState.lastOpenedAt > 0 && prevCallsTabOpenedAtRef.current === 0) {
      prevCallsTabOpenedAtRef.current = currentTabState.lastOpenedAt;
    }
    if (currentTabState.unseenCallIds.length > 0) {
      setSessionNewCallIdsList((prev) =>
        Array.from(new Set([...currentTabState.unseenCallIds, ...prev])).slice(0, 500),
      );
    }
    const now = Date.now();
    const nextTabState: CallsTabState = {
      lastOpenedAt: now,
      unseenCallIds: [],
    };
    stateRef.current = { ...stateRef.current, callsTabState: nextTabState };
    setCallsTabState(nextTabState);
  }, []);

  useEffect(() => {
    if (
      authUser?.emailVerified &&
      hydratedUid &&
      hydratedUid === authUser.uid &&
      !isGuest &&
      !isLocked &&
      callsTabActiveRef.current
    ) {
      markCallsTabOpened();
    }
  }, [authUser, hydratedUid, isGuest, isLocked, markCallsTabOpened]);

  const markCallSeen = useCallback((callId: string) => {
    setSessionNewCallIdsList((prev) => prev.filter((id) => id !== callId));
    setCallsTabState((prev) => {
      if (!prev.unseenCallIds.includes(callId)) return prev;
      return {
        ...prev,
        unseenCallIds: prev.unseenCallIds.filter((id) => id !== callId),
      };
    });
  }, []);

  const clearSessionNewCalls = useCallback(() => {
    callsTabActiveRef.current = false;
    setSessionNewCallIdsList([]);
  }, []);

  const authProvider = useMemo<AuthProviderType | null>(
    () => (authUser ? detectAuthProvider(authUser) : null),
    [authUser],
  );
  const isTelegramSession = Boolean(!authUser && cachedSession?.providerId === 'telegram');
  const telegramAccount = useMemo(() => {
    if (isTelegramSession && cachedSession?.telegramId) {
      return {
        telegramId: cachedSession.telegramId,
        username: cachedSession.telegramUsername ?? null,
        displayName: cachedSession.displayName || profileName || 'Telegram User',
        uid: cachedSession.uid,
      };
    }
    if (linkedTelegram) {
      return {
        telegramId: linkedTelegram.telegramId,
        username: linkedTelegram.username,
        displayName: linkedTelegram.displayName,
        uid: `tg:${linkedTelegram.telegramId}`,
      };
    }
    return null;
  }, [cachedSession, isTelegramSession, linkedTelegram, profileName]);

  const value = useMemo<CallsContextValue>(
    () => ({
      calls: visibleCalls,
      contacts,
      scheduledCalls,
      favorites,
      dismissedMissedIds,
      mutedAlertKeys,
      mutedAlertSet,
      tariffs,
      simLabels,
      simCarriers,
      simSyncPrefs,
      detectedNativeSims,
      calendarPrefs,
      reminderPrefs,
      alertTypePrefs,
      setAlertTypePrefs,
      alertSnoozedDate,
      isAlertsSnoozedToday,
      snoozeAlertsForToday,
      resumeSnoozedAlertsToday,
      readAlertKeys,
      readAlertSet,
      markAllAlertsRead,
      guideSeen,
      whatsNewSeenVersion,
      seenMetaReady,
      markGuideSeen,
      markWhatsNewSeen,
      voiceBundles,
      theme,
      themePreference,
      systemIsDark,
      fontSizeScale,
      setFontSizeScale,
      fontFamily,
      setFontFamily,
      dateHeaderStyle,
      setDateHeaderStyle,
      quickActionsStyle,
      setQuickActionsStyle,
      savedContactsLayout,
      setSavedContactsLayout,
      bottomNavStyle,
      setBottomNavStyle,
      bottomNavShowLabels,
      setBottomNavShowLabels,
      activeBroadcasts,
      refreshActiveBroadcasts,
      dismissedBroadcastIds,
      dismissBroadcast,
      popNotifications,
      pushPopNotification,
      dismissPopNotification,
      pendingAdminChatThreadUid,
      setPendingAdminChatThreadUid,
      unreadCareerCount,
      setUnreadCareerCount,
      pendingCareerChatPeer,
      setPendingCareerChatPeer,
      activeCareerChatPeerUid,
      setActiveCareerChatPeerUid,
      deliverSystemNotification,
      profileName,
      userPhotoUrl,
      userBio,
      notificationsEnabled,
      notificationPermission,
      nativeAlarmReliability,
      refreshNativeAlarmReliability,
      refreshNotificationPermission,
      requestAlertPermissions,
      sendTestAlertNotification,
      pinEnabled,
      isLocked,
      pinLockoutUntil,
      autoLockMinutes,
      setAutoLockMinutes,
      verifyIdentityForPinReset,
      biometricAvailable: Boolean(biometricStatus?.available),
      biometricUnlockEnabled: Boolean(biometricStatus?.unlockEnabled),
      biometricSavedLogin:
        biometricStatus?.hasSavedLogin && biometricStatus.savedEmail
          ? {
              uid: biometricStatus.savedUid,
              email: biometricStatus.savedEmail,
              provider: biometricStatus.savedProvider ?? 'password',
              displayName: biometricStatus.savedDisplayName,
            }
          : null,
      refreshBiometricStatus,
      toggleBiometricUnlock,
      enableBiometricLogin,
      disableBiometricLogin,
      signInWithBiometric,
      unlockWithBiometric,
      authUser,
      cachedSession,
      isTelegramSession,
      telegramAccount,
      linkedTelegram,
      authLoading,
      skipOfflineBootWait,
      isGuest,
      needsEmailVerification,
      authProvider,
      userPhone,
      notificationActionTarget,
      clearNotificationActionTarget,
      authPromptMode,
      authPromptReason,
      openAuthPrompt,
      closeAuthPrompt,
      enterGuestMode,
      exitGuestMode,
      isAdmin,
      isDemoRecordingAccount,
      loadDemoShowcaseData,
      clearDemoShowcaseData,
      serverClockOffsetMs,
      syncStatus,
      lastSyncedAt,
      notice,
      showNotice,
      signInWithGoogle,
      startTelegramLogin,
      pollTelegramLogin,
      completeTelegramSignIn,
      connectGoogleFromTelegram,
      signInWithEmail,
      createAccountWithEmail,
      resendVerificationEmail,
      checkEmailVerification,
      sendPasswordReset,
      signOutAccount,
      deleteAllLocalData,
      deleteUserAccount,
      syncNow,
      callLogSyncEnabled,
      callLogCloudSyncing,
      callLogCloudSyncProgress,
      lastCallLogCloudSyncAt,
      setCallLogSyncEnabled,
      syncCallLogsWithCloud,
      clearCloudCallLogs,
      canSyncPhoneCalls,
      includeHiddenCallNumbers,
      setIncludeHiddenCallNumbers,
      deviceCallLogStats,
      refreshDeviceCallLogStats,
      syncPhoneCalls,
      syncPhoneContacts,
      fetchRegisteredUsers,
      subscribeRegisteredUsers,
      fetchDailyActiveRecords,
      subscribeDailyActiveRecords,
      fetchAllBroadcasts,
      createBroadcast,
      updateBroadcast,
      toggleBroadcastActive,
      deleteBroadcast,
      fetchLatestReleaseConfig,
      saveLatestReleaseConfig,
      setAppPin,
      clearAppPin,
      unlockWithPin,
      lockApp,
      availableTags,
      customTags,
      streaks,
      effectiveStreaks,
      badges,
      pointsHistory,
      score,
      contactStatuses,
      topContactStatuses,
      contactMilestones,
      pendingMilestoneCelebration,
      markContactMilestoneCelebrated,
      dismissAllPendingMilestones,
      rebuildScore,
      unseenNewCallIds: callsTabState.unseenCallIds,
      sessionNewCallIds,
      markCallsTabOpened,
      markCallSeen,
      clearSessionNewCalls,
      addCustomTag,
      importCalls,
      importBackupPackage,
      patchCall,
      removeCall,
      clearCalls,
      mergeContacts,
      upsertContactProfile,
      removeContactProfile,
      addContactPhoneNumber,
      updateContactPhoneNumber,
      setPrimaryContactPhone,
      importContactProfiles,
      getContactProfile,
      scheduleCall,
      completeScheduledCall,
      snoozeScheduledCall,
      removeScheduledCall,
      dismissMissedCall,
      dismissLongGapCall,
      muteAlertKey,
      unmuteAlertKey,
      updateUserProfile,
      changeUserPassword,
      setTariffs,
      setSimLabels,
      setSimCarriers,
      setSimSyncPrefs,
      redetectActiveSims,
      swapSimSlots,
      setCalendarPrefs,
      uiLang,
      setUiLang,
      t,
      setReminderPrefs,
      setVoiceBundles,
      setNotificationsEnabled,
      toggleFavorite,
      setThemeMode,
      toggleTheme,
      wishTemplates,
      sentWishes,
      snoozedQuietUntil,
      reconnectProgress,
      expandedSettingsSections,
      setExpandedSettingsSections,
      wishComposerRequest,
      openWishComposer,
      closeWishComposer,
      saveWishTemplate,
      recordWishOpened,
      snoozeQuietContact,
      recordQuietReconnect,
    }),
    [
      visibleCalls,
      contacts,
      scheduledCalls,
      favorites,
      dismissedMissedIds,
      mutedAlertKeys,
      mutedAlertSet,
      tariffs,
      simLabels,
      simCarriers,
      simSyncPrefs,
      detectedNativeSims,
      calendarPrefs,
      reminderPrefs,
      alertTypePrefs,
      setAlertTypePrefs,
      alertSnoozedDate,
      isAlertsSnoozedToday,
      snoozeAlertsForToday,
      resumeSnoozedAlertsToday,
      readAlertKeys,
      readAlertSet,
      markAllAlertsRead,
      guideSeen,
      whatsNewSeenVersion,
      seenMetaReady,
      markGuideSeen,
      markWhatsNewSeen,
      voiceBundles,
      theme,
      themePreference,
      systemIsDark,
      fontSizeScale,
      setFontSizeScale,
      fontFamily,
      setFontFamily,
      dateHeaderStyle,
      setDateHeaderStyle,
      quickActionsStyle,
      setQuickActionsStyle,
      savedContactsLayout,
      setSavedContactsLayout,
      bottomNavStyle,
      setBottomNavStyle,
      bottomNavShowLabels,
      setBottomNavShowLabels,
      activeBroadcasts,
      refreshActiveBroadcasts,
      dismissedBroadcastIds,
      dismissBroadcast,
      popNotifications,
      pushPopNotification,
      dismissPopNotification,
      pendingAdminChatThreadUid,
      setPendingAdminChatThreadUid,
      unreadCareerCount,
      setUnreadCareerCount,
      pendingCareerChatPeer,
      setPendingCareerChatPeer,
      activeCareerChatPeerUid,
      setActiveCareerChatPeerUid,
      deliverSystemNotification,
      profileName,
      userPhotoUrl,
      userBio,
      notificationsEnabled,
      notificationPermission,
      nativeAlarmReliability,
      refreshNativeAlarmReliability,
      refreshNotificationPermission,
      requestAlertPermissions,
      sendTestAlertNotification,
      pinEnabled,
      isLocked,
      pinLockoutUntil,
      autoLockMinutes,
      setAutoLockMinutes,
      verifyIdentityForPinReset,
      biometricStatus,
      refreshBiometricStatus,
      toggleBiometricUnlock,
      enableBiometricLogin,
      disableBiometricLogin,
      signInWithBiometric,
      unlockWithBiometric,
      authUser,
      cachedSession,
      isTelegramSession,
      telegramAccount,
      linkedTelegram,
      authLoading,
      skipOfflineBootWait,
      isGuest,
      needsEmailVerification,
      authProvider,
      userPhone,
      notificationActionTarget,
      clearNotificationActionTarget,
      authPromptMode,
      authPromptReason,
      openAuthPrompt,
      closeAuthPrompt,
      enterGuestMode,
      exitGuestMode,
      isAdmin,
      isDemoRecordingAccount,
      loadDemoShowcaseData,
      clearDemoShowcaseData,
      serverClockOffsetMs,
      syncStatus,
      lastSyncedAt,
      notice,
      showNotice,
      signInWithGoogle,
      startTelegramLogin,
      pollTelegramLogin,
      completeTelegramSignIn,
      connectGoogleFromTelegram,
      signInWithEmail,
      createAccountWithEmail,
      resendVerificationEmail,
      checkEmailVerification,
      sendPasswordReset,
      signOutAccount,
      deleteAllLocalData,
      deleteUserAccount,
      syncNow,
      callLogSyncEnabled,
      callLogCloudSyncing,
      callLogCloudSyncProgress,
      lastCallLogCloudSyncAt,
      setCallLogSyncEnabled,
      syncCallLogsWithCloud,
      clearCloudCallLogs,
      canSyncPhoneCalls,
      includeHiddenCallNumbers,
      setIncludeHiddenCallNumbers,
      deviceCallLogStats,
      refreshDeviceCallLogStats,
      syncPhoneCalls,
      syncPhoneContacts,
      fetchRegisteredUsers,
      subscribeRegisteredUsers,
      fetchDailyActiveRecords,
      subscribeDailyActiveRecords,
      fetchAllBroadcasts,
      createBroadcast,
      updateBroadcast,
      toggleBroadcastActive,
      deleteBroadcast,
      fetchLatestReleaseConfig,
      saveLatestReleaseConfig,
      setAppPin,
      clearAppPin,
      unlockWithPin,
      lockApp,
      availableTags,
      customTags,
      streaks,
      effectiveStreaks,
      badges,
      pointsHistory,
      score,
      contactStatuses,
      topContactStatuses,
      contactMilestones,
      pendingMilestoneCelebration,
      markContactMilestoneCelebrated,
      dismissAllPendingMilestones,
      rebuildScore,
      callsTabState.unseenCallIds,
      sessionNewCallIds,
      markCallsTabOpened,
      markCallSeen,
      clearSessionNewCalls,
      addCustomTag,
      importCalls,
      importBackupPackage,
      patchCall,
      removeCall,
      clearCalls,
      mergeContacts,
      upsertContactProfile,
      removeContactProfile,
      addContactPhoneNumber,
      updateContactPhoneNumber,
      setPrimaryContactPhone,
      importContactProfiles,
      getContactProfile,
      scheduleCall,
      completeScheduledCall,
      snoozeScheduledCall,
      removeScheduledCall,
      dismissMissedCall,
      dismissLongGapCall,
      muteAlertKey,
      unmuteAlertKey,
      updateUserProfile,
      changeUserPassword,
      setTariffs,
      setSimLabels,
      setSimCarriers,
      setSimSyncPrefs,
      redetectActiveSims,
      swapSimSlots,
      setCalendarPrefs,
      uiLang,
      setUiLang,
      t,
      setReminderPrefs,
      setVoiceBundles,
      setNotificationsEnabled,
      toggleFavorite,
      setThemeMode,
      toggleTheme,
      wishTemplates,
      sentWishes,
      snoozedQuietUntil,
      reconnectProgress,
      expandedSettingsSections,
      setExpandedSettingsSections,
      wishComposerRequest,
      openWishComposer,
      closeWishComposer,
      saveWishTemplate,
      recordWishOpened,
      snoozeQuietContact,
      recordQuietReconnect,
    ],
  );

  return <CallsContext.Provider value={value}>{children}</CallsContext.Provider>;
}

export function useCalls(): CallsContextValue {
  const ctx = useContext(CallsContext);
  if (!ctx) throw new Error('useCalls must be used within CallsProvider');
  return ctx;
}
