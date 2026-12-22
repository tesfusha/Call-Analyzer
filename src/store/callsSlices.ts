// Narrow views of the calls store (Phase 2 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).
//
// CallsProvider publishes each slice through its own context, so a component that
// reads one slice only re-renders when that slice changes. useCalls() still returns
// everything; move components to these hooks one at a time (Phase 3).
import { createContext, useContext } from 'react';

import type { CallsContextValue } from '@/src/store/CallsContext';

/** Toast notices and in-app pop notifications. */
export type NoticeSliceValue = Pick<
  CallsContextValue,
  'notice'
  | 'showNotice'
  | 'popNotifications'
  | 'pushPopNotification'
  | 'dismissPopNotification'
>;

/** UI language and the translate function. */
export type I18nSliceValue = Pick<
  CallsContextValue,
  'uiLang'
  | 'setUiLang'
  | 't'
>;

/** Theme, fonts and layout styles (device-scoped). */
export type AppearanceSliceValue = Pick<
  CallsContextValue,
  'theme'
  | 'themePreference'
  | 'systemIsDark'
  | 'setThemeMode'
  | 'toggleTheme'
  | 'fontSizeScale'
  | 'setFontSizeScale'
  | 'fontFamily'
  | 'setFontFamily'
  | 'dateHeaderStyle'
  | 'setDateHeaderStyle'
  | 'quickActionsStyle'
  | 'setQuickActionsStyle'
  | 'savedContactsLayout'
  | 'setSavedContactsLayout'
  | 'bottomNavStyle'
  | 'setBottomNavStyle'
  | 'bottomNavShowLabels'
  | 'setBottomNavShowLabels'
>;

/** Signed-in account, sign-in/out flows, profile and onboarding flags. */
export type AuthSliceValue = Pick<
  CallsContextValue,
  'authUser'
  | 'cachedSession'
  | 'isTelegramSession'
  | 'telegramAccount'
  | 'linkedTelegram'
  | 'authLoading'
  | 'skipOfflineBootWait'
  | 'isGuest'
  | 'needsEmailVerification'
  | 'authProvider'
  | 'userPhone'
  | 'authPromptMode'
  | 'authPromptReason'
  | 'openAuthPrompt'
  | 'closeAuthPrompt'
  | 'enterGuestMode'
  | 'exitGuestMode'
  | 'isAdmin'
  | 'isDemoRecordingAccount'
  | 'signInWithGoogle'
  | 'startTelegramLogin'
  | 'pollTelegramLogin'
  | 'completeTelegramSignIn'
  | 'connectGoogleFromTelegram'
  | 'signInWithEmail'
  | 'createAccountWithEmail'
  | 'resendVerificationEmail'
  | 'checkEmailVerification'
  | 'sendPasswordReset'
  | 'signOutAccount'
  | 'deleteUserAccount'
  | 'profileName'
  | 'userPhotoUrl'
  | 'userBio'
  | 'updateUserProfile'
  | 'changeUserPassword'
  | 'guideSeen'
  | 'whatsNewSeenVersion'
  | 'seenMetaReady'
  | 'markGuideSeen'
  | 'markWhatsNewSeen'
>;

/** App PIN lock and biometric unlock. */
export type SecuritySliceValue = Pick<
  CallsContextValue,
  'pinEnabled'
  | 'isLocked'
  | 'pinLockoutUntil'
  | 'autoLockMinutes'
  | 'setAutoLockMinutes'
  | 'verifyIdentityForPinReset'
  | 'biometricAvailable'
  | 'biometricUnlockEnabled'
  | 'biometricSavedLogin'
  | 'refreshBiometricStatus'
  | 'toggleBiometricUnlock'
  | 'enableBiometricLogin'
  | 'disableBiometricLogin'
  | 'signInWithBiometric'
  | 'unlockWithBiometric'
  | 'setAppPin'
  | 'clearAppPin'
  | 'unlockWithPin'
  | 'lockApp'
>;

/** Tariffs, SIMs, calendar/reminder prefs, voice bundles, expanded settings sections. */
export type SettingsSliceValue = Pick<
  CallsContextValue,
  'tariffs'
  | 'simLabels'
  | 'simCarriers'
  | 'simSyncPrefs'
  | 'detectedNativeSims'
  | 'calendarPrefs'
  | 'reminderPrefs'
  | 'voiceBundles'
  | 'setTariffs'
  | 'setSimLabels'
  | 'setSimCarriers'
  | 'setSimSyncPrefs'
  | 'redetectActiveSims'
  | 'swapSimSlots'
  | 'setCalendarPrefs'
  | 'setReminderPrefs'
  | 'setVoiceBundles'
  | 'expandedSettingsSections'
  | 'setExpandedSettingsSections'
>;

/** Call log, scheduled calls, favorites, tags, imports and demo data. */
export type CallsDataSliceValue = Pick<
  CallsContextValue,
  'calls'
  | 'scheduledCalls'
  | 'favorites'
  | 'dismissedMissedIds'
  | 'availableTags'
  | 'customTags'
  | 'addCustomTag'
  | 'unseenNewCallIds'
  | 'sessionNewCallIds'
  | 'markCallsTabOpened'
  | 'markCallSeen'
  | 'clearSessionNewCalls'
  | 'importCalls'
  | 'importBackupPackage'
  | 'patchCall'
  | 'removeCall'
  | 'clearCalls'
  | 'scheduleCall'
  | 'completeScheduledCall'
  | 'snoozeScheduledCall'
  | 'removeScheduledCall'
  | 'dismissMissedCall'
  | 'dismissLongGapCall'
  | 'toggleFavorite'
  | 'loadDemoShowcaseData'
  | 'clearDemoShowcaseData'
  | 'deleteAllLocalData'
>;

/** Saved contact profiles and their phone numbers. */
export type ContactsSliceValue = Pick<
  CallsContextValue,
  'contacts'
  | 'mergeContacts'
  | 'upsertContactProfile'
  | 'removeContactProfile'
  | 'addContactPhoneNumber'
  | 'updateContactPhoneNumber'
  | 'setPrimaryContactPhone'
  | 'importContactProfiles'
  | 'getContactProfile'
  | 'syncPhoneContacts'
>;

/** Sync status, phone call-log sync and cloud call-log sync. */
export type SyncSliceValue = Pick<
  CallsContextValue,
  'syncStatus'
  | 'lastSyncedAt'
  | 'syncNow'
  | 'serverClockOffsetMs'
  | 'callLogSyncEnabled'
  | 'callLogCloudSyncing'
  | 'callLogCloudSyncProgress'
  | 'lastCallLogCloudSyncAt'
  | 'setCallLogSyncEnabled'
  | 'syncCallLogsWithCloud'
  | 'clearCloudCallLogs'
  | 'canSyncPhoneCalls'
  | 'includeHiddenCallNumbers'
  | 'setIncludeHiddenCallNumbers'
  | 'deviceCallLogStats'
  | 'refreshDeviceCallLogStats'
  | 'syncPhoneCalls'
>;

/** Streaks, score, badges, milestones, contact statuses, wishes and quiet contacts. */
export type EngagementSliceValue = Pick<
  CallsContextValue,
  'streaks'
  | 'effectiveStreaks'
  | 'badges'
  | 'pointsHistory'
  | 'score'
  | 'contactStatuses'
  | 'topContactStatuses'
  | 'contactMilestones'
  | 'pendingMilestoneCelebration'
  | 'markContactMilestoneCelebrated'
  | 'dismissAllPendingMilestones'
  | 'rebuildScore'
  | 'wishTemplates'
  | 'sentWishes'
  | 'snoozedQuietUntil'
  | 'reconnectProgress'
  | 'wishComposerRequest'
  | 'openWishComposer'
  | 'closeWishComposer'
  | 'saveWishTemplate'
  | 'recordWishOpened'
  | 'snoozeQuietContact'
  | 'recordQuietReconnect'
>;

/** Alert prefs, mute/snooze/read state, notification permission and native alarms. */
export type AlertsSliceValue = Pick<
  CallsContextValue,
  'mutedAlertKeys'
  | 'mutedAlertSet'
  | 'alertTypePrefs'
  | 'setAlertTypePrefs'
  | 'alertSnoozedDate'
  | 'isAlertsSnoozedToday'
  | 'snoozeAlertsForToday'
  | 'resumeSnoozedAlertsToday'
  | 'readAlertKeys'
  | 'readAlertSet'
  | 'markAllAlertsRead'
  | 'muteAlertKey'
  | 'unmuteAlertKey'
  | 'notificationsEnabled'
  | 'setNotificationsEnabled'
  | 'notificationPermission'
  | 'nativeAlarmReliability'
  | 'refreshNativeAlarmReliability'
  | 'refreshNotificationPermission'
  | 'requestAlertPermissions'
  | 'sendTestAlertNotification'
  | 'deliverSystemNotification'
  | 'notificationActionTarget'
  | 'clearNotificationActionTarget'
>;

/** Admin broadcasts and career/admin chat pointers. */
export type BroadcastsSliceValue = Pick<
  CallsContextValue,
  'activeBroadcasts'
  | 'refreshActiveBroadcasts'
  | 'dismissedBroadcastIds'
  | 'dismissBroadcast'
  | 'pendingAdminChatThreadUid'
  | 'setPendingAdminChatThreadUid'
  | 'unreadCareerCount'
  | 'setUnreadCareerCount'
  | 'pendingCareerChatPeer'
  | 'setPendingCareerChatPeer'
  | 'activeCareerChatPeerUid'
  | 'setActiveCareerChatPeerUid'
>;

/** Admin-only data: registered users, daily actives, broadcast CRUD, release config. */
export type AdminSliceValue = Pick<
  CallsContextValue,
  'fetchRegisteredUsers'
  | 'subscribeRegisteredUsers'
  | 'fetchDailyActiveRecords'
  | 'subscribeDailyActiveRecords'
  | 'fetchAllBroadcasts'
  | 'createBroadcast'
  | 'updateBroadcast'
  | 'toggleBroadcastActive'
  | 'deleteBroadcast'
  | 'fetchLatestReleaseConfig'
  | 'saveLatestReleaseConfig'
>;

// Compile-time check: the slices cover every CallsContextValue field exactly once.
type AllSliceKeys =
  | keyof NoticeSliceValue
  | keyof I18nSliceValue
  | keyof AppearanceSliceValue
  | keyof AuthSliceValue
  | keyof SecuritySliceValue
  | keyof SettingsSliceValue
  | keyof CallsDataSliceValue
  | keyof ContactsSliceValue
  | keyof SyncSliceValue
  | keyof EngagementSliceValue
  | keyof AlertsSliceValue
  | keyof BroadcastsSliceValue
  | keyof AdminSliceValue;
type MissingSliceKeys = Exclude<keyof CallsContextValue, AllSliceKeys>;
export const sliceCoverageCheck: [MissingSliceKeys] extends [never] ? true : MissingSliceKeys = true;

export const NoticeContext = createContext<NoticeSliceValue | null>(null);
export const I18nContext = createContext<I18nSliceValue | null>(null);
export const AppearanceContext = createContext<AppearanceSliceValue | null>(null);
export const AuthContext = createContext<AuthSliceValue | null>(null);
export const SecurityContext = createContext<SecuritySliceValue | null>(null);
export const SettingsContext = createContext<SettingsSliceValue | null>(null);
export const CallsDataContext = createContext<CallsDataSliceValue | null>(null);
export const ContactsContext = createContext<ContactsSliceValue | null>(null);
export const SyncContext = createContext<SyncSliceValue | null>(null);
export const EngagementContext = createContext<EngagementSliceValue | null>(null);
export const AlertsContext = createContext<AlertsSliceValue | null>(null);
export const BroadcastsContext = createContext<BroadcastsSliceValue | null>(null);
export const AdminContext = createContext<AdminSliceValue | null>(null);

export function useNotice(): NoticeSliceValue {
  const ctx = useContext(NoticeContext);
  if (!ctx) throw new Error('useNotice must be used within CallsProvider');
  return ctx;
}

export function useI18n(): I18nSliceValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within CallsProvider');
  return ctx;
}

export function useAppearance(): AppearanceSliceValue {
  const ctx = useContext(AppearanceContext);
  if (!ctx) throw new Error('useAppearance must be used within CallsProvider');
  return ctx;
}

export function useAuth(): AuthSliceValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within CallsProvider');
  return ctx;
}

export function useSecurity(): SecuritySliceValue {
  const ctx = useContext(SecurityContext);
  if (!ctx) throw new Error('useSecurity must be used within CallsProvider');
  return ctx;
}

export function useSettings(): SettingsSliceValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within CallsProvider');
  return ctx;
}

export function useCallsData(): CallsDataSliceValue {
  const ctx = useContext(CallsDataContext);
  if (!ctx) throw new Error('useCallsData must be used within CallsProvider');
  return ctx;
}

export function useContacts(): ContactsSliceValue {
  const ctx = useContext(ContactsContext);
  if (!ctx) throw new Error('useContacts must be used within CallsProvider');
  return ctx;
}

export function useSync(): SyncSliceValue {
  const ctx = useContext(SyncContext);
  if (!ctx) throw new Error('useSync must be used within CallsProvider');
  return ctx;
}

export function useEngagement(): EngagementSliceValue {
  const ctx = useContext(EngagementContext);
  if (!ctx) throw new Error('useEngagement must be used within CallsProvider');
  return ctx;
}

export function useAlerts(): AlertsSliceValue {
  const ctx = useContext(AlertsContext);
  if (!ctx) throw new Error('useAlerts must be used within CallsProvider');
  return ctx;
}

export function useBroadcasts(): BroadcastsSliceValue {
  const ctx = useContext(BroadcastsContext);
  if (!ctx) throw new Error('useBroadcasts must be used within CallsProvider');
  return ctx;
}

export function useAdmin(): AdminSliceValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within CallsProvider');
  return ctx;
}
