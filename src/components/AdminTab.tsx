import { Suspense, lazy, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Bell,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Film,
  Gift,
  Layers,
  Lightbulb,
  ListFilter,
  Loader2,
  Megaphone,
  MessageSquare,
  PauseCircle,
  Pencil,
  PhoneMissed,
  PlayCircle,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  TrendingUp,
  Upload,
  UserCheck,
  UserX,
  Users,
  X,
} from 'lucide-react';
import {
  BroadcastBannerCard,
  BroadcastRibbonCard,
  BroadcastTickerCard,
} from '@/src/components/BroadcastOverlay';
import { CategoryPanel, CategoryTabs } from '@/src/components/CategoryTabs';
import { CollapsibleSection } from '@/src/components/CollapsibleSection';
import { CompactSegmentedPills } from '@/src/components/CompactSegmentedPills';
import { CustomSelect } from '@/src/components/CustomSelect';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';
import { SingleOpenAccordionGroup } from '@/src/components/SingleOpenAccordionGroup';
import { TelegramBotAdminCard } from '@/src/components/TelegramBotAdminCard';
import { UpdateNoticeModal } from '@/src/components/UpdateNoticeModal';
import { VercelBackendCard } from '@/src/components/VercelBackendCard';

const PromoVideoStudio = lazy(() =>
  import('@/src/components/PromoVideoStudio').then((m) => ({ default: m.PromoVideoStudio })),
);
const CareerTab = lazy(() =>
  import('@/src/components/CareerTab').then((m) => ({ default: m.CareerTab })),
);
import { AdminCallsHeaderLab } from '@/src/components/AdminCallsHeaderLab';
import { AdminCompactSettingsLab } from '@/src/components/AdminCompactSettingsLab';
import { AdminPopToastStyleLab } from '@/src/components/AdminPopToastStyleLab';
import {
  APP_TELEGRAM_HANDLE,
  APP_TELEGRAM_URL,
  APP_VERSION,
  APP_VERSION_CODE,
  APP_VERSION_NAME,
} from '@/src/lib/appInfo';
import {
  DEMO_RECORDING_SCENE_PLAN,
  buildDemoScenePlanClipboardText,
} from '@/src/lib/demoShowcase';
import type { NotificationCategory, NotificationMeta } from '@/src/lib/capacitor';
import { formatBytesSize } from '@/src/lib/apkDownloader';
import {
  deleteHostedApk,
  extractVersionHintFromApkName,
  listHostedApks,
  uploadAdminApkFile,
  type ApkUploadProgress,
  type HostedApkEntry,
} from '@/src/lib/apkUploader';
import { buildYesterdayCallSummary } from '@/src/lib/dailyDigest';
import { useOutsideCollapse } from '@/src/lib/useOutsideCollapse';
import { formatEthiopianShort } from '@/src/lib/ethiopianCalendar';
import { downloadTextFile } from '@/src/lib/export';
import { firstGraphemes, formatDateTime } from '@/src/lib/format';
import { toEatDateString } from '@/src/lib/gamification';
import { triggerHaptic } from '@/src/lib/haptics';
import {
  markThreadReadByAdmin,
  sendAdminSupportReply,
  setSupportThreadStatus,
  subscribeAdminSupportThreads,
  subscribeSupportMessages,
} from '@/src/lib/supportChat';
import {
  clearSessionPausedUpdate,
} from '@/src/lib/updateChecker';
import {
  setDesignVersion,
  useDesignVersion,
  type DesignVersion,
} from '@/src/preview/designVersion';
import { areActiveTabPropsEqual } from '@/src/lib/tabPerformance';
import { useNotice, useAuth, useSettings, useCallsData, useSync, useAlerts, useBroadcasts, useAdmin } from '@/src/store/callsSlices';
import type {
  BroadcastAudience,
  BroadcastDisplayMode,
  BroadcastKind,
  BroadcastMessage,
  DailyActiveRecord,
  RegisteredUserRecord,
  SupportMessage,
  SupportThread,
} from '@/src/types/call';

type AdminCategory =
  | 'stats'
  | 'users'
  | 'chat'
  | 'broadcasts'
  | 'career'
  | 'promo';
type Granularity = 'daily' | 'weekly' | 'monthly';
type UserPeriodFilter = 'all' | 'today' | '7d' | '30d';
type UserStatusFilter = 'all' | 'today' | '7d' | 'inactive';
type UserSortKey = 'newest' | 'active' | 'name';

type TimeBucket = {
  key: string;
  label: string;
  subLabel: string;
  newUsers: number;
  activeUsers: number;
};

const PREVIEW_VARIANTS: Array<{
  version: DesignVersion;
  label: string;
  tag: string;
  note: string;
}> = [
  {
    version: 'v1.0.3',
    label: 'Main v1.0.4',
    tag: 'Live Production',
    note: 'Default layout seen by all Android APK & web users',
  },
  {
    version: 'v1.0.5',
    label: 'Unslop v1.0.5',
    tag: 'Editorial UI',
    note: 'Warm palette, refined typography & calmer card rhythm',
  },
  {
    version: 'v1.0.6',
    label: 'Simple v1.0.6',
    tag: '5-Tab Modern',
    note: 'Streamlined Calls, People, Insights, Calendar & Settings',
  },
  {
    version: 'v1.0.7',
    label: 'Business v1.0.7',
    tag: 'CRM & Lead SLA',
    note: 'Work vs personal split, lead queue, callback SLA & deals',
  },
  {
    version: 'v1.1.0',
    label: 'Craft v1.1.0',
    tag: 'Emil Design Eng',
    note: 'Spring motion, tactile scale(0.97), smart dates, Vaul filter sheet & shortcuts',
  },
];

type BroadcastSamplePreset = {
  id: string;
  chipLabel: string;
  kind: BroadcastKind;
  displayMode: BroadcastDisplayMode;
  audience: BroadcastAudience;
  title: string;
  message: string;
  actionLabel: string;
  actionUrl: string;
};

const BROADCAST_SAMPLES: BroadcastSamplePreset[] = [
  {
    id: 'telegram-channel',
    chipLabel: 'Telegram Channel',
    kind: 'announcement',
    displayMode: 'banner',
    audience: 'all',
    title: 'Join Our Official Telegram Channel',
    message:
      'Follow @callanalyzer_eth on Telegram for new APK releases, carrier tariff tips, and instant feature updates.',
    actionLabel: 'Join Telegram',
    actionUrl: APP_TELEGRAM_URL,
  },
  {
    id: 'app-update-ticker',
    chipLabel: 'APK Update Ticker',
    kind: 'update',
    displayMode: 'ticker',
    audience: 'android',
    title: `Call Analyzer v${APP_VERSION_NAME} (B${APP_VERSION_CODE}) Update`,
    message:
      '1-tap Ride (8294) & Delivery calls, redesigned Usage Packages & SIM budgets, instant Bell with pre-filled WhatsApp/Telegram/SMS wishes, and Talent Hub are live — get the latest APK on Telegram.',
    actionLabel: 'Get APK on Telegram',
    actionUrl: APP_TELEGRAM_URL,
  },
  {
    id: 'security-tip',
    chipLabel: 'Quick Tip Strip',
    kind: 'tip',
    displayMode: 'ribbon',
    audience: 'all',
    title: 'Keep Call History Private',
    message:
      'Turn on Fingerprint or 4-digit PIN lock with 5-minute auto-lock in Settings → Security.',
    actionLabel: '',
    actionUrl: '',
  },
];

const ADMIN_QUICK_REPLIES = [
  'Thanks for reaching out! Looking into this right now.',
  'Please make sure you are on the latest APK version and try again.',
  'Glad that worked! Let me know if you need anything else.',
] as const;

const MS_DAY = 86_400_000;

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function eatDateOffsetFromToday(daysAgo: number, now: Date): string {
  return toEatDateString(now.getTime() - daysAgo * MS_DAY);
}

function formatRelativeAgo(ms: number, nowMs: number): string {
  const diff = Math.max(0, nowMs - ms);
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function formatActiveDuration(totalSeconds: number): string {
  const sec = Math.max(0, Math.round(totalSeconds));
  if (sec < 60) return `${sec}s`;
  const mins = Math.floor(sec / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
}

const ONLINE_WINDOW_MS = 3 * 60_000;

function countDistinctActiveUidsInRange(
  records: DailyActiveRecord[],
  startEatDate: string,
  endEatDateInclusive: string,
): number {
  const uids = new Set<string>();
  for (const rec of records) {
    if (rec.date >= startEatDate && rec.date <= endEatDateInclusive) {
      uids.add(rec.uid);
    }
  }
  return uids.size;
}

function buildBuckets(
  users: RegisteredUserRecord[],
  dailyActive: DailyActiveRecord[],
  granularity: Granularity,
  now: Date,
): TimeBucket[] {
  const buckets: TimeBucket[] = [];

  if (granularity === 'daily') {
    const todayStart = startOfDay(now);
    for (let i = 13; i >= 0; i -= 1) {
      const start = todayStart - i * MS_DAY;
      const end = start + MS_DAY;
      const d = new Date(start);
      const eatDate = eatDateOffsetFromToday(i, now);
      const newUsers = users.filter(
        (u) => u.registeredAtMs >= start && u.registeredAtMs < end,
      ).length;
      const activeUsers = countDistinctActiveUidsInRange(dailyActive, eatDate, eatDate);
      buckets.push({
        key: `d-${eatDate}`,
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        subLabel: formatEthiopianShort(d, 'english'),
        newUsers,
        activeUsers,
      });
    }
    return buckets;
  }

  if (granularity === 'weekly') {
    const todayStart = startOfDay(now);
    for (let i = 7; i >= 0; i -= 1) {
      const end = todayStart + MS_DAY - i * 7 * MS_DAY;
      const start = end - 7 * MS_DAY;
      const dStart = new Date(start);
      const dEnd = new Date(end - MS_DAY);
      const endEat = eatDateOffsetFromToday(i * 7, now);
      const startEat = eatDateOffsetFromToday(i * 7 + 6, now);
      const newUsers = users.filter(
        (u) => u.registeredAtMs >= start && u.registeredAtMs < end,
      ).length;
      const activeUsers = countDistinctActiveUidsInRange(dailyActive, startEat, endEat);
      buckets.push({
        key: `w-${startEat}`,
        label: dStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        subLabel: `to ${dEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
        newUsers,
        activeUsers,
      });
    }
    return buckets;
  }

  // monthly (last 6 months)
  for (let i = 5; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const start = d.getTime();
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime();
    const monthPrefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const newUsers = users.filter(
      (u) => u.registeredAtMs >= start && u.registeredAtMs < end,
    ).length;
    const monthUids = new Set<string>();
    for (const rec of dailyActive) {
      if (rec.date.startsWith(monthPrefix)) {
        monthUids.add(rec.uid);
      }
    }
    buckets.push({
      key: `m-${monthPrefix}`,
      label: d.toLocaleDateString('en-US', { month: 'short' }),
      subLabel: String(d.getFullYear()),
      newUsers,
      activeUsers: monthUids.size,
    });
  }
  return buckets;
}

function parseFirestoreReason(reason: unknown): string {
  const raw = reason instanceof Error ? reason.message : String(reason || '');
  try {
    const parsed = JSON.parse(raw) as { error?: string; path?: string; operationType?: string };
    if (parsed?.error) {
      const target = parsed.path ? ` (${parsed.operationType || 'read'} ${parsed.path})` : '';
      return `${parsed.error}${target}`;
    }
  } catch {
    // not JSON
  }
  return raw || 'Unknown error';
}

function safeCsvCell(value: string): string {
  const neutralized = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  if (/[",\n\r]/.test(neutralized)) {
    return `"${neutralized.replace(/"/g, '""')}"`;
  }
  return neutralized;
}

function broadcastKindMeta(kind: BroadcastKind) {
  switch (kind) {
    case 'update':
      return {
        label: 'App Update',
        icon: null,
        flaticon: 'fi-rr-rocket-lunch',
        tileClass: 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] border-[#FF6A00]/30',
        textClass: 'text-[#FF6A00]',
      };
    case 'tip':
      return {
        label: 'Tip',
        icon: Lightbulb,
        flaticon: null,
        tileClass: 'bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30',
        textClass: 'text-[#059669] dark:text-[#10B981]',
      };
    case 'urgent':
      return {
        label: 'Urgent',
        icon: AlertTriangle,
        flaticon: null,
        tileClass: 'bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/35',
        textClass: 'text-[#EF4444]',
      };
    default:
      return {
        label: 'Announcement',
        icon: Megaphone,
        flaticon: null,
        tileClass: 'bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] border-[#4FA3F7]/35',
        textClass: 'text-[#2563EB] dark:text-[#4FA3F7]',
      };
  }
}

type AdminTabProps = {
  isActive?: boolean;
};

/** The context fields AdminTab reads, memoized so its content re-renders only when one of them changes. */
function useAdminTabCallsCtx() {
  const { pushPopNotification, showNotice } = useNotice();
  const { isAdmin, profileName, isDemoRecordingAccount } = useAuth();
  const { tariffs, calendarPrefs } = useSettings();
  const { calls, loadDemoShowcaseData, clearDemoShowcaseData } = useCallsData();
  const { serverClockOffsetMs } = useSync();
  const {
    notificationPermission,
    requestAlertPermissions,
    deliverSystemNotification,
    sendTestAlertNotification,
  } = useAlerts();
  const {
    pendingAdminChatThreadUid,
    setPendingAdminChatThreadUid,
    unreadCareerCount,
    pendingCareerChatPeer,
  } = useBroadcasts();
  const {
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
  } = useAdmin();
  return useMemo(
    () => ({
      isAdmin,
      serverClockOffsetMs,
      profileName,
      calls,
      tariffs,
      notificationPermission,
      requestAlertPermissions,
      deliverSystemNotification,
      sendTestAlertNotification,
      pushPopNotification,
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
      calendarPrefs,
      pendingAdminChatThreadUid,
      setPendingAdminChatThreadUid,
      unreadCareerCount,
      pendingCareerChatPeer,
      isDemoRecordingAccount,
      loadDemoShowcaseData,
      clearDemoShowcaseData,
      showNotice,
    }),
    [
      isAdmin,
      serverClockOffsetMs,
      profileName,
      calls,
      tariffs,
      notificationPermission,
      requestAlertPermissions,
      deliverSystemNotification,
      sendTestAlertNotification,
      pushPopNotification,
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
      calendarPrefs,
      pendingAdminChatThreadUid,
      setPendingAdminChatThreadUid,
      unreadCareerCount,
      pendingCareerChatPeer,
      isDemoRecordingAccount,
      loadDemoShowcaseData,
      clearDemoShowcaseData,
      showNotice,
    ],
  );
}

type AdminTabContentProps = {
  isActive: boolean;
  callsCtx: ReturnType<typeof useAdminTabCallsCtx>;
};

export const AdminTab = memo(function AdminTab({ isActive = true }: AdminTabProps) {
  const callsCtx = useAdminTabCallsCtx();
  return <AdminTabContent isActive={isActive} callsCtx={callsCtx} />;
});

const AdminTabContent = memo(function AdminTabContent({
  isActive,
  callsCtx,
}: AdminTabContentProps) {
  const {
    isAdmin,
    serverClockOffsetMs,
    profileName,
    calls,
    tariffs,
    notificationPermission,
    requestAlertPermissions,
    deliverSystemNotification,
    sendTestAlertNotification,
    pushPopNotification,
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
    calendarPrefs,
    pendingAdminChatThreadUid,
    setPendingAdminChatThreadUid,
    unreadCareerCount,
    pendingCareerChatPeer,
    isDemoRecordingAccount,
    loadDemoShowcaseData,
    clearDemoShowcaseData,
    showNotice,
  } = callsCtx;

  const designVersion = useDesignVersion();

  const [activeCategory, setActiveCategory] = useState<AdminCategory>('stats');
  const [granularity, setGranularity] = useState<Granularity>('daily');
  const [logExpanded, setLogExpanded] = useState<boolean>(false);
  const [showAllDailyLogRows, setShowAllDailyLogRows] = useState<boolean>(false);
  const [openPromoSection, setOpenPromoSection] = useState<
    'calls_header_lab' | 'compact_settings_lab' | 'preview_lab' | 'toast_lab' | 'notif_lab' | null
  >(null);
  const [demoPlanExpanded, setDemoPlanExpanded] = useState<boolean>(false);
  const [testNotice, setTestNotice] = useState<import('@/src/types/call').AppUpdateNotice | null>(null);
  const [notifSendingKey, setNotifSendingKey] = useState<string | null>(null);

  const [users, setUsers] = useState<RegisteredUserRecord[]>([]);
  const [dailyActive, setDailyActive] = useState<DailyActiveRecord[]>([]);
  const [broadcasts, setBroadcasts] = useState<BroadcastMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [periodFilter, setPeriodFilter] = useState<UserPeriodFilter>('all');
  const [statusFilter, setStatusFilter] = useState<UserStatusFilter>('all');
  const [sortBy, setSortBy] = useState<UserSortKey>('active');

  // Support Chat Inbox state
  const [supportThreads, setSupportThreads] = useState<SupportThread[]>([]);
  const [selectedThreadUid, setSelectedThreadUid] = useState<string | null>(null);
  const [threadMessages, setThreadMessages] = useState<SupportMessage[]>([]);
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [chatFilter, setChatFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Broadcast composer & editor state
  const [bcEditingId, setBcEditingId] = useState<string | null>(null);
  const [bcEditingActive, setBcEditingActive] = useState<boolean>(true);
  const [bcTitle, setBcTitle] = useState('');
  const [bcMessage, setBcMessage] = useState('');
  const [bcKind, setBcKind] = useState<BroadcastKind>('update');
  const [bcDisplayMode, setBcDisplayMode] = useState<BroadcastDisplayMode>('banner');
  const [bcAudience, setBcAudience] = useState<BroadcastAudience>('all');
  const [bcActionLabel, setBcActionLabel] = useState('');
  const [bcActionUrl, setBcActionUrl] = useState('');
  const [bcSubmitting, setBcSubmitting] = useState(false);
  const [bcError, setBcError] = useState<string | null>(null);
  const [bcBusyId, setBcBusyId] = useState<string | null>(null);
  const [bcConfirmDeleteId, setBcConfirmDeleteId] = useState<string | null>(null);
  const bcComposerRef = useRef<HTMLFormElement>(null);

  // Latest App Release (Smart Update Checker) manager state
  const [relVersionName, setRelVersionName] = useState<string>(APP_VERSION);
  const [relVersionCode, setRelVersionCode] = useState<string>(String(APP_VERSION_CODE));
  const [relApkUrl, setRelApkUrl] = useState<string>('');
  const [relNotes, setRelNotes] = useState<string>('');
  const [relMandatory, setRelMandatory] = useState<boolean>(false);
  const [relPaused, setRelPaused] = useState<boolean>(false);
  const [relUpdatedAt, setRelUpdatedAt] = useState<number | null>(null);
  const [relUpdatedBy, setRelUpdatedBy] = useState<string | null>(null);
  const [relLoadedFromCloud, setRelLoadedFromCloud] = useState<boolean>(false);
  const [relSaving, setRelSaving] = useState<boolean>(false);
  const [relError, setRelError] = useState<string | null>(null);
  const [apkUploading, setApkUploading] = useState<boolean>(false);
  const [apkUploadProgress, setApkUploadProgress] = useState<ApkUploadProgress | null>(null);
  const [apkUploadFileName, setApkUploadFileName] = useState<string>('');
  const [hostedApks, setHostedApks] = useState<HostedApkEntry[]>([]);
  const apkUploadAbortRef = useRef<AbortController | null>(null);
  const [openBroadcastSection, setOpenBroadcastSection] = useState<
    'release' | 'composer' | 'list' | 'hosting' | null
  >(null);
  const broadcastGroupRef = useRef<HTMLDivElement>(null);

  useOutsideCollapse(
    broadcastGroupRef,
    activeCategory === 'broadcasts' && openBroadcastSection !== null,
    () => setOpenBroadcastSection(null),
  );

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setLoadError(null);
    try {
      const [usersRes, activeRes, broadcastsRes, releaseRes] = await Promise.allSettled([
        fetchRegisteredUsers(),
        fetchDailyActiveRecords(),
        fetchAllBroadcasts(),
        fetchLatestReleaseConfig(),
      ]);
      if (usersRes.status === 'fulfilled') {
        setUsers(usersRes.value);
      }
      if (activeRes.status === 'fulfilled') {
        setDailyActive(activeRes.value);
      }
      if (broadcastsRes.status === 'fulfilled') {
        setBroadcasts(broadcastsRes.value);
      }
      if (releaseRes.status === 'fulfilled' && releaseRes.value) {
        const cfg = releaseRes.value;
        setRelVersionName(cfg.versionName);
        setRelVersionCode(String(cfg.versionCode));
        setRelApkUrl(cfg.apkUrl);
        setRelNotes(cfg.notes ?? '');
        setRelMandatory(Boolean(cfg.mandatory));
        setRelPaused(Boolean(cfg.paused));
        setRelUpdatedAt(cfg.updatedAtMs ?? null);
        setRelUpdatedBy(cfg.updatedBy ?? null);
        setRelLoadedFromCloud(true);
      }
      if (
        usersRes.status === 'rejected' ||
        activeRes.status === 'rejected' ||
        broadcastsRes.status === 'rejected'
      ) {
        const parts: string[] = [];
        if (usersRes.status === 'rejected') {
          parts.push(`userRegistry: ${parseFirestoreReason(usersRes.reason)}`);
        }
        if (activeRes.status === 'rejected') {
          parts.push(`dailyActive: ${parseFirestoreReason(activeRes.reason)}`);
        }
        if (broadcastsRes.status === 'rejected') {
          parts.push(`broadcasts: ${parseFirestoreReason(broadcastsRes.reason)}`);
        }
        const msg = `Could not load full admin data (${parts.join('; ')}).`;
        setLoadError(msg);
        showNotice('Some admin data failed to load.');
      }
    } catch (err) {
      const msg = `Could not load admin analytics: ${parseFirestoreReason(err)}`;
      setLoadError(msg);
      showNotice('Could not load admin analytics right now.');
    } finally {
      setLoading(false);
    }
  }, [
    fetchAllBroadcasts,
    fetchDailyActiveRecords,
    fetchLatestReleaseConfig,
    fetchRegisteredUsers,
    isAdmin,
    showNotice,
  ]);

  const refreshHostedApks = useCallback(async () => {
    if (!isAdmin) return;
    const files = await listHostedApks();
    setHostedApks(files);
    if (files.length > 0) {
      setRelApkUrl((prev) => {
        const trimmed = prev.trim();
        if (!trimmed || /t\.me|telegram\.me/i.test(trimmed)) {
          return files[0].apkUrl;
        }
        return prev;
      });
    }
  }, [isAdmin]);

  useEffect(() => {
    if (openBroadcastSection === 'release' && isAdmin) {
      void refreshHostedApks();
    }
  }, [openBroadcastSection, isAdmin, refreshHostedApks]);

  const handleApkFileUpload = async (file: File) => {
    setRelError(null);
    apkUploadAbortRef.current?.abort();
    const abortCtrl = new AbortController();
    apkUploadAbortRef.current = abortCtrl;

    setApkUploading(true);
    setApkUploadFileName(file.name);
    setApkUploadProgress({
      phase: 'preparing',
      uploadedBytes: 0,
      totalBytes: file.size,
      percent: 0,
    });

    try {
      const hint = extractVersionHintFromApkName(file.name);
      const parsedCode = Number.parseInt(relVersionCode.trim(), 10);
      const nextCode =
        hint.versionCode && hint.versionCode > APP_VERSION_CODE
          ? hint.versionCode
          : Number.isInteger(parsedCode) && parsedCode > APP_VERSION_CODE
            ? parsedCode
            : APP_VERSION_CODE + 1;

      const uploaded = await uploadAdminApkFile(file, {
        versionName: hint.versionName || relVersionName.trim() || undefined,
        versionCode: nextCode,
        signal: abortCtrl.signal,
        onProgress: (prog) => setApkUploadProgress(prog),
      });

      setRelApkUrl(uploaded.apkUrl);
      if (hint.versionName) {
        setRelVersionName(hint.versionName);
      } else if (!relVersionName.trim()) {
        setRelVersionName(APP_VERSION_NAME);
      }
      setRelVersionCode(String(nextCode));
      triggerHaptic('success');
      showNotice(
        `Uploaded ${uploaded.fileName} (${formatBytesSize(uploaded.sizeBytes)}). Add a description and tap "Save Latest Release".`,
        'success',
      );
      await refreshHostedApks();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'APK upload failed.';
      setRelError(msg);
      showNotice(msg);
    } finally {
      setApkUploading(false);
      setApkUploadProgress(null);
      apkUploadAbortRef.current = null;
    }
  };

  const handleSaveLatestRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    setRelError(null);
    if (apkUploading) {
      setRelError('Please wait for the APK upload to finish before saving.');
      return;
    }
    const trimmedName = relVersionName.trim();
    const parsedCode = Number.parseInt(relVersionCode.trim(), 10);
    const trimmedUrl = relApkUrl.trim();
    if (!trimmedName) {
      setRelError('Version name is required (e.g. 1.0.10).');
      return;
    }
    if (!Number.isInteger(parsedCode) || parsedCode < 1 || parsedCode > 100000) {
      setRelError('Build code must be a whole number (e.g. 25).');
      return;
    }
    if (!/^https:\/\//i.test(trimmedUrl)) {
      setRelError('Please upload an APK file first before saving.');
      return;
    }
    if (trimmedUrl.length > 300) {
      setRelError('APK URL must be 300 characters or fewer.');
      return;
    }
    setRelSaving(true);
    try {
      const saved = await saveLatestReleaseConfig({
        versionName: trimmedName,
        versionCode: parsedCode,
        apkUrl: trimmedUrl,
        notes: relNotes.trim(),
        mandatory: relMandatory,
        paused: relPaused,
      });
      setRelVersionName(saved.versionName);
      setRelVersionCode(String(saved.versionCode));
      setRelApkUrl(saved.apkUrl);
      setRelNotes(saved.notes ?? '');
      setRelMandatory(Boolean(saved.mandatory));
      setRelPaused(Boolean(saved.paused));
      setRelUpdatedAt(saved.updatedAtMs);
      setRelUpdatedBy(saved.updatedBy);
      setRelLoadedFromCloud(true);
      if (!saved.paused) {
        clearSessionPausedUpdate();
      }
      triggerHaptic('success');
      showNotice(
        saved.paused
          ? `Latest release saved (Paused): v${saved.versionName} (Build ${saved.versionCode}).`
          : `Latest release saved: v${saved.versionName} (Build ${saved.versionCode}).`,
      );
    } catch (err) {
      setRelError(`Failed to save release config: ${parseFirestoreReason(err)}`);
    } finally {
      setRelSaving(false);
    }
  };

  const handleToggleReleasePaused = async () => {
    setRelError(null);
    const nextPaused = !relPaused;
    if (!relLoadedFromCloud || !/^https:\/\//i.test(relApkUrl.trim())) {
      setRelPaused(nextPaused);
      triggerHaptic('tap');
      showNotice(nextPaused ? 'Release marked as paused.' : 'Release resumed.');
      return;
    }
    const trimmedName = relVersionName.trim() || APP_VERSION_NAME;
    const parsedCode = Number.parseInt(relVersionCode.trim(), 10);
    const validCode = Number.isInteger(parsedCode) && parsedCode >= 1 && parsedCode <= 100000 ? parsedCode : APP_VERSION_CODE;
    setRelSaving(true);
    try {
      const saved = await saveLatestReleaseConfig({
        versionName: trimmedName,
        versionCode: validCode,
        apkUrl: relApkUrl.trim(),
        notes: relNotes.trim(),
        mandatory: relMandatory,
        paused: nextPaused,
      });
      setRelPaused(Boolean(saved.paused));
      setRelUpdatedAt(saved.updatedAtMs);
      setRelUpdatedBy(saved.updatedBy);
      if (!saved.paused) {
        clearSessionPausedUpdate();
      }
      triggerHaptic('success');
      showNotice(
        saved.paused
          ? 'Required Update prompt paused for all users.'
          : 'Update prompt resumed for older builds.',
      );
    } catch (err) {
      setRelError(`Failed to update pause status: ${parseFirestoreReason(err)}`);
    } finally {
      setRelSaving(false);
    }
  };

  useEffect(() => {
    void loadAdminData();
  }, [loadAdminData]);

  // Live subscription to registered users & dailyActive so Online Now & Active Today update in real time
  useEffect(() => {
    if (!isAdmin) return;
    const unsubUsers = subscribeRegisteredUsers(
      (nextUsers) => {
        setUsers(nextUsers);
        setLiveNowMs(Date.now());
      },
      (err) => {
        setLoadError(`Live user directory sync failed: ${parseFirestoreReason(err)}`);
      },
    );
    const unsubDaily = subscribeDailyActiveRecords(
      (nextDaily) => {
        setDailyActive(nextDaily);
        setLiveNowMs(Date.now());
      },
      () => {
        // Initial fetch handles explicit error banner if dailyActive cannot be read
      },
    );
    return () => {
      unsubUsers();
      unsubDaily();
    };
  }, [isAdmin, subscribeDailyActiveRecords, subscribeRegisteredUsers]);

  // Keep relative active timestamps ("just now", "4m ago", "Online now") fresh every 10s when active
  const [liveNowMs, setLiveNowMs] = useState<number>(() => Date.now());
  useEffect(() => {
    if (!isActive) return;
    setLiveNowMs(Date.now());
    const id = window.setInterval(() => {
      setLiveNowMs(Date.now());
    }, 10_000);
    return () => window.clearInterval(id);
  }, [isActive, users, dailyActive, supportThreads]);

  // Live subscription to user support chat threads for Admin
  useEffect(() => {
    if (!isAdmin) return;
    const unsub = subscribeAdminSupportThreads(
      (threads) => {
        setSupportThreads(threads);
      },
      () => {
        // Ignore transient offline error
      },
    );
    return () => unsub();
  }, [isAdmin]);

  // Open Inbox directly to a user thread when tapped from a pop notification
  useEffect(() => {
    if (!isAdmin || !pendingAdminChatThreadUid) return;
    setActiveCategory('chat');
    setSelectedThreadUid(pendingAdminChatThreadUid);
    setPendingAdminChatThreadUid(null);
  }, [isAdmin, pendingAdminChatThreadUid, setPendingAdminChatThreadUid]);

  // Open Admin -> Career directly when tapped from a Career message notification
  useEffect(() => {
    if (!isAdmin || !pendingCareerChatPeer) return;
    setActiveCategory('career');
  }, [isAdmin, pendingCareerChatPeer]);

  // Subscribe to messages for the currently open support thread
  useEffect(() => {
    if (!isAdmin || !selectedThreadUid) {
      setThreadMessages([]);
      return;
    }
    const unsub = subscribeSupportMessages(
      selectedThreadUid,
      { asAdmin: true },
      (msgs) => {
        setThreadMessages(msgs);
      },
    );
    return () => unsub();
  }, [isAdmin, selectedThreadUid]);

  const selectedThread = useMemo(
    () => supportThreads.find((t) => t.uid === selectedThreadUid) ?? null,
    [supportThreads, selectedThreadUid],
  );

  // Mark thread read by admin when opened with unread messages
  useEffect(() => {
    if (activeCategory === 'chat' && selectedThread && selectedThread.unreadByAdmin) {
      void markThreadReadByAdmin(selectedThread.uid);
    }
  }, [activeCategory, selectedThread]);

  useEffect(() => {
    if (activeCategory === 'chat' && selectedThreadUid) {
      chatScrollRef.current?.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [threadMessages, activeCategory, selectedThreadUid]);

  const unreadSupportCount = useMemo(
    () => supportThreads.filter((t) => t.unreadByAdmin).length,
    [supportThreads],
  );

  const activeBroadcastCount = useMemo(
    () => broadcasts.filter((b) => b.active).length,
    [broadcasts],
  );

  const adminCategories = useMemo(
    () => [
      {
        key: 'stats' as AdminCategory,
        label: 'Stats',
        description: 'Active clients, retention health, and daily growth trends',
        icon: BarChart3,
      },
      {
        key: 'users' as AdminCategory,
        label: 'Users',
        description: 'Organized account directory with join timeline, activity status, and CSV export',
        icon: Users,
        count: users.length || undefined,
      },
      {
        key: 'chat' as AdminCategory,
        label: 'Inbox',
        description: 'Reply to user questions, bug reports, and feedback in real time',
        icon: MessageSquare,
        count: unreadSupportCount > 0 ? unreadSupportCount : undefined,
      },
      {
        key: 'broadcasts' as AdminCategory,
        label: 'Broadcasts',
        description: 'Publish announcements, APK releases, and Telegram bot hosting',
        icon: Megaphone,
        count: activeBroadcastCount > 0 ? activeBroadcastCount : undefined,
      },
      {
        key: 'career' as AdminCategory,
        label: 'Career',
        description: 'Ethiopian Career Directory & Talent Hub — browse, publish, and message professionals',
        icon: Briefcase,
        count: unreadCareerCount > 0 ? unreadCareerCount : undefined,
      },
      {
        key: 'promo' as AdminCategory,
        label: 'Promo & Lab',
        description: 'Promo Video Studio, UI test previews, and notification tests',
        icon: Film,
      },
    ],
    [users.length, unreadSupportCount, activeBroadcastCount, unreadCareerCount],
  );

  const nowMs = liveNowMs + serverClockOffsetMs;
  const now = useMemo(() => new Date(nowMs), [nowMs]);
  const todayStart = useMemo(() => startOfDay(now), [now]);
  const yesterdayStart = todayStart - MS_DAY;
  const weekStart = useMemo(() => nowMs - 7 * MS_DAY, [nowMs]);
  const monthStart = useMemo(() => nowMs - 30 * MS_DAY, [nowMs]);

  const todayEat = useMemo(() => toEatDateString(nowMs), [nowMs]);
  const sevenDaysAgoEat = useMemo(() => eatDateOffsetFromToday(6, now), [now]);
  const thirtyDaysAgoEat = useMemo(() => eatDateOffsetFromToday(29, now), [now]);

  const latestDailyActiveByUid = useMemo(() => {
    const map = new Map<string, number>();
    for (const rec of dailyActive) {
      if (rec.openedAtMs > 0) {
        const prev = map.get(rec.uid) ?? 0;
        if (rec.openedAtMs > prev) map.set(rec.uid, rec.openedAtMs);
      }
    }
    return map;
  }, [dailyActive]);

  const effectiveUsers = useMemo(
    () =>
      users.map((u) => {
        const dailyMs = latestDailyActiveByUid.get(u.uid) ?? 0;
        return dailyMs > u.lastActiveAtMs ? { ...u, lastActiveAtMs: dailyMs } : u;
      }),
    [users, latestDailyActiveByUid],
  );

  const activeTodayUids = useMemo(() => {
    const s = new Set<string>();
    for (const rec of dailyActive) {
      if (rec.date === todayEat) s.add(rec.uid);
    }
    for (const u of effectiveUsers) {
      if (u.lastActiveAtMs >= todayStart || u.activeDateEat === todayEat) {
        s.add(u.uid);
      }
    }
    return s;
  }, [dailyActive, effectiveUsers, todayEat, todayStart]);

  const active7dUids = useMemo(() => {
    const s = new Set<string>();
    for (const rec of dailyActive) {
      if (rec.date >= sevenDaysAgoEat && rec.date <= todayEat) s.add(rec.uid);
    }
    for (const u of effectiveUsers) {
      if (u.lastActiveAtMs >= weekStart) {
        s.add(u.uid);
      }
    }
    return s;
  }, [dailyActive, effectiveUsers, sevenDaysAgoEat, todayEat, weekStart]);

  const active30dUids = useMemo(() => {
    const s = new Set<string>();
    for (const rec of dailyActive) {
      if (rec.date >= thirtyDaysAgoEat && rec.date <= todayEat) s.add(rec.uid);
    }
    for (const u of effectiveUsers) {
      if (u.lastActiveAtMs >= monthStart) {
        s.add(u.uid);
      }
    }
    return s;
  }, [dailyActive, effectiveUsers, monthStart, thirtyDaysAgoEat, todayEat]);

  const getUserActivityBucket = useCallback(
    (u: RegisteredUserRecord): 'today' | '7d' | 'inactive' => {
      if (activeTodayUids.has(u.uid) || u.lastActiveAtMs >= todayStart) return 'today';
      if (active7dUids.has(u.uid) || u.lastActiveAtMs >= weekStart) return '7d';
      return 'inactive';
    },
    [activeTodayUids, active7dUids, todayStart, weekStart],
  );

  const summary = useMemo(() => {
    const total = effectiveUsers.length;
    const newDaily = effectiveUsers.filter((u) => u.registeredAtMs >= todayStart).length;
    const newWeekly = effectiveUsers.filter((u) => u.registeredAtMs >= weekStart).length;
    const newMonthly = effectiveUsers.filter((u) => u.registeredAtMs >= monthStart).length;

    const activeToday = activeTodayUids.size;
    const active7d = active7dUids.size;
    const active30d = active30dUids.size;

    const stickinessPct =
      active30d > 0 ? Math.min(100, Math.round((activeToday / active30d) * 100)) : 0;
    const active7dRatePct =
      total > 0 ? Math.min(100, Math.round((active7d / total) * 100)) : 0;
    const dormant30d = effectiveUsers.filter(
      (u) => !active30dUids.has(u.uid) && u.lastActiveAtMs < monthStart,
    ).length;

    return {
      total,
      newDaily,
      activeToday,
      newWeekly,
      active7d,
      newMonthly,
      active30d,
      stickinessPct,
      active7dRatePct,
      dormant30d,
    };
  }, [
    effectiveUsers,
    todayStart,
    weekStart,
    monthStart,
    activeTodayUids,
    active7dUids,
    active30dUids,
  ]);

  const releaseAdoption = useMemo(() => {
    const target = (relVersionName.trim() || APP_VERSION_NAME).replace(/^v/i, '');
    let onLatestCount = 0;
    let olderCount = 0;
    let androidCount = 0;
    let webCount = 0;

    for (const u of effectiveUsers) {
      if (u.platform === 'android') androidCount += 1;
      else if (u.platform === 'web') webCount += 1;

      const ver = (u.appVersion ?? '').trim().replace(/^v/i, '');
      if (ver && ver === target) {
        onLatestCount += 1;
      } else {
        olderCount += 1;
      }
    }

    const total = effectiveUsers.length;
    const adoptionPct = total > 0 ? Math.round((onLatestCount / total) * 100) : 0;
    const totalDownloads = hostedApks.reduce((acc, f) => acc + (f.downloadCount ?? 0), 0);

    return {
      targetVersion: target,
      total,
      onLatestCount,
      olderCount,
      androidCount,
      webCount,
      adoptionPct,
      totalDownloads,
    };
  }, [effectiveUsers, hostedApks, relVersionName]);

  const statusCounts = useMemo(() => {
    let today = 0;
    let week = 0;
    let inactive = 0;
    for (const u of effectiveUsers) {
      const b = getUserActivityBucket(u);
      if (b === 'today') today += 1;
      else if (b === '7d') week += 1;
      else inactive += 1;
    }
    return { all: effectiveUsers.length, today, week, inactive };
  }, [effectiveUsers, getUserActivityBucket]);

  const onlineNowCount = useMemo(
    () => effectiveUsers.filter((u) => nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS).length,
    [effectiveUsers, nowMs],
  );

  const buckets = useMemo(
    () => buildBuckets(effectiveUsers, dailyActive, granularity, now),
    [effectiveUsers, dailyActive, granularity, now],
  );

  const maxBucketVal = useMemo(
    () => Math.max(1, ...buckets.map((b) => Math.max(b.newUsers, b.activeUsers))),
    [buckets],
  );

  const latestBucket = buckets[buckets.length - 1] ?? null;

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = effectiveUsers.filter((u) => {
      if (periodFilter === 'today' && u.registeredAtMs < todayStart) return false;
      if (periodFilter === '7d' && u.registeredAtMs < weekStart) return false;
      if (periodFilter === '30d' && u.registeredAtMs < monthStart) return false;
      if (statusFilter !== 'all' && getUserActivityBucket(u) !== statusFilter) return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'active') {
        const diff = b.lastActiveAtMs - a.lastActiveAtMs;
        if (diff !== 0) return diff;
        return b.registeredAtMs - a.registeredAtMs;
      }
      if (sortBy === 'name') {
        const nameA = (a.displayName || a.email).toLowerCase();
        const nameB = (b.displayName || b.email).toLowerCase();
        return nameA.localeCompare(nameB);
      }
      return b.registeredAtMs - a.registeredAtMs;
    });
  }, [
    effectiveUsers,
    searchQuery,
    periodFilter,
    statusFilter,
    sortBy,
    todayStart,
    weekStart,
    monthStart,
    getUserActivityBucket,
  ]);

  const groupedUsers = useMemo(() => {
    if (sortBy === 'name') {
      return [
        {
          key: 'flat',
          label: 'Sorted A–Z',
          items: filteredUsers,
        },
      ];
    }
    if (sortBy === 'active') {
      const groups: Array<{ key: string; label: string; items: RegisteredUserRecord[] }> = [
        { key: 'online', label: 'Online Now', items: [] },
        { key: 'active-today', label: 'Visited Earlier Today', items: [] },
        { key: 'active-yesterday', label: 'Visited Yesterday', items: [] },
        { key: 'active-week', label: 'Visited This Week (Last 7 Days)', items: [] },
        { key: 'active-month', label: 'Visited This Month (Last 30 Days)', items: [] },
        { key: 'active-earlier', label: 'Long Time Ago (30d+)', items: [] },
      ];
      for (const u of filteredUsers) {
        if (nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS) groups[0].items.push(u);
        else if (u.lastActiveAtMs >= todayStart) groups[1].items.push(u);
        else if (u.lastActiveAtMs >= yesterdayStart) groups[2].items.push(u);
        else if (u.lastActiveAtMs >= weekStart) groups[3].items.push(u);
        else if (u.lastActiveAtMs >= monthStart) groups[4].items.push(u);
        else groups[5].items.push(u);
      }
      return groups.filter((g) => g.items.length > 0);
    }
    const groups: Array<{ key: string; label: string; items: RegisteredUserRecord[] }> = [
      { key: 'today', label: 'Joined Today', items: [] },
      { key: 'yesterday', label: 'Joined Yesterday', items: [] },
      { key: 'week', label: 'This Week (Last 7 Days)', items: [] },
      { key: 'month', label: 'This Month (Last 30 Days)', items: [] },
      { key: 'earlier', label: 'Earlier', items: [] },
    ];
    for (const u of filteredUsers) {
      if (u.registeredAtMs >= todayStart) groups[0].items.push(u);
      else if (u.registeredAtMs >= yesterdayStart) groups[1].items.push(u);
      else if (u.registeredAtMs >= weekStart) groups[2].items.push(u);
      else if (u.registeredAtMs >= monthStart) groups[3].items.push(u);
      else groups[4].items.push(u);
    }
    return groups.filter((g) => g.items.length > 0);
  }, [filteredUsers, sortBy, nowMs, todayStart, yesterdayStart, weekStart, monthStart]);

  const filteredThreads = useMemo(() => {
    if (chatFilter === 'all') return supportThreads;
    return supportThreads.filter((t) => t.status === chatFilter);
  }, [supportThreads, chatFilter]);

  const handleExportUsersCsv = async () => {
    if (filteredUsers.length === 0) {
      showNotice('No users to export.');
      return;
    }
    triggerHaptic('tap');
    const headers = [
      'Name',
      'Email',
      'Provider',
      'Platform',
      'App Version',
      'Active Status',
      'Today Active Time',
      'Total Active Time',
      'Joined (ISO)',
      'Last Active (ISO)',
    ];
    const rows = filteredUsers.map((u) => {
      const status = getUserActivityBucket(u);
      const isOnline = nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS;
      const statusLabel = isOnline
        ? 'Online now'
        : status === 'inactive'
          ? `Inactive (${formatRelativeAgo(u.lastActiveAtMs, nowMs)})`
          : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}`;
      const todaySecs = u.activeDateEat === todayEat ? (u.todayActiveSeconds ?? 0) : 0;
      const totalSecs = u.totalActiveSeconds ?? 0;
      const platformLabel = u.platform === 'android' ? 'Android' : u.platform === 'web' ? 'Web' : '';
      const versionLabel = u.appVersion ? `v${u.appVersion}` : '';
      return [
        safeCsvCell(u.displayName.trim() || 'Registered User'),
        safeCsvCell(u.email),
        safeCsvCell(u.authProvider === 'google' ? 'Google' : 'Email'),
        safeCsvCell(platformLabel),
        safeCsvCell(versionLabel),
        safeCsvCell(statusLabel),
        safeCsvCell(todaySecs > 0 ? formatActiveDuration(todaySecs) : '0m'),
        safeCsvCell(totalSecs > 0 ? formatActiveDuration(totalSecs) : '0m'),
        safeCsvCell(new Date(u.registeredAtMs).toISOString()),
        safeCsvCell(new Date(u.lastActiveAtMs).toISOString()),
      ].join(',');
    });
    const csv = `\uFEFF${headers.join(',')}\n${rows.join('\n')}`;
    const filename = `call-analyzer-users-${todayEat}.csv`;
    try {
      await downloadTextFile(filename, csv, 'text/csv;charset=utf-8');
      showNotice(`Exported ${filteredUsers.length} user${filteredUsers.length === 1 ? '' : 's'} to CSV.`, 'success');
    } catch {
      showNotice('Could not export users CSV.');
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedThreadUid || !replyText.trim() || sendingReply) return;
    setSendingReply(true);
    try {
      await sendAdminSupportReply({
        threadUid: selectedThreadUid,
        text: replyText.trim(),
        adminName: profileName || 'Admin Support',
      });
      setReplyText('');
      triggerHaptic('success');
    } catch (err) {
      showNotice(`Reply failed: ${parseFirestoreReason(err)}`);
    } finally {
      setSendingReply(false);
    }
  };

  const handleToggleThreadStatus = async (thread: SupportThread) => {
    const nextStatus = thread.status === 'resolved' ? 'open' : 'resolved';
    try {
      await setSupportThreadStatus(thread.uid, nextStatus);
      showNotice(nextStatus === 'resolved' ? 'Marked thread as resolved.' : 'Reopened support thread.');
    } catch (err) {
      showNotice(`Failed to update status: ${parseFirestoreReason(err)}`);
    }
  };

  const applyBroadcastSample = (sample: BroadcastSamplePreset) => {
    triggerHaptic('tap');
    setBcKind(sample.kind);
    setBcDisplayMode(sample.displayMode);
    setBcAudience(sample.audience);
    setBcTitle(sample.title);
    setBcMessage(sample.message);
    setBcActionLabel(sample.actionLabel);
    setBcActionUrl(sample.actionUrl);
    setBcError(null);
  };

  const handleStartEditBroadcast = (item: BroadcastMessage) => {
    triggerHaptic('tap');
    setBcEditingId(item.id);
    setBcEditingActive(item.active);
    setBcKind(item.kind);
    setBcDisplayMode(item.displayMode);
    setBcAudience(item.audience);
    setBcTitle(item.title);
    setBcMessage(item.message);
    setBcActionLabel(item.actionLabel ?? '');
    setBcActionUrl(item.actionUrl ?? '');
    setBcError(null);
    setBcConfirmDeleteId(null);
    setOpenBroadcastSection('composer');
    window.setTimeout(() => {
      bcComposerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 120);
  };

  const handleCancelEditBroadcast = () => {
    triggerHaptic('tap');
    setBcEditingId(null);
    setBcEditingActive(true);
    setBcTitle('');
    setBcMessage('');
    setBcActionLabel('');
    setBcActionUrl('');
    setBcError(null);
  };

  const handlePublishBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    setBcError(null);
    const title = bcTitle.trim();
    const message = bcMessage.trim();
    const actionLabel = bcActionLabel.trim();
    const actionUrl = bcActionUrl.trim();

    if (title.length < 2) {
      setBcError('Title must be at least 2 characters.');
      return;
    }
    if (message.length < 4) {
      setBcError('Message must be at least 4 characters.');
      return;
    }
    if (actionUrl && !/^https:\/\/\S+$/i.test(actionUrl)) {
      setBcError('Optional link must start with https://');
      return;
    }

    setBcSubmitting(true);
    try {
      if (bcEditingId) {
        await updateBroadcast(bcEditingId, {
          title,
          message,
          kind: bcKind,
          displayMode: bcDisplayMode,
          audience: bcAudience,
          actionLabel: actionLabel || null,
          actionUrl: actionUrl || null,
          active: bcEditingActive,
        });
        const updatedAtMs = Date.now();
        setBroadcasts((prev) =>
          prev.map((b) =>
            b.id === bcEditingId
              ? {
                  ...b,
                  title,
                  message,
                  kind: bcKind,
                  displayMode: bcDisplayMode,
                  audience: bcAudience,
                  actionLabel: actionLabel || null,
                  actionUrl: actionUrl || null,
                  active: bcEditingActive,
                  updatedAtMs,
                }
              : b,
          ),
        );
        setBcEditingId(null);
        setBcEditingActive(true);
        setBcTitle('');
        setBcMessage('');
        setBcActionLabel('');
        setBcActionUrl('');
        triggerHaptic('success');
        showNotice('Broadcast updated.', 'success');
      } else {
        const created = await createBroadcast({
          title,
          message,
          kind: bcKind,
          displayMode: bcDisplayMode,
          audience: bcAudience,
          actionLabel: actionLabel || null,
          actionUrl: actionUrl || null,
          active: true,
        });
        setBroadcasts((prev) => [created, ...prev]);
        setBcTitle('');
        setBcMessage('');
        setBcActionLabel('');
        setBcActionUrl('');
        triggerHaptic('success');
        showNotice('Broadcast published to users.', 'success');
      }
    } catch (err) {
      setBcError(parseFirestoreReason(err));
    } finally {
      setBcSubmitting(false);
    }
  };

  const handleToggleBroadcast = async (item: BroadcastMessage) => {
    setBcBusyId(item.id);
    try {
      const nextActive = !item.active;
      await toggleBroadcastActive(item.id, nextActive);
      setBroadcasts((prev) =>
        prev.map((b) =>
          b.id === item.id ? { ...b, active: nextActive, updatedAtMs: Date.now() } : b,
        ),
      );
      if (bcEditingId === item.id) {
        setBcEditingActive(nextActive);
      }
      showNotice(nextActive ? 'Broadcast activated.' : 'Broadcast paused.');
    } catch (err) {
      showNotice(`Failed to update broadcast: ${parseFirestoreReason(err)}`);
    } finally {
      setBcBusyId(null);
    }
  };

  const handleDeleteBroadcast = async (id: string) => {
    setBcBusyId(id);
    try {
      await deleteBroadcast(id);
      setBroadcasts((prev) => prev.filter((b) => b.id !== id));
      setBcConfirmDeleteId(null);
      if (bcEditingId === id) {
        handleCancelEditBroadcast();
      }
      showNotice('Broadcast deleted.');
    } catch (err) {
      showNotice(`Failed to delete broadcast: ${parseFirestoreReason(err)}`);
    } finally {
      setBcBusyId(null);
    }
  };

  const activeMeta =
    adminCategories.find((cat) => cat.key === activeCategory) ?? adminCategories[0];

  if (!isAdmin) {
    return (
      <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 text-center text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
        Admin access required.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-bold text-[#08246B] dark:text-white">
              Admin Insights
            </h1>
            <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              {activeMeta.description}
            </p>
          </div>
          {activeCategory !== 'career' &&
            activeCategory !== 'promo' &&
            activeCategory !== 'chat' && (
            <button
              type="button"
              disabled={loading}
              onClick={() => void loadAdminData()}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
          )}
        </div>

        <CategoryTabs
          items={adminCategories}
          activeKey={activeCategory}
          onChange={setActiveCategory}
          showIcons
          ariaLabel="Admin categories"
        />
      </div>

      {activeCategory !== 'career' &&
        activeCategory !== 'promo' &&
        loadError && (
        <div className="rounded-2xl bg-[#FEF2F2] dark:bg-[#EF4444]/10 border border-[#EF4444]/35 px-4 py-3 flex items-center justify-between gap-2 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
          <span className="break-words">{loadError}</span>
          <button
            type="button"
            disabled={loading}
            onClick={() => void loadAdminData()}
            className="min-h-[32px] px-3 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-50 text-white font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      <CategoryPanel activeKey={activeCategory} label={activeMeta.label}>
        {activeCategory === 'stats' && (
          <>
            {/* Summary KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1">
                <div className="flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>Registered Users</span>
                  <Users size={15} className="text-[#FF6A00]" />
                </div>
                <p className="text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white">
                  {summary.total}
                </p>
                <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Total in registry
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1">
                <div className="flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>Active Today</span>
                  <Activity size={15} className="text-[#10B981]" />
                </div>
                <p className="text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white">
                  {summary.activeToday}
                </p>
                {onlineNowCount > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      setActiveCategory('users');
                    }}
                    className="text-[11px] font-mono tabular-nums font-semibold text-[#059669] dark:text-[#6EE7B7] hover:underline inline-flex items-center gap-1.5 text-left"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse shrink-0" />
                    <span>
                      {onlineNowCount} online now · +{summary.newDaily} new
                    </span>
                  </button>
                ) : (
                  <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    +{summary.newDaily} new today
                  </p>
                )}
              </div>

              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1">
                <div className="flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>Active (Last 7d)</span>
                  <CalendarDays size={15} className="text-[#4FA3F7]" />
                </div>
                <p className="text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white">
                  {summary.active7d}
                </p>
                <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  +{summary.newWeekly} new in 7d
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1">
                <div className="flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>Active (Last 30d)</span>
                  <UserCheck size={15} className="text-[#FF6A00]" />
                </div>
                <p className="text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white">
                  {summary.active30d}
                </p>
                <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  +{summary.newMonthly} new in 30d
                </p>
              </div>
            </div>

            {/* Retention & Health Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Stickiness (DAU / MAU)
                  </p>
                  <p className="text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white">
                    {summary.stickinessPct}%
                  </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0">
                  <TrendingUp size={17} />
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    7-Day Active Rate
                  </p>
                  <p className="text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white">
                    {summary.active7dRatePct}%
                  </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#4FA3F7] flex items-center justify-center shrink-0">
                  <Activity size={17} />
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Dormant (30d+ inactive)
                  </p>
                  <p className="text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white">
                    {summary.dormant30d}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center shrink-0">
                  <UserX size={17} />
                </div>
              </div>
            </div>

            {/* Granularity Chart */}
            <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
                    Active Clients &amp; Signups Trend
                  </h2>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {granularity === 'daily'
                      ? 'Last 14 EAT days (unique active clients & new signups)'
                      : granularity === 'weekly'
                        ? 'Last 8 weeks (unique active clients & new signups)'
                        : 'Last 6 months (unique active clients & new signups)'}
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Stats timeframe"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"
                >
                  {(
                    [
                      { key: 'daily', label: 'Daily' },
                      { key: 'weekly', label: 'Weekly' },
                      { key: 'monthly', label: 'Monthly' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      role="tab"
                      aria-selected={granularity === opt.key}
                      onClick={() => setGranularity(opt.key)}
                      className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        granularity === opt.key
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#FF6A00]" />
                  New signups
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#4FA3F7]" />
                  Active clients
                </span>
              </div>

              <div className="overflow-x-auto pb-1">
                <div
                  className="grid gap-2 items-end h-44 min-w-[440px]"
                  style={{
                    gridTemplateColumns: `repeat(${buckets.length}, minmax(0, 1fr))`,
                  }}
                >
                  {buckets.map((b) => {
                    const newH = Math.round((b.newUsers / maxBucketVal) * 100);
                    const actH = Math.round((b.activeUsers / maxBucketVal) * 100);
                    return (
                      <div
                        key={b.key}
                        className="flex flex-col items-center gap-1.5 h-full justify-end"
                      >
                        <div className="w-full flex items-end justify-center gap-1 h-32">
                          <div
                            title={`${b.label}: ${b.newUsers} new signups`}
                            className="w-2.5 rounded-t bg-[#FF6A00] transition-[height]"
                            style={{
                              height: `${b.newUsers > 0 ? Math.max(8, newH) : 3}%`,
                              opacity: b.newUsers > 0 ? 1 : 0.25,
                            }}
                          />
                          <div
                            title={`${b.label}: ${b.activeUsers} active clients`}
                            className="w-2.5 rounded-t bg-[#4FA3F7] transition-[height]"
                            style={{
                              height: `${b.activeUsers > 0 ? Math.max(8, actH) : 3}%`,
                              opacity: b.activeUsers > 0 ? 1 : 0.25,
                            }}
                          />
                        </div>
                        <div className="text-center leading-tight">
                          <span className="block text-[10px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap">
                            {b.label}
                          </span>
                          <span className="block text-[9px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap">
                            +{b.newUsers}/{b.activeUsers}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Accordion: Daily / Weekly / Monthly Log (collapsed by default to reduce clutter) */}
            <CollapsibleSection
              title={
                granularity === 'daily'
                  ? 'Daily Log'
                  : granularity === 'weekly'
                    ? 'Weekly Log'
                    : 'Monthly Log'
              }
              summary={
                latestBucket
                  ? `${latestBucket.label}: +${latestBucket.newUsers} new · ${latestBucket.activeUsers} active · ${buckets.length} periods`
                  : `${buckets.length} periods`
              }
              icon={CalendarDays}
              open={logExpanded}
              onToggle={() => setLogExpanded((v) => !v)}
              rightHint={logExpanded ? 'Collapse' : 'Expand'}
              contentClassName="px-4 sm:px-5 pb-3"
            >
              {(() => {
                const orderedBuckets = [...buckets].reverse();
                const canTrimDaily = granularity === 'daily' && orderedBuckets.length > 7;
                const displayedBuckets =
                  canTrimDaily && !showAllDailyLogRows
                    ? orderedBuckets.slice(0, 7)
                    : orderedBuckets;
                return (
                  <>
                    <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
                      {displayedBuckets.map((b) => (
                        <div
                          key={b.key}
                          className="py-2.5 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <span className="font-semibold text-[#08246B] dark:text-white">
                              {b.label}
                            </span>
                            <span className="ml-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              {b.subLabel}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 font-mono tabular-nums shrink-0">
                            <span className="text-[#FF6A00] font-semibold">
                              +{b.newUsers} new
                            </span>
                            <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              {b.activeUsers} active
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    {canTrimDaily && (
                      <div className="pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex justify-center">
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            setShowAllDailyLogRows((v) => !v);
                          }}
                          className="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 transition-colors"
                        >
                          {showAllDailyLogRows
                            ? 'Show latest 7 days'
                            : `Show all ${orderedBuckets.length} days`}
                        </button>
                      </div>
                    )}
                  </>
                );
              })()}
            </CollapsibleSection>
          </>
        )}

        {activeCategory === 'users' && (
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-4">
            {/* Header Row with Clean Non-Clipping Export Button */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EEF2F6] dark:border-[var(--dark-border)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                  <Users size={17} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-[#08246B] dark:text-white leading-snug">
                    Registered Directory
                  </h2>
                  <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Showing {filteredUsers.length} of {users.length} account{users.length === 1 ? '' : 's'}
                    {onlineNowCount > 0 && (
                      <span className="text-[#059669] dark:text-[#6EE7B7] font-semibold">
                        {' '}· {onlineNowCount} visiting now
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={filteredUsers.length === 0}
                onClick={() => void handleExportUsersCsv()}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-40 text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <Download size={14} className="text-[#FF6A00]" />
                <span>Export CSV</span>
              </button>
            </div>

            {/* Search & Responsive Controls (Never Clips on Mobile) */}
            <div className="space-y-2.5">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563] dark:text-[var(--dark-text-secondary)] pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  aria-label="Search registered users by name or email"
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search registered name or email..."
                  className="w-full min-h-[42px] pl-9 pr-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                <CustomSelect
                  value={periodFilter}
                  onChange={(v) => setPeriodFilter(v as UserPeriodFilter)}
                  ariaLabel="Filter users by registration date"
                  className="w-full sm:w-auto"
                  options={[
                    { value: 'all', label: 'All time' },
                    { value: 'today', label: 'Joined today' },
                    { value: '7d', label: 'Last 7 days' },
                    { value: '30d', label: 'Last 30 days' },
                  ]}
                />
                <CustomSelect
                  value={sortBy}
                  onChange={(v) => setSortBy(v as UserSortKey)}
                  ariaLabel="Sort registered users"
                  className="w-full sm:w-auto"
                  options={[
                    { value: 'active', label: 'Last visit activity' },
                    { value: 'newest', label: 'Newest joined' },
                    { value: 'name', label: 'Name A–Z' },
                  ]}
                />
              </div>

              {/* Activity Status Filter Chips */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { key: 'all', label: 'All', count: statusCounts.all },
                    { key: 'today', label: 'Active Today', count: statusCounts.today },
                    { key: '7d', label: 'This Week', count: statusCounts.week },
                    { key: 'inactive', label: 'Inactive', count: statusCounts.inactive },
                  ] as const
                ).map((chip) => {
                  const selected = statusFilter === chip.key;
                  return (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        setStatusFilter(chip.key);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 border transition-colors ${
                        selected
                          ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                          : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]/60'
                      }`}
                    >
                      <span>{chip.label}</span>
                      <span
                        className={`font-mono tabular-nums text-[10px] ${
                          selected ? 'text-white/90' : 'text-[#8A93A0]'
                        }`}
                      >
                        {chip.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {loading && users.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Loading registered accounts...
              </p>
            ) : filteredUsers.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                No registered users match this filter yet.
              </p>
            ) : (
              <div className="space-y-4">
                {groupedUsers.map((group) => (
                  <div key={group.key} className="space-y-2">
                    <div className="flex items-center justify-between gap-2 px-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {group.label}
                      </span>
                      <span className="text-[11px] font-mono tabular-nums font-semibold text-[#FF6A00]">
                        {group.items.length}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {group.items.map((u) => {
                        const regDate = new Date(u.registeredAtMs);
                        const ecShort = formatEthiopianShort(regDate, calendarPrefs.defaultLang);
                        const gcShort = regDate.toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        });
                        const display = u.displayName.trim() || 'Registered User';
                        const status = getUserActivityBucket(u);
                        const isOnlineNow = nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS;
                        const todaySecs = u.activeDateEat === todayEat ? (u.todayActiveSeconds ?? 0) : 0;
                        const totalSecs = u.totalActiveSeconds ?? 0;
                        const statusTextClass =
                          isOnlineNow || status === 'today'
                            ? 'text-[#059669] dark:text-[#6EE7B7]'
                            : status === '7d'
                              ? 'text-[#2563EB] dark:text-[#93C5FD]'
                              : 'text-[#6B7280] dark:text-[var(--dark-text-secondary)]';
                        const statusLabel = isOnlineNow
                          ? todaySecs >= 60
                            ? `Online now · ${formatActiveDuration(todaySecs)}`
                            : 'Online now'
                          : status === 'inactive'
                            ? `Inactive · ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}`
                            : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}`;
                        const providerLabel = u.authProvider
                          ? u.authProvider === 'google'
                            ? 'Google'
                            : 'Email'
                          : null;
                        const platformClientMeta = [
                          providerLabel,
                          u.platform === 'android' ? 'Android' : u.platform === 'web' ? 'Web' : null,
                          u.appVersion ? `v${u.appVersion}` : null,
                        ]
                          .filter(Boolean)
                          .join(' · ');
                        const durationSummary =
                          todaySecs > 0 && totalSecs > todaySecs
                            ? `${formatActiveDuration(todaySecs)} today · ${formatActiveDuration(totalSecs)} total`
                            : todaySecs > 0
                              ? `${formatActiveDuration(todaySecs)} today`
                              : totalSecs > 0
                                ? `${formatActiveDuration(totalSecs)} total`
                                : null;

                        return (
                          <div
                            key={u.uid}
                            className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] p-3 space-y-2"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="flex items-center gap-2.5 min-w-0">
                                {u.photoURL ? (
                                  <img
                                    src={u.photoURL}
                                    alt={display}
                                    referrerPolicy="no-referrer"
                                    className="w-9 h-9 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0"
                                  />
                                ) : (
                                  <span className="w-9 h-9 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-bold flex items-center justify-center shrink-0">
                                    {firstGraphemes(display || u.email || 'U', 1).toLocaleUpperCase()}
                                  </span>
                                )}
                                <div className="min-w-0">
                                  <p className="text-xs sm:text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                                    {display}
                                  </p>
                                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-snug">
                                    {u.email}
                                  </p>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5 text-[11px] font-semibold">
                                {platformClientMeta && (
                                  <>
                                    <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-medium">
                                      {platformClientMeta}
                                    </span>
                                    <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#4B5563]">
                                      ·
                                    </span>
                                  </>
                                )}
                                <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${statusTextClass}`}>
                                  {isOnlineNow && (
                                    <span
                                      aria-hidden="true"
                                      className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse shrink-0"
                                    />
                                  )}
                                  <span>{statusLabel}</span>
                                </span>
                              </div>
                            </div>

                            <div className="pt-2 border-t border-[#E5EBF1] dark:border-[var(--dark-border)]/70 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              <div className="flex items-start gap-1.5 min-w-0">
                                <CalendarDays size={12} className="text-[#FF6A00] shrink-0 mt-0.5" />
                                <span className="leading-snug break-words">
                                  Joined {ecShort} EC · {gcShort} ({formatRelativeAgo(u.registeredAtMs, nowMs)})
                                </span>
                              </div>
                              <div className="flex items-start gap-1.5 sm:justify-end min-w-0">
                                <Clock size={12} className="text-[#4FA3F7] shrink-0 mt-0.5" />
                                <span className="leading-snug break-words sm:text-right">
                                  {isOnlineNow
                                    ? `Visiting now · ${formatDateTime(u.lastActiveAtMs)}`
                                    : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)} · ${formatDateTime(u.lastActiveAtMs)}`}
                                  {durationSummary ? ` · ${durationSummary}` : ''}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeCategory === 'chat' && (
          <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
              {/* Thread List Pane */}
              <div
                className={`lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col ${
                  selectedThreadUid ? 'hidden lg:flex' : 'flex'
                }`}
              >
                <div className="p-4 border-b border-[#EEF2F6] dark:border-[var(--dark-border)] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                        <MessageSquare size={17} />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-sm font-bold text-[#08246B] dark:text-white leading-snug">
                          User Support Inbox
                        </h2>
                        <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          {unreadSupportCount} unread · {supportThreads.length} total
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {(
                      [
                        { key: 'all', label: 'All' },
                        { key: 'open', label: 'Open' },
                        { key: 'resolved', label: 'Resolved' },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setChatFilter(f.key)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                          chatFilter === f.key
                            ? 'bg-[#FF6A00] text-white'
                            : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-[#EEF2F6] dark:divide-[var(--dark-border)] max-h-[500px]">
                  {filteredThreads.length === 0 ? (
                    <div className="p-8 text-center space-y-2">
                      <MessageSquare size={22} className="mx-auto text-[#8A93A0]" />
                      <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                        No support messages yet
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        When users send a message via Chat with Admin, their thread appears here live.
                      </p>
                    </div>
                  ) : (
                    filteredThreads.map((t) => {
                      const active = t.uid === selectedThreadUid;
                      return (
                        <button
                          key={t.uid}
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            setSelectedThreadUid(t.uid);
                          }}
                          className={`w-full p-3.5 text-left flex items-start gap-2.5 transition-colors ${
                            active
                              ? 'bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/12'
                              : 'hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated)]/60'
                          }`}
                        >
                          <div className="relative shrink-0">
                            {t.userPhotoUrl ? (
                              <img
                                src={t.userPhotoUrl}
                                alt={t.userName}
                                referrerPolicy="no-referrer"
                                className="w-9 h-9 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)]"
                              />
                            ) : (
                              <span className="w-9 h-9 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-bold flex items-center justify-center">
                                {firstGraphemes(t.userName || t.userEmail || 'U', 1).toLocaleUpperCase()}
                              </span>
                            )}
                            {t.unreadByAdmin && (
                              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#FF6A00] ring-2 ring-white dark:ring-[var(--dark-surface)]" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                                {t.userName}
                              </p>
                              <span className="text-[10px] font-mono tabular-nums text-[#8A93A0] shrink-0">
                                {formatRelativeAgo(t.lastMessageAtMs, nowMs)}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                              {t.lastMessageSender === 'admin' ? 'You: ' : ''}
                              {t.lastMessageText || 'Started a conversation'}
                            </p>
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              <span
                                className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                                  t.status === 'resolved'
                                    ? 'bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981]'
                                    : 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                                }`}
                              >
                                {t.status === 'resolved' ? 'Resolved' : 'Open'}
                              </span>
                              <span className="text-[10px] text-[#8A93A0] break-all leading-snug">
                                {t.userEmail}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Conversation Detail Pane */}
              <div
                className={`lg:col-span-7 flex flex-col ${
                  selectedThreadUid ? 'flex' : 'hidden lg:flex'
                }`}
              >
                {!selectedThread ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2">
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#8A93A0] flex items-center justify-center">
                      <MessageSquare size={20} />
                    </div>
                    <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                      Select a conversation
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-xs">
                      Choose a user thread from the left to read messages and send a live reply.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Thread Header */}
                    <div className="px-4 py-3 border-b border-[#EEF2F6] dark:border-[var(--dark-border)] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={() => setSelectedThreadUid(null)}
                          aria-label="Back to threads"
                          className="lg:hidden w-8 h-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#08246B] dark:text-white shrink-0"
                        >
                          <ArrowLeft size={15} />
                        </button>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                            {selectedThread.userName}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-snug">
                            {selectedThread.userEmail}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleToggleThreadStatus(selectedThread)}
                        className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 transition-colors ${
                          selectedThread.status === 'resolved'
                            ? 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                            : 'border-[#10B981]/40 bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#059669] dark:text-[#6EE7B7]'
                        }`}
                      >
                        <CheckCircle2 size={13} />
                        <span>{selectedThread.status === 'resolved' ? 'Reopen' : 'Resolve'}</span>
                      </button>
                    </div>

                    {/* Messages */}
                    <div
                      ref={chatScrollRef}
                      className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)]/50 max-h-[360px]"
                    >
                      {threadMessages.map((m) => {
                        const isAdminMsg = m.senderRole === 'admin';
                        return (
                          <div
                            key={m.id}
                            className={`flex flex-col ${isAdminMsg ? 'items-end' : 'items-start'}`}
                          >
                            <span className="mb-1 px-1 text-[10px] font-semibold text-[#8A93A0] inline-flex items-center gap-1">
                              {isAdminMsg && <ShieldCheck size={10} className="text-[#FF6A00]" />}
                              {isAdminMsg ? 'Admin' : m.senderName}
                            </span>
                            <div
                              className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed whitespace-pre-wrap break-words shadow-xs ${
                                isAdminMsg
                                  ? 'rounded-br-sm bg-[#FF6A00] text-white'
                                  : 'rounded-tl-sm bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white'
                              }`}
                            >
                              {m.text}
                            </div>
                            <span className="mt-1 px-1 text-[10px] font-mono tabular-nums text-[#8A93A0]">
                              {formatDateTime(m.createdAtMs)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Quick Replies + Composer */}
                    <div className="p-3 border-t border-[#EEF2F6] dark:border-[var(--dark-border)] space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {ADMIN_QUICK_REPLIES.map((qr) => (
                          <button
                            key={qr}
                            type="button"
                            onClick={() => setReplyText(qr)}
                            className="px-2.5 py-1 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 text-[10px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-colors"
                          >
                            {qr}
                          </button>
                        ))}
                      </div>

                      <form onSubmit={handleSendReply} className="flex items-center gap-2">
                        <input
                          type="text"
                          maxLength={800}
                          value={replyText}
                          aria-label={`Reply to ${selectedThread.userName}`}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`Reply to ${selectedThread.userName}...`}
                          className="flex-1 min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                        />
                        <button
                          type="submit"
                          disabled={sendingReply || !replyText.trim()}
                          aria-label="Send admin reply"
                          className="min-h-[40px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
                        >
                          <Send size={14} />
                          <span>Send</span>
                        </button>
                      </form>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {activeCategory === 'broadcasts' && (
          <div ref={broadcastGroupRef} className="space-y-4">
            {/* Latest App Release (Smart Update Checker) */}
            <CollapsibleSection
              title="Latest App Release (Update Checker)"
              summary={
                relLoadedFromCloud
                  ? `${relPaused ? 'Paused · ' : 'Live: '}v${relVersionName} (#${relVersionCode})${relMandatory ? ' · Mandatory' : ''}`
                  : `This build: v${APP_VERSION} (#${APP_VERSION_CODE})`
              }
              flaticon="fi-rr-rocket-lunch"
              rightHint={relLoadedFromCloud ? (relPaused ? 'Paused' : 'Live') : 'Draft'}
              open={openBroadcastSection === 'release'}
              onToggle={() =>
                setOpenBroadcastSection((prev) => (prev === 'release' ? null : 'release'))
              }
              contentClassName="p-4 sm:p-5"
            >
              <form onSubmit={handleSaveLatestRelease} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 rounded-xl">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-[#08246B] dark:text-white">
                      Admin APK Distribution Portal
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Upload build APKs to the server &amp; broadcast updates directly to users.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="file"
                      id="admin-apk-upload-input"
                      accept=".apk,application/vnd.android.package-archive,application/octet-stream,*/*"
                      className="hidden"
                      disabled={apkUploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        if (!file) return;
                        void handleApkFileUpload(file);
                      }}
                    />
                    <label
                      htmlFor="admin-apk-upload-input"
                      className={`min-h-[34px] px-3 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        apkUploading
                          ? 'bg-[#08246B]/60 text-white cursor-not-allowed'
                          : 'bg-[#08246B] text-white hover:bg-[#061848] cursor-pointer'
                      }`}
                    >
                      {apkUploading ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
                      {apkUploading ? 'Uploading...' : 'Upload APK File'}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const targetUrl = (relApkUrl || hostedApks[0]?.apkUrl || '').trim();
                        if (!targetUrl || /t\.me|telegram\.me/i.test(targetUrl)) {
                          setRelError('Upload an APK file first to test real in-app download.');
                          showNotice('Upload an APK file first to test real download.');
                          return;
                        }
                        triggerHaptic('tap');
                        setTestNotice({
                          versionCode: parseInt(relVersionCode, 10) || APP_VERSION_CODE + 1,
                          versionName: relVersionName || APP_VERSION_NAME,
                          apkUrl: targetUrl,
                          notes:
                            relNotes.trim() ||
                            `New v${relVersionName || APP_VERSION_NAME} (Build ${relVersionCode || APP_VERSION_CODE + 1}) ready to download and install.`,
                          mandatory: relMandatory,
                        });
                      }}
                      className="min-h-[34px] px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition-colors flex items-center gap-1"
                    >
                      <span>Test Modal</span>
                    </button>
                    <button
                      type="button"
                      disabled={relSaving}
                      onClick={() => void handleToggleReleasePaused()}
                      className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold transition-colors flex items-center gap-1 disabled:opacity-50 ${
                        relPaused
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-amber-500 hover:bg-amber-600 text-white'
                      }`}
                    >
                      {relPaused ? <PlayCircle size={12} /> : <PauseCircle size={12} />}
                      <span>{relPaused ? 'Resume Update' : 'Pause Update'}</span>
                    </button>
                  </div>
                </div>

                {apkUploading && apkUploadProgress && (
                  <div className="rounded-xl bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/10 border border-[#FF6A00]/30 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#08246B] dark:text-white">
                      <span className="truncate inline-flex items-center gap-1.5">
                        <Loader2 size={13} className="animate-spin text-[#FF6A00] shrink-0" />
                        <span className="truncate">
                          {apkUploadProgress.phase === 'finalizing'
                            ? `Finalizing ${apkUploadFileName}...`
                            : `Uploading ${apkUploadFileName}...`}
                        </span>
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono">{apkUploadProgress.percent}%</span>
                        <button
                          type="button"
                          onClick={() => apkUploadAbortRef.current?.abort()}
                          className="text-[11px] font-semibold text-[#DC2626] hover:underline"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#E5E7EB] dark:bg-[var(--dark-canvas)] overflow-hidden">
                      <div
                        className="h-full bg-[#FF6A00] transition-all duration-200 rounded-full"
                        style={{ width: `${apkUploadProgress.percent}%` }}
                      />
                    </div>
                    <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {formatBytesSize(apkUploadProgress.uploadedBytes)} of {formatBytesSize(apkUploadProgress.totalBytes)}
                    </p>
                  </div>
                )}

                {hostedApks.length > 0 && (
                  <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        Hosted APK Builds ({hostedApks.length})
                      </p>
                      <button
                        type="button"
                        onClick={() => void refreshHostedApks()}
                        className="text-[11px] font-semibold text-[#08246B] dark:text-[#4FA3F7] hover:underline"
                      >
                        Refresh
                      </button>
                    </div>
                    <div className="space-y-1.5 max-h-36 overflow-y-auto">
                      {hostedApks.map((apk) => {
                        const isActiveUrl = relApkUrl.trim() === apk.apkUrl;
                        return (
                          <div
                            key={apk.fileName}
                            className="flex items-center justify-between gap-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-mono font-semibold text-[#08246B] dark:text-white truncate">
                                {apk.fileName}
                              </p>
                              <p className="text-[10px] font-mono text-[#64748B] dark:text-[var(--dark-text-muted)]">
                                {formatBytesSize(apk.sizeBytes)} · {apk.downloadCount ?? 0} downloads · {formatDateTime(apk.updatedAtMs)}
                              </p>
                              {apk.sha256 && (
                                <p className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
                                  <ShieldCheck size={10} />
                                  <span>SHA-256 {apk.sha256.slice(0, 8)}</span>
                                </p>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setRelApkUrl(apk.apkUrl);
                                  triggerHaptic('tap');
                                  showNotice(`Selected ${apk.fileName} URL.`);
                                }}
                                className={`min-h-[28px] px-2 rounded-md text-[11px] font-semibold transition-colors ${
                                  isActiveUrl
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] text-[#08246B] dark:text-white hover:bg-[#FF6A00] hover:text-white'
                                }`}
                              >
                                {isActiveUrl ? 'Selected' : 'Use'}
                              </button>
                              <button
                                type="button"
                                aria-label={`Delete ${apk.fileName}`}
                                onClick={async () => {
                                  try {
                                    await deleteHostedApk(apk.fileName);
                                    showNotice(`Deleted ${apk.fileName}`);
                                    await refreshHostedApks();
                                  } catch (err) {
                                    showNotice(err instanceof Error ? err.message : 'Delete failed.');
                                  }
                                }}
                                className="min-h-[28px] min-w-[28px] rounded-md flex items-center justify-center text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#EF4444]/15 transition-colors"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {releaseAdoption.total > 0 && (
                  <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        Update Adoption (v{releaseAdoption.targetVersion})
                      </p>
                      <span className="text-[11px] font-mono font-bold text-[#08246B] dark:text-white tabular-nums">
                        {releaseAdoption.adoptionPct}% on latest
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#E5E7EB] dark:bg-[var(--dark-surface)] overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                        style={{ width: `${releaseAdoption.adoptionPct}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-[11px] font-mono tabular-nums">
                      <div className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5">
                        <p className="text-[10px] text-[#64748B] dark:text-[var(--dark-text-muted)]">Latest / Older</p>
                        <p className="font-bold text-[#08246B] dark:text-white">
                          {releaseAdoption.onLatestCount} / {releaseAdoption.olderCount}
                        </p>
                      </div>
                      <div className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5">
                        <p className="text-[10px] text-[#64748B] dark:text-[var(--dark-text-muted)] flex items-center gap-1">
                          <Smartphone size={10} />
                          Android / Web
                        </p>
                        <p className="font-bold text-[#08246B] dark:text-white">
                          {releaseAdoption.androidCount} / {releaseAdoption.webCount}
                        </p>
                      </div>
                      <div className="rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5">
                        <p className="text-[10px] text-[#64748B] dark:text-[var(--dark-text-muted)]">APK Downloads</p>
                        <p className="font-bold text-[#FF6A00]">
                          {releaseAdoption.totalDownloads}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Only users on an older build code get prompted to update in-app.
                  </p>
                  <span className="text-[11px] font-mono tabular-nums px-2.5 py-1 rounded-lg bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white shrink-0">
                    This build: v{APP_VERSION} (#{APP_VERSION_CODE})
                  </span>
                </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Version Name
                  </label>
                  <input
                    type="text"
                    value={relVersionName}
                    onChange={(e) => setRelVersionName(e.target.value)}
                    placeholder="1.0.10"
                    maxLength={32}
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Build Code (integer)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100000}
                    step={1}
                    value={relVersionCode}
                    onChange={(e) => setRelVersionCode(e.target.value)}
                    placeholder="25"
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Description (shown to users in update banner)
                </label>
                <textarea
                  value={relNotes}
                  onChange={(e) => setRelNotes(e.target.value)}
                  rows={2}
                  maxLength={500}
                  placeholder="Describe what's new or fixed in this APK update..."
                  className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
                />
              </div>

              {relError && (
                <p className="text-xs text-[#DC2626] dark:text-[#FCA5A5]">{relError}</p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-4">
                  <label className="inline-flex items-center gap-2 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={relMandatory}
                      onChange={(e) => setRelMandatory(e.target.checked)}
                      className="rounded border-[#CBD5E1] text-[#FF6A00] focus:ring-[#FF6A00]"
                    />
                    Mark as mandatory update
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={relPaused}
                      onChange={(e) => setRelPaused(e.target.checked)}
                      className="rounded border-[#CBD5E1] text-amber-500 focus:ring-amber-500"
                    />
                    Pause update prompt
                  </label>
                </div>

                <div className="flex items-center gap-2.5">
                  {relLoadedFromCloud && relUpdatedAt && (
                    <span className="text-[11px] text-[#64748B] dark:text-[var(--dark-text-muted)]">
                      Live · {formatDateTime(relUpdatedAt)}
                      {relUpdatedBy ? ` by ${relUpdatedBy}` : ''}
                    </span>
                  )}
                  <button
                    type="submit"
                    disabled={relSaving}
                    className="min-h-[40px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Download size={14} />
                    {relSaving ? 'Saving...' : 'Save Latest Release'}
                  </button>
                </div>
              </div>
              </form>
            </CollapsibleSection>

            {/* Compose / Edit Broadcast Form */}
            <CollapsibleSection
              title={bcEditingId ? 'Edit Broadcast Message' : 'New Broadcast Message'}
              summary={
                bcEditingId
                  ? `Editing: ${bcTitle.trim() || 'Broadcast'}`
                  : `${activeBroadcastCount} live · Tap to compose & publish`
              }
              icon={bcEditingId ? Pencil : Megaphone}
              rightHint={bcEditingId ? 'Editing' : `${activeBroadcastCount} live`}
              open={openBroadcastSection === 'composer'}
              onToggle={() =>
                setOpenBroadcastSection((prev) => (prev === 'composer' ? null : 'composer'))
              }
              className={bcEditingId ? 'border-[#FF6A00] ring-1 ring-[#FF6A00]/25' : ''}
              contentClassName="p-4 sm:p-5"
            >
              <form ref={bcComposerRef} onSubmit={handlePublishBroadcast} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {bcEditingId
                      ? 'Update any field below and save your changes live'
                      : 'Users see active broadcasts on launch until they dismiss them'}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    {bcEditingId && (
                      <button
                        type="button"
                        onClick={handleCancelEditBroadcast}
                        className="min-h-[30px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white inline-flex items-center gap-1 transition-colors"
                      >
                        <X size={12} />
                        Cancel Edit
                      </button>
                    )}
                    <span className="text-[11px] font-mono tabular-nums text-[#FF6A00] font-semibold shrink-0">
                      {activeBroadcastCount} live
                    </span>
                  </div>
                </div>

              {/* Quick Sample Presets (click to load & edit) */}
              <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#EEF2F6] dark:border-[var(--dark-border)] p-2.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#08246B] dark:text-white">
                    <Sparkles size={12} className="text-[#FF6A00]" />
                    Broadcast Samples (click to load &amp; edit)
                  </span>
                  <span className="text-[10px] font-mono text-[#8A93A0]">
                    {APP_TELEGRAM_HANDLE}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {BROADCAST_SAMPLES.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => applyBroadcastSample(sample)}
                      className="min-h-[30px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] hover:text-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{sample.chipLabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Category
                  </label>
                  <CustomSelect
                    fullWidth
                    value={bcKind}
                    onChange={(v) => setBcKind(v as BroadcastKind)}
                    ariaLabel="Broadcast category"
                    options={[
                      { value: 'update', label: 'App Update' },
                      { value: 'announcement', label: 'Announcement' },
                      { value: 'tip', label: 'Helpful Tip' },
                      { value: 'urgent', label: 'Urgent Notice' },
                    ]}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Display Style
                  </label>
                  <CustomSelect
                    fullWidth
                    value={bcDisplayMode}
                    onChange={(v) => setBcDisplayMode(v as BroadcastDisplayMode)}
                    ariaLabel="Broadcast display style"
                    options={[
                      { value: 'banner', label: 'Top Banner' },
                      { value: 'ticker', label: 'Scrolling Ticker Bar' },
                      { value: 'ribbon', label: 'Compact Accent Strip' },
                      { value: 'popup', label: 'Popup Modal' },
                    ]}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Target Audience
                  </label>
                  <CustomSelect
                    fullWidth
                    value={bcAudience}
                    onChange={(v) => setBcAudience(v as BroadcastAudience)}
                    ariaLabel="Broadcast audience"
                    options={[
                      { value: 'all', label: 'All Users' },
                      { value: 'android', label: 'Android APK Only' },
                      { value: 'web', label: 'Web Only' },
                    ]}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <label
                    htmlFor="admin-bc-title"
                    className="font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                  >
                    Title
                  </label>
                  <span className="font-mono tabular-nums text-[#8A93A0]">
                    {bcTitle.length}/100
                  </span>
                </div>
                <input
                  id="admin-bc-title"
                  type="text"
                  maxLength={100}
                  value={bcTitle}
                  onChange={(e) => setBcTitle(e.target.value)}
                  placeholder={`e.g. Call Analyzer v${APP_VERSION_NAME} is now available`}
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <label
                    htmlFor="admin-bc-message"
                    className="font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                  >
                    Message
                  </label>
                  <span className="font-mono tabular-nums text-[#8A93A0]">
                    {bcMessage.length}/500
                  </span>
                </div>
                <textarea
                  id="admin-bc-message"
                  rows={3}
                  maxLength={500}
                  value={bcMessage}
                  onChange={(e) => setBcMessage(e.target.value)}
                  placeholder="Write a concise update or announcement for your users..."
                  className="w-full p-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00] resize-y"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label
                    htmlFor="admin-bc-action-label"
                    className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                  >
                    Action Button Label (optional)
                  </label>
                  <input
                    id="admin-bc-action-label"
                    type="text"
                    maxLength={40}
                    value={bcActionLabel}
                    onChange={(e) => setBcActionLabel(e.target.value)}
                    placeholder="e.g. Download APK / Join Telegram"
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <label
                      htmlFor="admin-bc-action-url"
                      className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                    >
                      Action Link (optional, https:// only)
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        setBcActionUrl(APP_TELEGRAM_URL);
                        if (!bcActionLabel.trim()) {
                          setBcActionLabel('Join Telegram');
                        }
                      }}
                      className="text-[10px] font-semibold text-[#FF6A00] hover:underline"
                    >
                      Use {APP_TELEGRAM_HANDLE}
                    </button>
                  </div>
                  <input
                    id="admin-bc-action-url"
                    type="url"
                    maxLength={300}
                    value={bcActionUrl}
                    onChange={(e) => setBcActionUrl(e.target.value)}
                    placeholder={APP_TELEGRAM_URL}
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
              </div>

              {/* Live Display Style Preview */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Live Preview ({bcDisplayMode === 'ticker' ? 'Scrolling Ticker Bar' : bcDisplayMode === 'ribbon' ? 'Compact Accent Strip' : bcDisplayMode === 'popup' ? 'Popup Modal' : 'Top Banner'})
                  </span>
                </div>
                {(() => {
                  const previewItem: BroadcastMessage = {
                    id: 'admin-preview',
                    title: bcTitle.trim() || `Call Analyzer v${APP_VERSION_NAME} Update`,
                    message:
                      bcMessage.trim() ||
                      'Please keep your app updated for faster sync & fingerprint security',
                    kind: bcKind,
                    displayMode: bcDisplayMode,
                    audience: bcAudience,
                    actionLabel: bcActionLabel.trim() || null,
                    actionUrl: bcActionUrl.trim() || null,
                    active: true,
                    createdBy: 'preview',
                    createdAtMs: Date.now(),
                    updatedAtMs: Date.now(),
                  };
                  if (bcDisplayMode === 'ticker') {
                    return <BroadcastTickerCard item={previewItem} />;
                  }
                  if (bcDisplayMode === 'ribbon') {
                    return <BroadcastRibbonCard item={previewItem} />;
                  }
                  if (bcDisplayMode === 'popup') {
                    return (
                      <div className="rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] p-3.5 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words">
                            {previewItem.title}
                          </p>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FF6A00] shrink-0">
                            Modal Popup
                          </span>
                        </div>
                        <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed break-words">
                          {previewItem.message}
                        </p>
                      </div>
                    );
                  }
                  return <BroadcastBannerCard item={previewItem} />;
                })()}
              </div>

              {bcError && (
                <p className="text-xs font-medium text-[#DC2626] dark:text-[#FCA5A5]">
                  {bcError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                {bcEditingId ? (
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#08246B] dark:text-white cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={bcEditingActive}
                      onChange={(e) => setBcEditingActive(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#FF6A00]"
                    />
                    <span>Active (visible to users)</span>
                  </label>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2 ml-auto">
                  {bcEditingId && (
                    <button
                      type="button"
                      disabled={bcSubmitting}
                      onClick={handleCancelEditBroadcast}
                      className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={bcSubmitting}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Send size={14} />
                    {bcSubmitting
                      ? bcEditingId
                        ? 'Saving...'
                        : 'Publishing...'
                      : bcEditingId
                        ? 'Save Changes'
                        : 'Publish Broadcast'}
                  </button>
                </div>
              </div>
              </form>
            </CollapsibleSection>

            {/* Broadcast History */}
            <CollapsibleSection
              title={`Published Broadcasts (${broadcasts.length})`}
              summary={`${activeBroadcastCount} active · ${broadcasts.length - activeBroadcastCount} paused`}
              icon={Layers}
              open={openBroadcastSection === 'list'}
              onToggle={() =>
                setOpenBroadcastSection((prev) => (prev === 'list' ? null : 'list'))
              }
              contentClassName="p-4 sm:p-5 space-y-3"
            >

              {broadcasts.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  No broadcasts published yet. Create one above to notify all app users.
                </p>
              ) : (
                <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]">
                  {broadcasts.map((item) => {
                    const meta = broadcastKindMeta(item.kind);
                    const KindIcon = meta.icon;
                    const busy = bcBusyId === item.id;
                    const confirmingDelete = bcConfirmDeleteId === item.id;
                    const isBeingEdited = bcEditingId === item.id;

                    return (
                      <div
                        key={item.id}
                        className={`py-3.5 space-y-2 transition-colors ${
                          isBeingEdited
                            ? 'bg-[#FFF8F3] dark:bg-[#FF6A00]/10 -mx-2 px-2 rounded-xl'
                            : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <div
                              className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${meta.tileClass}`}
                            >
                              {meta.flaticon ? (
                                <FlaticonIcon name={meta.flaticon} className="text-[17px]" />
                              ) : (
                                KindIcon && <KindIcon size={17} />
                              )}
                            </div>
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                                <span className={`font-semibold ${meta.textClass}`}>
                                  {meta.label}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {item.displayMode === 'popup'
                                    ? 'Popup'
                                    : item.displayMode === 'ticker'
                                      ? 'Ticker Bar'
                                      : item.displayMode === 'ribbon'
                                        ? 'Accent Strip'
                                        : 'Banner'}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {item.audience === 'all'
                                    ? 'All users'
                                    : item.audience === 'android'
                                      ? 'Android'
                                      : 'Web'}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={`font-semibold ${
                                    item.active ? 'text-[#059669] dark:text-[#10B981]' : 'text-[#8A93A0]'
                                  }`}
                                >
                                  {item.active ? 'Live' : 'Paused'}
                                </span>
                                {isBeingEdited && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-semibold text-[#FF6A00]">
                                      Editing
                                    </span>
                                  </>
                                )}
                              </div>
                              <p className="text-sm font-semibold text-[#08246B] dark:text-white break-words">
                                {item.title}
                              </p>
                              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-pre-line break-words">
                                {item.message}
                              </p>
                              {item.actionUrl && /^https:\/\/\S+$/i.test(item.actionUrl) && (
                                <a
                                  href={item.actionUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF6A00] hover:underline"
                                >
                                  <span>{item.actionLabel || item.actionUrl}</span>
                                  <ExternalLink size={11} />
                                </a>
                              )}
                              <p className="text-[10px] font-mono tabular-nums text-[#8A93A0]">
                                Created {formatDateTime(item.createdAtMs)}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleStartEditBroadcast(item)}
                              aria-label={`Edit broadcast ${item.title}`}
                              className={`min-h-[34px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors disabled:opacity-50 ${
                                isBeingEdited
                                  ? 'border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]'
                                  : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[#08246B] dark:text-white'
                              }`}
                            >
                              <Pencil size={12} />
                              Edit
                            </button>

                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleToggleBroadcast(item)}
                              className="min-h-[34px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-50 text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 transition-colors"
                            >
                              {item.active ? (
                                <>
                                  <PauseCircle size={13} className="text-[#F59E0B]" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <PlayCircle size={13} className="text-[#10B981]" />
                                  Activate
                                </>
                              )}
                            </button>

                            {confirmingDelete ? (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => void handleDeleteBroadcast(item.id)}
                                  className="min-h-[34px] px-2.5 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-50 text-[11px] font-semibold text-white transition-colors"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => setBcConfirmDeleteId(null)}
                                  className="min-h-[34px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => setBcConfirmDeleteId(item.id)}
                                aria-label={`Delete broadcast ${item.title}`}
                                className="min-h-[34px] w-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#EF4444] hover:bg-[#FEF2F2] dark:hover:bg-[#EF4444]/15 disabled:opacity-50 flex items-center justify-center transition-colors"
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CollapsibleSection>

            {/* Collapsible: Telegram Bot & Backend Hosting */}
            <CollapsibleSection
              title="Telegram Bot & Backend Hosting"
              summary="Google Cloud Run backend URL, bot webhook, and admin status"
              icon={Send}
              open={openBroadcastSection === 'hosting'}
              onToggle={() =>
                setOpenBroadcastSection((prev) => (prev === 'hosting' ? null : 'hosting'))
              }
              rightHint={openBroadcastSection === 'hosting' ? 'Hide' : 'Open'}
              contentClassName="p-4 sm:p-5 space-y-4"
            >
              <TelegramBotAdminCard
                onNotice={(msg, kind) =>
                  showNotice(msg, kind === 'success' ? 'success' : kind === 'error' ? 'warning' : 'tap')
                }
              />
              <VercelBackendCard
                onNotice={(msg, kind) =>
                  showNotice(msg, kind === 'success' ? 'success' : kind === 'error' ? 'warning' : 'tap')
                }
              />
            </CollapsibleSection>
          </div>
        )}

        {activeCategory === 'career' && (
          <Suspense
            fallback={
              <div className="rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] p-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Loading Career Directory...
              </div>
            }
          >
            <CareerTab isActive={isActive && activeCategory === 'career'} />
          </Suspense>
        )}

        {activeCategory === 'promo' && (
          <div className="space-y-4">
            {isDemoRecordingAccount && (
              <div className="rounded-2xl border border-[#FF6A00]/35 bg-[#FFF7F0] dark:bg-[#FF6A00]/10 p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <div className="min-w-0 space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#08246B] dark:text-white">
                      <ShieldCheck size={15} className="text-[#FF6A00] shrink-0" />
                      Admin 2 · Screen Recording Sandbox
                    </div>
                    <p className="text-[11.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                      Original phone call logs &amp; contacts are hard-blocked for this account. Loaded:{' '}
                      <span className="font-semibold text-[#08246B] dark:text-white tabular-nums">
                        {calls.length.toLocaleString()} demo calls
                      </span>{' '}
                      covering Dual-SIM, Ride 8294/Yango 8610, Unanswered Check-In, Today&apos;s Birthday, Quiet Contacts, 8-Day Streak &amp; Voice Packages.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => loadDemoShowcaseData()}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <RefreshCw size={13} />
                    Load Fresh Demo Call Logs
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const text = buildDemoScenePlanClipboardText();
                      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
                        void navigator.clipboard.writeText(text).then(
                          () => showNotice('Copied 8-scene recording shot list (~78s).', 'success'),
                          () => showNotice('Could not copy shot list.', 'warning'),
                        );
                      }
                    }}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <Film size={13} className="text-[#FF6A00]" />
                    Copy 8-Scene Shot List
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoPlanExpanded((v) => !v)}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <Clock size={13} className="text-[#FF6A00]" />
                    {demoPlanExpanded ? 'Hide Scene Timings' : 'View Scene Timings (78s)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => clearDemoShowcaseData()}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-rose-600 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <Trash2 size={13} />
                    Clear
                  </button>
                </div>

                {demoPlanExpanded && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {DEMO_RECORDING_SCENE_PLAN.map((scene) => (
                      <div
                        key={scene.id}
                        className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] p-2.5 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-semibold text-[#08246B] dark:text-white">
                            {scene.section}
                          </span>
                          <span className="text-[10.5px] font-mono font-semibold text-[#FF6A00] shrink-0">
                            ~{scene.recommendedSec}s
                          </span>
                        </div>
                        <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                          {scene.recordingAction}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] p-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Loading Promo Studio...
                </div>
              }
            >
              <PromoVideoStudio />
            </Suspense>

            {testNotice && (
              <UpdateNoticeModal
                update={testNotice}
                onDismiss={() => setTestNotice(null)}
                onPauseUpdate={() => {
                  setTestNotice(null);
                  void handleToggleReleasePaused();
                }}
              />
            )}

            {/* Promo & Lab Single-Open Accordion Group */}
            <SingleOpenAccordionGroup
              openId={openPromoSection}
              onOpenChange={(id) =>
                setOpenPromoSection(id as typeof openPromoSection)
              }
              items={[
                {
                  id: 'calls_header_lab',
                  title: 'Calls Header Layout Lab',
                  summary: `4 clean mobile header options (${(calls.length > 0 ? calls.length : 2204).toLocaleString()} calls) · Test & pick favorite`,
                  icon: ListFilter,
                  contentClassName: 'px-3.5 sm:px-5 pb-4 pt-3',
                  content: () => (
                    <AdminCallsHeaderLab
                      liveCallCount={calls.length}
                      onPreviewNotice={(msg) => showNotice(msg, 'tap')}
                    />
                  ),
                },
                {
                  id: 'compact_settings_lab',
                  title: 'Compact Mobile Settings Lab',
                  summary: 'Sub-tabs, single-line binary toggles & tight pill bars (375px & full-width)',
                  icon: Smartphone,
                  contentClassName: 'px-4 sm:px-5 pb-4 pt-3',
                  content: () => <AdminCompactSettingsLab />,
                },
                {
                  id: 'preview_lab',
                  title: 'UI Test Versions (Admin Only)',
                  summary: `Active: ${PREVIEW_VARIANTS.find((v) => v.version === designVersion)?.label ?? 'Main v1.0.4'} · Hidden from normal users & APK`,
                  icon: Layers,
                  contentClassName: 'px-4 sm:px-5 pb-4 pt-3 space-y-2.5',
                  content: () => {
                    const activeVariant =
                      PREVIEW_VARIANTS.find((v) => v.version === designVersion) ??
                      PREVIEW_VARIANTS[0];
                    return (
                      <>
                        {designVersion !== 'v1.0.3' && (
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FF6A00]/40 bg-[#FFF0E6]/60 dark:bg-[#FF6A00]/10 px-3 py-2">
                            <span className="text-xs font-medium text-[#08246B] dark:text-white">
                              Testing <span className="font-bold">{activeVariant.label}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                triggerHaptic('tap');
                                setDesignVersion('v1.0.3');
                                showNotice('Returned to Main v1.0.4 production layout.', 'tap');
                              }}
                              className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white whitespace-nowrap transition-colors"
                            >
                              Return to Live v1.0.4
                            </button>
                          </div>
                        )}

                        <InlineSettingRow
                          label="UI Version"
                          icon={Eye}
                          infoTooltip="Admin-only design previews. Hidden from normal users and APK releases."
                          noBorder
                        >
                          <CompactSegmentedPills
                            ariaLabel="Select admin preview UI version"
                            value={designVersion}
                            onChange={(nextVersion) => {
                              const picked = PREVIEW_VARIANTS.find(
                                (v) => v.version === nextVersion,
                              );
                              setDesignVersion(nextVersion);
                              if (picked) {
                                showNotice(`Switched admin preview to ${picked.label}.`, 'tap');
                              }
                            }}
                            options={PREVIEW_VARIANTS.map((variant) => ({
                              value: variant.version,
                              label: variant.label,
                            }))}
                          />
                        </InlineSettingRow>

                        {activeVariant && (
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug px-0.5">
                            <span className="font-semibold text-[#FF6A00]">{activeVariant.tag}</span>
                            {' · '}
                            {activeVariant.note}
                          </p>
                        )}
                      </>
                    );
                  },
                },
                {
                  id: 'toast_lab',
                  title: 'Pop Notification Style Lab (Options A / B / C)',
                  summary: 'Compact Inline (Option A) is live — preview & compare all styles anytime',
                  icon: Sparkles,
                  contentClassName: 'px-4 sm:px-5 pb-4 pt-3',
                  content: () => (
                    <AdminPopToastStyleLab
                      onPopLive={(payload) => pushPopNotification(payload)}
                      onPreviewNotice={(msg) => showNotice(msg, 'tap')}
                    />
                  ),
                },
                {
                  id: 'notif_lab',
                  title: 'Notification Icon & Deep-Link Tester',
                  summary: 'Test vector category icons, background 10s alarm, and Morning Summary toast (Admin only)',
                  icon: Bell,
                  contentClassName: 'px-4 sm:px-5 pb-4 pt-3 space-y-3.5',
                  content: () => (
                    <>
                      {/* Permission status & quick timing controls */}
                      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                            System Permission:{' '}
                            <span className="font-mono text-[#FF6A00]">
                              {notificationPermission === 'granted'
                                ? 'Allowed'
                                : notificationPermission === 'denied'
                                  ? 'Blocked in phone settings'
                                  : notificationPermission === 'unsupported'
                                    ? 'Unavailable here'
                                    : 'Not requested'}
                            </span>
                          </span>
                          {notificationPermission !== 'granted' && (
                            <button
                              type="button"
                              onClick={() => void requestAlertPermissions()}
                              className="min-h-[34px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white transition-colors"
                            >
                              Allow Alerts
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              void sendTestAlertNotification(
                                'Admin test alert · Tap to verify notification display.',
                              );
                            }}
                            className="min-h-[38px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Bell size={14} className="text-[#FF6A00]" />
                            Test Now
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              void sendTestAlertNotification(
                                'Scheduled 10s background alarm test · Tap to verify actions.',
                                10,
                              );
                            }}
                            className="min-h-[38px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Clock size={14} className="text-[#FF6A00]" />
                            Test 10s Alarm
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              const realSummary = buildYesterdayCallSummary(
                                calls,
                                tariffs,
                                calendarPrefs.defaultLang,
                                new Date(),
                              );
                              pushPopNotification({
                                id: `admin-test-summary-pop-${Date.now()}`,
                                kind: 'morning-summary',
                                title: realSummary?.title ?? "Yesterday's Call Summary",
                                body:
                                  realSummary?.body ??
                                  '25 calls · 11m talk time · ~2.00 ETB · 5 missed',
                                badgeLabel: realSummary?.badgeLabel ?? 'Morning Summary (Test)',
                                actionLabel: realSummary?.actionLabel ?? 'Open Analytics',
                              });
                              showNotice('Opened Morning Summary toast — tap "Open Analytics" to test Yesterday breakdown.', 'success');
                            }}
                            className="min-h-[38px] px-3 py-2 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <BarChart3 size={14} />
                            Morning Toast
                          </button>
                        </div>
                      </div>

                      {/* Per-category vector icon & deep-link grid */}
                      {(() => {
                        const realYesterday = buildYesterdayCallSummary(
                          calls,
                          tariffs,
                          calendarPrefs.defaultLang,
                          new Date(),
                        );
                        const categoryTests: Array<{
                          key: NotificationCategory;
                          label: string;
                          hint: string;
                          title: string;
                          body: string;
                          icon: typeof Bell;
                          meta: NotificationMeta;
                        }> = [
                          {
                            key: 'summary',
                            label: 'Yesterday Summary',
                            hint: 'Chart icon · Opens Analytics → Yesterday',
                            title: realYesterday?.title ?? "Yesterday's Call Summary",
                            body:
                              realYesterday?.body ??
                              '25 calls · 11m talk time · ~2.00 ETB · 5 missed',
                            icon: BarChart3,
                            meta: { category: 'summary' },
                          },
                          {
                            key: 'missed',
                            label: 'Missed Call',
                            hint: 'Missed phone icon · Call Back / Snooze / Dismiss',
                            title: 'Missed Call · Abebe Bekele',
                            body: '0911 000 000 · Missed 5 minutes ago',
                            icon: PhoneMissed,
                            meta: {
                              category: 'missed',
                              number: '0911000000',
                              contactKey: '911000000',
                              muteKey: 'admin-test-missed',
                            },
                          },
                          {
                            key: 'schedule',
                            label: 'Scheduled Callback',
                            hint: 'Calendar clock icon · Call / 15m / 1h',
                            title: 'Call Reminder · Selam Tesfaye',
                            body: 'Scheduled follow-up call due now',
                            icon: CalendarDays,
                            meta: {
                              category: 'schedule',
                              number: '0911000000',
                              contactKey: '911000000',
                              muteKey: 'admin-test-schedule',
                            },
                          },
                          {
                            key: 'update',
                            label: 'Update Available',
                            hint: 'Download/update icon · Opens About & Updates',
                            title: `Call Analyzer v${APP_VERSION_NAME} Ready`,
                            body: 'New update is available on Telegram. Tap to review changes.',
                            icon: RefreshCw,
                            meta: { category: 'update' },
                          },
                          {
                            key: 'support',
                            label: 'Support Reply',
                            hint: 'Chat bubble icon · Opens Support Inbox',
                            title: 'Reply from Admin Support',
                            body: 'Hi! Your issue is resolved — tap to open chat.',
                            icon: MessageSquare,
                            meta: { category: 'support' },
                          },
                          {
                            key: 'birthday',
                            label: 'Birthday Wish',
                            hint: 'Gift icon · Wish / Remind Later',
                            title: 'Birthday Today · Tigist Tadesse',
                            body: 'Tap Wish to send a birthday greeting.',
                            icon: Gift,
                            meta: {
                              category: 'birthday',
                              number: '0911000000',
                              contactKey: '911000000',
                              occasionType: 'birthday',
                            },
                          },
                          {
                            key: 'holiday',
                            label: 'Ethiopian Holiday',
                            hint: 'Sparkles icon · Wish / Remind Later',
                            title: 'Ethiopian Holiday Greeting',
                            body: 'Send holiday wishes to your contacts.',
                            icon: Sparkles,
                            meta: {
                              category: 'holiday',
                              occasionType: 'holiday',
                            },
                          },
                          {
                            key: 'reconnect',
                            label: 'Reconnect',
                            hint: 'People icon · Quiet check-in reminder',
                            title: 'Time to Reconnect · Dawit',
                            body: 'You have not spoken in 21 days.',
                            icon: UserCheck,
                            meta: {
                              category: 'reconnect',
                              number: '0911000000',
                              contactKey: '911000000',
                              occasionType: 'reconnect',
                            },
                          },
                          {
                            key: 'broadcast',
                            label: 'Broadcast',
                            hint: 'Megaphone icon · Admin announcement',
                            title: 'Call Analyzer Announcement',
                            body: 'Carrier tariff & sync tips are live in the app.',
                            icon: Megaphone,
                            meta: { category: 'broadcast' },
                          },
                          {
                            key: 'other',
                            label: 'General Alert',
                            hint: 'Bell icon · Default notification style',
                            title: 'Call Analyzer - ETH',
                            body: 'Sample general notification alert.',
                            icon: Bell,
                            meta: { category: 'other' },
                          },
                        ];

                        const handleTriggerCategoryTest = async (item: (typeof categoryTests)[number]) => {
                          triggerHaptic('tap');
                          setNotifSendingKey(item.key);
                          try {
                            if (notificationPermission !== 'granted') {
                              const next = await requestAlertPermissions();
                              if (next !== 'granted') return;
                            }
                            const ok = await deliverSystemNotification(
                              `admin-test-${item.key}-${Date.now()}`,
                              item.title,
                              item.body,
                              item.meta,
                            );
                            if (ok) {
                              showNotice(`Sent "${item.label}" test notification.`, 'success');
                            } else {
                              showNotice('Could not display system notification here.');
                            }
                          } finally {
                            setNotifSendingKey(null);
                          }
                        };

                        return (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {categoryTests.map((item) => {
                              const Icon = item.icon;
                              const busy = notifSendingKey === item.key;
                              return (
                                <button
                                  key={item.key}
                                  type="button"
                                  disabled={busy}
                                  onClick={() => void handleTriggerCategoryTest(item)}
                                  className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] p-3 text-left flex items-center justify-between gap-2.5 disabled:opacity-60 transition-colors"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                                      <Icon size={15} />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-xs font-bold text-[#08246B] dark:text-white truncate">
                                        {item.label}
                                      </p>
                                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                                        {item.hint}
                                      </p>
                                    </div>
                                  </div>
                                  <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white">
                                    {busy ? 'Sending...' : 'Test'}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        );
                      })()}
                    </>
                  ),
                },
              ]}
            />
          </div>
        )}
      </CategoryPanel>
    </div>
  );
}, areActiveTabPropsEqual);
