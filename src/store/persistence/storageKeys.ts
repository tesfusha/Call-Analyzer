// localStorage / IndexedDB key names used by the calls store.
// Moved unchanged from src/store/CallsContext.tsx (Phase 1 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).

export const THEME_KEY = 'callanalyzer.theme.v3';
export const LEGACY_THEME_KEY = 'callanalyzer.theme.v2';
export const LEGACY_PREFERRED_DARK_THEME_KEY = 'callanalyzer.preferredDarkTheme.v1';
export const FONT_SCALE_KEY = 'callanalyzer.fontSize.v1';
export const FONT_FAMILY_KEY = 'callanalyzer.fontFamily.v1';
export const DATE_HEADER_STYLE_KEY = 'callanalyzer.dateHeaderStyle.v1';
export const QUICK_ACTIONS_STYLE_KEY = 'callanalyzer.quickActionsStyle.v1';
export const SAVED_CONTACTS_LAYOUT_KEY = 'callanalyzer.savedContactsLayout.v1';
export const BOTTOM_NAV_STYLE_KEY = 'callanalyzer.bottomNavStyle.v1';
export const BOTTOM_NAV_LABELS_KEY = 'callanalyzer.bottomNavLabels.v1';
export const DEFAULTS_MIGRATION_V109_KEY = 'callanalyzer.defaults_migration.v109';
export const PHOTO_CLEARED_SENTINEL = '__none__';
export const DISMISSED_BROADCASTS_PREFIX = 'callanalyzer.dismissedBroadcasts.v1.';
export const SEEN_BROADCAST_POPS_PREFIX = 'callanalyzer.seenBroadcastPops.v1.';
export const CUSTOM_TAGS_KEY = 'callanalyzer.customTags.v1';

export const LEGACY_UNSCOPED_KEYS = [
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

export const SCOPED_SUFFIXES = [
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

export function userStorageKey(uid: string, suffix: (typeof SCOPED_SUFFIXES)[number]): string {
  return `callanalyzer.u.${uid}.${suffix}`;
}

export const CACHED_SESSION_KEY = 'callanalyzer.cachedSession.v1';
export const SESSION_HINT_KEY = 'callanalyzer.sessionHint.v1';
export const PROJECT_UID_MIGRATION_KEY = 'callanalyzer.projectUidMigration.v1';

export const DEVICE_META_SCOPE = '__device__';
