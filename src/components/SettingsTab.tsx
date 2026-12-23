import { formatMorningHourLabel, clampMorningSummaryHour } from '@/src/lib/dailyDigest';
import { Suspense, lazy, memo, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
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
  Palette,
  PlayCircle,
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
} from 'lucide-react';
import { AppearanceCompactPanel } from '@/src/components/AppearanceCompactPanel';
import { BrandLogo } from '@/src/components/BrandLogo';

const AchievementsModal = lazy(() =>
  import('@/src/components/AchievementsModal').then((m) => ({
    default: m.AchievementsModal,
  })),
);
import { CompactToggleSwitch } from '@/src/components/CompactToggleSwitch';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { ImportPreviewModal, type PendingImportState } from '@/src/components/ImportPreviewModal';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';
import { PrivacyPolicyModal } from '@/src/components/PrivacyPolicyModal';
import { SegmentedPillGroup } from '@/src/components/SegmentedPillGroup';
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
import { triggerHaptic } from '@/src/lib/haptics';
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
import { buildSampleCallLogsBackupJson } from '@/src/lib/sampleData';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { useOutsideCollapse } from '@/src/lib/useOutsideCollapse';
import { areActiveTabPropsEqual } from '@/src/lib/tabPerformance';
import type { AutoLockMinutes } from '@/src/store/CallsContext';
import { useNotice, useI18n, useAppearance, useAuth, useSecurity, useSettings, useCallsData, useContacts, useSync, useEngagement, useAlerts } from '@/src/store/callsSlices';
import type { AlertTypePrefs, SettingsSectionId, SimSlotCarrier } from '@/src/types/call';

const CALLBACK_DELAY_OPTIONS = [15, 30, 60, 120];
const EVENT_LEAD_OPTIONS = [0, 3, 7, 14];
const QUIET_DAYS_OPTIONS = [14, 30, 45];
const AUTO_BACKUP_KEY = 'callanalyzer.autoBackupFrequency.v1';
type AutoBackupFrequency = 'off' | 'daily' | 'weekly';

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
      'reminders alerts notifications morning summary exact alarms missed call saved contacts battery permissions bell badge ማስታወሻ',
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
  onDownloadAndroidApp?: () => Promise<void>;
  onOpenHelpSupport?: (initialTab?: 'bot' | 'admin') => void;
  onOpenProfileEdit?: () => void;
  onHardRefresh?: () => Promise<void>;
  isHardRefreshing?: boolean;
};

/** The context fields SettingsTab reads, memoized so its content re-renders only when one of them changes. */
function useSettingsTabCallsCtx() {
  const { showNotice } = useNotice();
  const { uiLang, setUiLang, t } = useI18n();
  const { theme, themePreference, fontSizeScale, fontFamily } = useAppearance();
  const {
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
    signOutAccount,
    deleteUserAccount,
    isDemoRecordingAccount,
  } = useAuth();
  const {
    pinEnabled,
    autoLockMinutes,
    setAutoLockMinutes,
    setAppPin,
    clearAppPin,
    lockApp,
    biometricAvailable,
    biometricUnlockEnabled,
    toggleBiometricUnlock,
  } = useSecurity();
  const {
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
    voiceBundles,
    expandedSettingsSections,
    setExpandedSettingsSections,
  } = useSettings();
  const {
    calls,
    scheduledCalls,
    favorites,
    dismissedMissedIds,
    deleteAllLocalData,
    availableTags,
    customTags,
    importBackupPackage,
    clearCalls,
    loadDemoShowcaseData,
    clearDemoShowcaseData,
  } = useCallsData();
  const { contacts, importContactProfiles } = useContacts();
  const {
    syncStatus,
    lastSyncedAt,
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
  } = useSync();
  const {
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
    rebuildScore,
  } = useEngagement();
  const {
    mutedAlertKeys,
    alertTypePrefs,
    setAlertTypePrefs,
    notificationsEnabled,
    setNotificationsEnabled,
    notificationPermission,
    nativeAlarmReliability,
    requestAlertPermissions,
  } = useAlerts();
  return useMemo(
    () => ({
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
      fontSizeScale,
      fontFamily,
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
      isDemoRecordingAccount,
      loadDemoShowcaseData,
      clearDemoShowcaseData,
      showNotice,
    }),
    [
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
      fontSizeScale,
      fontFamily,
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
      isDemoRecordingAccount,
      loadDemoShowcaseData,
      clearDemoShowcaseData,
      showNotice,
    ],
  );
}

type SettingsTabContentProps = SettingsTabProps & {
  isActive: boolean;
  callsCtx: ReturnType<typeof useSettingsTabCallsCtx>;
};

export const SettingsTab = memo(function SettingsTab({
  isActive = true,
  onOpenReminders,
  onOpenGuide,
  onOpenWhatsNew,
  onOpenAndroidSetup,
  onSelectContact,
  onCheckForUpdates,
  onDownloadAndroidApp,
  onOpenHelpSupport,
  onOpenProfileEdit,
  onHardRefresh,
  isHardRefreshing = false,
}: SettingsTabProps) {
  const callsCtx = useSettingsTabCallsCtx();
  return (
    <SettingsTabContent
      isActive={isActive}
      onOpenReminders={onOpenReminders}
      onOpenGuide={onOpenGuide}
      onOpenWhatsNew={onOpenWhatsNew}
      onOpenAndroidSetup={onOpenAndroidSetup}
      onSelectContact={onSelectContact}
      onCheckForUpdates={onCheckForUpdates}
      onDownloadAndroidApp={onDownloadAndroidApp}
      onOpenHelpSupport={onOpenHelpSupport}
      onOpenProfileEdit={onOpenProfileEdit}
      onHardRefresh={onHardRefresh}
      isHardRefreshing={isHardRefreshing}
      callsCtx={callsCtx}
    />
  );
});

function SettingsAccordionBody({
  id,
  open,
  renderBody,
}: {
  id: string;
  open: boolean;
  renderBody: () => ReactNode;
}) {
  const [keepMounted, setKeepMounted] = useState(open);
  useEffect(() => {
    if (open) {
      setKeepMounted(true);
      return;
    }
    const timer = window.setTimeout(() => setKeepMounted(false), 230);
    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <div
      id={id}
      data-open={open ? 'true' : 'false'}
      aria-hidden={!open}
      className="ca-accordion-grid"
    >
      <div className="ca-accordion-inner">
        {(open || keepMounted) && (
          <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
            {renderBody()}
          </div>
        )}
      </div>
    </div>
  );
}

const SettingsTabContent = memo(function SettingsTabContent({
  isActive,
  onOpenReminders,
  onOpenGuide,
  onOpenWhatsNew,
  onOpenAndroidSetup,
  onSelectContact,
  onCheckForUpdates,
  onDownloadAndroidApp,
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
    fontSizeScale,
    fontFamily,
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
    isDemoRecordingAccount,
    loadDemoShowcaseData,
    clearDemoShowcaseData,
    showNotice,
  } = callsCtx;

  const prefersReducedMotion = useReducedMotion();
  const settingsListRef = useRef<HTMLDivElement>(null);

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

  // Sub-drawers & compact sub-tabs keep every Settings section scannable on mobile
  const [securitySubSection, setSecuritySubSection] = useState<'pin' | 'biometric' | null>(null);
  const [simSubTab, setSimSubTab] = useState<'sims' | 'rates'>('sims');
  const [simPresetsOpen, setSimPresetsOpen] = useState(false);
  const [remindersSubTab, setRemindersSubTab] = useState<'timing' | 'alerts'>('timing');
  const [backupSubTab, setBackupSubTab] = useState<'sync' | 'files'>('sync');
  const [backupDangerOpen, setBackupDangerOpen] = useState(false);
  const [aboutHighlightsOpen, setAboutHighlightsOpen] = useState(false);
  const [autoBackupFrequency, setAutoBackupFrequency] = useState<AutoBackupFrequency>(() => {
    try {
      const saved = localStorage.getItem(AUTO_BACKUP_KEY);
      if (saved === 'daily' || saved === 'weekly' || saved === 'off') return saved;
    } catch {
      // ignore
    }
    return 'off';
  });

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
    if (isDemoRecordingAccount) {
      showNotice(
        'Admin 2 Demo Sandbox: Real phone contacts are blocked for this account. Use "Load Demo Call Logs" instead.',
        'warning',
      );
      return;
    }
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
    if (isDemoRecordingAccount) {
      showNotice(
        'Admin 2 Demo Sandbox: Real phone contacts are blocked for this account.',
        'warning',
      );
      return;
    }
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
        themePreference === 'system' ? 'System' : isDark ? 'Dark' : 'Light'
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
        fontSizeScale === 'small'
          ? 'Small'
          : fontSizeScale === 'default'
            ? 'Standard'
            : fontSizeScale === 'large'
              ? 'Large'
              : 'Biggest'
      } text`,
      security:
        pinEnabled && biometricUnlockEnabled
          ? `Fingerprint + PIN · ${autoLockMinutes === 0 ? 'Immediate' : `${autoLockMinutes}m`}`
          : biometricUnlockEnabled
            ? `Fingerprint lock active · ${autoLockMinutes === 0 ? 'Immediate' : `${autoLockMinutes}m`}`
            : pinEnabled
              ? `4-digit PIN active · ${autoLockMinutes === 0 ? 'Immediate' : `${autoLockMinutes}m`}`
              : 'No app lock set',
      sim_tariffs: `${simLabels.sim1Label}${simSyncPrefs.sim1Enabled ? '' : ' (Paused)'} / ${simLabels.sim2Label}${simSyncPrefs.sim2Enabled ? '' : ' (Paused)'} · ${tariffs.billingMode}`,
      reminders: `${notificationsEnabled ? 'Alerts on' : 'Alerts off'} · ${reminderPrefs.callbackDelayMinutes}m snooze`,
      calendar: `${calendarPrefs.defaultLang === 'amharic' ? 'አማርኛ' : 'English'} · ${
        calendarPrefs.dateDisplay === 'both' ? 'EC + GC' : 'EC'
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
      pinEnabled,
      biometricUnlockEnabled,
      autoLockMinutes,
      simLabels.sim1Label,
      simLabels.sim2Label,
      simSyncPrefs.sim1Enabled,
      simSyncPrefs.sim2Enabled,
      tariffs.billingMode,
      notificationsEnabled,
      reminderPrefs.callbackDelayMinutes,
      calendarPrefs.defaultLang,
      calendarPrefs.dateDisplay,
      calls.length,
      contactCount,
    ],
  );

  const normalizedQuery = settingsQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  useOutsideCollapse(
    settingsListRef,
    isActive && !isSearching && expandedSettingsSections.length > 0,
    () => setExpandedSettingsSections([]),
  );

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
    setExpandedSettingsSections(isOpen ? [] : [id]);
  };

  const renderSectionBody = (id: SettingsSectionId) => {
    switch (id) {
      case 'appearance':
        return <AppearanceCompactPanel />;

      case 'security': {
        const currentLockMode = biometricUnlockEnabled
          ? 'biometric'
          : pinEnabled || securitySubSection === 'pin'
            ? 'pin'
            : 'off';

        const handleLockModeChange = (mode: 'off' | 'pin' | 'biometric') => {
          if (mode === 'off') {
            if (pinEnabled) clearAppPin();
            if (biometricUnlockEnabled) void toggleBiometricUnlock(false);
            setSecuritySubSection(null);
            return;
          }
          if (mode === 'pin') {
            setSecuritySubSection('pin');
            return;
          }
          if (!isNativeCapacitor() || !biometricAvailable) {
            setSecuritySubSection('biometric');
            return;
          }
          setSecuritySubSection('biometric');
          if (!biometricUnlockEnabled) {
            setBiometricBusy(true);
            void toggleBiometricUnlock(true).finally(() => setBiometricBusy(false));
          }
        };

        return (
          <div>
            <InlineSettingRow
              layout="inline"
              label="Lock Mode"
              icon={ShieldCheck}
              infoTooltip={
                biometricUnlockEnabled && pinEnabled
                  ? 'Fingerprint + 4-digit PIN active'
                  : biometricUnlockEnabled
                    ? 'Fingerprint unlock active'
                    : pinEnabled
                      ? '4-digit PIN lock active'
                      : 'App lock is turned off'
              }
            >
              <SegmentedPillGroup
                ariaLabel="Lock Mode"
                compact
                value={currentLockMode}
                onChange={handleLockModeChange}
                options={[
                  { value: 'off', label: 'Off' },
                  { value: 'pin', label: 'PIN' },
                  { value: 'biometric', label: 'Biometric', disabled: biometricBusy },
                ]}
              />
            </InlineSettingRow>

            <InlineSettingRow
              layout="inline"
              label="Auto-Lock Timeout"
              icon={Lock}
              infoTooltip="Default: 5 min idle before locking"
            >
              <SegmentedPillGroup
                ariaLabel="Auto-Lock Timeout"
                scrollable
                value={String(autoLockMinutes)}
                onChange={(val) => setAutoLockMinutes(Number(val) as AutoLockMinutes)}
                options={[
                  { value: '0', label: 'Immediate' },
                  { value: '1', label: '1m' },
                  { value: '5', label: '5m' },
                  { value: '15', label: '15m' },
                ]}
              />
            </InlineSettingRow>

            <InlineSettingRow
              layout="inline"
              label="4-Digit App PIN"
              infoTooltip={
                pinEnabled
                  ? 'PIN configured on this device'
                  : biometricAvailable
                    ? 'Optional fallback for fingerprint'
                    : 'Use a 4-digit passcode on web & mobile'
              }
            >
              <button
                type="button"
                aria-expanded={securitySubSection === 'pin'}
                onClick={() => {
                  triggerHaptic('tap');
                  setSecuritySubSection((prev) => (prev === 'pin' ? null : 'pin'));
                }}
                className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <Edit3 size={12} className="text-[#FF6A00]" />
                {securitySubSection === 'pin' ? 'Hide' : pinEnabled ? 'Change' : 'Set PIN'}
              </button>
              {(pinEnabled || biometricUnlockEnabled) && (
                <button
                  type="button"
                  onClick={lockApp}
                  className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                >
                  <Lock size={12} />
                  Lock
                </button>
              )}
            </InlineSettingRow>

            {securitySubSection === 'pin' && (
              <div className="py-2 flex flex-wrap items-center gap-2 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]">
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder={pinEnabled ? 'New PIN' : '4-digit PIN'}
                  aria-label="New 4-digit screen lock PIN"
                  className="w-28 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs font-mono tracking-widest text-[#08246B] dark:text-white placeholder:text-[#8A93A0] placeholder:tracking-normal focus:outline-none focus:border-[#FF6A00]"
                />
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="Confirm PIN"
                  aria-label="Confirm 4-digit screen lock PIN"
                  className="w-28 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs font-mono tracking-widest text-[#08246B] dark:text-white placeholder:text-[#8A93A0] placeholder:tracking-normal focus:outline-none focus:border-[#FF6A00]"
                />
                <button
                  type="button"
                  onClick={() => void handleSavePin()}
                  className="px-3 py-1.5 rounded-lg bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                >
                  {pinEnabled ? 'Update' : 'Enable'}
                </button>
                {pinEnabled && (
                  <button
                    type="button"
                    onClick={clearAppPin}
                    className="px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 whitespace-nowrap transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>
            )}

            <InlineSettingRow
              layout="inline"
              label="Fingerprint Unlock"
              icon={Fingerprint}
              infoTooltip={
                !isNativeCapacitor()
                  ? 'Available on Android phones with fingerprint sensor'
                  : !biometricAvailable
                    ? 'No fingerprint enrolled on device'
                    : biometricUnlockEnabled
                      ? 'Active · unlocks with phone fingerprint'
                      : 'Off · tap to enable'
              }
            >
              {isNativeCapacitor() && biometricAvailable ? (
                <CompactToggleSwitch
                  ariaLabel="Fingerprint Unlock"
                  checked={biometricUnlockEnabled}
                  disabled={biometricBusy}
                  onChange={(next) => {
                    if (next === biometricUnlockEnabled || biometricBusy) return;
                    setBiometricBusy(true);
                    void toggleBiometricUnlock(next).finally(() => setBiometricBusy(false));
                  }}
                />
              ) : (
                <span className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Android only
                </span>
              )}
            </InlineSettingRow>
          </div>
        );
      }

      case 'sim_tariffs': {
        const nativeSim1 = detectedNativeSims.find((s) => s.slot === 'SIM 1');
        const nativeSim2 = detectedNativeSims.find((s) => s.slot === 'SIM 2');
        const bothSimsPaused = !simSyncPrefs.sim1Enabled && !simSyncPrefs.sim2Enabled;

        const sim1Hint = nativeSim1
          ? formatSimCarrierLabel(
              nativeSim1.detectedCarrier !== 'other' ? nativeSim1.detectedCarrier : sim1Carrier,
            )
          : sim1Carrier !== 'other'
            ? formatSimCarrierLabel(sim1Carrier)
            : 'Carrier not set';
        const sim2Hint = nativeSim2
          ? formatSimCarrierLabel(
              nativeSim2.detectedCarrier !== 'other' ? nativeSim2.detectedCarrier : sim2Carrier,
            )
          : sim2Carrier !== 'other'
            ? formatSimCarrierLabel(sim2Carrier)
            : 'Carrier not set';

        const saveSimAndTariffPrefs = () => {
          setSimLabels({ sim1Label, sim2Label });
          setSimCarriers({ sim1: sim1Carrier, sim2: sim2Carrier });
          setTariffs({
            sim1RatePerMin: Math.max(0, Number(sim1Rate) || 0),
            sim2RatePerMin: Math.max(0, Number(sim2Rate) || 0),
            billingMode,
            monthlyBudgetEtb: Math.max(0, Number(budgetEtb) || 0),
          });
        };

        return (
          <div>
            <div
              role="tablist"
              aria-label="SIM and tariff categories"
              className="grid grid-cols-2 p-0.5 rounded-lg bg-[#EEF2F6]/90 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] gap-0.5 mb-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={simSubTab === 'sims'}
                onClick={() => {
                  if (simSubTab !== 'sims') triggerHaptic('tap');
                  setSimSubTab('sims');
                }}
                className={`py-1.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
                  simSubTab === 'sims'
                    ? 'bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                SIMs &amp; Carriers
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={simSubTab === 'rates'}
                onClick={() => {
                  if (simSubTab !== 'rates') triggerHaptic('tap');
                  setSimSubTab('rates');
                }}
                className={`py-1.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
                  simSubTab === 'rates'
                    ? 'bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                Rates &amp; Budget
              </button>
            </div>

            {simSubTab === 'sims' ? (
              <div>
                <InlineSettingRow
                  layout="inline"
                  label={`SIM 1 (${simLabels.sim1Label})`}
                  icon={Signal}
                  infoTooltip={simSyncPrefs.sim1Enabled ? sim1Hint : 'Paused · hidden & skipped on sync'}
                >
                  <CompactToggleSwitch
                    ariaLabel="SIM 1 Tracking"
                    checked={simSyncPrefs.sim1Enabled}
                    onChange={(next) =>
                      void setSimSyncPrefs({ ...simSyncPrefs, sim1Enabled: next })
                    }
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label={`SIM 2 (${simLabels.sim2Label})`}
                  icon={Signal}
                  infoTooltip={simSyncPrefs.sim2Enabled ? sim2Hint : 'Paused · hidden & skipped on sync'}
                >
                  <CompactToggleSwitch
                    ariaLabel="SIM 2 Tracking"
                    checked={simSyncPrefs.sim2Enabled}
                    onChange={(next) =>
                      void setSimSyncPrefs({ ...simSyncPrefs, sim2Enabled: next })
                    }
                  />
                </InlineSettingRow>

                {bothSimsPaused && (
                  <p className="py-1.5 text-xs font-medium text-[#C2410C] dark:text-[#FDBA74] border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]">
                    Both SIMs paused — enable one to resume call tracking.
                  </p>
                )}

                <InlineSettingRow
                  layout="inline"
                  label="SIM 1"
                  infoTooltip="Label & Ethiopian carrier (ETC / Safaricom)"
                >
                  <input
                    type="text"
                    maxLength={40}
                    value={sim1Label}
                    onChange={(e) => setSim1Label(e.target.value)}
                    aria-label="SIM 1 Label"
                    placeholder="SIM 1"
                    className="w-16 sm:w-24 shrink-0 rounded-lg bg-[#EEF2F6]/85 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2 py-1 text-[11px] sm:text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                  />
                  <SegmentedPillGroup
                    ariaLabel="SIM 1 Carrier"
                    compact
                    value={sim1Carrier}
                    onChange={(c) => {
                      setSim1Carrier(c);
                      if (c === 'ETC' && (sim1Rate === '0.55' || sim1Rate === '0.5')) {
                        setSim1Rate('0.5');
                      } else if (c === 'SFC' && (sim1Rate === '0.5' || sim1Rate === '0.55')) {
                        setSim1Rate('0.55');
                      }
                    }}
                    options={[
                      { value: 'ETC', label: 'ETC' },
                      { value: 'SFC', label: 'SFC' },
                      { value: 'other', label: 'Other' },
                    ]}
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="SIM 2"
                  infoTooltip="Label & Ethiopian carrier (ETC / Safaricom)"
                >
                  <input
                    type="text"
                    maxLength={40}
                    value={sim2Label}
                    onChange={(e) => setSim2Label(e.target.value)}
                    aria-label="SIM 2 Label"
                    placeholder="SIM 2"
                    className="w-16 sm:w-24 shrink-0 rounded-lg bg-[#EEF2F6]/85 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2 py-1 text-[11px] sm:text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                  />
                  <SegmentedPillGroup
                    ariaLabel="SIM 2 Carrier"
                    compact
                    value={sim2Carrier}
                    onChange={(c) => {
                      setSim2Carrier(c);
                      if (c === 'ETC' && (sim2Rate === '0.55' || sim2Rate === '0.5')) {
                        setSim2Rate('0.5');
                      } else if (c === 'SFC' && (sim2Rate === '0.5' || sim2Rate === '0.55')) {
                        setSim2Rate('0.55');
                      }
                    }}
                    options={[
                      { value: 'ETC', label: 'ETC' },
                      { value: 'SFC', label: 'SFC' },
                      { value: 'other', label: 'Other' },
                    ]}
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="Save SIM Labels"
                  infoTooltip="Apply SIM names, carriers, and tariff settings"
                >
                  <button
                    type="button"
                    onClick={saveSimAndTariffPrefs}
                    className="px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                  >
                    Save
                  </button>
                </InlineSettingRow>
              </div>
            ) : (
              <div>
                <InlineSettingRow
                  layout="inline"
                  label="Billing Mode"
                  infoTooltip="Calculate call cost per second or per minute"
                >
                  <SegmentedPillGroup
                    ariaLabel="Billing Mode"
                    compact
                    value={billingMode}
                    onChange={(mode) => setBillingMode(mode)}
                    options={[
                      { value: 'per-second', label: 'Per-Second' },
                      { value: 'per-minute', label: 'Per-Minute' },
                    ]}
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="Tariffs (ETB/m)"
                  infoTooltip="Rate per minute for SIM 1 & SIM 2"
                >
                  <label className="inline-flex items-center gap-1 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    <span>S1</span>
                    <input
                      type="number"
                      min={0}
                      step="0.05"
                      value={sim1Rate}
                      onChange={(e) => setSim1Rate(e.target.value)}
                      aria-label="SIM 1 tariff rate per minute"
                      className="w-16 rounded-lg bg-[#EEF2F6]/85 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2 py-1 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                    />
                  </label>
                  <label className="inline-flex items-center gap-1 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    <span>S2</span>
                    <input
                      type="number"
                      min={0}
                      step="0.05"
                      value={sim2Rate}
                      onChange={(e) => setSim2Rate(e.target.value)}
                      aria-label="SIM 2 tariff rate per minute"
                      className="w-16 rounded-lg bg-[#EEF2F6]/85 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2 py-1 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                    />
                  </label>
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="Budget (ETB)"
                  infoTooltip="30-day calling spend alert threshold"
                >
                  <input
                    type="number"
                    min={0}
                    step="10"
                    value={budgetEtb}
                    onChange={(e) => setBudgetEtb(e.target.value)}
                    aria-label="30-day monthly budget in ETB"
                    className="w-20 rounded-lg bg-[#EEF2F6]/85 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2 py-1 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                  />
                  <button
                    type="button"
                    onClick={saveSimAndTariffPrefs}
                    className="px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                  >
                    Save
                  </button>
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="SIM Tools"
                  infoTooltip="Quickly apply Ethiopian carrier combos or swap slots"
                >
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
                      className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-60 transition-colors"
                    >
                      <RefreshCw size={12} className={detectingSims ? 'animate-spin text-[#FF6A00]' : 'text-[#FF6A00]'} />
                      Detect
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      swapSimSlots();
                    }}
                    className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <ArrowUpDown size={12} className="text-[#FF6A00]" />
                    Swap
                  </button>
                  <button
                    type="button"
                    aria-expanded={simPresetsOpen}
                    onClick={() => {
                      triggerHaptic('tap');
                      setSimPresetsOpen((v) => !v);
                    }}
                    className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <span>{simPresetsOpen ? 'Hide' : 'Presets'}</span>
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${simPresetsOpen ? 'rotate-180 text-[#FF6A00]' : ''}`}
                    />
                  </button>
                </InlineSettingRow>

                {simPresetsOpen && (
                  <div className="py-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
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
                        className="px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-left transition-colors"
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
            )}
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

        const outgoingDelayValue =
          alertTypePrefs.unansweredOutgoingReminderEnabled === false
            ? 'off'
            : String(alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10);

        return (
          <div>
            <div
              role="tablist"
              aria-label="Reminder and alert categories"
              className="grid grid-cols-2 p-0.5 rounded-lg bg-[#EEF2F6]/90 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] gap-0.5 mb-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={remindersSubTab === 'timing'}
                onClick={() => {
                  if (remindersSubTab !== 'timing') triggerHaptic('tap');
                  setRemindersSubTab('timing');
                }}
                className={`py-1.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
                  remindersSubTab === 'timing'
                    ? 'bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                Timing
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={remindersSubTab === 'alerts'}
                onClick={() => {
                  if (remindersSubTab !== 'alerts') triggerHaptic('tap');
                  setRemindersSubTab('alerts');
                }}
                className={`py-1.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
                  remindersSubTab === 'alerts'
                    ? 'bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                Alert Types ({activeAlertTypesCount}/{ALERT_TYPE_OPTIONS.length})
              </button>
            </div>

            {remindersSubTab === 'timing' ? (
              <div>
                <InlineSettingRow
                  layout="inline"
                  label="Alerts"
                  icon={Bell}
                  infoTooltip={
                    notificationPermission === 'granted'
                      ? 'System notification permission granted'
                      : notificationPermission === 'denied'
                        ? 'Blocked in phone settings'
                        : notificationPermission === 'unsupported'
                          ? 'System notifications unavailable here'
                          : 'Permission not requested yet'
                  }
                >
                  {notificationPermission !== 'granted' && (
                    <button
                      type="button"
                      onClick={() => void handleAllowAlerts()}
                      className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white whitespace-nowrap transition-colors"
                    >
                      Allow
                    </button>
                  )}
                  <CompactToggleSwitch
                    ariaLabel="Alerts"
                    checked={notificationsEnabled}
                    onChange={(next) => setNotificationsEnabled(next)}
                  />
                </InlineSettingRow>
              <label className="flex items-center flex-wrap justify-between gap-2 text-sm py-2">
                {uiLang === 'am' ? 'የጠዋት ማጠቃለያ' : 'Morning summary'}
                <select
                  className="min-h-12 px-2 rounded-xl bg-slate-100 dark:bg-slate-800"
                  disabled={alertTypePrefs.morningSummary === false}
                  value={clampMorningSummaryHour(alertTypePrefs.morningSummaryHour)}
                  onChange={(e) =>
                    setAlertTypePrefs({ ...alertTypePrefs, morningSummaryHour: Number(e.target.value) })
                  }
                >
                  {Array.from({ length: 8 }, (_, i) => i + 5).map((hour) => (
                    <option key={hour} value={hour}>
                      {formatMorningHourLabel(hour)}
                    </option>
                  ))}
                </select>
              </label>

                <InlineSettingRow
                  layout="inline"
                  label="Outgoing Check-In"
                  infoTooltip="Remind if someone doesn't pick up"
                >
                  <SegmentedPillGroup
                    ariaLabel="Unanswered Outgoing Check-In"
                    scrollable
                    value={outgoingDelayValue}
                    onChange={(val) => {
                      if (val === 'off') {
                        setAlertTypePrefs({
                          ...alertTypePrefs,
                          unansweredOutgoingReminderEnabled: false,
                        });
                      } else {
                        setAlertTypePrefs({
                          ...alertTypePrefs,
                          unansweredOutgoingReminderEnabled: true,
                          unansweredOutgoingReminderDelayMinutes: Number(val) as 5 | 10 | 15 | 30,
                        });
                      }
                    }}
                    options={[
                      { value: 'off', label: 'Off' },
                      ...UNANSWERED_OUTGOING_DELAYS.map((m) => ({
                        value: String(m),
                        label: `${m}m`,
                      })),
                    ]}
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="Callback Snooze"
                  infoTooltip="Default quick delay"
                >
                  <SegmentedPillGroup
                    ariaLabel="Callback Snooze"
                    scrollable
                    value={String(reminderPrefs.callbackDelayMinutes)}
                    onChange={(val) =>
                      setReminderPrefs({ ...reminderPrefs, callbackDelayMinutes: Number(val) })
                    }
                    options={CALLBACK_DELAY_OPTIONS.map((mins) => ({
                      value: String(mins),
                      label: mins >= 60 ? `${mins / 60}h` : `${mins}m`,
                    }))}
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="Event Notice"
                  infoTooltip="Advance lead time for birthdays & holidays"
                >
                  <SegmentedPillGroup
                    ariaLabel="Birthday & Holiday Notice"
                    scrollable
                    value={String(reminderPrefs.eventLeadDays)}
                    onChange={(val) =>
                      setReminderPrefs({ ...reminderPrefs, eventLeadDays: Number(val) })
                    }
                    options={EVENT_LEAD_OPTIONS.map((days) => ({
                      value: String(days),
                      label: days === 0 ? 'Today' : `${days}d`,
                    }))}
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="Quiet Contact Days"
                  infoTooltip="Days without calls before flagging"
                >
                  <SegmentedPillGroup
                    ariaLabel="Quiet Contact Threshold"
                    compact
                    value={String(reminderPrefs.quietContactDays)}
                    onChange={(val) =>
                      setReminderPrefs({ ...reminderPrefs, quietContactDays: Number(val) })
                    }
                    options={QUIET_DAYS_OPTIONS.map((days) => ({
                      value: String(days),
                      label: `${days}d`,
                    }))}
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="Only Saved Contacts"
                  infoTooltip="Skip reminders for unknown numbers"
                >
                  <CompactToggleSwitch
                    ariaLabel="Only Saved Contacts"
                    checked={Boolean(reminderPrefs.onlySavedContactsReminder)}
                    onChange={(next) =>
                      setReminderPrefs({
                        ...reminderPrefs,
                        onlySavedContactsReminder: next,
                      })
                    }
                  />
                </InlineSettingRow>
              </div>
            ) : (
              <div>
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
                    <InlineSettingRow
                      key={item.key}
                      layout="inline"
                      label={item.label}
                      infoTooltip={item.description}
                    >
                      <CompactToggleSwitch
                        ariaLabel={`Toggle ${item.label} alerts`}
                        checked={enabled}
                        onChange={(next) =>
                          setAlertTypePrefs({
                            ...alertTypePrefs,
                            [item.key]: next,
                          })
                        }
                      />
                    </InlineSettingRow>
                  );
                })}

                {onOpenAndroidSetup && (isNativeCapacitor() || hasNativeCallLogSyncPlugin()) && (
                  <InlineSettingRow
                    layout="inline"
                    label="App Permissions"
                    infoTooltip={
                      isNativeCapacitor() &&
                      nativeAlarmReliability.ready &&
                      nativeAlarmReliability.exactAlarm !== 'granted'
                        ? 'Exact alarms off · Needed when app is closed'
                        : isNativeCapacitor() &&
                            nativeAlarmReliability.ready &&
                            !nativeAlarmReliability.batteryOptimizationIgnored &&
                            nativeAlarmReliability.isAggressiveOem
                          ? 'Battery restricted · May delay closed-app alarms'
                          : 'Calls, contacts, alerts & battery'
                    }
                  >
                    <button
                      type="button"
                      onClick={onOpenAndroidSetup}
                      className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white whitespace-nowrap transition-colors"
                    >
                      Manage
                    </button>
                  </InlineSettingRow>
                )}
              </div>
            )}
          </div>
        );
      }

      case 'calendar':
        return (
          <div>
            <InlineSettingRow
              layout="inline"
              label={t('settings.uiLanguageTitle')}
              icon={Calendar}
              infoTooltip={t('settings.uiLanguageHint')}
            >
              <SegmentedPillGroup
                ariaLabel={t('settings.uiLanguageTitle')}
                compact
                value={uiLang}
                onChange={(lang) => setUiLang(lang)}
                options={[
                  { value: 'en', label: t('common.english') },
                  { value: 'am', label: t('common.amharic') },
                ]}
              />
            </InlineSettingRow>

            <InlineSettingRow
              layout="inline"
              label={uiLang === 'am' ? 'የቀን መቁጠሪያ ቋንቋ' : 'Calendar Language'}
              infoTooltip={uiLang === 'am' ? 'ወራት እና በዓላት' : 'Default month & holiday labels'}
            >
              <SegmentedPillGroup
                ariaLabel="Calendar Language"
                compact
                value={calendarPrefs.defaultLang}
                onChange={(lang) => setCalendarPrefs({ ...calendarPrefs, defaultLang: lang })}
                options={[
                  { value: 'english', label: 'English' },
                  { value: 'amharic', label: 'አማርኛ' },
                ]}
              />
            </InlineSettingRow>

            <InlineSettingRow
              layout="inline"
              label="Ge'ez Numerals (፩፪፫)"
              infoTooltip="Ethiopian calendar day numbers"
            >
              <CompactToggleSwitch
                ariaLabel="Ge'ez Numerals"
                checked={Boolean(calendarPrefs.defaultGeezNumerals)}
                onChange={(next) =>
                  setCalendarPrefs({
                    ...calendarPrefs,
                    defaultGeezNumerals: next,
                  })
                }
              />
            </InlineSettingRow>

            <InlineSettingRow
              layout="inline"
              label="Calendar Display"
              infoTooltip="Ethiopian (EC) or dual EC + Gregorian (GC)"
            >
              <SegmentedPillGroup
                ariaLabel="Calendar Display"
                compact
                value={calendarPrefs.dateDisplay}
                onChange={(val) => setCalendarPrefs({ ...calendarPrefs, dateDisplay: val })}
                options={[
                  { value: 'ec-first', label: 'EC' },
                  { value: 'both', label: 'EC + GC' },
                ]}
              />
            </InlineSettingRow>

            <InlineSettingRow
              layout="inline"
              label={t('widget.cardTitle')}
              icon={Smartphone}
              infoTooltip={
                widgetStatus.widgetCount > 0
                  ? t('widget.addedCount', { count: widgetStatus.widgetCount })
                  : t('widget.androidHint')
              }
            >
              {isNativeCapacitor() && (
                <button
                  type="button"
                  disabled={pinningWidget}
                  onClick={() => void handlePinHomeWidget()}
                  className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap transition-colors"
                >
                  {t('widget.addToHome')}
                </button>
              )}
              <button
                type="button"
                aria-expanded={widgetCardOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setWidgetCardOpen((prev) => !prev);
                }}
                className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <span>{widgetCardOpen ? 'Hide' : 'Preview'}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${widgetCardOpen ? 'rotate-180 text-[#FF6A00]' : ''}`}
                />
              </button>
            </InlineSettingRow>

            {widgetCardOpen && (
              <div className="pt-2 space-y-2">
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#1E2228] border border-[#DDE4EA] dark:border-[#30363F] p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#08246B] dark:text-white truncate">
                      Call Analyzer - ETH
                    </span>
                    <span className="text-[11px] font-bold text-[#FF6A00] tabular-nums shrink-0">
                      {widgetSnapshot.ecDateLabel}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-white dark:bg-[#272C34] border border-[#E5E9F0] dark:border-[#383F49] px-2.5 py-1.5">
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
                    <div className="rounded-lg bg-white dark:bg-[#272C34] border border-[#E5E9F0] dark:border-[#383F49] px-2.5 py-1.5">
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
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                  {t('widget.androidHint')}
                </p>
              </div>
            )}
          </div>
        );

      case 'backup':
        return (
          <div>
            <div
              role="tablist"
              aria-label="Backup and sync categories"
              className="grid grid-cols-2 p-0.5 rounded-lg bg-[#EEF2F6]/90 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] gap-0.5 mb-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={backupSubTab === 'sync'}
                onClick={() => {
                  if (backupSubTab !== 'sync') triggerHaptic('tap');
                  setBackupSubTab('sync');
                }}
                className={`py-1.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
                  backupSubTab === 'sync'
                    ? 'bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                Sync &amp; Contacts
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={backupSubTab === 'files'}
                onClick={() => {
                  if (backupSubTab !== 'files') triggerHaptic('tap');
                  setBackupSubTab('files');
                }}
                className={`py-1.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
                  backupSubTab === 'files'
                    ? 'bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                Backup &amp; Reset
              </button>
            </div>

            {backupSubTab === 'sync' ? (
              <div>
                <InlineSettingRow
                  layout="inline"
                  label={`Contacts (${contactCount})`}
                  icon={Contact}
                  infoTooltip={`${contactCount} saved contacts · ${birthdayCount} birthdays saved on this device`}
                >
                  {canSyncAllPhoneContacts() && (
                    <button
                      type="button"
                      disabled={syncingPhoneContacts}
                      onClick={() => void handleLoadAllPhoneContacts()}
                      className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                    >
                      <RefreshCw size={12} className={syncingPhoneContacts ? 'animate-spin' : ''} />
                      {syncingPhoneContacts ? 'Loading...' : 'Sync Contacts'}
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={syncingPhoneContacts}
                    onClick={() => void handlePhoneContactsPick()}
                    className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-60 text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <Contact size={12} className="text-[#FF6A00]" />
                    {isContactPickerSupported() ? 'Pick Contacts' : 'Contact Picker'}
                  </button>
                  <button
                    type="button"
                    onClick={triggerContactsFileImport}
                    className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <Upload size={12} className="text-[#FF6A00]" />
                    .vcf / .csv
                  </button>
                  <button
                    type="button"
                    onClick={onOpenReminders}
                    className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <Bell size={12} className="text-[#FF6A00]" />
                    Wishes
                  </button>
                </InlineSettingRow>

                {isDemoRecordingAccount && (
                  <InlineSettingRow
                    layout="inline"
                    label={`Demo Sandbox (${calls.length.toLocaleString()})`}
                    icon={ShieldCheck}
                    infoTooltip="Admin 2 Demo Recording Sandbox · real contacts blocked"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        loadDemoShowcaseData();
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                    >
                      <RefreshCw size={12} />
                      Load
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        clearDemoShowcaseData();
                      }}
                      className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white whitespace-nowrap transition-colors"
                    >
                      Clear
                    </button>
                  </InlineSettingRow>
                )}

                {canSyncPhoneCalls && (
                  <>
                    <InlineSettingRow
                      layout="inline"
                      label={`Phone Sync (${calls.length.toLocaleString()}/${deviceCallLogStats ? deviceCallLogStats.totalRows.toLocaleString() : '—'})`}
                      icon={Smartphone}
                      infoTooltip={
                        deviceCallLogStats
                          ? `${deviceCallLogStats.withNumberCount.toLocaleString()} numbered · ${deviceCallLogStats.hiddenCount.toLocaleString()} hidden`
                          : 'Sync calls from Android call log'
                      }
                    >
                      <button
                        type="button"
                        disabled={refreshingCallStats || syncingPhoneHistory}
                        onClick={() => {
                          triggerHaptic('tap');
                          setRefreshingCallStats(true);
                          void refreshDeviceCallLogStats().finally(() => setRefreshingCallStats(false));
                        }}
                        aria-label="Refresh phone call log totals"
                        className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-50 text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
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
                        className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                      >
                        <RefreshCw size={12} className={syncingPhoneHistory ? 'animate-spin' : ''} />
                        {syncingPhoneHistory ? 'Syncing...' : 'Sync All'}
                      </button>
                    </InlineSettingRow>

                    <InlineSettingRow
                      layout="inline"
                      label="Include Private Calls"
                      infoTooltip="Sync restricted & unknown callers to history"
                    >
                      <CompactToggleSwitch
                        ariaLabel="Include Private / Hidden Calls"
                        checked={includeHiddenCallNumbers}
                        disabled={syncingPhoneHistory}
                        onChange={(next) => {
                          if (syncingPhoneHistory) return;
                          void setIncludeHiddenCallNumbers(next);
                        }}
                      />
                    </InlineSettingRow>

                    {(!simSyncPrefs.sim1Enabled || !simSyncPrefs.sim2Enabled) && (
                      <InlineSettingRow
                        layout="inline"
                        label="Paused SIMs Excluded"
                        infoTooltip={
                          !simSyncPrefs.sim1Enabled && !simSyncPrefs.sim2Enabled
                            ? 'Both SIM 1 and SIM 2 are paused in SIM & Tariffs'
                            : `${!simSyncPrefs.sim1Enabled ? 'SIM 1' : 'SIM 2'} is paused and excluded`
                        }
                      >
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            void setSimSyncPrefs({ sim1Enabled: true, sim2Enabled: true });
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#FF6A00]/12 hover:bg-[#FF6A00]/20 text-xs font-semibold text-[#C2410C] dark:text-[#FDBA74] whitespace-nowrap transition-colors"
                        >
                          Enable both
                        </button>
                      </InlineSettingRow>
                    )}
                  </>
                )}

                <InlineSettingRow
                  layout="inline"
                  label="Sync Call Logs to Web"
                  icon={Cloud}
                  hint={
                    authUser && callLogSyncEnabled && callLogCloudSyncing
                      ? callLogCloudSyncProgress && callLogCloudSyncProgress.totalBatches > 0
                        ? `${callLogCloudSyncProgress.phase === 'pull' ? 'Loading' : 'Syncing'} batch ${callLogCloudSyncProgress.completedBatches}/${callLogCloudSyncProgress.totalBatches} (${callLogCloudSyncProgress.processedCalls.toLocaleString()} calls)...`
                        : 'Syncing phone calls in batches...'
                      : undefined
                  }
                  infoTooltip={
                    !activeAccount
                      ? 'Sign in to privately sync up to 50,000 calls between Android & web'
                      : isTelegramSession
                        ? 'Connect Google to enable encrypted cross-device call sync'
                        : !authUser
                          ? 'Offline · reconnect to manage cloud call-log sync'
                          : callLogSyncEnabled
                            ? lastCallLogCloudSyncAt
                              ? `Private sync on · Updated ${formatTime(lastCallLogCloudSyncAt)}`
                              : 'Private sync on · Up to 50,000 calls'
                            : 'Keep calls on this device only'
                  }
                >
                  {authUser ? (
                    <>
                      {callLogSyncEnabled && (
                        <button
                          type="button"
                          disabled={callLogCloudSyncing}
                          onClick={() => {
                            triggerHaptic('tap');
                            void clearCloudCallLogs();
                          }}
                          className="text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:underline disabled:opacity-50 px-1"
                        >
                          Clear
                        </button>
                      )}
                      <CompactToggleSwitch
                        ariaLabel="Sync Call Logs to Web"
                        checked={callLogSyncEnabled}
                        disabled={callLogCloudSyncing}
                        onChange={(next) => {
                          if (callLogCloudSyncing) return;
                          void setCallLogSyncEnabled(next);
                        }}
                      />
                    </>
                  ) : isTelegramSession ? (
                    <button
                      type="button"
                      disabled={connectingGoogle}
                      onClick={() => void handleConnectGoogle()}
                      className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap transition-colors"
                    >
                      {connectingGoogle ? 'Connecting...' : 'Connect Google'}
                    </button>
                  ) : activeAccount ? (
                    <span className="px-2 py-0.5 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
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
                      className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                    >
                      Login
                    </button>
                  )}
                </InlineSettingRow>
              </div>
            ) : (
              <div>
                <InlineSettingRow
                  layout="inline"
                  label="Auto-Backup"
                  icon={ArrowUpDown}
                  infoTooltip="Preferred reminder cadence for local backup snapshots"
                >
                  <SegmentedPillGroup
                    ariaLabel="Auto-Backup Schedule"
                    compact
                    value={autoBackupFrequency}
                    onChange={(freq) => {
                      setAutoBackupFrequency(freq);
                      try {
                        localStorage.setItem(AUTO_BACKUP_KEY, freq);
                      } catch {
                        // ignore
                      }
                      showNotice(
                        freq === 'off'
                          ? 'Auto-backup schedule set to Off.'
                          : `Auto-backup cadence set to ${freq}.`,
                        'tap',
                      );
                    }}
                    options={[
                      { value: 'off', label: 'Off' },
                      { value: 'daily', label: 'Daily' },
                      { value: 'weekly', label: 'Weekly' },
                    ]}
                  />
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label={`Backup (${calls.length})`}
                  infoTooltip={
                    !canSyncPhoneCalls
                      ? `${calls.length} calls · Web uses JSON/CSV import & versioned backup snapshots`
                      : `${calls.length} calls · Export or restore versioned JSON backups and sample files`
                  }
                >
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
                    className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-40 text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <Download size={12} className="text-[#FF6A00]" />
                    Export Backup
                  </button>
                  <button
                    type="button"
                    onClick={triggerCallImport}
                    className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <Upload size={12} />
                    Import / Restore
                  </button>
                  <a
                    href="/sample-contacts-55.json"
                    download="sample-contacts-55.json"
                    className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <Download size={12} className="text-[#FF6A00]" />
                    Sample Contacts
                  </a>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const delivery = await downloadTextFile(
                          'sample-call-logs.json',
                          buildSampleCallLogsBackupJson(),
                          'application/json;charset=utf-8',
                          'Sample Call Logs (JSON)',
                        );
                        showNotice(
                          delivery === 'native'
                            ? 'Sample call logs saved to Downloads.'
                            : 'Sample call logs (.json) downloaded.',
                        );
                      } catch {
                        showNotice('Could not download sample call logs.');
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <Download size={12} className="text-[#FF6A00]" />
                    Sample Calls
                  </button>
                </InlineSettingRow>

                <InlineSettingRow
                  layout="inline"
                  label="Reports"
                  infoTooltip="Export call logs as CSV spreadsheet, PDF, or printable HTML"
                >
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
                    className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-40 text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <Download size={12} />
                    CSV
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
                    className="px-2 py-1 rounded-lg bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <FileDown size={12} />
                    {exportingPdf ? 'PDF...' : 'PDF'}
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
                    className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-40 text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <FileText size={12} className="text-[#FF6A00]" />
                    HTML
                  </button>
                </InlineSettingRow>

                {(calls.length > 0 || activeAccount) && (
                  <>
                    <InlineSettingRow
                      layout="inline"
                      label="Danger Zone"
                      icon={Trash2}
                      infoTooltip="Clear history, reset device data, or delete account"
                    >
                      <button
                        type="button"
                        aria-expanded={backupDangerOpen}
                        onClick={() => {
                          triggerHaptic('tap');
                          setBackupDangerOpen((v) => !v);
                        }}
                        className="px-2.5 py-1 rounded-lg border border-[#EF4444]/40 bg-[#FEF2F2]/70 dark:bg-[#EF4444]/10 hover:border-[#DC2626] text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                      >
                        <span>{backupDangerOpen ? 'Hide' : 'Open'}</span>
                        <ChevronDown
                          size={12}
                          className={`transition-transform duration-200 ${backupDangerOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </InlineSettingRow>

                    {backupDangerOpen && (
                      <div className="pl-2 sm:pl-3 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]">
                        {calls.length > 0 && (
                          <InlineSettingRow
                            layout="inline"
                            label="Clear Call History"
                            infoTooltip="Remove call records on this device"
                          >
                            {!confirmClear ? (
                              <button
                                type="button"
                                onClick={() => setConfirmClear(true)}
                                className="px-2.5 py-1 rounded-lg border border-[#DC2626]/35 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                              >
                                <Trash2 size={12} />
                                Clear
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setConfirmClear(false)}
                                  className="px-2 py-1 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    clearCalls();
                                    setConfirmClear(false);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-[#DC2626] text-xs font-semibold text-white whitespace-nowrap"
                                >
                                  Confirm
                                </button>
                              </>
                            )}
                          </InlineSettingRow>
                        )}

                        {activeAccount && (
                          <InlineSettingRow
                            layout="inline"
                            label="Reset Device Data"
                            infoTooltip="Erases local calls, contacts, streaks, and PIN"
                          >
                            {!confirmDeleteAll ? (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteAll(true)}
                                className="px-2.5 py-1 rounded-lg border border-[#DC2626]/40 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                              >
                                <Trash2 size={12} />
                                Reset
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteAll(false)}
                                  className="px-2 py-1 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await deleteAllLocalData();
                                    setConfirmDeleteAll(false);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white whitespace-nowrap transition-colors"
                                >
                                  Erase All
                                </button>
                              </>
                            )}
                          </InlineSettingRow>
                        )}

                        {(authUser || isTelegramSession) && (
                          <>
                            <InlineSettingRow
                              layout="inline"
                              label="Delete Account"
                              infoTooltip={
                                isTelegramSession
                                  ? 'Removes your local Telegram workspace and device data'
                                  : 'Removes account, cloud settings, and device data permanently'
                              }
                            >
                              {!confirmDeleteAccount ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setConfirmDeleteAccount(true);
                                    setDeleteAccountPassword('');
                                    setDeleteAccountError('');
                                  }}
                                  className="px-2.5 py-1 rounded-lg border border-[#DC2626]/50 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                                >
                                  <Trash2 size={12} />
                                  Delete
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  disabled={deleteAccountBusy}
                                  onClick={() => {
                                    setConfirmDeleteAccount(false);
                                    setDeleteAccountPassword('');
                                    setDeleteAccountError('');
                                  }}
                                  className="px-2 py-1 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                                >
                                  Cancel
                                </button>
                              )}
                            </InlineSettingRow>

                            {confirmDeleteAccount && (
                              <div className="py-2 space-y-2">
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
                                    className="w-full rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#DC2626]"
                                  />
                                )}
                                {deleteAccountError && (
                                  <p className="text-xs font-medium text-[#DC2626] dark:text-[#FCA5A5]">
                                    {deleteAccountError}
                                  </p>
                                )}
                                <div className="flex justify-end">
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
                                    className="px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap transition-colors"
                                  >
                                    {deleteAccountBusy ? 'Deleting...' : 'Delete permanently'}
                                  </button>
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        );

      case 'about':
        return (
          <div>
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]">
              <BrandLogo size={32} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="text-xs font-bold text-[#08246B] dark:text-white">
                    {APP_NAME}
                  </h3>
                  <span className="text-[11px] font-mono tabular-nums font-semibold text-[#FF6A00]">
                    v{APP_VERSION} · build {APP_VERSION_CODE}
                  </span>
                </div>
                <p className="text-[11px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                  {APP_RELEASE_LABEL}
                </p>
              </div>
            </div>

            {(onCheckForUpdates || onOpenWhatsNew || onOpenGuide) && (
              <InlineSettingRow
                layout="inline"
                label="App & Guide"
                icon={Info}
                infoTooltip="Check updates, release notes, and interactive guide"
              >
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
                    className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-50 text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <RefreshCw size={12} className={`text-[#FF6A00] shrink-0 ${checkingUpdate ? 'animate-spin' : ''}`} />
                    {checkingUpdate ? 'Checking' : 'Updates'}
                  </button>
                )}
                {onOpenWhatsNew && (
                  <button
                    type="button"
                    onClick={onOpenWhatsNew}
                    className="px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <FlaticonIcon name="fi-rr-rocket-lunch" className="text-[12px] text-[#FF6A00] shrink-0" />
                    What&apos;s New
                  </button>
                )}
                {onOpenGuide && (
                  <button
                    type="button"
                    onClick={onOpenGuide}
                    className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <PlayCircle size={12} className="shrink-0" />
                    Guide
                  </button>
                )}
              </InlineSettingRow>
            )}

            {!isNativeCapacitor() && onDownloadAndroidApp && (
              <InlineSettingRow
                layout="inline"
                label="Android App"
                icon={Smartphone}
                infoTooltip="Direct APK installer for Android phones"
              >
                <button
                  type="button"
                  disabled={checkingUpdate}
                  onClick={async () => {
                    setCheckingUpdate(true);
                    try {
                      await onDownloadAndroidApp();
                    } finally {
                      setCheckingUpdate(false);
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                >
                  <Download size={12} />
                  Download APK
                </button>
              </InlineSettingRow>
            )}

            {onOpenHelpSupport && (
              <InlineSettingRow
                layout="inline"
                label="Support"
                icon={HelpCircle}
                infoTooltip="Instant FAQ bot or direct chat with admin"
              >
                <button
                  type="button"
                  onClick={() => onOpenHelpSupport('bot')}
                  className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                >
                  <FlaticonIcon name="fi-rr-chatbot-speech-bubble" className="text-[12px] text-[#FF6A00]" />
                  Helper Bot
                </button>
                <button
                  type="button"
                  onClick={() => onOpenHelpSupport('admin')}
                  className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                >
                  <FlaticonIcon name="fi-rr-user-headset" className="text-[12px] text-[#08246B] dark:text-[#7FA6FF]" />
                  Chat Admin
                </button>
              </InlineSettingRow>
            )}

            <InlineSettingRow
              layout="inline"
              label="Contact"
              icon={Mail}
              infoTooltip={`${APP_CONTACT_EMAIL} · ${APP_TELEGRAM_HANDLE}`}
            >
              <a
                href={`mailto:${APP_CONTACT_EMAIL}`}
                className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <Mail size={12} className="text-[#FF6A00]" />
                Email
              </a>
              <a
                href={APP_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <Send size={12} className="text-[#FF6A00]" />
                Telegram
                <ExternalLink size={10} className="text-[#8A93A0]" />
              </a>
            </InlineSettingRow>

            <InlineSettingRow
              layout="inline"
              label={`App Highlights (${APP_FEATURES.length})`}
              icon={CheckCircle2}
              infoTooltip="Core calling analytics & Ethiopian calendar capabilities"
            >
              <button
                type="button"
                aria-expanded={aboutHighlightsOpen}
                onClick={() => {
                  triggerHaptic('tap');
                  setAboutHighlightsOpen((prev) => !prev);
                }}
                className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <span>{aboutHighlightsOpen ? 'Hide' : 'View'}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${aboutHighlightsOpen ? 'rotate-180 text-[#FF6A00]' : ''}`}
                />
              </button>
            </InlineSettingRow>

            {aboutHighlightsOpen && (
              <div className="py-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]">
                {APP_FEATURES.map((feat) => (
                  <div
                    key={feat.title}
                    className="rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5"
                  >
                    <p className="text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 leading-tight">
                      <CheckCircle2 size={11} className="text-[#FF6A00] shrink-0" />
                      <span>{feat.title}</span>
                    </p>
                    <p className="text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {feat.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <InlineSettingRow
              layout="inline"
              label="Privacy & Policies"
              icon={ShieldCheck}
              infoTooltip={APP_PRIVACY_NOTE}
            >
              <button
                type="button"
                onClick={() => setPrivacyPolicyOpen(true)}
                className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white whitespace-nowrap transition-colors"
              >
                Policy
              </button>
              {onOpenGuide && (
                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-xs font-medium text-[#08246B] dark:text-white whitespace-nowrap transition-colors"
                >
                  How it works
                </button>
              )}
            </InlineSettingRow>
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
                  setExpandedSettingsSections(['score_badges']);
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
        <div ref={settingsListRef} className="space-y-2.5">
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
                      setExpandedSettingsSections([sec.id]);
                      return;
                    }
                    toggleSection(sec.id);
                  }}
                  aria-expanded={isOpen}
                  aria-controls={`settings-section-${sec.id}`}
                  className="w-full min-h-[60px] px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] active:scale-[0.985] transition-[background-color,transform] duration-100"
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

                <SettingsAccordionBody
                  id={`settings-section-${sec.id}`}
                  open={isOpen}
                  renderBody={() => renderSectionBody(sec.id)}
                />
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
