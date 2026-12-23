import { ReportRangeProvider } from './components/ReportRange';
import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
  type ComponentType,
  type LazyExoticComponent,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BarChart3,
  Bell,
  Briefcase,
  Calendar,
  Check,
  ChevronRight,
  HelpCircle,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Settings,
  ShieldCheck,
  Smartphone,
  UserPlus,
  X,
} from 'lucide-react';
import { AppLockOverlay } from '@/src/components/AppLockOverlay';
import { AuthForm } from '@/src/components/AuthForm';
import { BrandLogo } from '@/src/components/BrandLogo';
import { BroadcastBanners, BroadcastPopupModal } from '@/src/components/BroadcastOverlay';
import { CallsTab } from '@/src/components/CallsTab';
import { DarkModeToggle } from '@/src/components/DarkModeToggle';
import { ErrorBoundary } from '@/src/components/ErrorBoundary';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import type { HelpSupportInitialTab } from '@/src/components/HelpSupportModal';
import { LandingHero } from '@/src/components/LandingHero';
import { MobileBottomNav } from '@/src/components/MobileBottomNav';
import { NotificationPopToast } from '@/src/components/NotificationPopToast';
import { OfflineIndicator } from '@/src/components/OfflineIndicator';
import { ProfileEditModal } from '@/src/components/ProfileEditModal';
import { ProfileSetupModal } from '@/src/components/ProfileSetupModal';
import { PWAInstallButton } from '@/src/components/PWAInstallButton';
import {
  RecordScreenButton,
  ScreenRecorderPolicyPrompt,
  ScreenRecordingPill,
  useScreenRecorder,
} from '@/src/components/ScreenRecorderControl';
import { useDesignVersion } from '@/src/preview/designVersion';
import { VersionSwitcherBar } from '@/src/preview/VersionSwitcherBar';
import { App as CapacitorApp } from '@capacitor/app';

const CHUNK_RELOAD_KEY = 'ca_eth_chunk_reload_at';

function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
  retries = 2,
): LazyExoticComponent<T> {
  return lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        return await factory();
      } catch (err) {
        lastError = err;
        if (attempt < retries) {
          await new Promise((resolve) => window.setTimeout(resolve, 250 * (attempt + 1)));
        }
      }
    }
    const msg = lastError instanceof Error ? lastError.message : String(lastError ?? '');
    if (
      typeof window !== 'undefined' &&
      /Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk/i.test(msg)
    ) {
      try {
        const lastReload = Number(window.sessionStorage.getItem(CHUNK_RELOAD_KEY) || '0');
        if (Date.now() - lastReload > 10_000) {
          window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
          window.location.reload();
          return new Promise<{ default: T }>(() => {});
        }
      } catch {
        // Fall through to ErrorBoundary
      }
    }
    throw lastError;
  });
}

const AdminTab = lazyWithRetry(() =>
  import('@/src/components/AdminTab').then((m) => ({ default: m.AdminTab })),
);
const AnalyticsTab = lazyWithRetry(() =>
  import('@/src/components/AnalyticsTab').then((m) => ({ default: m.AnalyticsTab })),
);
const EthiopianCalendarView = lazyWithRetry(() =>
  import('@/src/components/EthiopianCalendarView').then((m) => ({
    default: m.EthiopianCalendarView,
  })),
);
const SettingsTab = lazyWithRetry(() =>
  import('@/src/components/SettingsTab').then((m) => ({ default: m.SettingsTab })),
);
const UsageTab = lazyWithRetry(() =>
  import('@/src/components/UsageTab').then((m) => ({ default: m.UsageTab })),
);
const CareerTab = lazyWithRetry(() =>
  import('@/src/components/CareerTab').then((m) => ({ default: m.CareerTab })),
);

const prefetchedTabChunks = new Set<TabKey>();
function prefetchTabChunk(tab: TabKey) {
  if (prefetchedTabChunks.has(tab)) return;
  prefetchedTabChunks.add(tab);
  switch (tab) {
    case 'analytics':
      void import('@/src/components/AnalyticsTab');
      break;
    case 'usage':
      void import('@/src/components/UsageTab');
      break;
    case 'calendar':
      void import('@/src/components/EthiopianCalendarView');
      break;
    case 'career':
      void import('@/src/components/CareerTab');
      break;
    case 'settings':
      void import('@/src/components/SettingsTab');
      break;
    case 'admin':
      void import('@/src/components/AdminTab');
      break;
    default:
      break;
  }
}
const LandingHeroV105 = lazyWithRetry(() =>
  import('@/src/preview/LandingHeroV105').then((m) => ({ default: m.LandingHeroV105 })),
);
const AppShellV106 = lazyWithRetry(() =>
  import('@/src/preview/v106/AppShellV106').then((m) => ({ default: m.AppShellV106 })),
);
const AppShellV107 = lazyWithRetry(() =>
  import('@/src/preview/v107/AppShellV107').then((m) => ({ default: m.AppShellV107 })),
);
const AppShellV110 = lazyWithRetry(() =>
  import('@/src/preview/v110/AppShellV110').then((m) => ({ default: m.AppShellV110 })),
);
const AndroidPermissionsModal = lazyWithRetry(() =>
  import('@/src/components/AndroidPermissionsModal').then((m) => ({
    default: m.AndroidPermissionsModal,
  })),
);
const AppGuideModal = lazyWithRetry(() =>
  import('@/src/components/AppGuideModal').then((m) => ({ default: m.AppGuideModal })),
);
const CallDetailModal = lazyWithRetry(() =>
  import('@/src/components/CallDetailModal').then((m) => ({ default: m.CallDetailModal })),
);
const ContactDetailModal = lazyWithRetry(() =>
  import('@/src/components/ContactDetailModal').then((m) => ({
    default: m.ContactDetailModal,
  })),
);
const ContactMilestoneModal = lazyWithRetry(() =>
  import('@/src/components/ContactMilestoneModal').then((m) => ({
    default: m.ContactMilestoneModal,
  })),
);
const HelpSupportModal = lazyWithRetry(() =>
  import('@/src/components/HelpSupportModal').then((m) => ({ default: m.HelpSupportModal })),
);
const RemindersModal = lazyWithRetry(() =>
  import('@/src/components/RemindersModal').then((m) => ({ default: m.RemindersModal })),
);
const UpdateNoticeModal = lazyWithRetry(() =>
  import('@/src/components/UpdateNoticeModal').then((m) => ({
    default: m.UpdateNoticeModal,
  })),
);
const WhatsNewModal = lazyWithRetry(() =>
  import('@/src/components/WhatsNewModal').then((m) => ({ default: m.WhatsNewModal })),
);
const WishComposerModal = lazyWithRetry(() =>
  import('@/src/components/WishComposerModal').then((m) => ({
    default: m.WishComposerModal,
  })),
);
import { DiscardChangesModal } from '@/src/components/DiscardChangesModal';
import {
  APP_TELEGRAM_URL,
  APP_VERSION,
  APP_VERSION_CODE,
  UPDATE_CHECK_INTERVAL_MS,
} from '@/src/lib/appInfo';
import {
  dispatchBackNavigation,
  resetExitBackTimer,
  useBackHandler,
  useDiscardPrompt,
} from '@/src/lib/backNavigation';
import {
  extractVersionHintFromApkName,
  fetchLatestHostedApk,
} from '@/src/lib/apkUploader';
import {
  checkForAppUpdate,
  checkForAppUpdateDetailed,
  dismissUpdateVersionCode,
  fetchFirestoreReleaseConfig,
  isUpdateCheckDue,
  pauseUpdateForSession,
} from '@/src/lib/updateChecker';
import {
  getCallLogSyncPermissionStatus,
  hasNativeCallLogSyncPlugin,
  isNativeCapacitor,
  markNativeMissedCallReturned,
} from '@/src/lib/capacitor';
import { isHiddenCallerNumber } from '@/src/lib/ethiopia';
import { getContactKey } from '@/src/lib/contacts';
import { formatEthiopianShort } from '@/src/lib/ethiopianCalendar';
import { firstGraphemes } from '@/src/lib/format';
import { triggerHaptic } from '@/src/lib/haptics';
import {
  findLongGapReturnCalls,
  findUnansweredOutgoingCalls,
  unreturnedMissedCalls,
} from '@/src/lib/reminders';
import {
  subscribeAdminSupportThreads,
  subscribeUserSupportThread,
} from '@/src/lib/supportChat';
import { subscribeCareerMessages } from '@/src/lib/career';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';
import { CallsProvider } from '@/src/store/CallsContext';
import { useNotice, useI18n, useAppearance, useAuth, useSecurity, useSettings, useCallsData, useContacts, useSync, useEngagement, useAlerts, useBroadcasts, useAdmin } from '@/src/store/callsSlices';
import type { AnalyticsLaunchRequest } from '@/src/components/AnalyticsTab';
import type { AppUpdateNotice, CallRecord, ContactMilestoneRecord, TabKey } from '@/src/types/call';

const ANDROID_SETUP_SEEN_KEY = 'callanalyzer.androidSetupSeen.v1';
const PROFILE_SETUP_DONE_PREFIX = 'callanalyzer.profileSetupDone.v1.';

const TABS: Array<{ key: TabKey; label: string; icon: typeof Phone }> = [
  { key: 'calls', label: 'Calls', icon: Phone },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'usage', label: 'Usage', icon: Smartphone },
  { key: 'calendar', label: 'Calendar', icon: Calendar },
  { key: 'career', label: 'Career', icon: Briefcase },
  { key: 'settings', label: 'Settings', icon: Settings },
];

function TabLoadingFallback({ label = 'Loading view...' }: { label?: string }) {
  return (
    <div className="py-12 flex flex-col items-center justify-center gap-2 text-center">
      <div className="w-6 h-6 rounded-full border-2 border-[#FF6A00]/30 border-t-[#FF6A00] animate-spin" />
      <p className="text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
        {label}
      </p>
    </div>
  );
}

function AppShell() {
  const {
    popNotifications,
    pushPopNotification,
    dismissPopNotification,
    notice,
    showNotice,
  } = useNotice();
  const { uiLang, t } = useI18n();
  const {
    theme,
    themePreference,
    setThemeMode,
    toggleTheme,
    dateHeaderStyle,
    bottomNavStyle,
    bottomNavShowLabels,
  } = useAppearance();
  const {
    guideSeen,
    whatsNewSeenVersion,
    seenMetaReady,
    markGuideSeen,
    markWhatsNewSeen,
    sendPasswordReset,
    authUser,
    cachedSession,
    authProvider,
    isTelegramSession,
    telegramAccount,
    startTelegramLogin,
    pollTelegramLogin,
    authLoading,
    skipOfflineBootWait,
    isGuest,
    profileName,
    userPhotoUrl,
    userBio,
    userPhone,
    needsEmailVerification,
    authPromptMode,
    authPromptReason,
    openAuthPrompt,
    closeAuthPrompt,
    exitGuestMode,
    resendVerificationEmail,
    checkEmailVerification,
    signOutAccount,
    isAdmin,
    isDemoRecordingAccount,
  } = useAuth();
  const {
    pinEnabled,
    isLocked,
    pinLockoutUntil,
    setAppPin,
    unlockWithPin,
    clearAppPin,
    lockApp,
    verifyIdentityForPinReset,
    biometricUnlockEnabled,
    unlockWithBiometric,
  } = useSecurity();
  const {
    calendarPrefs,
    expandedSettingsSections,
    setExpandedSettingsSections,
    reminderPrefs,
  } = useSettings();
  const {
    calls,
    scheduledCalls,
    completeScheduledCall,
    snoozeScheduledCall,
    favorites,
    dismissedMissedIds,
    toggleFavorite,
    patchCall,
    removeCall,
    unseenNewCallIds,
    markCallsTabOpened,
    clearSessionNewCalls,
  } = useCallsData();
  const { contacts, syncPhoneContacts } = useContacts();
  const {
    syncStatus,
    syncNow,
    callLogSyncEnabled,
    syncCallLogsWithCloud,
    canSyncPhoneCalls,
    syncPhoneCalls,
  } = useSync();
  const {
    pendingMilestoneCelebration,
    markContactMilestoneCelebrated,
    dismissAllPendingMilestones,
    contactMilestones,
  } = useEngagement();
  const {
    mutedAlertSet,
    alertTypePrefs,
    isAlertsSnoozedToday,
    readAlertSet,
    notificationActionTarget,
    clearNotificationActionTarget,
    notificationsEnabled,
    deliverSystemNotification,
  } = useAlerts();
  const {
    setPendingAdminChatThreadUid,
    unreadCareerCount,
    setUnreadCareerCount,
    setPendingCareerChatPeer,
    activeCareerChatPeerUid,
    activeBroadcasts,
    refreshActiveBroadcasts,
  } = useBroadcasts();
  const { saveLatestReleaseConfig } = useAdmin();

  const isDark = theme === 'dark-gray';
  const rawDesignVersion = useDesignVersion();
  const designVersion = isAdmin ? rawDesignVersion : 'v1.0.3';
  useEffect(() => {
    document.documentElement.dataset.designVersion = designVersion;
  }, [designVersion]);
  const prefersReducedMotion = useReducedMotion();
  useLockBodyScroll(authPromptMode !== 'closed');
  const screenRecorder = useScreenRecorder(isAdmin);

  const [activeTab, setActiveTab] = useState<TabKey>('calls');
  const [pendingNavTab, setPendingNavTab] = useState<TabKey | null>(null);
  const [, startTabTransition] = useTransition();
  const displayActiveTab = pendingNavTab ?? activeTab;
  const [visitedTabs, setVisitedTabs] = useState<Set<TabKey>>(() => new Set(['calls']));
  const [detailId, setDetailId] = useState<string | null>(null);
  const [selectedContactNumber, setSelectedContactNumber] = useState<string | null>(null);
  const [manualMilestone, setManualMilestone] = useState<ContactMilestoneRecord | null>(null);
  const [remindersOpen, setRemindersOpen] = useState(false);
  // Preserve the reminders view only after the user first opens it.
  const [remindersWarmed, setRemindersWarmed] = useState(false);
  useEffect(() => { if (remindersOpen) setRemindersWarmed(true); }, [remindersOpen]);
  const [remindersInitialCategory, setRemindersInitialCategory] = useState<
    'action' | 'wishes' | 'quiet'
  >('action');
  const [guideOpen, setGuideOpen] = useState(false);
  const [whatsNewOpen, setWhatsNewOpen] = useState(false);
  const [helpSupportOpen, setHelpSupportOpen] = useState(false);
  const [helpSupportTab, setHelpSupportTab] = useState<HelpSupportInitialTab>('bot');
  const [hasUnreadAdminReply, setHasUnreadAdminReply] = useState(false);
  const [unreadAdminSupportCount, setUnreadAdminSupportCount] = useState(0);
  const [androidSetupOpen, setAndroidSetupOpen] = useState(false);
  const [profileEditOpen, setProfileEditOpen] = useState(false);
  const [profileSetupOpen, setProfileSetupOpen] = useState(false);
  const [updateNotice, setUpdateNotice] = useState<AppUpdateNotice | null>(null);
  const [refreshPillPhase, setRefreshPillPhase] = useState<'idle' | 'refreshing' | 'refreshed'>('idle');
  const [pullDistance, setPullDistance] = useState(0);
  const hardRefreshingRef = useRef(false);
  const refreshPillTimerRef = useRef<number | null>(null);
  const [checkingVerify, setCheckingVerify] = useState(false);
  const [resendingVerify, setResendingVerify] = useState(false);
  const mainContentRef = useRef<HTMLDivElement>(null);
  const discardPrompt = useDiscardPrompt();
  const tabHistoryRef = useRef<TabKey[]>(['calls']);
  const activeTabRef = useRef<TabKey>(activeTab);
  activeTabRef.current = activeTab;
  const isLockedRef = useRef(isLocked);
  isLockedRef.current = isLocked;
  const activeAccount =
    authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
  const [bootOfflineActionReady, setBootOfflineActionReady] = useState(false);
  useEffect(() => {
    if (!authLoading) {
      setBootOfflineActionReady(false);
      return;
    }
    const timer = window.setTimeout(() => setBootOfflineActionReady(true), 350);
    return () => window.clearTimeout(timer);
  }, [authLoading]);

  const canUseMainTabs = Boolean(
    !authLoading && !needsEmailVerification && !isLocked && (activeAccount || isGuest),
  );
  const canUseMainTabsRef = useRef(canUseMainTabs);
  canUseMainTabsRef.current = canUseMainTabs;
  const exitingWebRef = useRef(false);

  // Warm common destinations in separate idle slots. Infrequent screens
  // already prefetch on pointer-down, so they need not compete with startup.
  useEffect(() => {
    if (!canUseMainTabs) return;
    const queue = [
      () => import('@/src/components/CallDetailModal'),
      () => import('@/src/components/RemindersModal'),
      () => import('@/src/components/ContactDetailModal'),
      () => prefetchTabChunk('analytics'),
      () => prefetchTabChunk('usage'),
    ];
    let timer: number;
    let idle: number | undefined;
    const run = () => {
      if (document.hidden) return;
      const load = queue.shift();
      if (load) void Promise.resolve(load()).catch(() => undefined);
      if (queue.length) schedule();
    };
    const schedule = (delay = 650) => {
      timer = window.setTimeout(() => {
        if (window.requestIdleCallback) idle = window.requestIdleCallback(run, { timeout: 1500 });
        else run();
      }, delay);
    };
    schedule(1800);
    return () => {
      window.clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
    };
  }, [canUseMainTabs]);

  const pendingCount = useMemo(
    () => contactMilestones.filter(item => item.celebratedAt === null).length,
    [contactMilestones],
  );

  const notifiedUpdateVersionsRef = useRef<Set<number>>(new Set());
  const [analyticsLaunchRequest, setAnalyticsLaunchRequest] = useState<AnalyticsLaunchRequest | null>(
    null,
  );

  const notifyUpdateAvailableSystem = useCallback(
    (notice: AppUpdateNotice) => {
      if (!notificationsEnabledRef.current || !isNativeCapacitor()) return;
      if (notifiedUpdateVersionsRef.current.has(notice.versionCode)) return;
      notifiedUpdateVersionsRef.current.add(notice.versionCode);
      void deliverSystemNotification(
        `update-v${notice.versionCode}`,
        `Update Available: v${notice.versionName}`,
        notice.notes?.trim() || 'Tap to download and install the latest version.',
        { category: 'update' },
      );
    },
    [deliverSystemNotification],
  );

  // Check remote release (/appConfig/release -> version.json) on app start, every 24h, and immediately on reconnect
  useEffect(() => {
    let cancelled = false;
    const runCheck = async (force = false) => {
      const result = await checkForAppUpdate({ force });
      if (!cancelled && result) {
        setUpdateNotice(result);
        notifyUpdateAvailableSystem(result);
      }
    };
    void runCheck(false);

    const intervalId = window.setInterval(() => {
      if (isUpdateCheckDue()) {
        void runCheck(false);
      }
    }, UPDATE_CHECK_INTERVAL_MS);

    const onVisible = () => {
      if (document.visibilityState === 'visible' && isUpdateCheckDue()) {
        void runCheck(false);
      }
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [authUser?.uid, authUser?.emailVerified, notifyUpdateAvailableSystem]);

  const handleDismissUpdate = useCallback((force = false) => {
    setUpdateNotice((prev) => {
      if (!prev) return null;
      if (prev.mandatory && !force) return prev;
      dismissUpdateVersionCode(prev.versionCode);
      return null;
    });
  }, []);

  const handlePauseRequiredUpdate = useCallback(async () => {
    const current = updateNotice;
    if (!current || !isAdmin) return;
    pauseUpdateForSession(current.versionCode);
    setUpdateNotice(null);

    if (!current.fromBroadcast && /^https:\/\//i.test(current.apkUrl)) {
      try {
        const cloud = await fetchFirestoreReleaseConfig({ preferServer: true });
        if (cloud && cloud.versionCode >= current.versionCode) {
          await saveLatestReleaseConfig({
            versionCode: cloud.versionCode,
            versionName: cloud.versionName,
            apkUrl: cloud.apkUrl,
            notes: cloud.notes,
            mandatory: cloud.mandatory,
            paused: true,
          });
          showNotice('Required update paused for all users. Resume anytime in Admin → Updates.', 'success');
          return;
        }
      } catch {
        // Session pause still keeps header unblocked for Admin
      }
    }
    showNotice('Update prompt paused for this session.');
  }, [isAdmin, saveLatestReleaseConfig, showNotice, updateNotice]);

  // Fast auto-sync & update check the moment internet reconnects
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let timer: number | null = null;
    const onOnline = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = null;
        if (navigator.onLine === false) return;
        const tasks: Array<Promise<unknown>> = [
          refreshActiveBroadcasts().catch(() => []),
          checkForAppUpdateDetailed({ force: true })
            .then((res) => {
              if (res.status === 'update-available') {
                setUpdateNotice(res.notice);
                notifyUpdateAvailableSystem(res.notice);
              }
            })
            .catch(() => undefined),
        ];
        if (authUser && !needsEmailVerification) {
          tasks.push(syncNow({ silent: true }).catch(() => false));
          if (callLogSyncEnabled) {
            tasks.push(syncCallLogsWithCloud({ silent: true }).catch(() => undefined));
          }
        }
        void Promise.all(tasks);
      }, 280);
    };

    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('online', onOnline);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [
    authUser,
    needsEmailVerification,
    callLogSyncEnabled,
    refreshActiveBroadcasts,
    syncNow,
    syncCallLogsWithCloud,
  ]);

  const handleHardRefreshAll = useCallback(async () => {
    if (hardRefreshingRef.current) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showNotice(t('common.offlineSyncNotice'), 'warning');
      return;
    }

    hardRefreshingRef.current = true;
    if (refreshPillTimerRef.current !== null) {
      window.clearTimeout(refreshPillTimerRef.current);
      refreshPillTimerRef.current = null;
    }
    setRefreshPillPhase('refreshing');
    triggerHaptic('tap');

    const minDuration = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 420);
    });

    let foundUpdate: AppUpdateNotice | null = null;
    try {
      const tasks: Array<Promise<unknown>> = [
        minDuration,
        refreshActiveBroadcasts().catch(() => []),
        checkForAppUpdateDetailed({ force: true })
          .then((res) => {
            if (res.status === 'update-available') {
              foundUpdate = res.notice;
            }
          })
          .catch(() => undefined),
      ];

      if (authUser && !needsEmailVerification) {
        if (canSyncPhoneCalls) {
          tasks.push(syncPhoneCalls({ fullResync: false, silent: true }).catch(() => undefined));
        }
        tasks.push(syncNow({ silent: true }).catch(() => false));
        if (callLogSyncEnabled) {
          tasks.push(syncCallLogsWithCloud({ silent: true }).catch(() => undefined));
        }
      }

      await Promise.all(tasks);
    } finally {
      hardRefreshingRef.current = false;
      setRefreshPillPhase('refreshed');
      triggerHaptic('success');
      if (foundUpdate) {
        setUpdateNotice(foundUpdate);
        notifyUpdateAvailableSystem(foundUpdate);
      }
      refreshPillTimerRef.current = window.setTimeout(() => {
        refreshPillTimerRef.current = null;
        setRefreshPillPhase('idle');
      }, 1500);
    }
  }, [
    authUser,
    needsEmailVerification,
    canSyncPhoneCalls,
    callLogSyncEnabled,
    refreshActiveBroadcasts,
    syncPhoneCalls,
    syncNow,
    syncCallLogsWithCloud,
    showNotice,
  ]);

  useEffect(() => {
    return () => {
      if (refreshPillTimerRef.current !== null) {
        window.clearTimeout(refreshPillTimerRef.current);
      }
    };
  }, []);

  const handleManualUpdateCheck = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showNotice('You are offline. Connect to the internet to check for updates.', 'warning');
      return;
    }

    const [result, refreshed] = await Promise.all([
      checkForAppUpdateDetailed({ force: true, ignoreDismissed: true }),
      refreshActiveBroadcasts().catch(() => activeBroadcasts),
    ]);

    if (result.status === 'update-available') {
      setUpdateNotice(result.notice);
      showNotice(`Update v${result.notice.versionName} is available!`, 'success');
      return;
    }

    if (result.status === 'up-to-date') {
      showNotice(`You're up to date (v${APP_VERSION}).`, 'success');
      return;
    }

    if (result.status === 'offline') {
      showNotice('You are offline. Connect to the internet to check for updates.', 'warning');
      return;
    }

    // Only fall back to an active update broadcast if both /appConfig/release and version.json were unreachable
    const runningBroadcasts = refreshed.length > 0 ? refreshed : activeBroadcasts;
    const updateBroadcast = runningBroadcasts.find((b) => b.kind === 'update') ?? null;
    if (updateBroadcast) {
      const safeActionUrl =
        updateBroadcast.actionUrl && /^https:\/\/[^\s]+$/i.test(updateBroadcast.actionUrl.trim())
          ? updateBroadcast.actionUrl.trim()
          : APP_TELEGRAM_URL;
      setUpdateNotice({
        versionCode: APP_VERSION_CODE,
        versionName: APP_VERSION,
        apkUrl: safeActionUrl,
        notes: updateBroadcast.message,
        mandatory: false,
        fromBroadcast: true,
        broadcastTitle: updateBroadcast.title,
        actionLabel:
          updateBroadcast.actionLabel?.trim() ||
          (updateBroadcast.actionUrl ? 'Open Update' : 'Open Telegram'),
      });
      return;
    }

    showNotice(`You're up to date (v${APP_VERSION}).`, 'success');
  }, [activeBroadcasts, refreshActiveBroadcasts, showNotice]);

  const handleDownloadAndroidApp = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showNotice('You are offline. Connect to the internet to download the Android APK.', 'warning');
      return;
    }

    const [latestHosted, cloudRelease] = await Promise.all([
      fetchLatestHostedApk().catch(() => null),
      fetchFirestoreReleaseConfig({ preferServer: true }).catch(() => null),
    ]);

    const hostedUrl = latestHosted?.apkUrl?.trim() || '';
    const cloudUrl = cloudRelease?.apkUrl?.trim() || '';
    const isCloudRealApk = Boolean(cloudUrl && !/t\.me|telegram\.me/i.test(cloudUrl));
    const apkUrl = hostedUrl || (isCloudRealApk ? cloudUrl : '');

    if (!apkUrl) {
      showNotice('Android APK is not hosted on the server yet. Please check back soon.', 'warning');
      return;
    }

    const hint = latestHosted ? extractVersionHintFromApkName(latestHosted.fileName) : {};
    setUpdateNotice({
      versionCode: cloudRelease?.versionCode || hint.versionCode || APP_VERSION_CODE,
      versionName: cloudRelease?.versionName || hint.versionName || APP_VERSION,
      apkUrl,
      notes:
        cloudRelease?.notes ||
        'Install Call Analyzer - ETH on Android for automatic call log sync, Dual-SIM spend tracking, and native caller reminders.',
      mandatory: false,
      actionLabel: 'Download APK',
    });
  }, [showNotice]);

  const visibleTabs = useMemo(() => {
    const labelMap: Record<TabKey, string> = {
      calls: t('nav.calls'),
      analytics: t('nav.analytics'),
      usage: t('nav.usage'),
      calendar: t('nav.calendar'),
      career: t('nav.career'),
      settings: t('nav.settings'),
      admin: t('nav.admin'),
    };
    const base = TABS.map((tab) => ({ ...tab, label: labelMap[tab.key] }));
    if (isAdmin) {
      return [
        ...base.filter((tab) => tab.key !== 'career'),
        { key: 'admin' as TabKey, label: labelMap.admin, icon: ShieldCheck },
      ];
    }
    return base;
  }, [isAdmin, t, uiLang]);

  const activeAccountUid = activeAccount?.uid ?? null;
  useEffect(() => {
    setDetailId(null);
    setSelectedContactNumber(null);
    setManualMilestone(null);
    setRemindersOpen(false);
    setProfileEditOpen(false);
    setProfileSetupOpen(false);
    setPendingNavTab(null);
    setActiveTab('calls');
    setVisitedTabs(new Set(['calls']));
    tabHistoryRef.current = ['calls'];
    resetExitBackTimer();
  }, [activeAccountUid, isGuest]);

  const verifiedUserUid = authUser && authUser.emailVerified ? authUser.uid : null;
  const helpSupportOpenRef = useRef(helpSupportOpen);
  helpSupportOpenRef.current = helpSupportOpen;
  const helpSupportTabRef = useRef(helpSupportTab);
  helpSupportTabRef.current = helpSupportTab;
  const notificationsEnabledRef = useRef(notificationsEnabled);
  notificationsEnabledRef.current = notificationsEnabled;
  const activeCareerChatPeerUidRef = useRef<string | null>(activeCareerChatPeerUid);
  activeCareerChatPeerUidRef.current = activeCareerChatPeerUid;
  const tRef = useRef(t);
  tRef.current = t;
  const prevUserReplyAtRef = useRef(0);
  const seenAdminThreadAtRef = useRef<Map<string, number>>(new Map());
  const adminThreadsSeededRef = useRef(false);
  const seenCareerMsgIdsRef = useRef<Set<string>>(new Set());
  const careerMsgsSeededRef = useRef(false);

  useEffect(() => {
    prevUserReplyAtRef.current = 0;
    if (!verifiedUserUid) {
      setHasUnreadAdminReply(false);
      return;
    }
    const unsub = subscribeUserSupportThread(verifiedUserUid, (thread) => {
      const hasUnread = Boolean(thread?.unreadByUser);
      setHasUnreadAdminReply(hasUnread);
      if (
        thread &&
        thread.unreadByUser &&
        thread.lastMessageSender === 'admin' &&
        thread.lastMessageAtMs > prevUserReplyAtRef.current
      ) {
        prevUserReplyAtRef.current = thread.lastMessageAtMs;
        if (!(helpSupportOpenRef.current && helpSupportTabRef.current === 'admin')) {
          const preview = thread.lastMessageText || 'New reply from Admin Support';
          pushPopNotification({
            id: `inbox-user-${thread.lastMessageAtMs}`,
            kind: 'inbox-user',
            badgeLabel: 'Admin Reply',
            title: 'Admin Support',
            body: preview,
            actionLabel: 'Reply',
          });
          if (notificationsEnabledRef.current) {
            void deliverSystemNotification(
              `support-reply-${thread.lastMessageAtMs}`,
              'Admin Support',
              preview,
              { category: 'support' },
            );
          }
        }
      }
    });
    return () => unsub();
  }, [verifiedUserUid, pushPopNotification, deliverSystemNotification]);

  useEffect(() => {
    seenAdminThreadAtRef.current.clear();
    adminThreadsSeededRef.current = false;
    if (!isAdmin || !verifiedUserUid) {
      setUnreadAdminSupportCount(0);
      return;
    }
    const unsub = subscribeAdminSupportThreads(
      (threads) => {
        setUnreadAdminSupportCount(threads.filter((t) => t.unreadByAdmin).length);
        if (!adminThreadsSeededRef.current) {
          adminThreadsSeededRef.current = true;
          for (const t of threads) {
            seenAdminThreadAtRef.current.set(t.uid, t.lastMessageAtMs);
          }
          const newestUnread = threads
            .filter((t) => t.unreadByAdmin && t.lastMessageSender === 'user')
            .sort((a, b) => b.lastMessageAtMs - a.lastMessageAtMs)[0];
          if (newestUnread && activeTabRef.current !== 'admin') {
            const sender = newestUnread.userName || 'User Message';
            const preview = newestUnread.lastMessageText || 'New message in Support Inbox';
            pushPopNotification({
              id: `inbox-admin-${newestUnread.uid}-${newestUnread.lastMessageAtMs}`,
              kind: 'inbox-admin',
              badgeLabel: 'Support Inbox',
              title: sender,
              body: preview,
              senderPhotoUrl: newestUnread.userPhotoUrl,
              actionLabel: 'Reply',
              threadUid: newestUnread.uid,
            });
          }
          return;
        }

        for (const t of threads) {
          const prevAt = seenAdminThreadAtRef.current.get(t.uid) ?? 0;
          if (
            t.unreadByAdmin &&
            t.lastMessageSender === 'user' &&
            t.lastMessageAtMs > prevAt
          ) {
            seenAdminThreadAtRef.current.set(t.uid, t.lastMessageAtMs);
            const sender = t.userName || 'User Message';
            const preview = t.lastMessageText || 'New message in Support Inbox';
            pushPopNotification({
              id: `inbox-admin-${t.uid}-${t.lastMessageAtMs}`,
              kind: 'inbox-admin',
              badgeLabel: 'Support Inbox',
              title: sender,
              body: preview,
              senderPhotoUrl: t.userPhotoUrl,
              actionLabel: 'Reply',
              threadUid: t.uid,
            });
            if (notificationsEnabledRef.current) {
              void deliverSystemNotification(
                `support-admin-${t.uid}-${t.lastMessageAtMs}`,
                `${sender} · Support Inbox`,
                preview,
                { category: 'support' },
              );
            }
          } else if (t.lastMessageAtMs > prevAt) {
            seenAdminThreadAtRef.current.set(t.uid, t.lastMessageAtMs);
          }
        }
      },
      () => {
        // Ignore transient offline errors
      },
    );
    return () => unsub();
  }, [isAdmin, verifiedUserUid, pushPopNotification, deliverSystemNotification]);

  useEffect(() => {
    seenCareerMsgIdsRef.current.clear();
    careerMsgsSeededRef.current = false;
    if (!verifiedUserUid) {
      setUnreadCareerCount(0);
      return;
    }
    const unsub = subscribeCareerMessages((messages) => {
      const unreadIncoming = messages.filter(
        (m) => m.recipientUid === verifiedUserUid && !m.read,
      );
      setUnreadCareerCount(unreadIncoming.length);

      if (!careerMsgsSeededRef.current) {
        careerMsgsSeededRef.current = true;
        for (const m of messages) {
          seenCareerMsgIdsRef.current.add(m.id);
        }
        const newestUnread = unreadIncoming[0];
        if (
          newestUnread &&
          activeCareerChatPeerUidRef.current !== newestUnread.senderUid
        ) {
          const sender = newestUnread.senderName?.trim() || 'Career Member';
          const preview = newestUnread.text?.trim() || 'New career message';
          pushPopNotification({
            id: `career-${newestUnread.id}`,
            kind: 'career-message',
            badgeLabel: tRef.current('career.newMessageBadge'),
            title: sender,
            body: preview,
            actionLabel: tRef.current('career.replyAction'),
            threadUid: newestUnread.senderUid,
          });
        }
        return;
      }

      const freshIncoming = unreadIncoming.filter(
        (m) => !seenCareerMsgIdsRef.current.has(m.id),
      );
      for (const m of messages) {
        seenCareerMsgIdsRef.current.add(m.id);
      }

      for (const msg of [...freshIncoming].reverse()) {
        if (activeCareerChatPeerUidRef.current === msg.senderUid) continue;
        const sender = msg.senderName?.trim() || 'Career Member';
        const preview = msg.text?.trim() || 'New career message';
        pushPopNotification({
          id: `career-${msg.id}`,
          kind: 'career-message',
          badgeLabel: tRef.current('career.newMessageBadge'),
          title: sender,
          body: preview,
          actionLabel: tRef.current('career.replyAction'),
          threadUid: msg.senderUid,
        });
        if (notificationsEnabledRef.current) {
          void deliverSystemNotification(
            `career-${msg.id}`,
            `${sender} · ${tRef.current('career.chatTitle')}`,
            preview,
            {
              category: 'career',
              eventId: msg.senderUid,
              contactKey: sender,
            },
          );
        }
      }
    });
    return () => unsub();
  }, [verifiedUserUid, pushPopNotification, deliverSystemNotification, setUnreadCareerCount]);

  const handleOpenHelpSupport = useCallback((initialTab: HelpSupportInitialTab = 'bot') => {
    triggerHaptic('tap');
    setHelpSupportTab(initialTab);
    setHelpSupportOpen(true);
  }, []);

  const handleHelpNavigate = useCallback(
    (action: import('@/src/lib/helpBotFaq').HelpFaqAction) => {
      if (action.kind === 'guide') {
        setGuideOpen(true);
        return;
      }
      if (!canUseMainTabsRef.current) {
        openAuthPrompt('signin', 'Sign in or try Guest preview to open app sections.');
        return;
      }
      if (action.kind === 'reminders') {
        setRemindersInitialCategory('action');
        setRemindersOpen(true);
        return;
      }
      if (action.kind === 'tab' && action.tab) {
        setActiveTab(action.tab);
        setVisitedTabs((prev) => (prev.has(action.tab!) ? prev : new Set(prev).add(action.tab!)));
        return;
      }
      if (action.kind === 'settings-section' && action.settingsSection) {
        setExpandedSettingsSections([action.settingsSection]);
        setActiveTab('settings');
        setVisitedTabs((prev) => (prev.has('settings') ? prev : new Set(prev).add('settings')));
      }
    },
    [openAuthPrompt, setExpandedSettingsSections],
  );

  const handleCloseGuide = useCallback(() => {
    setGuideOpen(false);
    markGuideSeen();
    markWhatsNewSeen(APP_VERSION);
  }, [markGuideSeen, markWhatsNewSeen]);

  const handleCloseWhatsNew = useCallback(() => {
    setWhatsNewOpen(false);
    markWhatsNewSeen(APP_VERSION);
  }, [markWhatsNewSeen]);

  useEffect(() => {
    if (!seenMetaReady || authLoading || needsEmailVerification || isLocked) return;
    if (!activeAccount && !isGuest) return;
    if (!guideSeen) {
      setGuideOpen(true);
      markGuideSeen();
      markWhatsNewSeen(APP_VERSION);
    } else if (whatsNewSeenVersion !== APP_VERSION) {
      setWhatsNewOpen(true);
      markWhatsNewSeen(APP_VERSION);
    }
  }, [
    seenMetaReady,
    authLoading,
    needsEmailVerification,
    isLocked,
    activeAccount,
    isGuest,
    guideSeen,
    whatsNewSeenVersion,
    markGuideSeen,
    markWhatsNewSeen,
  ]);

  useEffect(() => {
    if (authLoading || needsEmailVerification || isLocked || !activeAccount || isDemoRecordingAccount) return;
    if (!isNativeCapacitor() || !hasNativeCallLogSyncPlugin()) return;
    let cancelled = false;
    const checkAndroidSetup = async () => {
      try {
        const seen = localStorage.getItem(ANDROID_SETUP_SEEN_KEY) === '1';
        const status = await getCallLogSyncPermissionStatus();
        if (cancelled) return;
        if (!seen || (status && !status.allCoreGranted)) {
          setAndroidSetupOpen(true);
        }
      } catch {
        // ignore setup check error
      }
    };
    void checkAndroidSetup();
    return () => {
      cancelled = true;
    };
  }, [authLoading, needsEmailVerification, isLocked, activeAccount, isDemoRecordingAccount]);

  const profileSetupUid =
    authUser?.uid ?? (isTelegramSession ? activeAccount?.uid ?? null : null);

  const handleCompleteProfileSetup = useCallback(() => {
    setProfileSetupOpen(false);
    const uidsToMark = new Set<string>();
    if (authUser?.uid) uidsToMark.add(authUser.uid);
    if (activeAccount?.uid) uidsToMark.add(activeAccount.uid);
    if (telegramAccount?.uid) uidsToMark.add(telegramAccount.uid);
    uidsToMark.forEach((uid) => {
      try {
        localStorage.setItem(`${PROFILE_SETUP_DONE_PREFIX}${uid}`, '1');
      } catch {
        // ignore storage errors
      }
    });
  }, [authUser?.uid, activeAccount?.uid, telegramAccount?.uid]);

  useEffect(() => {
    if (
      !seenMetaReady ||
      authLoading ||
      needsEmailVerification ||
      isLocked ||
      !profileSetupUid ||
      isGuest ||
      guideOpen ||
      whatsNewOpen ||
      androidSetupOpen ||
      profileEditOpen
    ) {
      return;
    }
    const uid = profileSetupUid;
    try {
      if (localStorage.getItem(`${PROFILE_SETUP_DONE_PREFIX}${uid}`) === '1') return;
    } catch {
      // ignore storage errors
    }
    const missingProfileInfo = isTelegramSession || !userPhone?.trim() || !userBio?.trim();
    if (!missingProfileInfo) {
      try {
        localStorage.setItem(`${PROFILE_SETUP_DONE_PREFIX}${uid}`, '1');
      } catch {
        // ignore storage errors
      }
      return;
    }
    const timer = window.setTimeout(() => {
      setProfileSetupOpen(true);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [
    seenMetaReady,
    authLoading,
    needsEmailVerification,
    isLocked,
    profileSetupUid,
    isTelegramSession,
    isGuest,
    guideOpen,
    whatsNewOpen,
    androidSetupOpen,
    profileEditOpen,
    userPhone,
    userBio,
  ]);

  useEffect(() => {
    if (authPromptMode === 'closed') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthPrompt();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [authPromptMode, closeAuthPrompt]);

  useBackHandler({
    id: 'auth-prompt-modal',
    active: authPromptMode !== 'closed',
    priority: 60,
    onBack: closeAuthPrompt,
  });

  useEffect(() => {
    if (activeTab === 'admin' && !isAdmin) {
      tabHistoryRef.current = ['calls'];
      setPendingNavTab(null);
      setActiveTab('calls');
    } else if (activeTab === 'career' && isAdmin) {
      tabHistoryRef.current = ['calls', 'admin'];
      setVisitedTabs((prev) => new Set(prev).add('admin'));
      setPendingNavTab(null);
      setActiveTab('admin');
    }
  }, [activeTab, isAdmin]);

  const scrollPrevTabRef = useRef<TabKey>(activeTab);
  useLayoutEffect(() => {
    if (scrollPrevTabRef.current === activeTab) return;
    scrollPrevTabRef.current = activeTab;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const handleSwitchTab = useCallback(
    (nextTab: TabKey, options?: { fromBack?: boolean }) => {
      triggerHaptic('tap');
      resetExitBackTimer();
      prefetchTabChunk(nextTab);
      if (!options?.fromBack) {
        const hist = tabHistoryRef.current;
        if (hist[hist.length - 1] !== nextTab) {
          hist.push(nextTab);
          if (hist.length > 20) {
            hist.splice(0, hist.length - 20);
          }
        }
      }
      setPendingNavTab(nextTab);
      startTabTransition(() => {
        setVisitedTabs((prev) => {
          if (prev.has(nextTab)) return prev;
          const next = new Set(prev);
          next.add(nextTab);
          return next;
        });
        setActiveTab(nextTab);
        setPendingNavTab(null);
      });
    },
    [startTabTransition],
  );

  // Native Android hardware Back button (Capacitor App plugin)
  useEffect(() => {
    if (!isNativeCapacitor()) return;
    const listenerPromise = CapacitorApp.addListener('backButton', () => {
      dispatchBackNavigation({
        isLocked: isLockedRef.current,
        onMinimizeApp: () => {
          void CapacitorApp.minimizeApp();
        },
        canStepBackTab: () =>
          canUseMainTabsRef.current &&
          (tabHistoryRef.current.length > 1 || activeTabRef.current !== 'calls'),
        stepBackTab: () => {
          const history = tabHistoryRef.current;
          if (history.length > 1) {
            history.pop();
            const prevTab = history[history.length - 1] ?? 'calls';
            handleSwitchTab(prevTab, { fromBack: true });
          } else if (activeTabRef.current !== 'calls') {
            tabHistoryRef.current = ['calls'];
            handleSwitchTab('calls', { fromBack: true });
          }
        },
        showExitToast: () => showNotice(t('common.exitToast'), 'tap'),
        onExitApp: () => {
          void CapacitorApp.exitApp();
        },
      });
    });
    return () => {
      void listenerPromise.then((handle) => handle.remove());
    };
  }, [handleSwitchTab, showNotice, t]);

  // Web browser Back parity via History sentinel + popstate
  useEffect(() => {
    if (isNativeCapacitor() || typeof window === 'undefined') return;
    const ensureSentinel = () => {
      if (exitingWebRef.current) return;
      if (window.history.state?.__caSentinel !== true) {
        try {
          window.history.pushState({ __caSentinel: true }, '');
        } catch {
          // ignore history errors in restricted frames
        }
      }
    };
    if (canUseMainTabs || guideOpen || whatsNewOpen || authPromptMode !== 'closed') {
      ensureSentinel();
    }

    const onPopState = () => {
      if (exitingWebRef.current) {
        exitingWebRef.current = false;
        return;
      }
      const result = dispatchBackNavigation({
        isLocked: isLockedRef.current,
        onMinimizeApp: () => showNotice('Enter your 4-digit PIN to unlock.', 'tap'),
        canStepBackTab: () =>
          canUseMainTabsRef.current &&
          (tabHistoryRef.current.length > 1 || activeTabRef.current !== 'calls'),
        stepBackTab: () => {
          const history = tabHistoryRef.current;
          if (history.length > 1) {
            history.pop();
            const prevTab = history[history.length - 1] ?? 'calls';
            handleSwitchTab(prevTab, { fromBack: true });
          } else if (activeTabRef.current !== 'calls') {
            tabHistoryRef.current = ['calls'];
            handleSwitchTab('calls', { fromBack: true });
          }
        },
        showExitToast: () => showNotice('Press back again to exit', 'tap'),
        onExitApp: () => {
          exitingWebRef.current = true;
        },
      });
      if (result !== 'exit-now') {
        ensureSentinel();
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, [canUseMainTabs, guideOpen, whatsNewOpen, authPromptMode, handleSwitchTab, showNotice]);

  const prevActiveTabRef = useRef<TabKey>(activeTab);
  useEffect(() => {
    const prev = prevActiveTabRef.current;
    prevActiveTabRef.current = activeTab;
    if (activeTab === 'calls') {
      markCallsTabOpened();
    } else if (prev === 'calls') {
      clearSessionNewCalls();
    }
  }, [activeTab, markCallsTabOpened, clearSessionNewCalls]);

  useEffect(() => {
    if (!notificationActionTarget || authLoading || (!activeAccount && !isGuest)) return;
    if (notificationActionTarget.openUpdateCheck) {
      void handleManualUpdateCheck();
    } else if (notificationActionTarget.openHelpSupport) {
      setHelpSupportTab(notificationActionTarget.openHelpSupport);
      setHelpSupportOpen(true);
    } else if (notificationActionTarget.contactNumber) {
      setRemindersOpen(false);
      setSelectedContactNumber(notificationActionTarget.contactNumber);
    } else if (notificationActionTarget.openReminders) {
      setDetailId(null);
      setSelectedContactNumber(null);
      setRemindersInitialCategory(notificationActionTarget.openReminders);
      setRemindersOpen(true);
    } else if (notificationActionTarget.openCareerChatPeer || notificationActionTarget.tab) {
      setDetailId(null);
      setSelectedContactNumber(null);
      setRemindersOpen(false);
      if (notificationActionTarget.openCareerChatPeer) {
        setPendingCareerChatPeer(notificationActionTarget.openCareerChatPeer);
      }
      if (notificationActionTarget.analyticsRange) {
        setAnalyticsLaunchRequest({
          range: notificationActionTarget.analyticsRange,
          highlight: Boolean(notificationActionTarget.analyticsHighlight),
          nonce: Date.now(),
        });
      }
      handleSwitchTab(notificationActionTarget.tab ?? (isAdmin ? 'admin' : 'career'));
    }
    clearNotificationActionTarget();
  }, [
    notificationActionTarget,
    authLoading,
    activeAccount,
    isGuest,
    clearNotificationActionTarget,
    handleManualUpdateCheck,
    handleSwitchTab,
    isAdmin,
    setPendingCareerChatPeer,
  ]);

  // Unified Pull-to-Refresh across ALL tabs
  useEffect(() => {
    if (authLoading || needsEmailVerification || isLocked) return;
    if (!activeAccount && !isGuest) return;

    const modalOpen =
      Boolean(detailId) ||
      Boolean(selectedContactNumber) ||
      remindersOpen ||
      helpSupportOpen ||
      guideOpen ||
      whatsNewOpen ||
      androidSetupOpen ||
      profileEditOpen ||
      profileSetupOpen ||
      authPromptMode !== 'closed';
    if (modalOpen) {
      setPullDistance(0);
      return;
    }

    const PULL_THRESHOLD = 64;
    const PULL_MAX = 92;
    let startX = 0;
    let startY = 0;
    let pulling = false;
    let pulledDist = 0;
    let thresholdHapticFired = false;

    const isBlockedByOverlay = (target?: EventTarget | null) => {
      if (document.body.style.overflow === 'hidden' || document.body.style.position === 'fixed') {
        return true;
      }
      if (
        target instanceof Element &&
        target.closest('[role="dialog"], [aria-modal="true"], input, textarea, select')
      ) {
        return true;
      }
      return false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || hardRefreshingRef.current) return;
      if (window.scrollY > 2 || isBlockedByOverlay(e.target)) {
        pulling = false;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      pulling = true;
      pulledDist = 0;
      thresholdHapticFired = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!pulling || e.touches.length !== 1 || hardRefreshingRef.current) return;
      if (window.scrollY > 2 || isBlockedByOverlay(e.target)) {
        pulling = false;
        pulledDist = 0;
        setPullDistance(0);
        return;
      }
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (dy <= 6 || Math.abs(dx) > Math.abs(dy) * 1.15) {
        if (pulledDist === 0 && Math.abs(dx) > 14) {
          pulling = false;
        }
        return;
      }
      const damped = Math.min(PULL_MAX, Math.round(Math.pow(dy, 0.82) * 1.15));
      pulledDist = damped;
      setPullDistance(damped);
      if (damped >= PULL_THRESHOLD && !thresholdHapticFired) {
        thresholdHapticFired = true;
        triggerHaptic('tap');
      }
    };

    const onTouchEnd = () => {
      if (!pulling) return;
      const finalDist = pulledDist;
      pulling = false;
      pulledDist = 0;
      thresholdHapticFired = false;
      setPullDistance(0);
      if (finalDist >= PULL_THRESHOLD && !hardRefreshingRef.current) {
        void handleHardRefreshAll();
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [
    authLoading,
    needsEmailVerification,
    isLocked,
    activeAccount,
    isGuest,
    detailId,
    selectedContactNumber,
    remindersOpen,
    helpSupportOpen,
    guideOpen,
    whatsNewOpen,
    androidSetupOpen,
    profileEditOpen,
    profileSetupOpen,
    updateNotice,
    authPromptMode,
    handleHardRefreshAll,
  ]);

  const [detailMode, setDetailMode] = useState<'details' | 'schedule'>('details');
  const handleSelectCall = useCallback((call: CallRecord, mode: 'details' | 'schedule' = 'details') => {
    setDetailMode(mode);
    triggerHaptic('tap');
    setDetailId(call.id);
  }, []);

  const handleSelectContact = useCallback((number: string) => {
    triggerHaptic('tap');
    setSelectedContactNumber(number);
  }, []);

  const handleOpenReminders = useCallback(() => {
    triggerHaptic('tap');
    setRemindersInitialCategory('action');
    setRemindersOpen(true);
  }, []);

  const handleOpenWishes = useCallback(() => {
    triggerHaptic('tap');
    setRemindersInitialCategory('wishes');
    setRemindersOpen(true);
  }, []);

  const handleOpenAnalytics = useCallback(() => {
    handleSwitchTab('analytics');
  }, [handleSwitchTab]);

  const handleOpenGuide = useCallback(() => {
    triggerHaptic('tap');
    setGuideOpen(true);
  }, []);

  const handleOpenWhatsNew = useCallback(() => {
    triggerHaptic('tap');
    setWhatsNewOpen(true);
  }, []);

  const handleOpenProfileEdit = useCallback(() => {
    setProfileEditOpen(true);
  }, []);

  const pendingFollowUps = useMemo(() => {
    if (isAlertsSnoozedToday) return 0;
    const missedCount = alertTypePrefs.missedCalls
      ? unreturnedMissedCalls(calls, dismissedMissedIds).filter(
          (m) =>
            !mutedAlertSet.has(`missed:${getContactKey(m.number)}`) &&
            !readAlertSet.has(`missed:${m.id}`),
        ).length
      : 0;
    const scheduledCount = alertTypePrefs.scheduledCalls
      ? scheduledCalls.filter(
          (s) =>
            s.status === 'pending' &&
            !mutedAlertSet.has(`sched:${s.id}`) &&
            !readAlertSet.has(`sched:${s.id}:${s.scheduledFor}`),
        ).length
      : 0;
    const longGapCount =
      alertTypePrefs.longGapCalls !== false
        ? findLongGapReturnCalls(calls, {
            contacts,
            favorites: Array.from(favorites),
            minGapDays: alertTypePrefs.longGapDays ?? 30,
            maxAgeDays: 7,
          }).filter(
            (item) =>
              !dismissedMissedIds.has(`longgap:${item.id}`) &&
              !mutedAlertSet.has(`longgap:${item.contactKey}`) &&
              !readAlertSet.has(`longgap:${item.id}`),
          ).length
        : 0;
    const unansweredOutgoingCount =
      alertTypePrefs.unansweredOutgoingReminderEnabled !== false
        ? findUnansweredOutgoingCalls(calls, {
            dismissedIds: dismissedMissedIds,
            favorites,
            contacts,
            delayMinutes: alertTypePrefs.unansweredOutgoingReminderDelayMinutes ?? 10,
            maxAgeHours: 24,
            onlySavedContacts: Boolean(reminderPrefs.onlySavedContactsReminder),
            onlyDue: true,
          }).filter(
            (item) =>
              !mutedAlertSet.has(`outgoing:${item.contactKey}`) &&
              !readAlertSet.has(`outgoing:${item.latest.id}`),
          ).length
        : 0;
    return missedCount + scheduledCount + longGapCount + unansweredOutgoingCount;
  }, [
    isAlertsSnoozedToday,
    alertTypePrefs.missedCalls,
    alertTypePrefs.scheduledCalls,
    alertTypePrefs.longGapCalls,
    alertTypePrefs.longGapDays,
    alertTypePrefs.unansweredOutgoingReminderEnabled,
    alertTypePrefs.unansweredOutgoingReminderDelayMinutes,
    reminderPrefs.onlySavedContactsReminder,
    calls,
    contacts,
    favorites,
    scheduledCalls,
    dismissedMissedIds,
    mutedAlertSet,
    readAlertSet,
  ]);

  const detailCall = useMemo<CallRecord | null>(
    () => (detailId ? (calls.find((c) => c.id === detailId) ?? null) : null),
    [calls, detailId],
  );

  const handleCallBack = useCallback(
    (number: string) => {
      if (isHiddenCallerNumber(number)) {
        showNotice('Private or unknown numbers cannot be dialed back.', 'warning');
        return;
      }
      triggerHaptic('tap');
      void markNativeMissedCallReturned(number);
      window.location.href = `tel:${number}`;
      showNotice(`Dialing ${number}...`, false);
    },
    [showNotice],
  );

  const headerDates = useMemo(() => {
    const now = new Date();
    const isAmUi = uiLang === 'am';
    const ecLang = isAmUi ? 'amharic' : calendarPrefs.defaultLang;
    const ec = `${formatEthiopianShort(now, ecLang)} ${isAmUi || ecLang === 'amharic' ? 'ዓ.ም' : 'EC'}`;
    const gc = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    return {
      ec,
      gc: calendarPrefs.dateDisplay === 'both' ? gc : null,
    };
  }, [calendarPrefs.defaultLang, calendarPrefs.dateDisplay, uiLang]);

  if (authLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="min-h-screen bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex flex-col items-center justify-center px-6 ca-safe-pt ca-safe-pb"
      >
        <div className="ca-boot-enter flex flex-col items-center text-center">
          <div className="relative w-24 h-24 flex items-center justify-center mb-5">
            {/* Dual expanding call-signal ripples */}
            <span
              aria-hidden="true"
              className="ca-boot-ripple absolute inset-2 rounded-[26%] border border-[#FF6A00]/45 dark:border-[#FF6A00]/40 pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="ca-boot-ripple-delay absolute inset-2 rounded-[26%] border border-[#08246B]/25 dark:border-white/20 pointer-events-none"
            />
            {/* Smooth orbital arc ring */}
            <svg
              aria-hidden="true"
              viewBox="0 0 88 88"
              className="ca-boot-orbit absolute inset-0 w-full h-full pointer-events-none"
            >
              <circle
                cx="44"
                cy="44"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-[#DDE4EA] dark:text-white/10"
              />
              <circle
                cx="44"
                cy="44"
                r="40"
                fill="none"
                stroke="#FF6A00"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="68 184"
              />
            </svg>
            <BrandLogo size={54} className="relative z-10 shadow-md" />
          </div>

          <p className="text-base font-bold tracking-tight text-[#08246B] dark:text-white">
            Call Analyzer - ETH
          </p>
          <p className="mt-1 text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            Verifying your account session...
          </p>

          {/* Indeterminate progress sweep bar */}
          <div
            aria-hidden="true"
            className="mt-4 w-36 h-[3px] rounded-full bg-[#DDE4EA] dark:bg-white/10 overflow-hidden"
          >
            <div className="ca-boot-sweep h-full w-1/2 rounded-full bg-[#FF6A00]" />
          </div>

          {bootOfflineActionReady && (
            <button
              type="button"
              onClick={skipOfflineBootWait}
              className="mt-5 min-h-[38px] px-4 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
            >
              Open offline
            </button>
          )}
        </div>
        <OfflineIndicator
          isOfflineOverride={syncStatus === 'offline'}
          onRetry={() => void handleHardRefreshAll()}
          reconnecting={refreshPillPhase === 'refreshing'}
        />
      </div>
    );
  }

  if (authUser && needsEmailVerification) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex flex-col ca-safe-pt ca-safe-pb">
        <header className="px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandLogo size={34} />
            <span className="text-base font-bold tracking-tight text-[#08246B] dark:text-white leading-snug">
              Call Analyzer - ETH
            </span>
          </div>
          <DarkModeToggle isDark={isDark} mode={themePreference} onToggle={toggleTheme} compact />
        </header>

        <main className="flex-1 flex items-center justify-center px-4 pb-10">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 sm:p-7 space-y-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                <Mail size={22} />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg font-bold text-[#08246B] dark:text-white">
                  Verify your email
                </h1>
                <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all">
                  {authUser.email}
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              We sent a verification link to your inbox. Confirm your email address so your private call logs and contacts stay strictly protected under your verified account.
            </p>

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={checkingVerify}
                onClick={async () => {
                  setCheckingVerify(true);
                  try {
                    await checkEmailVerification();
                  } finally {
                    setCheckingVerify(false);
                  }
                }}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <RefreshCw size={16} className={checkingVerify ? 'animate-spin' : ''} />
                {checkingVerify ? 'Checking status...' : "I've verified — Continue"}
              </button>

              <button
                type="button"
                disabled={resendingVerify}
                onClick={async () => {
                  setResendingVerify(true);
                  try {
                    await resendVerificationEmail();
                  } finally {
                    setResendingVerify(false);
                  }
                }}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 text-xs font-semibold text-[#08246B] dark:text-white transition-colors"
              >
                {resendingVerify ? 'Sending...' : 'Resend verification email'}
              </button>

              <button
                type="button"
                onClick={() => void signOutAccount()}
                className="w-full min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                <LogOut size={14} />
                Use another login option
              </button>
            </div>
          </div>
        </main>

        <AnimatePresence>
          {notice && (
            <motion.div
              role="alert"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-[calc(100vw-2rem)]"
            >
              <div
                data-unslop-toast="true"
                className="inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-[var(--dark-elevated)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-xs font-medium text-[#08246B] dark:text-white shadow-md"
              >
                <span data-unslop-toast-dot="true" className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] shrink-0" />
                <span className="leading-snug break-words">{notice}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (!activeAccount && !isGuest) {
    return (
      <div className="min-h-dvh bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex flex-col ca-safe-pt ca-safe-pb">
        <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <BrandLogo size={30} />
            <span className="text-[14px] sm:text-base font-bold tracking-tight text-[#08246B] dark:text-white leading-tight whitespace-nowrap">
              Call Analyzer - ETH
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              aria-label={uiLang === 'am' ? 'የመተግበሪያ መመሪያ ክፈት' : 'Open app guide'}
              className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <HelpCircle size={14} className="text-[#FF6A00]" />
              <span>{uiLang === 'am' ? 'መመሪያ' : 'Guide'}</span>
            </button>
            <DarkModeToggle isDark={isDark} mode={themePreference} onToggle={toggleTheme} compact />
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center pb-[calc(1.25rem+max(env(safe-area-inset-bottom,0px),var(--safe-area-inset-bottom,0px)))] sm:pb-8">
          {designVersion === 'v1.0.5' ||
          designVersion === 'v1.0.6' ||
          designVersion === 'v1.0.7' ||
          designVersion === 'v1.1.0' ? (
            <Suspense fallback={<TabLoadingFallback />}>
              <LandingHeroV105
                onOpenGuide={() => setGuideOpen(true)}
                onDownloadAndroidApp={handleDownloadAndroidApp}
              />
            </Suspense>
          ) : (
            <LandingHero
              onOpenGuide={() => setGuideOpen(true)}
              onDownloadAndroidApp={handleDownloadAndroidApp}
            />
          )}
        </main>

        <div
          aria-hidden="true"
          className="md:hidden fixed bottom-0 inset-x-0 z-30 pointer-events-none ca-safe-pb bg-[#F5F7FA]/95 dark:bg-[var(--dark-canvas)]/95"
        />

        <Suspense fallback={null}>
          {guideOpen && <AppGuideModal open={guideOpen} onClose={handleCloseGuide} />}
          {updateNotice && (
            <UpdateNoticeModal
              update={updateNotice}
              onDismiss={handleDismissUpdate}
              onPauseUpdate={isAdmin ? handlePauseRequiredUpdate : undefined}
            />
          )}
        </Suspense>
        <OfflineIndicator
          isOfflineOverride={syncStatus === 'offline'}
          onRetry={() => void handleHardRefreshAll()}
          reconnecting={refreshPillPhase === 'refreshing'}
        />

        <AnimatePresence>
          {notice && (
            <motion.div
              role="alert"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-[calc(100vw-2rem)]"
            >
              <div
                data-unslop-toast="true"
                className="inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-[var(--dark-elevated)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-xs font-medium text-[#08246B] dark:text-white shadow-md"
              >
                <span data-unslop-toast-dot="true" className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] shrink-0" />
                <span className="leading-snug break-words">{notice}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (isLocked) {
    return (
      <AppLockOverlay
        onVerifyPin={unlockWithPin}
        onResetPin={clearAppPin}
        onSetNewPin={setAppPin}
        onVerifyAccountPassword={(pwd) => verifyIdentityForPinReset(pwd)}
        onVerifyGoogleAccount={() => verifyIdentityForPinReset()}
        onSendPasswordReset={sendPasswordReset}
        authEmail={activeAccount?.email ?? null}
        authProvider={authProvider}
        isTelegramSession={isTelegramSession}
        telegramUsername={telegramAccount?.username ?? null}
        telegramId={telegramAccount?.telegramId ?? null}
        onStartTelegramVerify={() => startTelegramLogin('login')}
        onPollTelegramVerify={pollTelegramLogin}
        lockUntil={pinLockoutUntil}
        pinEnabled={pinEnabled}
        biometricEnabled={biometricUnlockEnabled}
        onVerifyBiometric={unlockWithBiometric}
        onSignOut={() => void signOutAccount()}
      />
    );
  }

  return (
    <>
      {designVersion === 'v1.1.0' ? (
        <Suspense fallback={<TabLoadingFallback />}>
          <AppShellV110
            headerDates={headerDates}
            pendingFollowUps={pendingFollowUps}
            onSelectCall={handleSelectCall}
            onSelectContact={handleSelectContact}
            onCallBack={handleCallBack}
            onOpenReminders={handleOpenReminders}
            onOpenWishes={handleOpenWishes}
            onOpenGuide={handleOpenGuide}
            onOpenWhatsNew={handleOpenWhatsNew}
            onOpenAndroidSetup={() => setAndroidSetupOpen(true)}
            onCheckForUpdates={handleManualUpdateCheck}
          />
        </Suspense>
      ) : designVersion === 'v1.0.7' ? (
        <Suspense fallback={<TabLoadingFallback />}>
          <AppShellV107
            headerDates={headerDates}
            pendingFollowUps={pendingFollowUps}
            onSelectCall={handleSelectCall}
            onSelectContact={handleSelectContact}
            onCallBack={handleCallBack}
            onOpenReminders={handleOpenReminders}
            onOpenWishes={handleOpenWishes}
            onOpenGuide={handleOpenGuide}
            onOpenWhatsNew={handleOpenWhatsNew}
            onOpenAndroidSetup={() => setAndroidSetupOpen(true)}
            onCheckForUpdates={handleManualUpdateCheck}
          />
        </Suspense>
      ) : designVersion === 'v1.0.6' ? (
        <Suspense fallback={<TabLoadingFallback />}>
          <AppShellV106
            headerDates={headerDates}
            pendingFollowUps={pendingFollowUps}
            onSelectCall={handleSelectCall}
            onSelectContact={handleSelectContact}
            onCallBack={handleCallBack}
            onOpenReminders={handleOpenReminders}
            onOpenWishes={handleOpenWishes}
            onOpenGuide={handleOpenGuide}
            onOpenWhatsNew={handleOpenWhatsNew}
            onOpenAndroidSetup={() => setAndroidSetupOpen(true)}
            onCheckForUpdates={handleManualUpdateCheck}
          />
        </Suspense>
      ) : (
        <div className="min-h-screen bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside
        data-unslop-sidebar="true"
        className="hidden md:sticky md:top-0 md:flex md:h-screen md:w-56 lg:w-64 md:shrink-0 md:flex-col md:overflow-y-auto border-r border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] p-4 justify-between gap-4"
      >
        <div className="space-y-5">
          <div className="px-1 pt-1 space-y-1">
            <div className="flex items-center gap-2.5">
              <BrandLogo size={34} />
              <span className="text-base font-bold tracking-tight text-[#08246B] dark:text-white leading-tight">
                Call Analyzer - ETH
              </span>
            </div>
            {dateHeaderStyle !== 'hidden' && (
              <button
                type="button"
                onClick={() => handleSwitchTab('calendar')}
                className="pl-[44px] space-y-0.5 text-left hover:opacity-80 transition-opacity"
                title="Open Ethiopian Calendar"
              >
                <p className="text-[11px] font-mono font-semibold tabular-nums text-[#FF6A00] leading-tight">
                  {headerDates.ec}
                </p>
                {headerDates.gc && (
                  <p className="text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-tight">
                    {headerDates.gc}
                  </p>
                )}
              </button>
            )}
          </div>

          <nav className="space-y-1" aria-label="Primary navigation">
            {visibleTabs.map((tab) => {
              const Icon = tab.icon;
              const active = displayActiveTab === tab.key;
              const showNewBadge =
                tab.key === 'calls' && unseenNewCallIds.length > 0 && displayActiveTab !== 'calls';
              const showCareerUnreadBadge =
                tab.key === 'career' && unreadCareerCount > 0 && displayActiveTab !== 'career';
              const adminUnreadTotal = unreadAdminSupportCount + unreadCareerCount;
              const showAdminUnreadBadge =
                tab.key === 'admin' && adminUnreadTotal > 0 && displayActiveTab !== 'admin';
              return (
                <button
                  key={tab.key}
                  type="button"
                  data-unslop-nav-active={active ? 'true' : undefined}
                  onPointerDown={() => prefetchTabChunk(tab.key)}
                  onFocus={() => prefetchTabChunk(tab.key)}
                  onClick={() => handleSwitchTab(tab.key)}
                  className={`w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                      : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] hover:text-[#08246B] dark:hover:text-white'
                  }`}
                >
                  <Icon size={18} className="shrink-0" />
                  <span>{tab.label}</span>
                  {showNewBadge && (
                    <span className="ml-auto px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-bold uppercase tracking-wider leading-none shrink-0">
                      NEW
                    </span>
                  )}
                  {showCareerUnreadBadge && (
                    <span className="ml-auto px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-mono font-bold tabular-nums leading-none shrink-0">
                      {unreadCareerCount}
                    </span>
                  )}
                  {showAdminUnreadBadge && (
                    <span className="ml-auto px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-mono font-bold tabular-nums leading-none shrink-0">
                      {adminUnreadTotal}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div data-unslop-sidebar-footer="true" className="space-y-2">
          <DarkModeToggle
            isDark={isDark}
            mode={themePreference}
            onToggle={toggleTheme}
            onSelectAuto={() => setThemeMode('system')}
            label={
              themePreference === 'system'
                ? isDark
                  ? 'Auto · Dark'
                  : 'Auto · Bright'
                : isDark
                  ? 'Dark'
                  : 'Bright'
            }
          />

          {(pinEnabled || biometricUnlockEnabled) && (
            <button
              type="button"
              onClick={lockApp}
              aria-label="Lock screen"
              title="Lock screen"
              className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center gap-2 transition-colors"
            >
              <Lock size={14} className="text-[#FF6A00]" />
              Lock screen
            </button>
          )}

          <button
            type="button"
            onClick={handleOpenReminders}
            className="w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-between gap-2 whitespace-nowrap transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Bell size={16} className="text-[#FF6A00]" />
              Wishes & Alerts
            </span>
            {pendingFollowUps > 0 && (
              <span className="font-mono text-xs tabular-nums text-[#FF6A00]">
                {pendingFollowUps}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleOpenHelpSupport(hasUnreadAdminReply ? 'admin' : 'bot')}
            className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-between gap-2 whitespace-nowrap transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <FlaticonIcon name="fi-rr-chatbot-speech-bubble" className="text-[16px] text-[#FF6A00]" />
              Help Bot &amp; Support
            </span>
            {hasUnreadAdminReply && (
              <span className="w-2 h-2 rounded-full bg-[#FF6A00] shrink-0" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setGuideOpen(true)}
            className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-2.5 whitespace-nowrap transition-colors"
          >
            <HelpCircle size={15} className="text-[#FF6A00]" />
            App Guide &amp; About
          </button>

          {activeAccount ? (
            <button
              type="button"
              onClick={() => handleSwitchTab('settings')}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center gap-2.5 text-left hover:border-[#FF6A00] transition-colors"
            >
              {userPhotoUrl || activeAccount.photoURL ? (
                <img
                  src={userPhotoUrl || activeAccount.photoURL || ''}
                  alt={profileName || activeAccount.displayName || 'Account'}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="w-7 h-7 rounded-full object-cover shrink-0"
                />
              ) : (
                <span className="w-7 h-7 rounded-full bg-[#FF6A00] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {firstGraphemes(profileName || activeAccount.displayName || activeAccount.email || 'U', 1).toLocaleUpperCase()}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                  {profileName || activeAccount.displayName || activeAccount.email?.split('@')[0] || 'Account'}
                </p>
                <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-snug">
                  {isTelegramSession
                    ? telegramAccount?.username
                      ? `@${telegramAccount.username} · Telegram`
                      : 'Telegram · On-Device'
                    : activeAccount.email}
                </p>
              </div>
            </button>
          ) : (
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => openAuthPrompt('signin')}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
              >
                <LogIn size={15} />
                {uiLang === 'am' ? 'ግባ / መለያ ፍጠር' : 'Login / Create Account'}
              </button>
              <button
                type="button"
                onClick={exitGuestMode}
                className="w-full min-h-[36px] px-3 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
              >
                {uiLang === 'am' ? 'ከእንግዳ ሙከራ ውጣ' : 'Exit Guest Preview'}
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header
        data-unslop-mobile-header="true"
        className={`md:hidden sticky top-0 z-30 ca-safe-pt border-b border-[#DDE4EA] dark:border-[var(--dark-border)] ${
          isDark ? 'bg-[#111214]' : 'bg-white dark:bg-[var(--dark-surface)]'
        }`}
      >
        <div
          className={`min-h-[56px] px-3 sm:px-4 py-1.5 ${
            isAdmin && screenRecorder.isSupported
              ? 'flex items-center justify-between gap-1.5 min-[420px]:grid min-[420px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]'
              : 'flex items-center justify-between gap-1.5'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <BrandLogo size={32} />
            <div className="min-w-0">
              <span className="block text-[14px] font-bold tracking-tight text-[#08246B] dark:text-white leading-tight truncate">
                Call Analyzer - ETH
              </span>
              {dateHeaderStyle === 'header' && (
                <>
                  <span className="block text-[10.5px] font-mono font-semibold tabular-nums text-[#FF6A00] leading-tight break-words">
                    {headerDates.ec}
                  </span>
                  {headerDates.gc && (
                    <span className="block text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-tight break-words">
                      {headerDates.gc}
                    </span>
                  )}
                </>
              )}
            </div>
          </div>
          {isAdmin && screenRecorder.isSupported && (
            <div className="flex justify-center shrink-0">
              <RecordScreenButton
                compact
                isRecording={screenRecorder.isRecording}
                isStarting={screenRecorder.isStarting}
                elapsedSeconds={screenRecorder.elapsedSeconds}
                onStart={() => void screenRecorder.startRecording()}
                onStop={screenRecorder.stopRecording}
              />
            </div>
          )}
          <div className="flex items-center justify-end gap-0.5 shrink-0">
            {(pinEnabled || biometricUnlockEnabled) && (
              <button
                type="button"
                onClick={lockApp}
                aria-label="Lock screen"
                className="min-h-[44px] min-w-[38px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
              >
                <Lock size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={() => handleSwitchTab('settings')}
              aria-label={activeAccount ? 'Account settings' : 'Sign in or open settings'}
              className="min-h-[44px] min-w-[38px] flex items-center justify-center rounded-xl text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
            >
              {userPhotoUrl || activeAccount?.photoURL ? (
                <img
                  src={userPhotoUrl || activeAccount?.photoURL || ''}
                  alt={profileName || activeAccount?.displayName || 'Account'}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="w-6 h-6 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)]"
                />
              ) : activeAccount ? (
                <span className="w-6 h-6 rounded-full bg-[#FF6A00] text-white text-[11px] font-bold flex items-center justify-center">
                  {firstGraphemes(profileName || activeAccount.displayName || activeAccount.email || 'U', 1).toLocaleUpperCase()}
                </span>
              ) : (
                <LogIn size={17} className="text-[#4B5563] dark:text-[var(--dark-text-secondary)]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => handleOpenHelpSupport(hasUnreadAdminReply ? 'admin' : 'bot')}
              aria-label="Help Bot and Chat with Admin"
              className="relative min-h-[44px] min-w-[38px] flex items-center justify-center rounded-xl text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0"
            >
              <FlaticonIcon name="fi-rr-chatbot-speech-bubble" className="text-[18px]" />
              {hasUnreadAdminReply && (
                <span className="absolute top-2 right-1.5 w-2 h-2 rounded-full bg-[#FF6A00]" />
              )}
            </button>
            <button
              type="button"
              onClick={handleOpenReminders}
              aria-label={`Notifications, wishes, and follow-ups ${pendingFollowUps || ''}`}
              className="min-h-[44px] px-2 flex items-center justify-center gap-1 rounded-xl text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 shrink-0"
            >
              <Bell size={18} />
              {pendingFollowUps > 0 && (
                <span className="text-xs font-mono font-bold tabular-nums">
                  {pendingFollowUps}
                </span>
              )}
            </button>
          </div>
        </div>

        {dateHeaderStyle === 'sub-bar' && activeTab === 'calls' && (
          <button
            type="button"
            onClick={() => handleSwitchTab('calendar')}
            title="Open Ethiopian Calendar"
            className="w-full px-4 py-1.5 border-t border-[#EEF2F6] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]/70 flex items-center justify-between gap-2 text-left active:opacity-80 transition-opacity"
          >
            <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
              <Calendar size={13} className="text-[#FF6A00] shrink-0" />
              <span className="text-[11px] font-mono font-semibold tabular-nums text-[#FF6A00]">
                {headerDates.ec}
              </span>
              {headerDates.gc && (
                <>
                  <span className="text-[#CBD5E1] dark:text-[var(--dark-border)] text-[10px]">•</span>
                  <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {headerDates.gc}
                  </span>
                </>
              )}
            </span>
            <ChevronRight size={13} className="text-[#8A93A0] shrink-0" />
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 min-w-0 ca-main-pb md:pb-8 overflow-x-clip">
        {isAdmin && screenRecorder.isSupported && (
          <header className="hidden md:flex sticky top-0 z-20 w-full h-12 px-6 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white/95 dark:bg-[var(--dark-surface)]/95 backdrop-blur-sm items-center justify-center">
            <RecordScreenButton
              isRecording={screenRecorder.isRecording}
              isStarting={screenRecorder.isStarting}
              elapsedSeconds={screenRecorder.elapsedSeconds}
              onStart={() => void screenRecorder.startRecording()}
              onStop={screenRecorder.stopRecording}
            />
          </header>
        )}
        {pullDistance > 8 && (
          <div
            aria-hidden="true"
            style={{ height: `${Math.min(52, Math.round(pullDistance * 0.65))}px` }}
            className="flex items-center justify-center overflow-hidden transition-[height] duration-75"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-1 text-[11px] font-semibold text-[#08246B] dark:text-white shadow-sm">
              <RefreshCw
                size={12}
                className="text-[#FF6A00]"
                style={{ transform: `rotate(${Math.min(270, pullDistance * 3)}deg)` }}
              />
              <span>
                {pullDistance >= 64
                  ? uiLang === 'am'
                    ? 'ለማደስ ይልቀቁ'
                    : 'Release to refresh'
                  : uiLang === 'am'
                    ? 'ለማደስ ወደ ታች ይጎትቱ'
                    : 'Pull to refresh'}
              </span>
            </div>
          </div>
        )}
        <div
          ref={mainContentRef}
          className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7"
        >
          <BroadcastBanners />

            {activeTab === 'calls' && pendingMilestoneCelebration && (
              <aside className="mb-3 flex items-center gap-2 rounded-xl bg-orange-50 dark:bg-orange-500/10 px-2 text-[#833700] dark:text-orange-200">
                <button type="button" className="flex min-h-12 flex-1 items-center gap-2 min-w-0 px-1 text-left text-sm font-semibold"
                  onClick={() => {
                    setManualMilestone(pendingMilestoneCelebration);
                  markContactMilestoneCelebrated(pendingMilestoneCelebration.id);
                  }}>
                  <span className="truncate">{pendingCount > 1
                    ? uiLang === 'am' ? `${pendingCount} አዲስ ስኬቶች` : `${pendingCount} new milestones`
                    : pendingMilestoneCelebration.badgeTitle}</span>
                  <ChevronRight size={16} className="shrink-0" />
                </button>
                <button type="button" className="grid size-12 place-items-center" onClick={dismissAllPendingMilestones}
                  aria-label={uiLang === 'am' ? 'የስኬት መልዕክት ዝጋ' : 'Dismiss milestone notice'}><X size={16}/></button>
              </aside>
            )}

          {isGuest && (
            <div className="mb-4 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                  {uiLang === 'am'
                    ? 'የእንግዳ ሙከራ · ጊዜያዊ ማሳያ'
                    : 'Guest Preview · Temporary demo'}
                </p>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {uiLang === 'am'
                    ? 'ሲገቡ የሙከራ ጥሪዎች በራስ-ሰር ይጠፋሉ — ምንም የናሙና እውቂያ አይቀመጥም።'
                    : 'Demo calls clear automatically when you sign in — no sample contacts are ever saved.'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openAuthPrompt('signin')}
                  className="min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <LogIn size={13} />
                  {uiLang === 'am' ? 'ግባ' : 'Login'}
                </button>
                <button
                  type="button"
                  onClick={() => openAuthPrompt('signup')}
                  className="min-h-[38px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 whitespace-nowrap transition-colors"
                >
                  <UserPlus size={13} />
                  {uiLang === 'am' ? 'መለያ ፍጠር' : 'Create account'}
                </button>
              </div>
            </div>
          )}

          {visitedTabs.has('calls') && (
              <div className={activeTab === 'calls' ? 'block' : 'hidden'}>
              {dateHeaderStyle === 'calls-strip' && (
                <button
                  type="button"
                  onClick={() => handleSwitchTab('calendar')}
                  title="Open Ethiopian Calendar"
                  className="md:hidden mb-3 w-full px-3.5 py-2 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60 flex items-center justify-between gap-2 text-left transition-colors"
                >
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                    <Calendar size={14} className="text-[#FF6A00] shrink-0" />
                    <span className="text-xs font-mono font-semibold tabular-nums text-[#08246B] dark:text-white">
                      {headerDates.ec}
                    </span>
                    {headerDates.gc && (
                      <>
                        <span className="text-[#CBD5E1] dark:text-[var(--dark-border)] text-xs">·</span>
                        <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          {headerDates.gc}
                        </span>
                      </>
                    )}
                  </span>
                  <ChevronRight size={14} className="text-[#8A93A0] shrink-0" />
                </button>
              )}
              <CallsTab
                isActive={activeTab === 'calls'}
                onSelectCall={handleSelectCall}
                onSelectContact={handleSelectContact}
                onCallBack={handleCallBack}
                onOpenReminders={handleOpenReminders}
                onOpenAnalytics={handleOpenAnalytics}
              />
            </div>
          )}
            <ReportRangeProvider>
          {visitedTabs.has('analytics') && (
            <div className={activeTab === 'analytics' ? 'block ca-view-enter' : 'hidden'}>
              <Suspense fallback={<TabLoadingFallback />}>
                <AnalyticsTab
                  isActive={activeTab === 'analytics'}
                  onSelectContact={handleSelectContact}
                  onSelectCall={handleSelectCall}
                  onCallBack={handleCallBack}
                  launchRequest={analyticsLaunchRequest}
                />
              </Suspense>
            </div>
          )}
          {visitedTabs.has('usage') && (
            <div className={activeTab === 'usage' ? 'block ca-view-enter' : 'hidden'}>
              <Suspense fallback={<TabLoadingFallback />}>
                <UsageTab
                  isActive={activeTab === 'usage'}
                  onSelectCall={handleSelectCall}
                  onSelectContact={handleSelectContact}
                />
              </Suspense>
            </div>
          )}
            </ReportRangeProvider>
          {visitedTabs.has('calendar') && (
            <div className={activeTab === 'calendar' ? 'block ca-view-enter' : 'hidden'}>
              <Suspense fallback={<TabLoadingFallback />}>
                <EthiopianCalendarView
                  isActive={activeTab === 'calendar'}
                  onSelectContact={handleSelectContact}
                  onOpenWishes={handleOpenWishes}
                />
              </Suspense>
            </div>
          )}
          {!isAdmin && visitedTabs.has('career') && (
            <div className={activeTab === 'career' ? 'block ca-view-enter' : 'hidden'}>
              <Suspense fallback={<TabLoadingFallback />}>
                <CareerTab isActive={activeTab === 'career'} />
              </Suspense>
            </div>
          )}
          {visitedTabs.has('settings') && (
            <div className={activeTab === 'settings' ? 'block ca-view-enter' : 'hidden'}>
              <Suspense fallback={<TabLoadingFallback />}>
                <SettingsTab
                  isActive={activeTab === 'settings'}
                  onOpenReminders={handleOpenReminders}
                  onOpenGuide={handleOpenGuide}
                  onOpenWhatsNew={handleOpenWhatsNew}
                  onOpenHelpSupport={handleOpenHelpSupport}
                  onOpenAndroidSetup={() => setAndroidSetupOpen(true)}
                  onOpenProfileEdit={handleOpenProfileEdit}
                  onSelectContact={handleSelectContact}
                  onCheckForUpdates={handleManualUpdateCheck}
                  onDownloadAndroidApp={handleDownloadAndroidApp}
                  onHardRefresh={handleHardRefreshAll}
                  isHardRefreshing={refreshPillPhase === 'refreshing'}
                />
              </Suspense>
            </div>
          )}
          {isAdmin && visitedTabs.has('admin') && (
            <div className={activeTab === 'admin' ? 'block ca-view-enter' : 'hidden'}>
              <Suspense fallback={<TabLoadingFallback />}>
                <AdminTab isActive={activeTab === 'admin'} />
              </Suspense>
            </div>
          )}
        </div>
      </main>

      <MobileBottomNav
            visibleTabs={visibleTabs}
        activeTab={displayActiveTab}
        onSelectTab={handleSwitchTab}
        onPrefetchTab={prefetchTabChunk}
        style={bottomNavStyle}
        showLabels={bottomNavShowLabels}
        isDark={isDark}
        unseenNewCallsCount={unseenNewCallIds.length}
        unreadCareerCount={unreadCareerCount}
        unreadAdminSupportCount={unreadAdminSupportCount}
      />
        </div>
      )}

      {/* Modals */}
      <Suspense fallback={null}>
        {detailCall && (
          <CallDetailModal
            call={detailCall}
            initialCategory={detailMode}
            isFavorite={favorites.has(detailCall.number)}
            onToggleFavorite={() => toggleFavorite(detailCall.number)}
            onClose={() => { setDetailId(null); setDetailMode('details'); }}
            onSave={(patch, options) => {
              patchCall(detailCall.id, patch, options);
              showNotice('Saved.');
            }}
            onDelete={() => {
              removeCall(detailCall.id);
              setDetailId(null);
              showNotice('Call deleted.');
            }}
            onCallBack={() => handleCallBack(detailCall.number)}
            onOpenContact={handleSelectContact}
          />
        )}

        {manualMilestone && (
          <ContactMilestoneModal milestone={manualMilestone} onClose={() => setManualMilestone(null)} />
        )}

        {(remindersOpen || remindersWarmed) && (
          <RemindersModal
            open={remindersOpen}
            onClose={() => setRemindersOpen(false)}
            onCallBack={(number) => {
              setRemindersOpen(false);
              handleCallBack(number);
            }}
            onSelectContact={handleSelectContact}
            initialCategory={remindersInitialCategory}
          />
        )}

        <WishComposerModal />

        {guideOpen && <AppGuideModal open={guideOpen} onClose={handleCloseGuide} />}

        {whatsNewOpen && (
          <WhatsNewModal
            open={whatsNewOpen}
            onClose={handleCloseWhatsNew}
            onOpenGuide={handleOpenGuide}
          />
        )}

        {androidSetupOpen && (
          <AndroidPermissionsModal
            open={androidSetupOpen}
            onClose={() => setAndroidSetupOpen(false)}
            onCompleted={() => {
              try {
                localStorage.setItem(ANDROID_SETUP_SEEN_KEY, '1');
              } catch {
                // ignore storage errors
              }
              void syncPhoneCalls({ fullResync: false });
              void syncPhoneContacts();
            }}
          />
        )}

        {updateNotice && (
          <UpdateNoticeModal
            update={updateNotice}
            onDismiss={handleDismissUpdate}
            onPauseUpdate={isAdmin ? handlePauseRequiredUpdate : undefined}
          />
        )}

        {helpSupportOpen && (
          <HelpSupportModal
            open={helpSupportOpen}
            initialTab={helpSupportTab}
            onClose={() => setHelpSupportOpen(false)}
            onNavigate={handleHelpNavigate}
          />
        )}
      </Suspense>

      {selectedContactNumber && (
        <Suspense fallback={null}>
          <ContactDetailModal
            contactNumber={selectedContactNumber}
            onClose={() => setSelectedContactNumber(null)}
            onSelectCall={(call) => {
              setSelectedContactNumber(null);
              handleSelectCall(call);
            }}
            onCallBack={handleCallBack}
            onOpenContact={handleSelectContact}
            onShareMilestone={(m) => {
              setSelectedContactNumber(null);
              setManualMilestone(m);
            }}
          />
        </Suspense>
      )}

      <ProfileEditModal
        open={profileEditOpen}
        onClose={() => setProfileEditOpen(false)}
      />

      <ProfileSetupModal
        open={profileSetupOpen}
        onComplete={handleCompleteProfileSetup}
      />

      <BroadcastPopupModal />

      <NotificationPopToast
        item={popNotifications[0] ?? null}
        onDismiss={dismissPopNotification}
        onSecondaryAction={(item) => {
          dismissPopNotification(item.id);
          if (item.kind === 'schedule-reminder' && item.scheduledCallId) {
            snoozeScheduledCall(item.scheduledCallId, 15);
          }
        }}
        onAction={(item) => {
          dismissPopNotification(item.id);
          if (item.kind === 'inbox-user') {
            handleOpenHelpSupport('admin');
          } else if (item.kind === 'inbox-admin') {
            setPendingAdminChatThreadUid(item.threadUid ?? null);
            handleSwitchTab('admin');
          } else if (item.kind === 'career-message') {
            setDetailId(null);
            setSelectedContactNumber(null);
            setRemindersOpen(false);
            if (item.threadUid) {
              setPendingCareerChatPeer({ uid: item.threadUid, name: item.title });
            }
            handleSwitchTab(isAdmin ? 'admin' : 'career');
          } else if (item.kind === 'schedule-reminder') {
            if (item.scheduledCallId) {
              completeScheduledCall(item.scheduledCallId);
            }
            if (item.phoneNumber) {
              handleCallBack(item.phoneNumber);
            } else {
              setRemindersInitialCategory('action');
              setRemindersOpen(true);
            }
          } else if (item.kind === 'holiday') {
            setDetailId(null);
            setSelectedContactNumber(null);
            setRemindersInitialCategory('wishes');
            setRemindersOpen(true);
          } else if (item.kind === 'morning-summary') {
            setDetailId(null);
            setSelectedContactNumber(null);
            setRemindersOpen(false);
            setAnalyticsLaunchRequest({
              range: 'yesterday',
              highlight: true,
              nonce: Date.now(),
            });
            handleSwitchTab('analytics');
          }
        }}
      />

      <OfflineIndicator
        isOfflineOverride={syncStatus === 'offline'}
        onRetry={() => void handleHardRefreshAll()}
        reconnecting={refreshPillPhase === 'refreshing'}
      />

      {/* Tiny Unified Refresh Status Pill ("Refreshing..." -> "Refreshed!") */}
      <AnimatePresence>
        {refreshPillPhase !== 'idle' && (
          <motion.div
            key="global-refresh-status-pill"
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[calc(4rem+var(--ca-inset-top))] md:top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[var(--dark-elevated)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-1.5 text-[11px] font-semibold text-[#08246B] dark:text-white shadow-md">
              {refreshPillPhase === 'refreshing' ? (
                <>
                  <RefreshCw size={12} className="text-[#FF6A00] animate-spin shrink-0" />
                  <span>Refreshing...</span>
                </>
              ) : (
                <>
                  <Check size={12} className="text-[#10B981] shrink-0" />
                  <span>Refreshed!</span>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {authPromptMode !== 'closed' && (
          <motion.div
            key="auth-prompt-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.16 }}
            onClick={closeAuthPrompt}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 ca-safe-pt ca-safe-pb overflow-y-auto overscroll-contain"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[408px] my-auto flex justify-center"
            >
              <AuthForm
                allowGuest={false}
                initialMode={authPromptMode === 'signup' ? 'signup' : 'signin'}
                reason={authPromptReason}
                onClose={closeAuthPrompt}
                onOpenGuide={() => {
                  closeAuthPrompt();
                  setGuideOpen(true);
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <DiscardChangesModal prompt={discardPrompt} />

      {isAdmin && screenRecorder.isRecording && (
        <ScreenRecordingPill
          elapsedSeconds={screenRecorder.elapsedSeconds}
          onStop={screenRecorder.stopRecording}
        />
      )}

      {isAdmin && screenRecorder.policyBlocked && (
        <ScreenRecorderPolicyPrompt onClose={screenRecorder.clearPolicyBlocked} />
      )}

      <AnimatePresence>
        {notice && (
          <motion.div
            role="alert"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="fixed bottom-[calc(5.25rem+var(--ca-inset-bottom))] md:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-[calc(100vw-2rem)]"
          >
            <div
              data-unslop-toast="true"
              className="inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-[var(--dark-elevated)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-xs font-medium text-[#08246B] dark:text-white shadow-md"
            >
              <span data-unslop-toast-dot="true" className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] shrink-0" />
              <span className="leading-snug break-words">{notice}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CallsProvider>
        <AppShell />
        <VersionSwitcherBar />
      </CallsProvider>
    </ErrorBoundary>
  );
}
