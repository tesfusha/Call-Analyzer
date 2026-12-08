import { Suspense, lazy, memo, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpDown,
  Award,
  Bell,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Contact,
  Download,
  Edit3,
  ExternalLink,
  FileDown,
  FileText,
  Fingerprint,
  Flame,
  HelpCircle,
  Info,
  LayoutGrid,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Minus,
  Palette,
  PlayCircle,
  Plus,
  RefreshCw,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Signal,
  Smartphone,
  Trash2,
  Trophy,
  Type,
  Upload,
  UserPlus,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';

const AchievementsModal = lazy(() =>
  import('@/src/components/AchievementsModal').then((m) => ({
    default: m.AchievementsModal,
  })),
);
import { CustomSelect } from '@/src/components/CustomSelect';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { ImportPreviewModal, type PendingImportState } from '@/src/components/ImportPreviewModal';
import { PrivacyPolicyModal } from '@/src/components/PrivacyPolicyModal';
import { BADGE_DEFINITIONS, POINTS_CONFIG } from '@/src/lib/gamificationConstants';
import {
  APP_CONTACT_EMAIL,
  APP_FEATURES,
  APP_NAME,
  APP_PRIVACY_NOTE,
  APP_RELEASE_LABEL,
  APP_TELEGRAM_HANDLE,
  APP_TELEGRAM_URL,
  APP_VERSION,
  APP_VERSION_CODE,
} from '@/src/lib/appInfo';
import {
  canSyncAllPhoneContacts,
  isContactPickerSupported,
  loadAllPhoneContacts,
  parseCsvContacts,
  parseVCardContacts,
  pickPhoneContacts,
  readUploadedTextFile,
} from '@/src/lib/contacts';
import {
  CARRIER_PRESETS,
  formatSimCarrierLabel,
  resolveSimSlotCarrier,
} from '@/src/lib/ethiopia';
import {
  buildVersionedBackupJson,
  callsToCsv,
  callsToHtmlReport,
  downloadTextFile,
  shareContactVcard,
} from '@/src/lib/export';
import { firstGraphemes, formatDuration, formatTime } from '@/src/lib/format';
import { isHapticsEnabled, setHapticsEnabledStorage, triggerHaptic } from '@/src/lib/haptics';
import { isUiSoundsEnabled, playUiSound, setUiSoundsEnabledStorage } from '@/src/lib/uiSounds';
import {
  getNativeHomeWidgetStatus,
  hasNativeCallLogSyncPlugin,
  isNativeCapacitor,
  requestPinNativeHomeWidget,
  syncNativeHomeWidget,
} from '@/src/lib/capacitor';
import { buildHomeWidgetSnapshot } from '@/src/lib/homeWidget';
import type { UiStringKey } from '@/src/lib/i18n';
import { buildImportPreview, parseBackupImport } from '@/src/lib/import';
import { exportCallHistoryPdfReport } from '@/src/lib/pdfExport';
import { UNANSWERED_OUTGOING_DELAYS } from '@/src/lib/reminders';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { areActiveTabPropsEqual } from '@/src/lib/tabPerformance';
import { useCalls } from '@/src/store/CallsContext';
import type { AlertTypePrefs, SettingsSectionId, SimSlotCarrier } from '@/src/types/call';

const CALLBACK_DELAY_OPTIONS = [15, 30, 60, 120];
const MISSED_CALL_REMINDER_DELAYS = [5, 7, 10] as const;
const EVENT_LEAD_OPTIONS = [0, 3, 7, 14];
const QUIET_DAYS_OPTIONS = [14, 30, 45];
const WEEKLY_GOAL_PRESETS = [3, 5, 7] as const;
const HOURS = Array.from({ length: 24 }, (_, h) => h);

const LONG_GAP_DAY_OPTIONS = [14, 30, 60, 90] as const;
const MORNING_SUMMARY_HOUR_OPTIONS = [6, 7, 8, 9, 10] as const;

type AlertTypeToggleKey =
  | 'missedCalls'
  | 'scheduledCalls'
  | 'birthdays'
  | 'holidays'
  | 'morningSummary'
  | 'quietContacts'
  | 'longGapCalls'
  | 'streakEncouragementEnabled';

const ALERT_TYPE_OPTIONS: Array<{
  key: AlertTypeToggleKey;
  label: string;
  description: string;
}> = [
  {
    key: 'missedCalls',
    label: 'Missed calls',
    description: 'Notify & count unreturned missed calls',
  },
  {
    key: 'longGapCalls',
    label: 'Calls after 30+ days',
    description: 'Alert when someone calls after 30+ days',
  },
  {
    key: 'scheduledCalls',
    label: 'Scheduled calls',
    description: 'Notify & count scheduled callbacks',
  },
  {
    key: 'birthdays',
    label: 'Birthdays',
    description: 'Daily alerts for birthdays & events',
  },
  {
    key: 'holidays',
    label: 'Holiday wishes',
    description: '7:00 AM Ethiopian holiday greetings & wish reminders',
  },
  {
    key: 'morningSummary',
    label: 'Morning call summary',
    description: "Daily morning recap of yesterday's call activity",
  },
  {
    key: 'streakEncouragementEnabled',
    label: 'Streak keep-going nudges',
    description: 'Encourage active 3d+ & 1+ month streaks before midnight',
  },
  {
    key: 'quietContacts',
    label: 'Quiet contacts',
    description: 'Surface quiet contacts to reconnect with',
  },
];

interface AccordionSectionMeta {
  id: SettingsSectionId;
  titleKey: UiStringKey;
  title: string;
  icon: typeof Palette;
  keywords: string;
}

const ACCORDION_SECTIONS: AccordionSectionMeta[] = [
  {
    id: 'appearance',
    titleKey: 'settings.sectionAppearance',
    title: 'Appearance, Theme & Font Size',
    icon: Palette,
    keywords:
      'appearance theme dark bright auto light font size text scale vibration haptics date header banner strip placement quick actions fab bottom sheet morph card top strip speed dial saved contacts bottom nav bar floating pill scroll auto hide compact classic icons only ገጽታ',
  },
  {
    id: 'security',
    titleKey: 'settings.sectionSecurity',
    title: 'App Lock (Fingerprint & PIN)',
    icon: ShieldCheck,
    keywords: 'security app lock screen lock fingerprint biometric pin 4-digit passcode unlock auto-lock መቆለፊያ',
  },
  {
    id: 'sim_tariffs',
    titleKey: 'settings.sectionSimTariffs',
    title: 'SIM Labels, Tariffs & Monthly Budget',
    icon: Signal,
    keywords: 'sim etc sfc ethio telecom safaricom tariff rate etb billing per-second per-minute budget ታሪፍ በጀት',
  },
  {
    id: 'reminders',
    titleKey: 'settings.sectionReminders',
    title: 'Reminders, Alerts & Reconnect Goal',
    icon: Bell,
    keywords:
      'reminders alerts notifications missed call delay 5 7 10 saved contacts weekly reconnect goal quiet hours battery permissions bell badge ማስታወሻ',
  },
  {
    id: 'calendar',
    titleKey: 'settings.sectionCalendar',
    title: 'Ethiopian Calendar & Language',
    icon: Calendar,
    keywords: 'ethiopian calendar amharic english geez numerals date header ec gc language widget home screen ቋንቋ አማርኛ ዊጀት ቀን መቁጠሪያ',
  },
  {
    id: 'backup',
    titleKey: 'settings.sectionBackup',
    title: 'Contacts & Call History Backup',
    icon: ArrowUpDown,
    keywords:
      'backup export import csv json pdf html vcf vcard contacts birthdays clear history delete local data private hidden unknown phone sync device total resync cloud web sync call logs ምትኬ',
  },
  {
    id: 'about',
    titleKey: 'settings.sectionAbout',
    title: 'About App, Help Bot & Support',
    icon: Info,
    keywords: 'about version build updates whats new guide features privacy contact email telegram channel support chatbot faq bot admin chat help ድጋፍ',
  },
];

type SettingsTabProps = {
  isActive?: boolean;
  onOpenReminders: () => void;
  onOpenGuide?: () => void;
  onOpenWhatsNew?: () => void;
  onOpenAndroidSetup?: () => void;
  onSelectContact?: (number: string) => void;
  onCheckForUpdates?: () => Promise<void>;
  onOpenHelpSupport?: (initialTab?: 'bot' | 'admin') => void;
  onOpenProfileEdit?: () => void;
  onHardRefresh?: () => Promise<void>;
  isHardRefreshing?: boolean;
};

type SettingsTabContentProps = SettingsTabProps & {
  isActive: boolean;
  callsCtx: ReturnType<typeof useCalls>;
};

export const SettingsTab = memo(function SettingsTab({
  isActive = true,
  onOpenReminders,
  onOpenGuide,
  onOpenWhatsNew,
  onOpenAndroidSetup,
  onSelectContact,
  onCheckForUpdates,
  onOpenHelpSupport,
  onOpenProfileEdit,
  onHardRefresh,
  isHardRefreshing = false,
}: SettingsTabProps) {
  const callsCtx = useCalls();
  return (
    <SettingsTabContent
      isActive={isActive}
      onOpenReminders={onOpenReminders}
      onOpenGuide={onOpenGuide}
      onOpenWhatsNew={onOpenWhatsNew}
      onOpenAndroidSetup={onOpenAndroidSetup}
      onSelectContact={onSelectContact}
      onCheckForUpdates={onCheckForUpdates}
      onOpenHelpSupport={onOpenHelpSupport}
      onOpenProfileEdit={onOpenProfileEdit}
      onHardRefresh={onHardRefresh}
      isHardRefreshing={isHardRefreshing}
      callsCtx={callsCtx}
    />
  );
});

const SettingsTabContent = memo(function SettingsTabContent({
  isActive: _isActive,
  onOpenReminders,
  onOpenGuide,
  onOpenWhatsNew,
  onOpenAndroidSetup,
  onSelectContact,
  onCheckForUpdates,
  onOpenHelpSupport,
  onOpenProfileEdit,
  onHardRefresh,
  isHardRefreshing = false,
  callsCtx,
}: SettingsTabContentProps) {
  const {
    calls,
    contacts,
    scheduledCalls,
    favorites,
    dismissedMissedIds,
    mutedAlertKeys,
    tariffs,
    setTariffs,
    simLabels,
    setSimLabels,
    simCarriers,
    setSimCarriers,
    simSyncPrefs,
    setSimSyncPrefs,
    detectedNativeSims,
    redetectActiveSims,
    swapSimSlots,
    calendarPrefs,
    setCalendarPrefs,
    reminderPrefs,
    setReminderPrefs,
    alertTypePrefs,
    setAlertTypePrefs,
    voiceBundles,
    uiLang,
    setUiLang,
    t,
    theme,
    themePreference,
    systemIsDark,
    setThemeMode,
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
    notificationsEnabled,
    setNotificationsEnabled,
    notificationPermission,
    nativeAlarmReliability,
    requestAlertPermissions,
    pinEnabled,
    autoLockMinutes,
    setAutoLockMinutes,
    setAppPin,
    clearAppPin,
    lockApp,
    biometricAvailable,
    biometricUnlockEnabled,
    toggleBiometricUnlock,
    authUser,
    cachedSession,
    isTelegramSession,
    telegramAccount,
    linkedTelegram,
    authLoading,
    isGuest,
    authProvider,
    profileName,
    userPhotoUrl,
    userBio,
    userPhone,
    openAuthPrompt,
    connectGoogleFromTelegram,
    exitGuestMode,
    syncStatus,
    lastSyncedAt,
    signOutAccount,
    deleteAllLocalData,
    deleteUserAccount,
    syncNow,
    callLogSyncEnabled,
    callLogCloudSyncing,
    callLogCloudSyncProgress,
    lastCallLogCloudSyncAt,
    setCallLogSyncEnabled,
    clearCloudCallLogs,
    canSyncPhoneCalls,
    includeHiddenCallNumbers,
    setIncludeHiddenCallNumbers,
    deviceCallLogStats,
    refreshDeviceCallLogStats,
    syncPhoneCalls,
    availableTags,
    customTags,
    streaks,
    effectiveStreaks,
    badges,
    pointsHistory,
    score,
    topContactStatuses,
    contactMilestones,
    wishTemplates,
    sentWishes,
    snoozedQuietUntil,
    reconnectProgress,
    expandedSettingsSections,
    setExpandedSettingsSections,
    rebuildScore,
    importBackupPackage,
    importContactProfiles,
    clearCalls,
    showNotice,
  } = callsCtx;

  const prefersReducedMotion = useReducedMotion();

  const [sim1Label, setSim1Label] = useState(simLabels.sim1Label);
  const [sim2Label, setSim2Label] = useState(simLabels.sim2Label);
  const [sim1Carrier, setSim1Carrier] = useState<SimSlotCarrier>(() =>
    resolveSimSlotCarrier('SIM 1', simLabels, simCarriers),
  );
  const [sim2Carrier, setSim2Carrier] = useState<SimSlotCarrier>(() =>
    resolveSimSlotCarrier('SIM 2', simLabels, simCarriers),
  );
  const [detectingSims, setDetectingSims] = useState(false);
  const [sim1Rate, setSim1Rate] = useState(String(tariffs.sim1RatePerMin));
  const [sim2Rate, setSim2Rate] = useState(String(tariffs.sim2RatePerMin));
  const [budgetEtb, setBudgetEtb] = useState(String(tariffs.monthlyBudgetEtb));
  const [billingMode, setBillingMode] = useState(tariffs.billingMode);

  const [settingsQuery, setSettingsQuery] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [achievementsTab, setAchievementsTab] = useState<'general' | 'contacts'>('general');
  const [pendingImport, setPendingImport] = useState<PendingImportState | null>(null);
  const [hapticsEnabled, setHapticsEnabled] = useState<boolean>(() => isHapticsEnabled());
  const [uiSoundsEnabled, setUiSoundsEnabled] = useState<boolean>(() => isUiSoundsEnabled());
  const [biometricBusy, setBiometricBusy] = useState(false);
  const [syncingPhoneHistory, setSyncingPhoneHistory] = useState(false);
  const [refreshingCallStats, setRefreshingCallStats] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const contactsFileInputRef = useRef<HTMLInputElement>(null);
  const [privacyPolicyOpen, setPrivacyPolicyOpen] = useState(false);
  const [widgetCardOpen, setWidgetCardOpen] = useState(false);
  const [widgetStatus, setWidgetStatus] = useState<{
    supported: boolean;
    canPinWidget: boolean;
    widgetCount: number;
  }>({ supported: false, canPinWidget: false, widgetCount: 0 });
  const [pinningWidget, setPinningWidget] = useState(false);
  const [confirmDeleteAccount, setConfirmDeleteAccount] = useState(false);
  const [deleteAccountPassword, setDeleteAccountPassword] = useState('');
  const [deleteAccountBusy, setDeleteAccountBusy] = useState(false);
  const [deleteAccountError, setDeleteAccountError] = useState('');
  const [connectingGoogle, setConnectingGoogle] = useState(false);

  const handleConnectGoogle = async () => {
    setConnectingGoogle(true);
    try {
      await connectGoogleFromTelegram();
    } finally {
      setConnectingGoogle(false);
    }
  };

  // Sub-drawers kept collapsed by default to keep Settings scannable
  const [pinEditorOpen, setPinEditorOpen] = useState(false);
  const [biometricDrawerOpen, setBiometricDrawerOpen] = useState(false);
  const [simPresetsOpen, setSimPresetsOpen] = useState(false);
  const [alertTypesOpen, setAlertTypesOpen] = useState(false);
  const [quietHoursOpen, setQuietHoursOpen] = useState(false);
  const [backupDangerOpen, setBackupDangerOpen] = useState(false);
  const [aboutFeaturesOpen, setAboutFeaturesOpen] = useState(false);
  const [aboutPrivacyOpen, setAboutPrivacyOpen] = useState(false);

  useEffect(() => {
    setSim1Label(simLabels.sim1Label);
    setSim2Label(simLabels.sim2Label);
    setSim1Carrier(resolveSimSlotCarrier('SIM 1', simLabels, simCarriers));
    setSim2Carrier(resolveSimSlotCarrier('SIM 2', simLabels, simCarriers));
  }, [simLabels, simCarriers]);

  useEffect(() => {
    setSim1Rate(String(tariffs.sim1RatePerMin));
    setSim2Rate(String(tariffs.sim2RatePerMin));
    setBudgetEtb(String(tariffs.monthlyBudgetEtb));
    setBillingMode(tariffs.billingMode);
  }, [tariffs]);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
      parts.push(
        `Merged notes/tags on ${counts.callsMerged} existing call${counts.callsMerged === 1 ? '' : 's'}`,
      );
    } else if (counts.restoredSections.length > 0) {
      parts.push(`Restored ${counts.restoredSections.join(', ')}`);
    } else {
      parts.push('No new calls added');
    }
    if (counts.callsDuplicates > 0) {
      parts.push(
        `${counts.callsDuplicates} duplicate${counts.callsDuplicates === 1 ? '' : 's'} skipped`,
      );
    }
    showNotice(
      parts.join(' · '),
      counts.callsAdded > 0 || counts.restoredSections.length > 0 ? 'success' : 'tap',
    );
  };

  const handleContactsFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await readUploadedTextFile(file);
      const lower = file.name.toLowerCase();
      const parsed =
        lower.endsWith('.vcf') || text.includes('BEGIN:VCARD')
          ? parseVCardContacts(text)
          : parseCsvContacts(text);
      if (parsed.length === 0) {
        showNotice('No contacts with phone numbers found in that file.');
        return;
      }
      const counts = importContactProfiles(parsed);
      showNotice(
        `Synced ${counts.added + counts.updated} contacts (${counts.added} new, ${counts.updated} updated).`,
      );
    } catch {
      showNotice('Could not read the contacts file.');
    }
  };

  const activeAccount =
    authUser ?? (cachedSession?.emailVerified ? cachedSession : null);

  const triggerCallImport = () => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to import your call history.');
      return;
    }
    fileInputRef.current?.click();
  };

  const triggerContactsFileImport = () => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to import phone contacts.');
      return;
    }
    contactsFileInputRef.current?.click();
  };

  const [syncingPhoneContacts, setSyncingPhoneContacts] = useState(false);

  const handleLoadAllPhoneContacts = async () => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to load phone contacts.');
      return;
    }
    setSyncingPhoneContacts(true);
    try {
      const res = await loadAllPhoneContacts();
      if (!res.supported || !res.granted) {
        showNotice(res.error ?? 'Could not load phone contacts.');
        return;
      }
      if (res.contacts.length === 0) {
        showNotice('No saved phone contacts with numbers found on this device.');
        return;
      }
      const counts = importContactProfiles(res.contacts);
      showNotice(
        `Loaded ${res.contacts.length} phone contact${res.contacts.length === 1 ? '' : 's'} (${counts.added} added, ${counts.updated} updated).`,
        'success',
      );
    } finally {
      setSyncingPhoneContacts(false);
    }
  };

  const handlePhoneContactsPick = async () => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to import phone contacts.');
      return;
    }
    const res = await pickPhoneContacts();
    if (!res.supported || res.error) {
      showNotice(res.error ?? 'Phone contact picker unavailable here.');
      return;
    }
    if (res.contacts.length === 0) {
      showNotice('No contacts selected.');
      return;
    }
    const counts = importContactProfiles(res.contacts);
    showNotice(
      `Imported ${counts.added + counts.updated} phone contact${counts.added + counts.updated === 1 ? '' : 's'}.`,
    );
  };

  const handleAllowAlerts = async () => {
    if (notificationPermission === 'granted') {
      setNotificationsEnabled(true);
      return;
    }
    const nextPermission = await requestAlertPermissions();
    if (nextPermission === 'granted') {
      setNotificationsEnabled(true);
    }
  };

  const handleSavePin = async () => {
    if (!/^\d{4}$/.test(newPin)) {
      showNotice('Enter a 4-digit numeric PIN.');
      return;
    }
    if (newPin !== confirmPin) {
      showNotice('PIN confirmation does not match.');
      return;
    }
    await setAppPin(newPin);
    setNewPin('');
    setConfirmPin('');
  };

  const contactCount = Object.keys(contacts).length;
  const birthdayCount = Object.values(contacts).filter((c) => c.birthday !== null).length;
  const isDark = theme === 'dark-gray';
  const effectivePhotoUrl = userPhotoUrl ?? activeAccount?.photoURL ?? null;
  const effectiveDisplayName =
    profileName ||
    activeAccount?.displayName ||
    activeAccount?.email?.split('@')[0] ||
    'Signed-in Account';
  const weeklyGoal = Math.min(14, Math.max(1, Math.round(reminderPrefs.weeklyReconnectGoal ?? 3)));

  const handleShareMyContact = async () => {
    if (!activeAccount) return;
    try {
      const delivery = await shareContactVcard({
        name: effectiveDisplayName,
        number: userPhone || '',
        email: activeAccount.email || null,
      });
      if (delivery === 'native') {
        showNotice('Contact card (.vcf) saved to Downloads & ready to share.');
      } else if (delivery === 'shared') {
        showNotice('Contact card ready to share.');
      } else {
        showNotice('Contact details copied to clipboard.');
      }
    } catch {
      showNotice('Could not share your contact card.');
    }
  };

  const sectionSummaries: Record<SettingsSectionId, string> = useMemo(
    () => ({
      score_badges: `${score} pts · ${effectiveStreaks.currentStreak}d streak · ${badges.length}/${BADGE_DEFINITIONS.length} badges`,
      appearance: `${
        themePreference === 'system' ? 'Auto' : isDark ? 'Dark' : 'Bright'
      } · ${
        fontFamily === 'outfit'
          ? 'Outfit'
          : fontFamily === 'manrope'
            ? 'Manrope'
            : fontFamily === 'space'
              ? 'Space Grotesk'
              : fontFamily === 'dm'
                ? 'DM Sans'
                : 'Plus Jakarta'
      } · ${
        fontSizeScale === 'default'
          ? 'Standard'
          : fontSizeScale === 'large'
            ? 'Larger'
            : 'Biggest'
      } text`,
      security:
        pinEnabled && biometricUnlockEnabled
          ? `Fingerprint + PIN · ${autoLockMinutes === 0 ? 'Instant' : `${autoLockMinutes}m`}`
          : biometricUnlockEnabled
            ? `Fingerprint lock active · ${autoLockMinutes === 0 ? 'Instant' : `${autoLockMinutes}m`}`
            : pinEnabled
              ? `4-digit PIN active · ${autoLockMinutes === 0 ? 'Instant' : `${autoLockMinutes}m`}`
              : 'No app lock set',
      sim_tariffs: `${simLabels.sim1Label}${simSyncPrefs.sim1Enabled ? '' : ' (Paused)'} / ${simLabels.sim2Label}${simSyncPrefs.sim2Enabled ? '' : ' (Paused)'} · ${tariffs.billingMode}`,
      reminders: `${notificationsEnabled ? 'Alerts on' : 'Alerts off'} · ${
        reminderPrefs.missedCallReminderDelayMinutes
      }m delay · Goal ${weeklyGoal}/wk`,
      calendar: `${calendarPrefs.defaultLang === 'amharic' ? 'አማርኛ' : 'English'} · ${
        calendarPrefs.dateDisplay === 'both' ? 'EC + GC' : 'EC only'
      }`,
      backup: `${calls.length} call${calls.length === 1 ? '' : 's'} · ${contactCount} saved contact${
        contactCount === 1 ? '' : 's'
      }`,
      about: `v${APP_VERSION} · build ${APP_VERSION_CODE}`,
    }),
    [
      score,
      effectiveStreaks.currentStreak,
      badges.length,
      themePreference,
      isDark,
      fontFamily,
      fontSizeScale,
      dateHeaderStyle,
      pinEnabled,
      biometricUnlockEnabled,
      autoLockMinutes,
      simLabels.sim1Label,
      simLabels.sim2Label,
      simSyncPrefs.sim1Enabled,
      simSyncPrefs.sim2Enabled,
      tariffs.billingMode,
      notificationsEnabled,
      reminderPrefs.missedCallReminderDelayMinutes,
      weeklyGoal,
      calendarPrefs.defaultLang,
      calendarPrefs.dateDisplay,
      calls.length,
      contactCount,
    ],
  );

  const normalizedQuery = settingsQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const visibleSections = useMemo(() => {
    if (!isSearching) return ACCORDION_SECTIONS;
    return ACCORDION_SECTIONS.filter(
      (sec) =>
        sec.title.toLowerCase().includes(normalizedQuery) ||
        t(sec.titleKey).toLowerCase().includes(normalizedQuery) ||
        sec.keywords.includes(normalizedQuery) ||
        sectionSummaries[sec.id].toLowerCase().includes(normalizedQuery),
    );
  }, [isSearching, normalizedQuery, sectionSummaries, t]);

  const widgetSnapshot = useMemo(
    () =>
      buildHomeWidgetSnapshot({
        calls,
        dismissedMissedIds,
        favorites,
        voiceBundles,
        simSyncPrefs,
        billingMode: tariffs.billingMode,
        uiLang,
        isDark,
      }),
    [calls, dismissedMissedIds, favorites, voiceBundles, simSyncPrefs, tariffs.billingMode, uiLang, isDark],
  );

  useEffect(() => {
    if (!widgetCardOpen || !isNativeCapacitor()) return;
    void getNativeHomeWidgetStatus().then((status) => {
      setWidgetStatus(status);
    });
  }, [widgetCardOpen]);

  const handlePinHomeWidget = async () => {
    if (pinningWidget) return;
    setPinningWidget(true);
    triggerHaptic('tap');
    try {
      await syncNativeHomeWidget(widgetSnapshot);
      const requested = await requestPinNativeHomeWidget();
      if (requested) {
        showNotice(
          uiLang === 'am'
            ? 'የመነሻ ገጽ ዊጀት መጨመሪያ ተከፍቷል።'
            : 'Android home-screen widget prompt opened.',
          'success',
        );
      } else {
        showNotice(t('widget.androidHint'));
      }
      const nextStatus = await getNativeHomeWidgetStatus();
      setWidgetStatus(nextStatus);
    } finally {
      setPinningWidget(false);
    }
  };

  const backupSectionOpen = isSearching
    ? visibleSections.some((sec) => sec.id === 'backup')
    : expandedSettingsSections.includes('backup');

  useEffect(() => {
    if (!backupSectionOpen || !canSyncPhoneCalls || deviceCallLogStats) return;
    void refreshDeviceCallLogStats();
  }, [backupSectionOpen, canSyncPhoneCalls, deviceCallLogStats, refreshDeviceCallLogStats]);

  const handleFullPhoneCallSync = async () => {
    if (syncingPhoneHistory) return;
    setSyncingPhoneHistory(true);
    triggerHaptic('tap');
    try {
      await syncPhoneCalls({ fullResync: true });
      await refreshDeviceCallLogStats();
    } finally {
      setSyncingPhoneHistory(false);
    }
  };

  const toggleSection = (id: SettingsSectionId) => {
    triggerHaptic('tap');
    const isOpen = expandedSettingsSections.includes(id);
    if (isOpen) {
      setExpandedSettingsSections(expandedSettingsSections.filter((item) => item !== id));
    } else {
      setExpandedSettingsSections([...expandedSettingsSections, id]);
    }
  };

  const renderSectionBody = (id: SettingsSectionId) => {
    switch (id) {
      case 'appearance': {
        const fontStyleOptions = [
          {
            key: 'jakarta',
            shortLabel: 'Jakarta',
            fullLabel: 'Plus Jakarta',
            familyCss: "'Plus Jakarta Sans', 'Noto Sans Ethiopic', sans-serif",
          },
          {
            key: 'outfit',
            shortLabel: 'Outfit',
            fullLabel: 'Outfit',
            familyCss: "'Outfit', 'Noto Sans Ethiopic', sans-serif",
          },
          {
            key: 'manrope',
            shortLabel: 'Manrope',
            fullLabel: 'Manrope',
            familyCss: "'Manrope', 'Noto Sans Ethiopic', sans-serif",
          },
          {
            key: 'space',
            shortLabel: 'Space',
            fullLabel: 'Space Grotesk',
            familyCss: "'Space Grotesk', 'Noto Sans Ethiopic', sans-serif",
          },
          {
            key: 'dm',
            shortLabel: 'DM Sans',
            fullLabel: 'DM Sans',
            familyCss: "'DM Sans', 'Noto Sans Ethiopic', sans-serif",
          },
        ] as const;

        const dateHeaderOptions = [
          {
            key: 'calls-strip',
            label: 'Calls',
            desc: 'Tappable Ethiopian date strip at the top of Calls.',
          },
          {
            key: 'sub-bar',
            label: 'Sub-Bar',
            desc: 'Slim date bar tucked right below the top bar.',
          },
          {
            key: 'header',
            label: 'Header',
            desc: 'Stack Ethiopian & Gregorian dates under the app name.',
          },
          {
            key: 'hidden',
            label: 'Hidden',
            desc: 'Clean top bar only; view dates inside Calendar.',
          },
        ] as const;

        const quickActionOptions = [
          {
            key: 'sheet',
            label: 'Sheet',
            desc: 'Swipe-to-dismiss bottom sheet with 2×2 tiles & 991 bar.',
          },
          {
            key: 'morph',
            label: 'Card',
            desc: 'Floating button expands into a compact 2-column card.',
          },
          {
            key: 'top-strip',
            label: 'Top Bar',
            desc: 'No floating button; 1-tap shortcut bar above Calls.',
          },
          {
            key: 'speed-dial',
            label: 'Dial',
            desc: 'Fans out labeled floating shortcuts upward from FAB.',
          },
        ] as const;

        const savedContactsLayoutOptions = [
          {
            key: 'compact',
            label: 'Compact',
            desc: 'Front icon buttons (Wish, Schedule, Details) on one row.',
          },
          {
            key: 'labeled',
            label: 'Labeled',
            desc: 'Text buttons (Wish, Schedule, Details) below each contact.',
          },
        ] as const;

        const bottomNavOptions = [
          {
            key: 'classic',
            label: 'Classic',
            desc: 'Traditional fixed full-width bottom bar.',
          },
          {
            key: 'floating',
            label: 'Floating',
            desc: 'Floating glass pill dock hovering above the bottom bar.',
          },
          {
            key: 'auto-hide',
            label: 'Auto-Hide',
            desc: 'Floating pill glides away on scroll down and returns on scroll up.',
          },
          {
            key: 'compact-scroll',
            label: 'Compact',
            desc: 'Floating pill shrinks to a slim icon bar on scroll down.',
          },
        ] as const;

        const activeDateHint =
          dateHeaderOptions.find((o) => o.key === dateHeaderStyle)?.desc ?? '';
        const activeQuickHint =
          quickActionOptions.find((o) => o.key === quickActionsStyle)?.desc ?? '';
        const activeSavedContactsHint =
          savedContactsLayoutOptions.find((o) => o.key === savedContactsLayout)?.desc ?? '';
        const activeBottomNavHint =
          bottomNavOptions.find((o) => o.key === bottomNavStyle)?.desc ?? '';

        return (
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
            {/* Theme */}
            <div className="pb-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5">
                  <Palette size={13} className="text-[#FF6A00]" />
                  Theme
                </span>
                <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {themePreference === 'system'
                    ? `Auto (${systemIsDark ? 'Dark' : 'Bright'})`
                    : isDark
                      ? 'Dark'
                      : 'Bright'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {(
                  [
                    { key: 'system', label: 'Auto' },
                    { key: 'light', label: 'Bright' },
                    { key: 'dark-gray', label: 'Dark' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={themePreference === opt.key}
                    onClick={() => setThemeMode(opt.key)}
                    className={`min-h-[34px] px-1 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${
                      themePreference === opt.key
                        ? 'bg-[#FF6A00] text-white'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div className="py-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5">
                  <Type size={13} className="text-[#FF6A00]" />
                  Font Size
                </span>
                <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Abebe · አበበ <span className="font-mono tabular-nums text-[#FF6A00]">12m</span>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {(
                  [
                    { key: 'default', label: 'Default' },
                    { key: 'large', label: 'Larger' },
                    { key: 'xlarge', label: 'Biggest' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={fontSizeScale === opt.key}
                    onClick={() => {
                      triggerHaptic('tap');
                      setFontSizeScale(opt.key);
                    }}
                    className={`min-h-[34px] px-1 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${
                      fontSizeScale === opt.key
                        ? 'bg-[#FF6A00] text-white'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Style (all 5 in one static horizontal row, zero scroll) */}
            <div className="py-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5">
                  <Type size={13} className="text-[#FF6A00]" />
                  Font Style
                </span>
                <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {fontStyleOptions.find((f) => f.key === fontFamily)?.fullLabel ?? 'Plus Jakarta'}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {fontStyleOptions.map((opt) => {
                  const active = fontFamily === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setFontFamily(opt.key);
                        showNotice(`Font switched to ${opt.fullLabel}.`, false);
                      }}
                      style={{ fontFamily: opt.familyCss }}
                      className={`min-h-[36px] px-1 py-1 rounded-lg text-center transition-colors flex flex-col items-center justify-center leading-tight ${
                        active
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      <span className="text-[11px] font-bold leading-none">Aa</span>
                      <span className="mt-0.5 text-[9px] sm:text-[9.5px] font-semibold leading-tight max-w-full">
                        {opt.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Header & Date Placement (all 4 in one static horizontal row) */}
            <div className="py-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                <span className="text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#FF6A00]" />
                  Header Date
                </span>
                <span className="text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  {activeDateHint}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {dateHeaderOptions.map((opt) => {
                  const selected = dateHeaderStyle === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setDateHeaderStyle(opt.key)}
                      className={`min-h-[34px] px-0.5 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions Style (all 4 in one static horizontal row) */}
            <div className="py-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                <span className="text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5">
                  <Zap size={13} className="text-[#FF6A00]" />
                  Quick Actions
                </span>
                <span className="text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  {activeQuickHint}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {quickActionOptions.map((opt) => {
                  const selected = quickActionsStyle === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setQuickActionsStyle(opt.key)}
                      className={`min-h-[34px] px-0.5 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Saved Contacts Card Layout (Compact vs Labeled) */}
            <div className="py-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                <span className="text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5">
                  <Users size={13} className="text-[#FF6A00]" />
                  Saved Contacts
                </span>
                <span className="text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  {activeSavedContactsHint}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {savedContactsLayoutOptions.map((opt) => {
                  const selected = savedContactsLayout === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSavedContactsLayout(opt.key)}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Bottom Navigation Bar Style (Classic + 3 Floating Pill Modes) */}
            <div className="py-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                <span className="text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5">
                  <LayoutGrid size={13} className="text-[#FF6A00]" />
                  Bottom Nav Bar
                </span>
                <span className="text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  {activeBottomNavHint}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {bottomNavOptions.map((opt) => {
                  const selected = bottomNavStyle === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setBottomNavStyle(opt.key)}
                      className={`min-h-[34px] px-0.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {bottomNavStyle !== 'classic' && (
                <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Pill Labels
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-0.5 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                    <button
                      type="button"
                      aria-pressed={bottomNavShowLabels}
                      onClick={() => setBottomNavShowLabels(true)}
                      className={`min-h-[28px] px-2.5 rounded-md text-[10.5px] font-semibold whitespace-nowrap transition-colors ${
                        bottomNavShowLabels
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      With Labels
                    </button>
                    <button
                      type="button"
                      aria-pressed={!bottomNavShowLabels}
                      onClick={() => setBottomNavShowLabels(false)}
                      className={`min-h-[28px] px-2.5 rounded-md text-[10.5px] font-semibold whitespace-nowrap transition-colors ${
                        !bottomNavShowLabels
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      Icons Only
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Vibration Feedback (compact 1-row toggle) */}
            <div className="pt-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                  Vibration Feedback
                </span>
                <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  Subtle haptic pulse on taps and saves
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={hapticsEnabled}
                onClick={() => {
                  const next = !hapticsEnabled;
                  setHapticsEnabled(next);
                  setHapticsEnabledStorage(next);
                  if (next) {
                    triggerHaptic('success');
                    showNotice('Vibration feedback enabled.', false);
                  } else {
                    showNotice('Vibration feedback muted.', false);
                  }
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  hapticsEnabled ? 'bg-[#FF6A00]' : 'bg-[#CBD5E1] dark:bg-[var(--dark-border)]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    hapticsEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* UI Sound Effects (soundcn CC0 tactile clicks & confirmations) */}
            <div className="pt-3 flex items-center justify-between gap-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                  UI Sound Effects
                </span>
                <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  Crisp tactile clicks, notifications, and chimes
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={uiSoundsEnabled}
                onClick={() => {
                  const next = !uiSoundsEnabled;
                  setUiSoundsEnabled(next);
                  setUiSoundsEnabledStorage(next);
                  if (next) {
                    playUiSound('switchOn');
                    showNotice('UI sound effects enabled.', false);
                  } else {
                    showNotice('UI sound effects muted.', false);
                  }
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  uiSoundsEnabled ? 'bg-[#FF6A00]' : 'bg-[#CBD5E1] dark:bg-[var(--dark-border)]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    uiSoundsEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        );
      }

      case 'security': {
        return (
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
            {/* Collapsible 4-Digit Screen Lock PIN */}
            <div className="pb-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  aria-expanded={pinEditorOpen}
                  onClick={() => {
                    triggerHaptic('tap');
                    setPinEditorOpen((v) => !v);
                  }}
                  className="flex-1 min-w-0 flex items-center justify-between gap-2 text-left"
                >
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                      4-Digit App Lock PIN
                    </span>
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      {pinEnabled
                        ? 'Active on this device'
                        : biometricAvailable
                          ? 'Not set · optional fallback for fingerprint'
                          : 'Use 4-digit PIN to lock this device'}
                    </span>
                  </span>
                  <ChevronDown
                    size={15}
                    className={`shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${
                      pinEditorOpen ? 'rotate-180 text-[#FF6A00]' : ''
                    }`}
                  />
                </button>
                {(pinEnabled || biometricUnlockEnabled) && (
                  <button
                    type="button"
                    onClick={lockApp}
                    className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Lock size={12} />
                    Lock
                  </button>
                )}
              </div>

              {pinEditorOpen && (
                <div className="pt-1 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder={pinEnabled ? 'New PIN' : '4-digit PIN'}
                      aria-label="New 4-digit screen lock PIN"
                      className="rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs font-mono tracking-widest text-[#08246B] dark:text-white placeholder:text-[#8A93A0] placeholder:tracking-normal focus:outline-none focus:border-[#FF6A00]"
                    />
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={confirmPin}
                      onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="Confirm PIN"
                      aria-label="Confirm 4-digit screen lock PIN"
                      className="rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs font-mono tracking-widest text-[#08246B] dark:text-white placeholder:text-[#8A93A0] placeholder:tracking-normal focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleSavePin()}
                      className="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                    >
                      {pinEnabled ? 'Update PIN' : 'Enable PIN'}
                    </button>
                    {pinEnabled && (
                      <button
                        type="button"
                        onClick={clearAppPin}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 whitespace-nowrap transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Auto-Lock (static 1-row horizontal) */}
            <div className="py-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                  Auto-Lock
                </span>
                <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Default: 5 min idle
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {(
                  [
                    { value: 0, label: 'Now' },
                    { value: 1, label: '1m' },
                    { value: 5, label: '5m' },
                    { value: 15, label: '15m' },
                  ] as const
                ).map((opt) => {
                  const active = autoLockMinutes === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setAutoLockMinutes(opt.value)}
                      aria-pressed={active}
                      className={`min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fingerprint App Lock */}
            <div className="pt-3 space-y-2.5">
              <button
                type="button"
                aria-expanded={biometricDrawerOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setBiometricDrawerOpen((v) => !v);
                }}
                className="w-full flex items-center justify-between gap-2.5 text-left"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Fingerprint size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                      Fingerprint App Lock
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      {!isNativeCapacitor()
                        ? 'Available on Android · use 4-digit PIN here'
                        : !biometricAvailable
                          ? 'No fingerprint sensor · use 4-digit PIN above'
                          : biometricUnlockEnabled
                            ? 'Active · auto-locks after idle time'
                            : 'Off · tap to enable'}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  size={15}
                  className={`shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${
                    biometricDrawerOpen ? 'rotate-180 text-[#FF6A00]' : ''
                  }`}
                />
              </button>

              {biometricDrawerOpen && (
                <div className="pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5">
                  {!isNativeCapacitor() ? (
                    <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Fingerprint App Lock runs automatically on Android phones with a fingerprint sensor. Set a 4-digit PIN above to lock on web.
                    </p>
                  ) : !biometricAvailable ? (
                    <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      No fingerprint is enrolled on this phone. Use the 4-Digit App Lock PIN above instead, or add a fingerprint in Android Settings → Security.
                    </p>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                          Lock app with Fingerprint
                        </p>
                        <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          Automatically enabled · unlocks with your phone fingerprint
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={biometricUnlockEnabled}
                        disabled={biometricBusy}
                        onClick={async () => {
                          setBiometricBusy(true);
                          try {
                            await toggleBiometricUnlock(!biometricUnlockEnabled);
                          } finally {
                            setBiometricBusy(false);
                          }
                        }}
                        className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          biometricUnlockEnabled
                            ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                            : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white bg-white dark:bg-[var(--dark-surface)]'
                        }`}
                      >
                        {biometricUnlockEnabled ? 'On' : 'Off'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'sim_tariffs': {
        const nativeSim1 = detectedNativeSims.find((s) => s.slot === 'SIM 1');
        const nativeSim2 = detectedNativeSims.find((s) => s.slot === 'SIM 2');
        const bothSimsPaused = !simSyncPrefs.sim1Enabled && !simSyncPrefs.sim2Enabled;

        return (
          <div className="space-y-3.5">
            {/* Per-SIM Privacy & Sync Controls */}
            <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] p-3 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Active SIM Tracking &amp; Privacy
                  </p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug mt-0.5">
                    Pause a SIM to hide its calls, usage, and reminders — and skip reading it from your phone log.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(
                  [
                    {
                      slot: 'SIM 1' as const,
                      enabled: simSyncPrefs.sim1Enabled,
                      label: simLabels.sim1Label,
                      carrier: resolveSimSlotCarrier('SIM 1', simLabels, simCarriers),
                      nativeInfo: nativeSim1,
                      onToggle: () =>
                        void setSimSyncPrefs({
                          ...simSyncPrefs,
                          sim1Enabled: !simSyncPrefs.sim1Enabled,
                        }),
                    },
                    {
                      slot: 'SIM 2' as const,
                      enabled: simSyncPrefs.sim2Enabled,
                      label: simLabels.sim2Label,
                      carrier: resolveSimSlotCarrier('SIM 2', simLabels, simCarriers),
                      nativeInfo: nativeSim2,
                      onToggle: () =>
                        void setSimSyncPrefs({
                          ...simSyncPrefs,
                          sim2Enabled: !simSyncPrefs.sim2Enabled,
                        }),
                    },
                  ]
                ).map(({ slot, enabled, label, carrier, nativeInfo, onToggle }) => {
                  const plmn =
                    nativeInfo?.mcc && nativeInfo?.mnc ? `${nativeInfo.mcc}-${nativeInfo.mnc}` : '';
                  const detectedLine = nativeInfo
                    ? `${formatSimCarrierLabel(
                        nativeInfo.detectedCarrier !== 'other' ? nativeInfo.detectedCarrier : carrier,
                      )}${plmn ? ` (${plmn})` : ''}`
                    : carrier !== 'other'
                      ? formatSimCarrierLabel(carrier)
                      : 'Carrier not set';

                  return (
                    <div
                      key={slot}
                      className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                        enabled
                          ? 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)]'
                          : 'bg-[#FFF7ED]/70 dark:bg-[#FF6A00]/10 border-[#FF6A00]/35'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                            {slot}
                            {label && label !== slot ? ` (${label})` : ''}
                          </span>
                          {!enabled && (
                            <span className="text-[10px] font-semibold text-[#C2410C] dark:text-[#FDBA74]">
                              · Paused
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                          {enabled ? detectedLine : 'Hidden & skipped during sync'}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        aria-label={`Track ${slot}`}
                        onClick={() => {
                          triggerHaptic('tap');
                          onToggle();
                        }}
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                          enabled
                            ? 'bg-[#FF6A00] border-[#FF6A00]'
                            : 'bg-[#DDE4EA] dark:bg-[var(--dark-elevated)] border-[#CBD5E1] dark:border-[var(--dark-border)]'
                        }`}
                      >
                        <span
                          className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                            enabled ? 'translate-x-5' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              {bothSimsPaused && (
                <p className="text-[11px] font-medium text-[#C2410C] dark:text-[#FDBA74] leading-snug">
                  Both SIMs are currently paused. Turn at least one SIM back on to resume call tracking and syncing.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {canSyncPhoneCalls && (
                  <button
                    type="button"
                    disabled={detectingSims}
                    onClick={() => {
                      triggerHaptic('tap');
                      setDetectingSims(true);
                      void redetectActiveSims({ silent: false }).finally(() =>
                        setDetectingSims(false),
                      );
                    }}
                    className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-60"
                  >
                    <RefreshCw size={12} className={detectingSims ? 'animate-spin text-[#FF6A00]' : 'text-[#FF6A00]'} />
                    Re-detect SIMs
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap');
                    swapSimSlots();
                  }}
                  className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <ArrowUpDown size={12} className="text-[#FF6A00]" />
                  Swap SIM 1 ↔ 2
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {(['per-second', 'per-minute'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      setBillingMode(mode);
                    }}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                      billingMode === mode
                        ? 'bg-[#FF6A00] text-white'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                    }`}
                  >
                    {mode === 'per-second' ? 'Per sec' : 'Per min'}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] overflow-hidden">
              <button
                type="button"
                aria-expanded={simPresetsOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setSimPresetsOpen((v) => !v);
                }}
                className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                    Carrier Presets
                  </span>
                  {!simPresetsOpen && (
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      Ethio Telecom &amp; Safaricom in any SIM slot
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>{simPresetsOpen ? 'Hide' : 'Pick'}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${simPresetsOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {simPresetsOpen && (
                <div className="p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CARRIER_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setSim1Label(preset.simLabels.sim1Label);
                        setSim2Label(preset.simLabels.sim2Label);
                        setSim1Carrier(preset.simCarriers.sim1);
                        setSim2Carrier(preset.simCarriers.sim2);
                        setSim1Rate(String(preset.tariffs.sim1RatePerMin));
                        setSim2Rate(String(preset.tariffs.sim2RatePerMin));
                        setBillingMode(preset.tariffs.billingMode);
                        setBudgetEtb(String(preset.tariffs.monthlyBudgetEtb));
                        setSimLabels(preset.simLabels);
                        setSimCarriers(preset.simCarriers);
                        setTariffs(preset.tariffs);
                        setSimPresetsOpen(false);
                        showNotice(`Applied ${preset.name} preset.`);
                      }}
                      className="min-h-[44px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] bg-[#EEF2F6]/60 dark:bg-[var(--dark-canvas)] text-left transition-colors"
                    >
                      <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                        {preset.name}
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug">
                        {preset.description}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1.5">
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">SIM 1 Name</span>
                  <input
                    type="text"
                    maxLength={40}
                    value={sim1Label}
                    onChange={(e) => setSim1Label(e.target.value)}
                    placeholder="SIM 1 (e.g. ETC, SFC, Work)"
                    className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                  />
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {(['ETC', 'SFC', 'other'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        setSim1Carrier(c);
                        if (c === 'ETC' && (sim1Rate === '0.55' || sim1Rate === '0.5')) {
                          setSim1Rate('0.5');
                        } else if (c === 'SFC' && (sim1Rate === '0.5' || sim1Rate === '0.55')) {
                          setSim1Rate('0.55');
                        }
                      }}
                      className={`min-h-[30px] rounded-lg text-[11px] font-semibold border transition-colors ${
                        sim1Carrier === c
                          ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                          : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {c === 'other' ? 'Other' : c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">SIM 2 Name</span>
                  <input
                    type="text"
                    maxLength={40}
                    value={sim2Label}
                    onChange={(e) => setSim2Label(e.target.value)}
                    placeholder="SIM 2 (e.g. SFC, ETC, Personal)"
                    className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                  />
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {(['ETC', 'SFC', 'other'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        setSim2Carrier(c);
                        if (c === 'ETC' && (sim2Rate === '0.55' || sim2Rate === '0.5')) {
                          setSim2Rate('0.5');
                        } else if (c === 'SFC' && (sim2Rate === '0.5' || sim2Rate === '0.55')) {
                          setSim2Rate('0.55');
                        }
                      }}
                      className={`min-h-[30px] rounded-lg text-[11px] font-semibold border transition-colors ${
                        sim2Carrier === c
                          ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                          : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {c === 'other' ? 'Other' : c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <label className="block space-y-1">
                <span className="text-[10.5px] sm:text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] block leading-snug">SIM 1 ETB/m</span>
                <input
                  type="number"
                  min={0}
                  step="0.05"
                  value={sim1Rate}
                  onChange={(e) => setSim1Rate(e.target.value)}
                  className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[10.5px] sm:text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] block leading-snug">SIM 2 ETB/m</span>
                <input
                  type="number"
                  min={0}
                  step="0.05"
                  value={sim2Rate}
                  onChange={(e) => setSim2Rate(e.target.value)}
                  className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[10.5px] sm:text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] block leading-snug">30d Budget</span>
                <input
                  type="number"
                  min={0}
                  step="10"
                  value={budgetEtb}
                  onChange={(e) => setBudgetEtb(e.target.value)}
                  className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                />
              </label>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSimLabels({ sim1Label, sim2Label });
                  setSimCarriers({ sim1: sim1Carrier, sim2: sim2Carrier });
                  setTariffs({
                    sim1RatePerMin: Math.max(0, Number(sim1Rate) || 0),
                    sim2RatePerMin: Math.max(0, Number(sim2Rate) || 0),
                    billingMode,
                    monthlyBudgetEtb: Math.max(0, Number(budgetEtb) || 0),
                  });
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
              >
                Save SIM &amp; tariffs
              </button>
            </div>
          </div>
        );
      }

      case 'reminders': {
        const activeAlertTypesCount = ALERT_TYPE_OPTIONS.filter((item) =>
          item.key === 'longGapCalls'
            ? alertTypePrefs.longGapCalls !== false
            : item.key === 'morningSummary'
              ? alertTypePrefs.morningSummary !== false
              : item.key === 'streakEncouragementEnabled'
                ? alertTypePrefs.streakEncouragementEnabled !== false
                : Boolean(alertTypePrefs[item.key]),
        ).length;

        return (
          <div className="space-y-3">
            {/* Master permission & alert toggle */}
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
              <div className="pb-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Notifications
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {notificationPermission === 'granted'
                      ? 'Allowed'
                      : notificationPermission === 'denied'
                        ? 'Blocked in phone settings'
                        : notificationPermission === 'unsupported'
                          ? 'Unavailable here'
                          : 'Not requested'}
                  </span>
                </div>
                {notificationPermission === 'granted' ? (
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                    <button
                      type="button"
                      onClick={() => setNotificationsEnabled(true)}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        notificationsEnabled
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      Alerts: On
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotificationsEnabled(false)}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        !notificationsEnabled
                          ? 'bg-[#08246B] dark:bg-white/15 text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      Alerts: Off
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                    <button
                      type="button"
                      onClick={() => void handleAllowAlerts()}
                      className="min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap transition-colors"
                    >
                      Allow alerts
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        notificationsEnabled
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {notificationsEnabled ? 'Alerts: On' : 'Alerts: Off'}
                    </button>
                  </div>
                )}
              </div>

              {/* Callback Delay (1 row static) */}
              <div className="py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Callback Snooze
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Default quick delay
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {CALLBACK_DELAY_OPTIONS.map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() =>
                        setReminderPrefs({ ...reminderPrefs, callbackDelayMinutes: mins })
                      }
                      className={`min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${
                        reminderPrefs.callbackDelayMinutes === mins
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {mins >= 60 ? `${mins / 60}h` : `${mins}m`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Birthday & Holiday Notice (1 row static) */}
              <div className="py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Birthday &amp; Holiday Notice
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Lead time
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {EVENT_LEAD_OPTIONS.map((days) => (
                    <button
                      key={days}
                      type="button"
                      onClick={() => setReminderPrefs({ ...reminderPrefs, eventLeadDays: days })}
                      className={`min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${
                        reminderPrefs.eventLeadDays === days
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {days === 0 ? 'Today' : `${days}d`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quiet Contact Threshold (1 row static) */}
              <div className="py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Quiet Contact Threshold
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Days without calls
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {QUIET_DAYS_OPTIONS.map((days) => (
                    <button
                      key={days}
                      type="button"
                      onClick={() =>
                        setReminderPrefs({ ...reminderPrefs, quietContactDays: days })
                      }
                      className={`min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${
                        reminderPrefs.quietContactDays === days
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {days}d
                    </button>
                  ))}
                </div>
              </div>

              {/* Missed-Call Reminder Delay */}
              <div className="py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                      Missed-Call Alert
                    </span>
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      Alert if missed call isn&apos;t returned
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setReminderPrefs({
                        ...reminderPrefs,
                        missedCallReminderEnabled: !reminderPrefs.missedCallReminderEnabled,
                      })
                    }
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      reminderPrefs.missedCallReminderEnabled
                        ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                        : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white'
                    }`}
                  >
                    {reminderPrefs.missedCallReminderEnabled ? 'On' : 'Off'}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {MISSED_CALL_REMINDER_DELAYS.map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      disabled={!reminderPrefs.missedCallReminderEnabled}
                      onClick={() =>
                        setReminderPrefs({
                          ...reminderPrefs,
                          missedCallReminderDelayMinutes: mins,
                        })
                      }
                      className={`min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors disabled:opacity-50 ${
                        reminderPrefs.missedCallReminderDelayMinutes === mins
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {mins} min
                    </button>
                  ))}
                </div>
              </div>

              {/* Unanswered Outgoing Check-In Reminder */}
              <div className="py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                      Unanswered Outgoing Check-In
                    </span>
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      Remind to check on someone if they don&apos;t answer your call
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      setAlertTypePrefs({
                        ...alertTypePrefs,
                        unansweredOutgoingReminderEnabled:
                          alertTypePrefs.unansweredOutgoingReminderEnabled === false,
                      });
                    }}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      alertTypePrefs.unansweredOutgoingReminderEnabled !== false
                        ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                        : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white'
                    }`}
                  >
                    {alertTypePrefs.unansweredOutgoingReminderEnabled !== false ? 'On' : 'Off'}
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {UNANSWERED_OUTGOING_DELAYS.map((mins) => {
                    const enabled = alertTypePrefs.unansweredOutgoingReminderEnabled !== false;
                    const active = (alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10) === mins;
                    return (
                      <button
                        key={mins}
                        type="button"
                        disabled={!enabled}
                        onClick={() => {
                          triggerHaptic('tap');
                          setAlertTypePrefs({
                            ...alertTypePrefs,
                            unansweredOutgoingReminderDelayMinutes: mins,
                          });
                        }}
                        className={`min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors disabled:opacity-50 ${
                          active
                            ? 'bg-[#FF6A00] text-white'
                            : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                        }`}
                      >
                        {mins} min
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Saved contacts filter */}
              <div className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Only remind for saved contacts
                  </p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                    Skip alerts for unknown numbers
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(reminderPrefs.onlySavedContactsReminder)}
                  aria-label="Only remind for saved contacts"
                  onClick={() =>
                    setReminderPrefs({
                      ...reminderPrefs,
                      onlySavedContactsReminder: !reminderPrefs.onlySavedContactsReminder,
                    })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                    reminderPrefs.onlySavedContactsReminder
                      ? 'bg-[#FF6A00] border-[#FF6A00]'
                      : 'bg-[#DDE4EA] dark:bg-[var(--dark-elevated)] border-[#CBD5E1] dark:border-[var(--dark-border)]'
                  }`}
                >
                  <span
                    className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                      reminderPrefs.onlySavedContactsReminder ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Weekly reconnect goal */}
              <div className="pt-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Weekly Reconnect Goal
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Catch-ups per week
                  </span>
                </div>
                <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                  <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                    {WEEKLY_GOAL_PRESETS.map((goal) => (
                      <button
                        key={goal}
                        type="button"
                        onClick={() =>
                          setReminderPrefs({ ...reminderPrefs, weeklyReconnectGoal: goal })
                        }
                        className={`min-h-[32px] px-1.5 rounded-lg text-[11px] font-mono font-semibold tabular-nums whitespace-nowrap transition-colors ${
                          weeklyGoal === goal
                            ? 'bg-[#FF6A00] text-white'
                            : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                        }`}
                      >
                        {goal}/wk
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                    <button
                      type="button"
                      disabled={weeklyGoal <= 1}
                      onClick={() =>
                        setReminderPrefs({
                          ...reminderPrefs,
                          weeklyReconnectGoal: Math.max(1, weeklyGoal - 1),
                        })
                      }
                      aria-label="Decrease weekly reconnect goal"
                      className="min-h-[34px] min-w-[32px] flex items-center justify-center text-[#08246B] dark:text-white disabled:opacity-40"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="px-1.5 text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white">
                      {weeklyGoal}
                    </span>
                    <button
                      type="button"
                      disabled={weeklyGoal >= 14}
                      onClick={() =>
                        setReminderPrefs({
                          ...reminderPrefs,
                          weeklyReconnectGoal: Math.min(14, weeklyGoal + 1),
                        })
                      }
                      aria-label="Increase weekly reconnect goal"
                      className="min-h-[34px] min-w-[32px] flex items-center justify-center text-[#08246B] dark:text-white disabled:opacity-40"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Collapsible Alert Types & Bell Badge */}
            <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] overflow-hidden">
              <button
                type="button"
                aria-expanded={alertTypesOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setAlertTypesOpen((v) => !v);
                }}
                className="w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                    Alert Types &amp; Bell Badge
                  </span>
                  {!alertTypesOpen && (
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug tabular-nums">
                      {activeAlertTypesCount}/{ALERT_TYPE_OPTIONS.length} active ·{' '}
                      {alertTypePrefs.morningSummary !== false
                        ? `${alertTypePrefs.morningSummaryHour ?? 8}:00 AM recap`
                        : `${alertTypePrefs.longGapDays ?? 30}d gap`}
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>{alertTypesOpen ? 'Hide' : 'Edit'}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${alertTypesOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {alertTypesOpen && (
                <div className="border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
                  {ALERT_TYPE_OPTIONS.map((item) => {
                    const enabled =
                      item.key === 'longGapCalls'
                        ? alertTypePrefs.longGapCalls !== false
                        : item.key === 'morningSummary'
                          ? alertTypePrefs.morningSummary !== false
                          : item.key === 'streakEncouragementEnabled'
                            ? alertTypePrefs.streakEncouragementEnabled !== false
                            : Boolean(alertTypePrefs[item.key]);
                    return (
                      <div
                        key={item.key}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            {item.description}
                          </p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          aria-label={`Toggle ${item.label} alerts`}
                          onClick={() =>
                            setAlertTypePrefs({
                              ...alertTypePrefs,
                              [item.key]: !enabled,
                            })
                          }
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                            enabled
                              ? 'bg-[#FF6A00] border-[#FF6A00]'
                              : 'bg-[#DDE4EA] dark:bg-[var(--dark-elevated)] border-[#CBD5E1] dark:border-[var(--dark-border)]'
                          }`}
                        >
                          <span
                            className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                              enabled ? 'translate-x-5' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                  {alertTypePrefs.morningSummary !== false && (
                    <div className="px-3.5 py-2.5 space-y-1.5 bg-[#F8FAFC]/60 dark:bg-[var(--dark-canvas)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                          Morning summary time
                        </span>
                        <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          Skips quiet days
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                        {MORNING_SUMMARY_HOUR_OPTIONS.map((hour) => {
                          const activeHour = alertTypePrefs.morningSummaryHour ?? 8;
                          return (
                            <button
                              key={hour}
                              type="button"
                              onClick={() =>
                                setAlertTypePrefs({
                                  ...alertTypePrefs,
                                  morningSummaryHour: hour,
                                })
                              }
                              className={`min-h-[32px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${
                                activeHour === hour
                                  ? 'bg-[#FF6A00] text-white'
                                  : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                              }`}
                            >
                              {hour} AM
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  {alertTypePrefs.longGapCalls !== false && (
                    <div className="px-3.5 py-2.5 space-y-1.5 bg-[#F8FAFC]/60 dark:bg-[var(--dark-canvas)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                          Long-gap call threshold
                        </span>
                        <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          Silence days
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                        {LONG_GAP_DAY_OPTIONS.map((days) => {
                          const activeDays = alertTypePrefs.longGapDays ?? 30;
                          return (
                            <button
                              key={days}
                              type="button"
                              onClick={() =>
                                setAlertTypePrefs({
                                  ...alertTypePrefs,
                                  longGapDays: days,
                                })
                              }
                              className={`min-h-[32px] px-1.5 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${
                                activeDays === days
                                  ? 'bg-[#FF6A00] text-white'
                                  : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                              }`}
                            >
                              {days}d
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Collapsible Overnight Quiet Hours */}
            <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] overflow-hidden">
              <button
                type="button"
                aria-expanded={quietHoursOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setQuietHoursOpen((v) => !v);
                }}
                className="w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                    Overnight Quiet Hours
                  </span>
                  {!quietHoursOpen && (
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug tabular-nums">
                      {reminderPrefs.quietHoursEnabled
                        ? `On · ${String(reminderPrefs.quietStartHour).padStart(2, '0')}:00–${String(reminderPrefs.quietEndHour).padStart(2, '0')}:00`
                        : 'Off · silence popups during sleep'}
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>{quietHoursOpen ? 'Hide' : 'Edit'}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${quietHoursOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {quietHoursOpen && (
                <div className="p-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setReminderPrefs({
                        ...reminderPrefs,
                        quietHoursEnabled: !reminderPrefs.quietHoursEnabled,
                      })
                    }
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${
                      reminderPrefs.quietHoursEnabled
                        ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                        : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white'
                    }`}
                  >
                    {reminderPrefs.quietHoursEnabled ? 'Quiet Hours: On' : 'Quiet Hours: Off'}
                  </button>
                  {reminderPrefs.quietHoursEnabled && (
                    <div className="flex items-center gap-1.5 text-xs">
                      <CustomSelect
                        ariaLabel="Quiet hours start"
                        value={String(reminderPrefs.quietStartHour)}
                        variant="inset"
                        compact
                        options={HOURS.map((h) => ({
                          value: String(h),
                          label: `${String(h).padStart(2, '0')}:00`,
                        }))}
                        onChange={(val) =>
                          setReminderPrefs({
                            ...reminderPrefs,
                            quietStartHour: Number(val),
                          })
                        }
                      />
                      <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)]">to</span>
                      <CustomSelect
                        ariaLabel="Quiet hours end"
                        value={String(reminderPrefs.quietEndHour)}
                        variant="inset"
                        compact
                        options={HOURS.map((h) => ({
                          value: String(h),
                          label: `${String(h).padStart(2, '0')}:00`,
                        }))}
                        onChange={(val) =>
                          setReminderPrefs({
                            ...reminderPrefs,
                            quietEndHour: Number(val),
                          })
                        }
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {onOpenAndroidSetup && (isNativeCapacitor() || hasNativeCallLogSyncPlugin()) && (
              <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] px-3.5 py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug">
                    App Permissions
                  </p>
                  <p
                    className={`text-[11px] leading-snug ${
                      isNativeCapacitor() &&
                      nativeAlarmReliability.ready &&
                      nativeAlarmReliability.exactAlarm !== 'granted'
                        ? 'font-medium text-[#FF6A00]'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                    }`}
                  >
                    {isNativeCapacitor() &&
                    nativeAlarmReliability.ready &&
                    nativeAlarmReliability.exactAlarm !== 'granted'
                      ? 'Exact alarms off · Needed when app is closed'
                      : isNativeCapacitor() &&
                          nativeAlarmReliability.ready &&
                          !nativeAlarmReliability.batteryOptimizationIgnored &&
                          nativeAlarmReliability.isAggressiveOem
                        ? 'Battery restricted · May delay closed-app alarms'
                        : 'Calls, contacts, alerts & battery'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenAndroidSetup}
                  className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white whitespace-nowrap shrink-0 transition-colors"
                >
                  Manage
                </button>
              </div>
            )}
          </div>
        );
      }

      case 'calendar':
        return (
          <div className="space-y-3">
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
              <div className="pb-3 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    {t('settings.uiLanguageTitle')}
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {uiLang === 'am' ? 'አማርኛ / English' : 'English / አማርኛ'}
                  </span>
                </div>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  {t('settings.uiLanguageHint')}
                </p>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(['en', 'am'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        setUiLang(lang);
                      }}
                      className={`min-h-[36px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        uiLang === lang
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {lang === 'en' ? t('common.english') : t('common.amharic')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    {uiLang === 'am' ? 'የቀን መቁጠሪያ ቋንቋ' : 'Calendar Language'}
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {uiLang === 'am' ? 'ወራት እና በዓላት' : 'Default month & holiday labels'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(['english', 'amharic'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setCalendarPrefs({ ...calendarPrefs, defaultLang: lang })}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        calendarPrefs.defaultLang === lang
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {lang === 'english' ? 'English' : 'አማርኛ'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Ge&apos;ez Numerals (፩፪፫)
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Day numbers
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {([false, true] as const).map((enabled) => (
                    <button
                      key={String(enabled)}
                      type="button"
                      onClick={() =>
                        setCalendarPrefs({
                          ...calendarPrefs,
                          defaultGeezNumerals: enabled,
                        })
                      }
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        calendarPrefs.defaultGeezNumerals === enabled
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {enabled ? 'On (፩፪፫)' : 'Off (123)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Header Date Format
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Top date bar
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {([
                    { key: 'ec-first', label: 'EC only' },
                    { key: 'both', label: 'EC + GC' },
                  ] as const).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setCalendarPrefs({ ...calendarPrefs, dateDisplay: opt.key })}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        calendarPrefs.dateDisplay === opt.key
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Collapsible-by-default Android Home-Screen Widget Card */}
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
              <button
                type="button"
                aria-expanded={widgetCardOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setWidgetCardOpen((prev) => !prev);
                }}
                className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Smartphone size={15} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-[#08246B] dark:text-white leading-snug">
                      {t('widget.cardTitle')}
                    </span>
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                      {widgetStatus.widgetCount > 0
                        ? t('widget.addedCount', { count: widgetStatus.widgetCount })
                        : t('widget.cardSubtitle')}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  size={15}
                  className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform ${
                    widgetCardOpen ? 'rotate-180 text-[#FF6A00]' : ''
                  }`}
                />
              </button>

              {widgetCardOpen && (
                <div className="p-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-3">
                  {/* Live Bright/Dark Mini Preview mirroring native Android widget */}
                  <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#1E2228] border border-[#DDE4EA] dark:border-[#30363F] p-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#08246B] dark:text-white truncate">
                        Call Analyzer - ETH
                      </span>
                      <span className="text-[11px] font-bold text-[#FF6A00] tabular-nums shrink-0">
                        {widgetSnapshot.ecDateLabel}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-white dark:bg-[#272C34] border border-[#E5E9F0] dark:border-[#383F49] px-2.5 py-2 space-y-0.5">
                        <span className="block text-[10px] font-semibold text-[#4B5563] dark:text-[#A0AEC0]">
                          {widgetSnapshot.missedLabel}
                        </span>
                        <span
                          className={`block text-xs font-bold tabular-nums truncate ${
                            widgetSnapshot.unreturnedMissedCount > 0
                              ? 'text-[#DC2626] dark:text-[#F87171]'
                              : 'text-[#10B981]'
                          }`}
                        >
                          {widgetSnapshot.missedValueLabel}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white dark:bg-[#272C34] border border-[#E5E9F0] dark:border-[#383F49] px-2.5 py-2 space-y-0.5">
                        <span className="block text-[10px] font-semibold text-[#4B5563] dark:text-[#A0AEC0]">
                          {widgetSnapshot.bundleLabel}
                        </span>
                        <span
                          className={`block text-xs font-bold tabular-nums truncate ${
                            widgetSnapshot.bundleStatusLevel === 'expired'
                              ? 'text-[#DC2626] dark:text-[#F87171]'
                              : widgetSnapshot.bundleStatusLevel === 'low'
                                ? 'text-[#FF6A00]'
                                : widgetSnapshot.bundleStatusLevel === 'ok'
                                  ? 'text-[#10B981]'
                                  : 'text-[#08246B] dark:text-white'
                          }`}
                        >
                          {widgetSnapshot.bundleRemainingLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug flex-1 min-w-[180px]">
                      {t('widget.androidHint')}
                    </p>
                    {isNativeCapacitor() && (
                      <button
                        type="button"
                        disabled={pinningWidget}
                        onClick={() => void handlePinHomeWidget()}
                        className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
                      >
                        {t('widget.addToHome')}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'backup':
        return (
          <div className="space-y-4">
            {/* Phone Contacts & Birthdays */}
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 space-y-3">
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Contact size={16} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug">
                      Phone Contacts &amp; Birthdays
                    </h3>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug">
                      {contactCount} saved · {birthdayCount} birthdays · stored on device
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenReminders}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                >
                  <Bell size={12} className="text-[#FF6A00]" />
                  Wishes
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {canSyncAllPhoneContacts() && (
                  <button
                    type="button"
                    disabled={syncingPhoneContacts}
                    onClick={() => void handleLoadAllPhoneContacts()}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <RefreshCw size={14} className={syncingPhoneContacts ? 'animate-spin' : ''} />
                    {syncingPhoneContacts ? 'Loading...' : 'Sync contacts'}
                  </button>
                )}

                <button
                  type="button"
                  disabled={syncingPhoneContacts}
                  onClick={() => void handlePhoneContactsPick()}
                  className={
                    canSyncAllPhoneContacts()
                      ? 'min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-60 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors'
                      : 'min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors'
                  }
                >
                  <Contact size={14} />
                  {isContactPickerSupported() ? 'Pick contacts' : 'Contact picker'}
                </button>

                <button
                  type="button"
                  onClick={triggerContactsFileImport}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <Upload size={14} />
                  Import .vcf / .csv
                </button>
              </div>
            </div>

            {/* Native Android Device Call Log Sync */}
            {canSyncPhoneCalls && (
              <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 space-y-3">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0 mt-0.5">
                      <Smartphone size={16} />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug">
                        Device Call Log Sync
                      </h3>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug">
                        In app: <span className="font-semibold text-[#08246B] dark:text-white">{calls.length.toLocaleString()}</span> · On phone:{' '}
                        <span className="font-semibold text-[#08246B] dark:text-white">
                          {deviceCallLogStats ? deviceCallLogStats.totalRows.toLocaleString() : '—'}
                        </span>
                      </p>
                      {deviceCallLogStats && (
                        <p className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums leading-snug">
                          {deviceCallLogStats.withNumberCount.toLocaleString()} numbered ·{' '}
                          {deviceCallLogStats.hiddenCount.toLocaleString()} private/hidden
                        </p>
                      )}
                      {deviceCallLogStats &&
                        (deviceCallLogStats.totalRows === 2000 ||
                          deviceCallLogStats.totalRows === 500) && (
                          <p className="text-[10.5px] text-[#64748B] dark:text-[var(--dark-text-muted)] leading-snug pt-0.5">
                            Your phone OS keeps only the latest{' '}
                            {deviceCallLogStats.totalRows.toLocaleString()} calls on device; Call
                            Analyzer keeps older synced calls in app storage so your total grows
                            past {deviceCallLogStats.totalRows.toLocaleString()}.
                          </p>
                        )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={refreshingCallStats || syncingPhoneHistory}
                      onClick={() => {
                        triggerHaptic('tap');
                        setRefreshingCallStats(true);
                        void refreshDeviceCallLogStats().finally(() => setRefreshingCallStats(false));
                      }}
                      aria-label="Refresh phone call log totals"
                      className="min-h-[36px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-50 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <RefreshCw
                        size={12}
                        className={refreshingCallStats ? 'animate-spin text-[#FF6A00]' : 'text-[#FF6A00]'}
                      />
                      Totals
                    </button>
                    <button
                      type="button"
                      disabled={syncingPhoneHistory}
                      onClick={() => void handleFullPhoneCallSync()}
                      className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <RefreshCw size={13} className={syncingPhoneHistory ? 'animate-spin' : ''} />
                      {syncingPhoneHistory ? 'Syncing...' : 'Sync All'}
                    </button>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                      Include Private / Hidden Calls
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      Sync restricted &amp; unknown callers to history (excluded from reminders)
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={includeHiddenCallNumbers}
                    aria-label="Include Private / Hidden Calls"
                    disabled={syncingPhoneHistory}
                    onClick={() => {
                      triggerHaptic('tap');
                      void setIncludeHiddenCallNumbers(!includeHiddenCallNumbers);
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors disabled:opacity-60 ${
                      includeHiddenCallNumbers
                        ? 'bg-[#FF6A00] border-[#FF6A00]'
                        : 'bg-[#DDE4EA] dark:bg-[var(--dark-elevated)] border-[#CBD5E1] dark:border-[var(--dark-border)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                        includeHiddenCallNumbers ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {(!simSyncPrefs.sim1Enabled || !simSyncPrefs.sim2Enabled) && (
                  <div className="pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2 text-[11px] text-[#C2410C] dark:text-[#FDBA74]">
                    <span className="leading-snug">
                      {!simSyncPrefs.sim1Enabled && !simSyncPrefs.sim2Enabled
                        ? 'Both SIM 1 and SIM 2 are paused in SIM & Tariffs.'
                        : `${!simSyncPrefs.sim1Enabled ? 'SIM 1' : 'SIM 2'} is paused and excluded from phone sync.`}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        void setSimSyncPrefs({ sim1Enabled: true, sim2Enabled: true });
                      }}
                      className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FF6A00]/12 hover:bg-[#FF6A00]/20 text-[#C2410C] dark:text-[#FDBA74] font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      Enable both
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Opt-in Private Phone <-> Web Call Log Sync */}
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      authUser && callLogSyncEnabled
                        ? 'bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]'
                        : 'bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                    }`}
                  >
                    <Cloud size={15} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug">
                      Sync Call Logs to Web
                    </h3>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug mt-0.5 break-words">
                      {!activeAccount
                        ? 'Sign in to privately sync up to 50,000 calls in chunked batches between Android & web.'
                        : isTelegramSession
                          ? 'Signed in on-device via Telegram · Connect Google to enable encrypted cross-device call sync.'
                          : !authUser
                            ? 'Offline · Reconnect to manage private cloud call-log sync.'
                            : callLogSyncEnabled
                              ? callLogCloudSyncing
                                ? callLogCloudSyncProgress && callLogCloudSyncProgress.totalBatches > 0
                                  ? `${callLogCloudSyncProgress.phase === 'pull' ? 'Loading' : 'Syncing'} batch ${callLogCloudSyncProgress.completedBatches}/${callLogCloudSyncProgress.totalBatches} (${callLogCloudSyncProgress.processedCalls.toLocaleString()} calls)...`
                                  : 'Syncing phone calls in batches...'
                                : lastCallLogCloudSyncAt
                                  ? `Private sync on · Updated ${formatTime(lastCallLogCloudSyncAt)} · Only you can read`
                                  : 'Private sync on · Up to 50,000 calls sync in batches between phone & web'
                              : 'Keep calls on this device only, or turn on to view phone calls on web.'}
                    </p>
                  </div>
                </div>

                {authUser ? (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={callLogSyncEnabled}
                    aria-label="Toggle Sync Call Logs to Web"
                    disabled={callLogCloudSyncing}
                    onClick={() => {
                      triggerHaptic('tap');
                      void setCallLogSyncEnabled(!callLogSyncEnabled);
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${
                      callLogSyncEnabled
                        ? 'bg-[#FF6A00]'
                        : 'bg-[#CBD5E1] dark:bg-[#3A3D45]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform ${
                        callLogSyncEnabled ? 'translate-x-[22px]' : 'translate-x-[3px]'
                      }`}
                    />
                  </button>
                ) : isTelegramSession ? (
                  <button
                    type="button"
                    disabled={connectingGoogle}
                    onClick={() => void handleConnectGoogle()}
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    {connectingGoogle ? 'Connecting...' : 'Connect Google'}
                  </button>
                ) : activeAccount ? (
                  <span className="min-h-[28px] px-2.5 py-1 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap shrink-0">
                    Offline
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openAuthPrompt(
                        'signin',
                        'Sign in to enable private Sync Call Logs to Web.',
                      )
                    }
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    Login
                  </button>
                )}
              </div>

              {authUser && callLogSyncEnabled && (
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)]">
                  <span className="text-[10.5px] text-[#64748B] dark:text-[var(--dark-text-muted)]">
                    Owner-only private storage · Admins cannot view
                  </span>
                  <button
                    type="button"
                    disabled={callLogCloudSyncing}
                    onClick={() => {
                      triggerHaptic('tap');
                      void clearCloudCallLogs();
                    }}
                    className="text-[11px] font-semibold text-[#DC2626] dark:text-[#F28B82] hover:underline disabled:opacity-50 shrink-0"
                  >
                    Clear cloud copy
                  </button>
                </div>
              )}
            </div>

            {/* Import & Export */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Call History &amp; Backup Files
                  </h3>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                    {calls.length} call{calls.length === 1 ? '' : 's'} on device
                    {!canSyncPhoneCalls ? ' · Web/iOS uses file import' : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={triggerCallImport}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <Upload size={14} />
                  Import File
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <button
                  type="button"
                  disabled={calls.length === 0}
                  onClick={async () => {
                    try {
                      const delivery = await downloadTextFile(
                        'call-log-export.csv',
                        callsToCsv(calls),
                        'text/csv;charset=utf-8',
                        'Call Log Export (CSV)',
                      );
                      showNotice(
                        delivery === 'native'
                          ? 'CSV saved to Downloads & ready to share.'
                          : 'CSV exported.',
                      );
                    } catch {
                      showNotice('Could not export CSV report.');
                    }
                  }}
                  className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-40 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <Download size={13} />
                  CSV
                </button>

                <button
                  type="button"
                  disabled={
                    calls.length === 0 &&
                    contactCount === 0 &&
                    scheduledCalls.length === 0 &&
                    customTags.length === 0 &&
                    pointsHistory.length === 0 &&
                    badges.length === 0 &&
                    contactMilestones.length === 0
                  }
                  onClick={async () => {
                    try {
                      const jsonBackup = buildVersionedBackupJson({
                        calls,
                        tags: customTags,
                        contacts: Object.values(contacts),
                        settings: {
                          tariffs,
                          simLabels,
                          calendarPrefs,
                          reminderPrefs,
                          alertTypePrefs,
                          voiceBundles,
                          notificationsEnabled,
                          themePreference,
                          fontSizeScale,
                          fontFamily,
                          profileName,
                          expandedSettingsSections,
                        },
                        streaks,
                        score,
                        pointsHistory,
                        badges,
                        contactMilestones,
                        scheduledCalls,
                        favorites: Array.from(favorites),
                        dismissedMissedIds: Array.from(dismissedMissedIds),
                        mutedAlertKeys,
                        wishTemplates,
                        sentWishes,
                        snoozedQuietUntil,
                        reconnectProgress,
                      });
                      const delivery = await downloadTextFile(
                        'call-analyzer-backup.json',
                        jsonBackup,
                        'application/json;charset=utf-8',
                        'Call Analyzer Backup (JSON)',
                      );
                      showNotice(
                        delivery === 'native'
                          ? 'Versioned backup (.json) saved to Downloads & ready to share.'
                          : 'Versioned backup (.json) exported.',
                      );
                    } catch {
                      showNotice('Could not export JSON backup.');
                    }
                  }}
                  className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-40 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <Download size={13} />
                  Backup .json
                </button>

                <button
                  type="button"
                  disabled={calls.length === 0 || exportingPdf}
                  onClick={async () => {
                    setExportingPdf(true);
                    try {
                      const delivery = await exportCallHistoryPdfReport({
                        calls,
                        tariffs,
                        simLabels,
                      });
                      showNotice(
                        delivery === 'native'
                          ? 'PDF saved to Downloads & ready to share.'
                          : 'Formatted PDF report with charts exported.',
                      );
                    } catch {
                      showNotice('Could not generate PDF report.');
                    } finally {
                      setExportingPdf(false);
                    }
                  }}
                  className="min-h-[38px] px-2.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <FileDown size={13} />
                  {exportingPdf ? 'PDF...' : 'PDF Report'}
                </button>

                <button
                  type="button"
                  disabled={calls.length === 0}
                  onClick={async () => {
                    try {
                      const delivery = await downloadTextFile(
                        'call-statement.html',
                        callsToHtmlReport(calls, tariffs, simLabels),
                        'text/html;charset=utf-8',
                        'Call Statement Report',
                      );
                      showNotice(
                        delivery === 'native'
                          ? 'Statement (.html) saved to Downloads & ready to share.'
                          : 'Printable statement (.html) exported.',
                      );
                    } catch {
                      showNotice('Could not export HTML statement.');
                    }
                  }}
                  className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-40 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <FileText size={13} className="text-[#FF6A00]" />
                  Statement
                </button>
              </div>
            </div>

            {/* Collapsible Danger Zone */}
            {(calls.length > 0 || activeAccount) && (
              <div className="rounded-xl border border-[#EF4444]/30 bg-[#FEF2F2]/60 dark:bg-[#EF4444]/5 overflow-hidden">
                <button
                  type="button"
                  aria-expanded={backupDangerOpen}
                  onClick={() => {
                    triggerHaptic('tap');
                    setBackupDangerOpen((v) => !v);
                  }}
                  className="w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#FEE2E2]/50 dark:hover:bg-[#EF4444]/10 transition-colors"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-[#DC2626] dark:text-[#F28B82]">
                      Danger Zone
                    </span>
                    {!backupDangerOpen && (
                      <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                        Clear history, reset device data, or delete account
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#DC2626] dark:text-[#F28B82]">
                    <span>{backupDangerOpen ? 'Hide' : 'Open'}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${backupDangerOpen ? 'rotate-180' : ''}`}
                    />
                  </span>
                </button>

                {backupDangerOpen && (
                  <div className="p-3.5 border-t border-[#EF4444]/25 bg-white dark:bg-[var(--dark-surface)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] space-y-3">
                    {calls.length > 0 && (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          Clear call records on this device
                        </span>
                        {!confirmClear ? (
                          <button
                            type="button"
                            onClick={() => setConfirmClear(true)}
                            className="min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center gap-1.5 whitespace-nowrap shrink-0"
                          >
                            <Trash2 size={14} />
                            Clear history
                          </button>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setConfirmClear(false)}
                              className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                clearCalls();
                                setConfirmClear(false);
                              }}
                              className="min-h-[34px] px-3 rounded-lg bg-[#DC2626] text-xs font-semibold text-white whitespace-nowrap shrink-0"
                            >
                              Confirm clear
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {activeAccount && (
                      <div className="pt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                            Delete all device data
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Erases local calls, contacts, streaks, and PIN
                          </p>
                        </div>
                        {!confirmDeleteAll ? (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteAll(true)}
                            className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DC2626]/40 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                          >
                            <Trash2 size={14} />
                            Reset device
                          </button>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteAll(false)}
                              className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteAllLocalData();
                                setConfirmDeleteAll(false);
                              }}
                              className="min-h-[34px] px-3 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
                            >
                              Yes, erase all
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {(authUser || isTelegramSession) && (
                      <div className="pt-3 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#DC2626] dark:text-[#F28B82]">
                              Delete account permanently
                            </p>
                            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              {isTelegramSession
                                ? 'Removes your local Telegram workspace and device data'
                                : 'Removes account, cloud settings, and device data'}
                            </p>
                          </div>
                          {!confirmDeleteAccount && (
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmDeleteAccount(true);
                                setDeleteAccountPassword('');
                                setDeleteAccountError('');
                              }}
                              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DC2626]/50 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                            >
                              <Trash2 size={14} />
                              Delete account
                            </button>
                          )}
                        </div>

                        {confirmDeleteAccount && (
                          <div className="rounded-xl bg-[#FEE2E2]/60 dark:bg-[#EF4444]/10 border border-[#FCA5A5] dark:border-[#EF4444]/35 p-3 space-y-2">
                            <p className="text-xs font-semibold text-[#991B1B] dark:text-[#FCA5A5]">
                              {isTelegramSession
                                ? 'Confirm permanent removal of your Telegram workspace on this device.'
                                : authProvider === 'google'
                                  ? 'Confirm with Google before deleting permanently.'
                                  : 'Enter your password to confirm deletion:'}
                            </p>
                            {!isTelegramSession && authProvider !== 'google' && (
                              <input
                                type="password"
                                autoComplete="current-password"
                                value={deleteAccountPassword}
                                onChange={(e) => setDeleteAccountPassword(e.target.value)}
                                placeholder="Current account password"
                                className="w-full min-h-[38px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-1.5 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#DC2626]"
                              />
                            )}
                            {deleteAccountError && (
                              <p className="text-xs font-medium text-[#DC2626] dark:text-[#FCA5A5]">
                                {deleteAccountError}
                              </p>
                            )}
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                disabled={deleteAccountBusy}
                                onClick={() => {
                                  setConfirmDeleteAccount(false);
                                  setDeleteAccountPassword('');
                                  setDeleteAccountError('');
                                }}
                                className="min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                disabled={deleteAccountBusy}
                                onClick={async () => {
                                  setDeleteAccountError('');
                                  setDeleteAccountBusy(true);
                                  try {
                                    const res = await deleteUserAccount(
                                      isTelegramSession || authProvider === 'google'
                                        ? undefined
                                        : deleteAccountPassword,
                                    );
                                    if (!res.ok) {
                                      setDeleteAccountError(
                                        res.error || 'Could not delete account right now.',
                                      );
                                      return;
                                    }
                                    setConfirmDeleteAccount(false);
                                    setDeleteAccountPassword('');
                                  } finally {
                                    setDeleteAccountBusy(false);
                                  }
                                }}
                                className="min-h-[36px] px-3.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap transition-colors"
                              >
                                {deleteAccountBusy ? 'Deleting...' : 'Delete permanently'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        );

      case 'about':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandLogo size={36} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="text-xs font-bold text-[#08246B] dark:text-white">
                    {APP_NAME}
                  </h3>
                  <span className="text-[10px] font-mono tabular-nums font-semibold px-1.5 py-0.5 rounded bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]">
                    v{APP_VERSION} · build {APP_VERSION_CODE}
                  </span>
                </div>
                <p className="text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words">
                  {APP_RELEASE_LABEL}
                </p>
              </div>
            </div>

            {(onCheckForUpdates || onOpenWhatsNew || onOpenGuide) && (
              <div className="grid grid-cols-3 gap-1.5">
                {onCheckForUpdates && (
                  <button
                    type="button"
                    disabled={checkingUpdate}
                    onClick={async () => {
                      setCheckingUpdate(true);
                      try {
                        await onCheckForUpdates();
                      } finally {
                        setCheckingUpdate(false);
                      }
                    }}
                    className="min-h-[36px] px-1.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] disabled:opacity-50 text-[10.5px] sm:text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <RefreshCw size={12} className={`text-[#FF6A00] shrink-0 ${checkingUpdate ? 'animate-spin' : ''}`} />
                    {checkingUpdate ? 'Checking' : 'Updates'}
                  </button>
                )}
                {onOpenWhatsNew && (
                  <button
                    type="button"
                    onClick={onOpenWhatsNew}
                    className="min-h-[36px] px-1.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-[10.5px] sm:text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <FlaticonIcon name="fi-rr-rocket-lunch" className="text-[12px] text-[#FF6A00] shrink-0" />
                    What&apos;s New
                  </button>
                )}
                {onOpenGuide && (
                  <button
                    type="button"
                    onClick={onOpenGuide}
                    className="min-h-[36px] px-1.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-[10.5px] sm:text-[11px] font-semibold text-white flex items-center justify-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <PlayCircle size={12} className="shrink-0" />
                    Guide
                  </button>
                )}
              </div>
            )}

            {/* Collapsible App Highlights */}
            <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] overflow-hidden">
              <button
                type="button"
                aria-expanded={aboutFeaturesOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setAboutFeaturesOpen((v) => !v);
                }}
                className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-white/60 dark:hover:bg-[var(--dark-elevated)] transition-colors"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                    App Highlights
                  </span>
                  {!aboutFeaturesOpen && (
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      {APP_FEATURES.length} key capabilities
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>{aboutFeaturesOpen ? 'Hide' : 'View'}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${aboutFeaturesOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {aboutFeaturesOpen && (
                <div className="p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {APP_FEATURES.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-0.5"
                    >
                      <p className="text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 leading-tight">
                        <CheckCircle2 size={12} className="text-[#FF6A00] shrink-0" />
                        <span>{feat.title}</span>
                      </p>
                      <p className="text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {feat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {onOpenHelpSupport && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenHelpSupport('bot')}
                  className="min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] px-3 py-2 flex items-center gap-2 text-left transition-colors group"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <FlaticonIcon name="fi-rr-chatbot-speech-bubble" className="text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold text-[#08246B] dark:text-white group-hover:text-[#FF6A00] transition-colors leading-snug">
                      Helper Bot
                    </p>
                    <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      Quick FAQ
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenHelpSupport('admin')}
                  className="min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] px-3 py-2 flex items-center gap-2 text-left transition-colors group"
                >
                  <span className="w-7 h-7 rounded-lg bg-white dark:bg-[#08246B]/35 text-[#08246B] dark:text-[#7FA6FF] flex items-center justify-center shrink-0">
                    <FlaticonIcon name="fi-rr-user-headset" className="text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold text-[#08246B] dark:text-white group-hover:text-[#FF6A00] transition-colors leading-snug">
                      Chat Admin
                    </p>
                    <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      Direct help
                    </p>
                  </div>
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`mailto:${APP_CONTACT_EMAIL}`}
                className="min-h-[42px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] px-2.5 py-2 flex items-center justify-between gap-1.5 transition-colors group"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Mail size={12} />
                  </span>
                  <span className="text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug">
                    Email
                  </span>
                </div>
                <ExternalLink size={12} className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0" />
              </a>

              <a
                href={APP_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] px-2.5 py-2 flex items-center justify-between gap-1.5 transition-colors group"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-white dark:bg-[#08246B]/35 text-[#08246B] dark:text-[#7FA6FF] flex items-center justify-center shrink-0">
                    <Send size={12} />
                  </span>
                  <span className="text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug break-all">
                    {APP_TELEGRAM_HANDLE}
                  </span>
                </div>
                <ExternalLink size={12} className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0" />
              </a>
            </div>

            {/* Collapsible Privacy & Policies */}
            <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
              <button
                type="button"
                aria-expanded={aboutPrivacyOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setAboutPrivacyOpen((v) => !v);
                }}
                className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                    Privacy &amp; Policies
                  </span>
                  {!aboutPrivacyOpen && (
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      On-device privacy note &amp; policy
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>{aboutPrivacyOpen ? 'Hide' : 'Open'}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${aboutPrivacyOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {aboutPrivacyOpen && (
                <div className="p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5">
                  <p className="text-[11px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {APP_PRIVACY_NOTE}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPrivacyPolicyOpen(true)}
                      className="min-h-[36px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                    >
                      <ShieldCheck size={13} className="text-[#10B981]" />
                      Privacy Policy
                    </button>
                    {onOpenGuide && (
                      <button
                        type="button"
                        onClick={onOpenGuide}
                        className="min-h-[36px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                      >
                        <HelpCircle size={13} className="text-[#FF6A00]" />
                        How it works
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      case 'score_badges':
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.json,.txt,text/csv,application/json,text/plain"
        className="hidden"
        onChange={handleImport}
      />
      <input
        ref={contactsFileInputRef}
        type="file"
        accept=".vcf,.csv,text/vcard,text/x-vcard,text/csv"
        className="hidden"
        onChange={handleContactsFileImport}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-[#08246B] dark:text-white">
            {t('settings.title')}
          </h1>
          <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            {uiLang === 'am'
              ? 'መለያዎን፣ ምርጫዎችን፣ ማንቂያዎችን እና ምትኬን ያስተዳድሩ'
              : 'Manage your account, preferences, alerts, and local backups'}
          </p>
        </div>
        <div
          role="group"
          aria-label={t('settings.uiLanguageTitle')}
          className="inline-flex items-center p-0.5 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0"
        >
          {(['en', 'am'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => {
                triggerHaptic('tap');
                setUiLang(lang);
              }}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                uiLang === lang
                  ? 'bg-[#FF6A00] text-white'
                  : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
              }`}
            >
              {lang === 'en' ? 'EN' : 'አማርኛ'}
            </button>
          ))}
        </div>
      </div>

      {/* Pinned Card 1: Profile View */}
      <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
        <div className="flex items-start gap-3.5 min-w-0">
          {activeAccount ? (
            effectivePhotoUrl ? (
              <img
                src={effectivePhotoUrl}
                alt={effectiveDisplayName}
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-14 h-14 rounded-full object-cover border-2 border-[#FF6A00]/30 shrink-0"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-[#FF6A00] text-white text-lg font-bold flex items-center justify-center shrink-0">
                {firstGraphemes(effectiveDisplayName, 1).toLocaleUpperCase()}
              </div>
            )
          ) : (
            <div className="w-14 h-14 rounded-full bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
              <Cloud size={24} />
            </div>
          )}

          <div className="flex-1 min-w-0 space-y-1">
            {authLoading ? (
              <h2 className="text-base font-bold text-[#08246B] dark:text-white leading-snug">
                Checking account...
              </h2>
            ) : activeAccount ? (
              <>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                  <h2 className="text-base font-bold text-[#08246B] dark:text-white leading-snug break-words">
                    {effectiveDisplayName}
                  </h2>
                  {userPhone ? (
                    <span className="text-xs font-mono font-semibold tabular-nums text-[#FF6A00] leading-snug">
                      · {userPhone}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        onOpenProfileEdit?.();
                      }}
                      className="text-xs font-medium text-[#FF6A00] hover:underline"
                    >
                      · Add phone number
                    </button>
                  )}
                </div>

                {userBio ? (
                  <p className="text-xs text-[#08246B]/85 dark:text-white/85 leading-relaxed break-words line-clamp-2">
                    {userBio}
                  </p>
                ) : (
                  <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] leading-snug">
                    Add a short bio so friends recognize you on Call ID.
                  </p>
                )}

                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug pt-0.5 break-words">
                  {isTelegramSession
                    ? `On-device via Telegram${telegramAccount?.username ? ` · @${telegramAccount.username}` : ''}`
                    : syncStatus === 'syncing'
                      ? 'Syncing...'
                      : syncStatus === 'offline'
                        ? 'Offline · Saved on device'
                        : syncStatus === 'error'
                          ? 'Sync attention needed'
                          : lastSyncedAt
                            ? `Synced ${formatTime(lastSyncedAt)}`
                            : 'Cloud sync active'}
                  {activeAccount.email ? ` · ${activeAccount.email}` : ''}
                  {!isTelegramSession && linkedTelegram
                    ? ` · Telegram ${linkedTelegram.username ? '@' + linkedTelegram.username : 'linked'}`
                    : ''}
                </p>
              </>
            ) : (
              <>
                <h2 className="text-base font-bold text-[#08246B] dark:text-white leading-snug">
                  {isGuest ? 'Guest Mode (Sample Preview)' : 'Sign in required'}
                </h2>
                <p className="text-xs leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {isGuest
                    ? 'Preview mode. Sign in to import calls & sync settings.'
                    : 'Sign in to access your private calls and settings.'}
                </p>
              </>
            )}
          </div>
        </div>

        <div className="pt-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5">
          {isTelegramSession && (
            <div className="rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/30 p-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                  Connect Google for Cloud Sync
                </p>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  Keeps all your Telegram calls &amp; contacts and unlocks cross-device backup, Career Hub &amp; Support Chat.
                </p>
              </div>
              <button
                type="button"
                disabled={connectingGoogle}
                onClick={() => void handleConnectGoogle()}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors"
              >
                {connectingGoogle ? 'Connecting...' : 'Connect Google'}
              </button>
            </div>
          )}

          {activeAccount ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  onOpenProfileEdit?.();
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <Edit3 size={14} />
                Edit profile
              </button>
              <button
                type="button"
                onClick={() => void handleShareMyContact()}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <Share2 size={14} className="text-[#FF6A00]" />
                Share contact
              </button>
              <button
                type="button"
                onClick={() =>
                  isTelegramSession
                    ? void handleConnectGoogle()
                    : onHardRefresh
                      ? void onHardRefresh()
                      : void syncNow()
                }
                disabled={syncStatus === 'syncing' || isHardRefreshing || connectingGoogle}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <RefreshCw
                  size={14}
                  className={
                    syncStatus === 'syncing' || isHardRefreshing || connectingGoogle
                      ? 'animate-spin'
                      : ''
                  }
                />
                {isTelegramSession
                  ? connectingGoogle
                    ? 'Connecting...'
                    : 'Connect Google'
                  : isHardRefreshing
                    ? 'Refreshing...'
                    : 'Sync now'}
              </button>
              <button
                type="button"
                onClick={() => void signOutAccount()}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={authLoading}
                onClick={() => openAuthPrompt('signin')}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <LogIn size={15} />
                Login
              </button>
              <button
                type="button"
                disabled={authLoading}
                onClick={() => openAuthPrompt('signup')}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <UserPlus size={15} />
                Create Account
              </button>
              {isGuest && (
                <button
                  type="button"
                  onClick={exitGuestMode}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors"
                >
                  Exit Guest
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Collapsible Card 2: General Score & Badges */}
      {!isGuest && activeAccount && (() => {
        const topContact = topContactStatuses[0] ?? null;
        const specialRecognitionCount = topContactStatuses.filter(
          (c) => c.hasDaySpecialRecognition || c.hasSpecialRecognition,
        ).length;
        const activeDayStreaksCount = topContactStatuses.filter((c) => c.currentStreak >= 3).length;
        const milestoneContactsCount = topContactStatuses.filter((c) => c.totalTalkSeconds >= 900).length;
        const topContactName = topContact
          ? formatDisplayNameOrPhone(topContact.displayName, topContact.number)
          : '';
        const scoreMatchesSearch =
          isSearching &&
          ('general score & badges streaks points badges'.includes(normalizedQuery) ||
            sectionSummaries.score_badges.toLowerCase().includes(normalizedQuery));
        const isScoreOpen = scoreMatchesSearch || expandedSettingsSections.includes('score_badges');

        if (isSearching && !scoreMatchesSearch) return null;

        return (
          <section className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
            <button
              type="button"
              onClick={() => {
                if (isSearching) {
                  setSettingsQuery('');
                  if (!expandedSettingsSections.includes('score_badges')) {
                    setExpandedSettingsSections([...expandedSettingsSections, 'score_badges']);
                  }
                  return;
                }
                toggleSection('score_badges');
              }}
              aria-expanded={isScoreOpen}
              aria-controls="settings-section-score_badges"
              className="w-full min-h-[60px] px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Trophy size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                    General Score &amp; Badges
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums">
                    {sectionSummaries.score_badges}
                  </p>
                </div>
              </div>
              <ChevronDown
                size={17}
                className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${
                  isScoreOpen ? 'rotate-180 text-[#FF6A00]' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isScoreOpen && (
                <motion.div
                  id="settings-section-score_badges"
                  key="section-body-score_badges"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.1 : 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        Stored locally in IndexedDB · East Africa Time (UTC+3)
                      </p>
                      <div className="w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            const rebuilt = rebuildScore();
                            showNotice(`Score rebuilt: ${rebuilt} pts.`, 'success');
                          }}
                          className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap transition-colors"
                        >
                          <RefreshCw size={13} className="text-[#FF6A00]" />
                          Rebuild
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            setAchievementsTab('general');
                            setAchievementsOpen(true);
                          }}
                          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap transition-colors"
                        >
                          <Award size={14} />
                          View History &amp; Badges
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center">
                        <p className="text-lg font-mono font-bold tabular-nums text-[#FF6A00]">
                          {score}
                        </p>
                        <p className="text-[11px] font-semibold text-[#08246B] dark:text-white">
                          General Score (pts)
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center">
                        <p className="text-lg font-mono font-bold tabular-nums text-[#08246B] dark:text-white flex items-center justify-center gap-1">
                          <Flame size={15} className="text-[#FF6A00]" />
                          <span>{effectiveStreaks.currentStreak}d</span>
                        </p>
                        <p className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          Daily Streak (Best {effectiveStreaks.longestStreak}d)
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center">
                        <p className="text-lg font-mono font-bold tabular-nums text-[#10B981]">
                          {badges.length}/{BADGE_DEFINITIONS.length}
                        </p>
                        <p className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          General Badges
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {BADGE_DEFINITIONS.map((def) => {
                        const earned = badges.some((b) => b.id === def.id);
                        return (
                          <div
                            key={def.id}
                            className={`rounded-xl border px-3 py-2 flex items-center gap-2 min-w-0 ${
                              earned
                                ? 'bg-[#FFF0E6]/65 dark:bg-[#FF6A00]/12 border-[#FF6A00]/40 text-[#08246B] dark:text-white'
                                : 'bg-[#EEF2F6]/60 dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] opacity-75'
                            }`}
                          >
                            {earned ? (
                              <Award size={14} className="text-[#FF6A00] shrink-0" />
                            ) : (
                              <Lock size={13} className="text-[#8A93A0] shrink-0" />
                            )}
                            <div className="min-w-0">
                              <p className="text-xs font-semibold leading-snug break-words">{def.title}</p>
                              <p className="text-[10px] leading-snug break-words opacity-80">{def.requirementLabel}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="w-8 h-8 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#FF6A00] flex items-center justify-center shrink-0 mt-0.5">
                          <Users size={15} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                            Contact Streaks &amp; Talk Milestones
                          </p>
                          {topContact ? (
                            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words">
                              Status with {topContactName}:{' '}
                              <span
                                className={`font-semibold ${
                                  topContact.hasDaySpecialRecognition || topContact.hasSpecialRecognition
                                    ? 'text-amber-600 dark:text-amber-400'
                                    : 'text-[#FF6A00]'
                                }`}
                              >
                                {topContact.statusHeadline}
                              </span>{' '}
                              · {activeDayStreaksCount} at 3d+ · {milestoneContactsCount} at 15m+
                              {specialRecognitionCount > 0 ? ` · ${specialRecognitionCount} Special` : ''}
                            </p>
                          ) : (
                            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Build 3d–1+ mo day streaks &amp; 15m–3+ hrs talk time milestones with contacts.
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic('tap');
                          setAchievementsTab('contacts');
                          setAchievementsOpen(true);
                        }}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors tabular-nums"
                      >
                        <Users size={13} className="text-[#FF6A00]" />
                        <span>Contact Streaks ({topContactStatuses.length})</span>
                      </button>
                    </div>

                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      +{POINTS_CONFIG.DAILY_FIRST_OPEN} daily open · +{POINTS_CONFIG.QUICK_MISSED_CALLBACK} quick callback · +{POINTS_CONFIG.CALL_TAG_OR_NOTE} tag/note · +{POINTS_CONFIG.STREAK_MILESTONE_BONUS} streaks
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        );
      })()}

      {/* Search & Collapse All Toolbar */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 min-w-0">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
          />
          <input
            type="search"
            value={settingsQuery}
            onChange={(e) => setSettingsQuery(e.target.value)}
            placeholder={t('settings.searchPlaceholder')}
            aria-label={t('settings.searchPlaceholder')}
            className="w-full min-h-[42px] pl-9 pr-9 py-2 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] dark:placeholder:text-[var(--dark-text-muted)] focus:outline-none focus:border-[#FF6A00]"
          />
          {settingsQuery && (
            <button
              type="button"
              onClick={() => setSettingsQuery('')}
              aria-label="Clear settings search"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {(expandedSettingsSections.length > 0 || isSearching) && (
          <button
            type="button"
            onClick={() => {
              triggerHaptic('tap');
              setSettingsQuery('');
              setExpandedSettingsSections([]);
            }}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap shrink-0 transition-colors"
          >
            Collapse all
          </button>
        )}
      </div>

      {/* Collapsible Accordion Sections */}
      {visibleSections.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-[#08246B] dark:text-white">
            No matching settings
          </p>
          <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            Try searching for PIN, SIM, reminders, calendar, backup, or updates.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visibleSections.map((sec) => {
            const Icon = sec.icon;
            const isOpen = isSearching || expandedSettingsSections.includes(sec.id);
            return (
              <section
                key={sec.id}
                className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isSearching) {
                      setSettingsQuery('');
                      if (!expandedSettingsSections.includes(sec.id)) {
                        setExpandedSettingsSections([...expandedSettingsSections, sec.id]);
                      }
                      return;
                    }
                    toggleSection(sec.id);
                  }}
                  aria-expanded={isOpen}
                  aria-controls={`settings-section-${sec.id}`}
                  className="w-full min-h-[60px] px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                      <Icon size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                        {t(sec.titleKey)}
                      </h2>
                      <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums">
                        {sectionSummaries[sec.id]}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    size={17}
                    className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#FF6A00]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`settings-section-${sec.id}`}
                      key={`section-body-${sec.id}`}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.1 : 0.2,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
                        {renderSectionBody(sec.id)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            );
          })}
        </div>
      )}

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

      <PrivacyPolicyModal
        open={privacyPolicyOpen}
        onClose={() => setPrivacyPolicyOpen(false)}
      />
    </div>
  );
}, areActiveTabPropsEqual);
