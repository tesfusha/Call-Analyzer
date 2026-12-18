import firebaseConfig from '@/firebase-applet-config.json';
import type { CallDirection, CallRecord, SimSlot } from '@/src/types/call';

type CapacitorPluginHandle = {
  remove?: () => Promise<void> | void;
};

type NativeFirebaseAuthPlugin = {
  signInWithGoogle?: (opts?: {
    skipNativeAuth?: boolean;
    useCredentialManager?: boolean;
    serverClientId?: string;
  }) => Promise<{
    credential?: { idToken?: string | null; accessToken?: string | null } | null;
  }>;
  signInSilentGoogle?: (opts?: {
    serverClientId?: string;
  }) => Promise<{
    credential?: { idToken?: string | null; accessToken?: string | null } | null;
  }>;
  signOut?: () => Promise<void>;
};

export type NativeBiometricStatus = {
  available: boolean;
  reason: string;
  unlockEnabled: boolean;
  hasSavedLogin: boolean;
  savedUid: string | null;
  savedEmail: string | null;
  savedProvider: 'password' | 'google' | null;
  savedDisplayName: string | null;
};

type NativeBiometricAuthPlugin = {
  getStatus?: (opts?: { uid?: string }) => Promise<Partial<NativeBiometricStatus>>;
  authenticate?: (opts?: {
    title?: string;
    subtitle?: string;
    negativeButtonText?: string;
  }) => Promise<{ authenticated?: boolean; cancelled?: boolean; error?: string }>;
  setBiometricUnlockEnabled?: (opts: {
    uid: string;
    enabled: boolean;
  }) => Promise<{ enabled?: boolean; cancelled?: boolean }>;
  saveLoginCredential?: (opts: {
    uid: string;
    email: string;
    provider: 'password' | 'google';
    password?: string;
    displayName?: string;
  }) => Promise<{ saved?: boolean; cancelled?: boolean; email?: string; provider?: string }>;
  signInWithBiometric?: () => Promise<{
    authenticated?: boolean;
    cancelled?: boolean;
    uid?: string;
    email?: string;
    provider?: 'password' | 'google';
    displayName?: string;
    password?: string;
  }>;
  clearSavedLoginCredential?: () => Promise<{ cleared?: boolean }>;
};

type NativeThemeBarsPlugin = {
  setBars?: (opts: { color: string; isDark: boolean }) => Promise<void>;
};

type NativeHomeWidgetBridgePlugin = {
  updateSnapshot?: (opts: {
    ecDateLabel: string;
    unreturnedMissedCount: number;
    missedLabel: string;
    missedValueLabel: string;
    bundleLabel: string;
    bundleRemainingLabel: string;
    bundleStatusLevel: 'ok' | 'low' | 'expired' | 'none';
    lang: 'en' | 'am';
    isDark: boolean;
  }) => Promise<{ updated?: boolean; widgetCount?: number }>;
  getStatus?: () => Promise<{ supported?: boolean; widgetCount?: number; canPinWidget?: boolean }>;
  requestPinWidget?: () => Promise<{ requested?: boolean; reason?: string }>;
};

type NativeSystemBarsPlugin = {
  setStyle?: (opts: { style: 'DARK' | 'LIGHT' | 'DEFAULT'; bar?: 'StatusBar' | 'NavigationBar' | '' }) => Promise<void>;
};

type NativeStatusBarPlugin = {
  setStyle?: (opts: { style: 'DARK' | 'LIGHT' | 'DEFAULT' }) => Promise<void>;
  setBackgroundColor?: (opts: { color: string }) => Promise<void>;
  setOverlaysWebView?: (opts: { overlay: boolean }) => Promise<void>;
};

type NativeAppPlugin = {
  addListener?: (
    eventName: 'appStateChange',
    listener: (state: { isActive: boolean }) => void,
  ) => Promise<CapacitorPluginHandle> | CapacitorPluginHandle;
};

export type NativeCallLogEntry = {
  id?: string | number;
  rawId?: number;
  number?: string;
  normalizedNumber?: string;
  name?: string | null;
  direction?: string;
  sim?: string | null;
  timestamp?: number;
  duration?: number;
};

export type NativeCallLogSyncPermissionStatus = {
  callLog: 'granted' | 'denied' | 'prompt';
  phoneState: 'granted' | 'denied' | 'prompt';
  notifications: 'granted' | 'denied' | 'prompt';
  exactAlarm: 'granted' | 'denied';
  batteryOptimizationIgnored: boolean;
  allCoreGranted: boolean;
};

export type NativeDeviceBrandInfo = {
  manufacturer: string;
  brand: string;
  model: string;
  oemFamily: string;
  isAggressiveOem: boolean;
  batteryOptimizationIgnored: boolean;
};

export type InstalledMessagingApps = {
  whatsapp: boolean;
  telegram: boolean;
  instagram: boolean;
};

export type DeviceCallLogStats = {
  totalRows: number;
  withNumberCount: number;
  hiddenCount: number;
  maxCallId: number;
  lastWebSyncedId: number;
};

export type NativeActiveSimInfo = {
  slot: 'SIM 1' | 'SIM 2';
  carrierName: string;
  displayName: string;
  subscriptionId: number;
  mcc: string;
  mnc: string;
  detectedCarrier: 'ETC' | 'SFC' | 'other';
};

type NativeCallLogSyncPlugin = {
  getPermissionStatus?: () => Promise<Partial<NativeCallLogSyncPermissionStatus>>;
  requestPermissions?: () => Promise<Partial<NativeCallLogSyncPermissionStatus>>;
  openExactAlarmSettings?: () => Promise<{ opened?: boolean }>;
  openBatteryOptimizationSettings?: () => Promise<{ opened?: boolean }>;
  openAutostartSettings?: () => Promise<{ opened?: boolean }>;
  getDeviceBrandInfo?: () => Promise<Partial<NativeDeviceBrandInfo>>;
  getActiveSims?: () => Promise<{ sims?: Array<Partial<NativeActiveSimInfo>> }>;
  getInstalledMessagingApps?: () => Promise<Partial<InstalledMessagingApps>>;
  syncCallLog?: (opts?: {
    sinceId?: number;
    beforeId?: number;
    limit?: number;
    fullResync?: boolean;
    includeHiddenNumbers?: boolean;
    sim1Enabled?: boolean;
    sim2Enabled?: boolean;
  }) => Promise<{
    calls?: NativeCallLogEntry[];
    returnedCallIds?: string[];
    lastWebSyncedId?: number;
    maxCallId?: number;
    minCallId?: number;
    hasMore?: boolean;
  }>;
  getDeviceCallLogStats?: () => Promise<Partial<DeviceCallLogStats>>;
  acknowledgeSyncedCalls?: (opts: { maxCallId?: number; reset?: boolean }) => Promise<{
    lastWebSyncedId?: number;
  }>;
  updateMissedCallSettings?: (opts: {
    enabled: boolean;
    delayMinutes: 5 | 7 | 10;
    quietHoursEnabled: boolean;
    quietStartHour: number;
    quietEndHour: number;
    onlySavedContacts?: boolean;
    savedNumberKeys?: string[];
    sim1Enabled?: boolean;
    sim2Enabled?: boolean;
  }) => Promise<{ saved?: boolean }>;
  markMissedCallReturned?: (opts: { number: string }) => Promise<{ marked?: boolean }>;
  startListening?: () => Promise<void>;
  stopListening?: () => Promise<void>;
  addListener?: (
    eventName: 'callLogChanged',
    listener: () => void,
  ) => Promise<CapacitorPluginHandle> | CapacitorPluginHandle;
};

type NativeCallLogPlugin = {
  getRecentCalls?: (opts?: { since?: number }) => Promise<{ calls?: NativeCallLogEntry[] }>;
  startListening?: () => Promise<void>;
  stopListening?: () => Promise<void>;
  addListener?: (
    eventName: 'callLogChanged',
    listener: () => void,
  ) => Promise<CapacitorPluginHandle> | CapacitorPluginHandle;
};

export type NotificationCategory =
  | 'schedule'
  | 'missed'
  | 'birthday'
  | 'holiday'
  | 'summary'
  | 'update'
  | 'reconnect'
  | 'support'
  | 'career'
  | 'broadcast'
  | 'other';

export type NotificationActionId =
  | 'call'
  | 'snooze_15m'
  | 'snooze_60m'
  | 'wish'
  | 'remind_later'
  | 'view'
  | 'clear'
  | 'mute'
  | 'open'
  | 'shortcut_reminders'
  | 'shortcut_analytics'
  | 'shortcut_usage'
  | 'shortcut_calendar';

export type NotificationMeta = {
  category?: NotificationCategory;
  number?: string | null;
  contactKey?: string | null;
  eventId?: string | null;
  muteKey?: string | null;
  wishText?: string | null;
  occasionType?: 'holiday' | 'birthday' | 'reconnect' | null;
  occasionKey?: string | null;
};

export type NotificationActionEvent = NotificationMeta & {
  actionId: NotificationActionId | string;
  notificationId?: number;
  idKey?: string;
  title?: string | null;
  body?: string | null;
  timestamp?: number;
  handledNatively?: boolean;
};

type NativeAppNotificationPermissionState = 'granted' | 'denied' | 'prompt';

export type BackgroundAlertPlan = {
  owner: string;
  muted: string[];
  scheduled: boolean;
  hour: number;
  holidayHour: number;
  snoozedDate: string | null;
  longGapDays: number;
  people: ReturnType<typeof import('./reminders').backgroundContacts>;
  events: Array<NotificationMeta & { date: string; title: string; body: string }>;
};

export function supportsBackgroundAlerts(): boolean {
  return typeof getCapacitor()?.Plugins?.AppNotifications?.updateBackgroundAlerts === 'function';
}

export async function updateBackgroundAlerts(plan: BackgroundAlertPlan | null) {
  await getCapacitor()?.Plugins?.AppNotifications?.updateBackgroundAlerts?.({ plan });
}

type NativeAppNotificationsPlugin = {
  updateBackgroundAlerts?: (opts: { plan: BackgroundAlertPlan | null }) => Promise<void>;
  getPermissionStatus?: () => Promise<{ state?: string }>;
  requestPermission?: () => Promise<{ state?: string }>;
  showNotification?: (
    opts: {
      id: number;
      idKey?: string;
      title: string;
      body: string;
    } & NotificationMeta,
  ) => Promise<void>;
  scheduleNotification?: (
    opts: {
      id: number;
      idKey?: string;
      title: string;
      body: string;
      triggerAtMs: number;
    } & NotificationMeta,
  ) => Promise<{ scheduled?: boolean; mode?: string } | void>;
  cancelNotification?: (opts: { id: number; keepDisplayed?: boolean }) => Promise<void>;
  getPendingActions?: () => Promise<{ actions?: NotificationActionEvent[] }>;
  getDeliveredKeys?: () => Promise<{ keys?: string[] }>;
  getAlarmReliabilityStatus?: () => Promise<{
    notifications?: string;
    exactAlarm?: string;
    batteryOptimizationIgnored?: boolean;
    oemFamily?: string;
    isAggressiveOem?: boolean;
  }>;
  openExactAlarmSettings?: () => Promise<{ opened?: boolean }>;
  openBatteryOptimizationSettings?: () => Promise<{ opened?: boolean }>;
  rescheduleScheduledAlarms?: () => Promise<{ rescheduled?: number }>;
  updateMorningSummarySettings?: (opts: {
    enabled: boolean;
    hour: number;
    sim1RatePerMin: number;
    sim2RatePerMin: number;
    billingMode: 'per-second' | 'per-minute';
    lang: 'english' | 'amharic';
  }) => Promise<{ saved?: boolean; mode?: string }>;
  addListener?: (
    eventName: 'notificationAction',
    listener: (event: NotificationActionEvent) => void,
  ) => Promise<CapacitorPluginHandle> | CapacitorPluginHandle;
};

type NativeFileExportPlugin = {
  saveAndShare?: (opts: {
    filename: string;
    mimeType: string;
    base64Data: string;
    shareTitle?: string;
    openShare?: boolean;
  }) => Promise<{ saved?: boolean; shared?: boolean; path?: string }>;
  beginChunkedSave?: (opts: { filename: string }) => Promise<{ transferId?: string }>;
  appendChunk?: (opts: { transferId: string; base64Chunk: string }) => Promise<{ ok?: boolean }>;
  finishChunkedSave?: (opts: {
    transferId: string;
    filename: string;
    mimeType: string;
    shareTitle?: string;
    openShare?: boolean;
  }) => Promise<{ saved?: boolean; shared?: boolean; path?: string }>;
};

type NativePhoneContactsPlugin = {
  pickContact?: () => Promise<{
    cancelled?: boolean;
    contacts?: Array<{ name?: string; number?: string }>;
  }>;
  hasContactsPermission?: () => Promise<{ granted?: boolean }>;
  requestContactsPermission?: () => Promise<{ granted?: boolean }>;
  getAllContactsIfGranted?: () => Promise<{
    granted?: boolean;
    contacts?: Array<{ name?: string; number?: string; birthday?: string | null }>;
    total?: number;
  }>;
  getAllContacts?: () => Promise<{
    granted?: boolean;
    contacts?: Array<{ name?: string; number?: string; birthday?: string | null }>;
    total?: number;
  }>;
};

type NativeApkInstallerPlugin = {
  installApk?: (opts: {
    filePath?: string;
    fileName?: string;
    base64Data?: string;
  }) => Promise<{ launched?: boolean; error?: string }>;
};

type CapacitorGlobal = {
  isNativePlatform?: () => boolean;
  getPlatform?: () => string;
  isPluginAvailable?: (name: string) => boolean;
  Plugins?: {
    FirebaseAuthentication?: NativeFirebaseAuthPlugin;
    BiometricAuth?: NativeBiometricAuthPlugin;
    NativeThemeBars?: NativeThemeBarsPlugin;
    HomeWidgetBridge?: NativeHomeWidgetBridgePlugin;
    SystemBars?: NativeSystemBarsPlugin;
    StatusBar?: NativeStatusBarPlugin;
    App?: NativeAppPlugin;
    CallLogSync?: NativeCallLogSyncPlugin;
    CallLog?: NativeCallLogPlugin;
    PhoneContacts?: NativePhoneContactsPlugin;
    AppNotifications?: NativeAppNotificationsPlugin;
    FileExport?: NativeFileExportPlugin;
    ApkInstaller?: NativeApkInstallerPlugin;
    [key: string]: unknown;
  };
};

function getCapacitor(): CapacitorGlobal | null {
  if (typeof window === 'undefined') return null;
  const cap = (window as unknown as { Capacitor?: CapacitorGlobal }).Capacitor;
  return cap && typeof cap === 'object' ? cap : null;
}

/**
 * Detects whether the app is running inside a native Android/iOS Capacitor shell
 * or an embedded Android WebView wrapper where browser OAuth popups fail.
 */
export function isNativeCapacitor(): boolean {
  const cap = getCapacitor();
  if (cap) {
    if (typeof cap.isNativePlatform === 'function') {
      try {
        if (cap.isNativePlatform()) return true;
      } catch {
        // fall through
      }
    }
    if (typeof cap.getPlatform === 'function') {
      try {
        const p = cap.getPlatform();
        if (p === 'android' || p === 'ios') return true;
      } catch {
        // fall through
      }
    }
  }
  if (typeof window !== 'undefined') {
    const proto = window.location.protocol;
    if (proto === 'capacitor:' || proto === 'ionic:' || proto === 'file:') return true;
    const ua = navigator.userAgent || '';
    // Android WebView includes "; wv)" in the user agent
    if (/;\s*wv\)/i.test(ua) && /Android/i.test(ua)) return true;
  }
  return false;
}

export function hasNativeGoogleAuth(): boolean {
  const cap = getCapacitor();
  if (!cap) return false;
  if (typeof cap.isPluginAvailable === 'function') {
    try {
      if (cap.isPluginAvailable('FirebaseAuthentication')) {
        return typeof cap.Plugins?.FirebaseAuthentication?.signInWithGoogle === 'function';
      }
    } catch {
      // fall through
    }
  }
  return typeof cap.Plugins?.FirebaseAuthentication?.signInWithGoogle === 'function';
}

export async function runNativeGoogleSignIn(): Promise<{
  idToken: string | null;
  accessToken: string | null;
}> {
  const plugin = getCapacitor()?.Plugins?.FirebaseAuthentication;
  if (!plugin || typeof plugin.signInWithGoogle !== 'function') {
    throw new Error('NATIVE_GOOGLE_AUTH_UNAVAILABLE');
  }
  const result = await plugin.signInWithGoogle({
    useCredentialManager: false,
    serverClientId: firebaseConfig.oAuthClientId,
  });
  return {
    idToken: result?.credential?.idToken ?? null,
    accessToken: result?.credential?.accessToken ?? null,
  };
}

export async function runNativeSilentGoogleSignIn(): Promise<{
  idToken: string | null;
  accessToken: string | null;
}> {
  const plugin = getCapacitor()?.Plugins?.FirebaseAuthentication;
  if (plugin && typeof plugin.signInSilentGoogle === 'function') {
    const result = await plugin.signInSilentGoogle({
      serverClientId: firebaseConfig.oAuthClientId,
    });
    return {
      idToken: result?.credential?.idToken ?? null,
      accessToken: result?.credential?.accessToken ?? null,
    };
  }
  return runNativeGoogleSignIn();
}

export async function runNativeSignOut(): Promise<void> {
  if (!isNativeCapacitor()) return;
  const plugin = getCapacitor()?.Plugins?.FirebaseAuthentication;
  if (plugin && typeof plugin.signOut === 'function') {
    try {
      await plugin.signOut();
    } catch {
      // ignore native sign-out error
    }
  }
}

export function hasNativeBiometricPlugin(): boolean {
  const cap = getCapacitor();
  if (!cap) return false;
  if (typeof cap.isPluginAvailable === 'function') {
    try {
      if (cap.isPluginAvailable('BiometricAuth')) {
        return typeof cap.Plugins?.BiometricAuth?.getStatus === 'function';
      }
    } catch {
      // fall through
    }
  }
  return typeof cap.Plugins?.BiometricAuth?.getStatus === 'function';
}

export async function getNativeBiometricStatus(
  uid?: string | null,
): Promise<NativeBiometricStatus | null> {
  const plugin = getCapacitor()?.Plugins?.BiometricAuth;
  if (!plugin || typeof plugin.getStatus !== 'function') return null;
  try {
    const res = await plugin.getStatus(uid ? { uid } : {});
    return {
      available: Boolean(res?.available),
      reason: String(res?.reason || 'unavailable'),
      unlockEnabled: Boolean(res?.unlockEnabled),
      hasSavedLogin: Boolean(res?.hasSavedLogin),
      savedUid: typeof res?.savedUid === 'string' && res.savedUid ? res.savedUid : null,
      savedEmail: typeof res?.savedEmail === 'string' && res.savedEmail ? res.savedEmail : null,
      savedProvider:
        res?.savedProvider === 'google' || res?.savedProvider === 'password'
          ? res.savedProvider
          : null,
      savedDisplayName:
        typeof res?.savedDisplayName === 'string' && res.savedDisplayName
          ? res.savedDisplayName
          : null,
    };
  } catch {
    return null;
  }
}

export async function authenticateNativeBiometric(opts?: {
  title?: string;
  subtitle?: string;
  negativeButtonText?: string;
}): Promise<{ authenticated: boolean; cancelled: boolean; error?: string }> {
  const plugin = getCapacitor()?.Plugins?.BiometricAuth;
  if (!plugin || typeof plugin.authenticate !== 'function') {
    return { authenticated: false, cancelled: false, error: 'Biometric prompt unavailable.' };
  }
  const res = await plugin.authenticate(opts);
  return {
    authenticated: Boolean(res?.authenticated),
    cancelled: Boolean(res?.cancelled),
    error: typeof res?.error === 'string' ? res.error : undefined,
  };
}

export async function setNativeBiometricUnlockEnabled(
  uid: string,
  enabled: boolean,
): Promise<{ enabled: boolean; cancelled?: boolean }> {
  const plugin = getCapacitor()?.Plugins?.BiometricAuth;
  if (!plugin || typeof plugin.setBiometricUnlockEnabled !== 'function') {
    throw new Error('NATIVE_BIOMETRIC_UNAVAILABLE');
  }
  const res = await plugin.setBiometricUnlockEnabled({ uid, enabled });
  return {
    enabled: Boolean(res?.enabled),
    cancelled: Boolean(res?.cancelled),
  };
}

export async function saveNativeBiometricLogin(opts: {
  uid: string;
  email: string;
  provider: 'password' | 'google';
  password?: string;
  displayName?: string;
}): Promise<{ saved: boolean; cancelled?: boolean }> {
  const plugin = getCapacitor()?.Plugins?.BiometricAuth;
  if (!plugin || typeof plugin.saveLoginCredential !== 'function') {
    throw new Error('NATIVE_BIOMETRIC_UNAVAILABLE');
  }
  const res = await plugin.saveLoginCredential(opts);
  return {
    saved: Boolean(res?.saved),
    cancelled: Boolean(res?.cancelled),
  };
}

export async function unlockNativeBiometricLogin(): Promise<{
  authenticated: boolean;
  cancelled: boolean;
  uid?: string;
  email?: string;
  provider?: 'password' | 'google';
  displayName?: string;
  password?: string;
}> {
  const plugin = getCapacitor()?.Plugins?.BiometricAuth;
  if (!plugin || typeof plugin.signInWithBiometric !== 'function') {
    throw new Error('NATIVE_BIOMETRIC_UNAVAILABLE');
  }
  const res = await plugin.signInWithBiometric();
  return {
    authenticated: Boolean(res?.authenticated),
    cancelled: Boolean(res?.cancelled),
    uid: typeof res?.uid === 'string' ? res.uid : undefined,
    email: typeof res?.email === 'string' ? res.email : undefined,
    provider:
      res?.provider === 'google' || res?.provider === 'password' ? res.provider : undefined,
    displayName: typeof res?.displayName === 'string' ? res.displayName : undefined,
    password: typeof res?.password === 'string' ? res.password : undefined,
  };
}

export async function clearNativeBiometricLogin(): Promise<void> {
  const plugin = getCapacitor()?.Plugins?.BiometricAuth;
  if (!plugin || typeof plugin.clearSavedLoginCredential !== 'function') return;
  try {
    await plugin.clearSavedLoginCredential();
  } catch {
    // ignore
  }
}

/**
 * Syncs native Android/iOS top status bar and bottom navigation bar colors &
 * icon contrast using Capacitor SystemBars + our NativeThemeBars plugin.
 */
export async function syncNativeStatusBar(isDark: boolean, backgroundColor: string): Promise<void> {
  if (!isNativeCapacitor()) return;
  const plugins = getCapacitor()?.Plugins;
  if (!plugins) return;

  try {
    const nativeThemeBars = plugins.NativeThemeBars;
    if (nativeThemeBars && typeof nativeThemeBars.setBars === 'function') {
      await nativeThemeBars.setBars({ color: backgroundColor, isDark }).catch(() => {});
      return;
    }

    const systemBars = plugins.SystemBars;
    if (systemBars && typeof systemBars.setStyle === 'function') {
      await systemBars.setStyle({ style: isDark ? 'DARK' : 'LIGHT' }).catch(() => {});
    }

    const statusBar = plugins.StatusBar;
    if (statusBar) {
      if (typeof statusBar.setOverlaysWebView === 'function') {
        await statusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
      }
      if (typeof statusBar.setStyle === 'function') {
        await statusBar.setStyle({ style: isDark ? 'DARK' : 'LIGHT' }).catch(() => {});
      }
      if (typeof statusBar.setBackgroundColor === 'function') {
        await statusBar.setBackgroundColor({ color: backgroundColor }).catch(() => {});
      }
    }
  } catch {
    // ignore native status bar errors
  }
}

export async function subscribeNativeAppLifecycle(handlers: {
  onPause?: () => void;
  onResume?: () => void;
}): Promise<() => void> {
  if (typeof window === 'undefined') return () => {};
  const handles: CapacitorPluginHandle[] = [];
  const onVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      handlers.onResume?.();
    } else if (document.visibilityState === 'hidden') {
      handlers.onPause?.();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const appPlugin = getCapacitor()?.Plugins?.App;
  if (appPlugin && typeof appPlugin.addListener === 'function') {
    try {
      const h = await appPlugin.addListener('appStateChange', ({ isActive }) => {
        if (isActive) {
          handlers.onResume?.();
        } else {
          handlers.onPause?.();
        }
      });
      if (h) handles.push(h);
    } catch {
      // ignore
    }
  }

  return () => {
    document.removeEventListener('visibilitychange', onVisibilityChange);
    handles.forEach((h) => {
      try {
        void h.remove?.();
      } catch {
        // ignore
      }
    });
  };
}

export async function subscribeNativeAppResume(onResume: () => void): Promise<() => void> {
  return subscribeNativeAppLifecycle({ onResume });
}

export function hasNativeCallLogSyncPlugin(): boolean {
  const cap = getCapacitor();
  if (!cap) return false;
  return typeof cap.Plugins?.CallLogSync?.syncCallLog === 'function';
}

export function hasNativeCallLogPlugin(): boolean {
  const cap = getCapacitor();
  if (!cap) return false;
  return (
    typeof cap.Plugins?.CallLogSync?.syncCallLog === 'function' ||
    typeof cap.Plugins?.CallLog?.getRecentCalls === 'function'
  );
}

function normaliseNativeDirection(raw?: string): CallDirection {
  const lower = (raw || '').toLowerCase();
  if (lower === 'incoming') return 'incoming';
  if (lower === 'outgoing') return 'outgoing';
  if (lower === 'rejected') return 'rejected';
  if (lower === 'blocked') return 'blocked';
  if (lower === 'voicemail') return 'voicemail';
  return 'missed';
}

function normaliseNativeSim(raw?: string | null): SimSlot {
  if (raw === 'SIM 1' || raw === 'SIM 2') return raw;
  return null;
}

function mapNativeCallEntries(rawList: NativeCallLogEntry[]): CallRecord[] {
  return rawList
    .filter((item) => item && typeof item.number === 'string' && item.number.trim().length > 0)
    .map((item) => {
      const rawDir = (item.direction || '').toLowerCase();
      return {
        id: item.id ? String(item.id) : `android_${item.timestamp ?? Date.now()}_${item.number}`,
        number: String(item.number).trim(),
        name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : null,
        direction: normaliseNativeDirection(rawDir),
        sim: normaliseNativeSim(item.sim),
        timestamp: Number(item.timestamp) || Date.now(),
        duration: Math.max(0, Math.round(Number(item.duration) || 0)),
        note: null,
        tag: null,
      };
    });
}

export async function getDeviceCallLogStats(): Promise<DeviceCallLogStats | null> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.getDeviceCallLogStats !== 'function') return null;
  try {
    const res = await plugin.getDeviceCallLogStats();
    return {
      totalRows: Math.max(0, Number(res?.totalRows) || 0),
      withNumberCount: Math.max(0, Number(res?.withNumberCount) || 0),
      hiddenCount: Math.max(0, Number(res?.hiddenCount) || 0),
      maxCallId: Math.max(0, Number(res?.maxCallId) || 0),
      lastWebSyncedId: Math.max(0, Number(res?.lastWebSyncedId) || 0),
    };
  } catch {
    return null;
  }
}

export async function getNativeActiveSims(): Promise<NativeActiveSimInfo[]> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.getActiveSims !== 'function') return [];
  try {
    const res = await plugin.getActiveSims();
    const list = Array.isArray(res?.sims) ? res.sims : [];
    return list
      .filter((item): item is Partial<NativeActiveSimInfo> & { slot: 'SIM 1' | 'SIM 2' } =>
        item?.slot === 'SIM 1' || item?.slot === 'SIM 2',
      )
      .map((item) => {
        const rawDetected = String(item.detectedCarrier || '').trim().toUpperCase();
        const detectedCarrier: 'ETC' | 'SFC' | 'other' =
          rawDetected === 'ETC' ? 'ETC' : rawDetected === 'SFC' ? 'SFC' : 'other';
        return {
          slot: item.slot,
          carrierName: String(item.carrierName || '').trim(),
          displayName: String(item.displayName || '').trim(),
          subscriptionId: Number(item.subscriptionId) || 0,
          mcc: String(item.mcc || '').trim(),
          mnc: String(item.mnc || '').trim(),
          detectedCarrier,
        };
      });
  } catch {
    return [];
  }
}

export async function syncNativeCallLogIncremental(opts?: {
  sinceId?: number;
  fullResync?: boolean;
  includeHiddenNumbers?: boolean;
  sim1Enabled?: boolean;
  sim2Enabled?: boolean;
  pageSize?: number;
  maxPages?: number;
  onProgress?: (loadedCount: number, page: number) => void;
}): Promise<{
  calls: CallRecord[];
  returnedCallIds: string[];
  lastWebSyncedId: number;
  maxCallId: number;
  reachedPageCap: boolean;
}> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.syncCallLog !== 'function') {
    return {
      calls: [],
      returnedCallIds: [],
      lastWebSyncedId: 0,
      maxCallId: 0,
      reachedPageCap: false,
    };
  }

  let pageSize = Math.max(100, Math.min(2000, Math.round(opts?.pageSize ?? 500)));
  const maxPages = Math.max(50, Math.min(10000, Math.round(opts?.maxPages ?? 5000))); // Up to 2,500,000+ call logs
  const allCalls: CallRecord[] = [];
  const seenIds = new Set<string>();
  const returnedIdSet = new Set<string>();
  let firstLastWebSyncedId = 0;
  let highestCallId = 0;
  let cursorBeforeId: number | undefined;
  let reachedPageCap = false;

  for (let page = 0; page < maxPages; page += 1) {
    let res: Awaited<ReturnType<NonNullable<typeof plugin.syncCallLog>>> | null = null;
    let lastPageError: unknown = null;

    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        res = await plugin.syncCallLog({
          ...(typeof opts?.sinceId === 'number' ? { sinceId: opts.sinceId } : {}),
          ...(typeof opts?.fullResync === 'boolean' ? { fullResync: opts.fullResync } : {}),
          ...(typeof opts?.includeHiddenNumbers === 'boolean'
            ? { includeHiddenNumbers: opts.includeHiddenNumbers }
            : {}),
          ...(typeof opts?.sim1Enabled === 'boolean' ? { sim1Enabled: opts.sim1Enabled } : {}),
          ...(typeof opts?.sim2Enabled === 'boolean' ? { sim2Enabled: opts.sim2Enabled } : {}),
          ...(typeof cursorBeforeId === 'number' ? { beforeId: cursorBeforeId } : {}),
          limit: pageSize,
        });
        lastPageError = null;
        break;
      } catch (err) {
        lastPageError = err;
        if (pageSize > 200) {
          pageSize = Math.max(200, Math.floor(pageSize / 2));
        } else {
          break;
        }
      }
    }

    if (lastPageError || !res) {
      if (allCalls.length > 0) {
        reachedPageCap = true;
        break;
      }
      throw lastPageError instanceof Error
        ? lastPageError
        : new Error(String(lastPageError || 'Native call-log sync failed.'));
    }

    const rawList = Array.isArray(res?.calls) ? res.calls : [];
    if (page === 0) {
      firstLastWebSyncedId = Number(res?.lastWebSyncedId) || 0;
      highestCallId = Number(res?.maxCallId) || 0;
    } else {
      highestCallId = Math.max(highestCallId, Number(res?.maxCallId) || 0);
    }

    if (Array.isArray(res?.returnedCallIds)) {
      for (let i = 0; i < res.returnedCallIds.length; i += 1) {
        const clean = String(res.returnedCallIds[i]).trim();
        if (clean) returnedIdSet.add(clean);
      }
    }

    if (rawList.length > 0) {
      const mapped = mapNativeCallEntries(rawList);
      for (let i = 0; i < mapped.length; i += 1) {
        const entry = mapped[i];
        if (!seenIds.has(entry.id)) {
          seenIds.add(entry.id);
          allCalls.push(entry);
        }
      }
      opts?.onProgress?.(allCalls.length, page + 1);
    }

    const hasMore = Boolean(res?.hasMore);
    const minCallId = Number(res?.minCallId) || 0;
    if (!hasMore || minCallId <= 0) {
      break;
    }
    if (typeof cursorBeforeId === 'number' && minCallId >= cursorBeforeId) {
      break;
    }
    if (page === maxPages - 1) {
      reachedPageCap = true;
    }
    cursorBeforeId = minCallId;
  }

  return {
    calls: allCalls,
    returnedCallIds: Array.from(returnedIdSet),
    lastWebSyncedId: firstLastWebSyncedId,
    maxCallId: highestCallId,
    reachedPageCap,
  };
}

export async function acknowledgeNativeSyncedCalls(
  maxCallId: number,
  reset = false,
): Promise<void> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.acknowledgeSyncedCalls !== 'function') return;
  try {
    await plugin.acknowledgeSyncedCalls({ maxCallId, reset });
  } catch {
    // ignore native ack error
  }
}

export async function getCallLogSyncPermissionStatus(): Promise<NativeCallLogSyncPermissionStatus | null> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.getPermissionStatus !== 'function') return null;
  try {
    const res = await plugin.getPermissionStatus();
    const toState = (v?: string): 'granted' | 'denied' | 'prompt' =>
      v === 'granted' ? 'granted' : v === 'denied' ? 'denied' : 'prompt';
    return {
      callLog: toState(res?.callLog),
      phoneState: toState(res?.phoneState),
      notifications: toState(res?.notifications),
      exactAlarm: res?.exactAlarm === 'granted' ? 'granted' : 'denied',
      batteryOptimizationIgnored: Boolean(res?.batteryOptimizationIgnored),
      allCoreGranted: Boolean(res?.allCoreGranted),
    };
  } catch {
    return null;
  }
}

export async function requestCallLogSyncPermissions(): Promise<NativeCallLogSyncPermissionStatus | null> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.requestPermissions !== 'function') return null;
  try {
    const res = await plugin.requestPermissions();
    const toState = (v?: string): 'granted' | 'denied' | 'prompt' =>
      v === 'granted' ? 'granted' : v === 'denied' ? 'denied' : 'prompt';
    return {
      callLog: toState(res?.callLog),
      phoneState: toState(res?.phoneState),
      notifications: toState(res?.notifications),
      exactAlarm: res?.exactAlarm === 'granted' ? 'granted' : 'denied',
      batteryOptimizationIgnored: Boolean(res?.batteryOptimizationIgnored),
      allCoreGranted: Boolean(res?.allCoreGranted),
    };
  } catch {
    return null;
  }
}

export async function openExactAlarmSettings(): Promise<boolean> {
  const plugins = getCapacitor()?.Plugins;
  const callLogSync = plugins?.CallLogSync;
  if (callLogSync && typeof callLogSync.openExactAlarmSettings === 'function') {
    try {
      const res = await callLogSync.openExactAlarmSettings();
      if (res?.opened) return true;
    } catch {
      // fall through to AppNotifications
    }
  }
  const appNotifs = plugins?.AppNotifications;
  if (appNotifs && typeof appNotifs.openExactAlarmSettings === 'function') {
    try {
      const res = await appNotifs.openExactAlarmSettings();
      return Boolean(res?.opened);
    } catch {
      return false;
    }
  }
  return false;
}

export async function openBatteryOptimizationSettings(): Promise<boolean> {
  const plugins = getCapacitor()?.Plugins;
  const callLogSync = plugins?.CallLogSync;
  if (callLogSync && typeof callLogSync.openBatteryOptimizationSettings === 'function') {
    try {
      const res = await callLogSync.openBatteryOptimizationSettings();
      if (res?.opened) return true;
    } catch {
      // fall through to AppNotifications
    }
  }
  const appNotifs = plugins?.AppNotifications;
  if (appNotifs && typeof appNotifs.openBatteryOptimizationSettings === 'function') {
    try {
      const res = await appNotifs.openBatteryOptimizationSettings();
      return Boolean(res?.opened);
    } catch {
      return false;
    }
  }
  return false;
}

export async function openAutostartSettings(): Promise<boolean> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.openAutostartSettings !== 'function') return false;
  try {
    const res = await plugin.openAutostartSettings();
    return Boolean(res?.opened);
  } catch {
    return false;
  }
}

export async function getNativeDeviceBrandInfo(): Promise<NativeDeviceBrandInfo | null> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.getDeviceBrandInfo !== 'function') return null;
  try {
    const res = await plugin.getDeviceBrandInfo();
    return {
      manufacturer: String(res?.manufacturer || ''),
      brand: String(res?.brand || ''),
      model: String(res?.model || ''),
      oemFamily: String(res?.oemFamily || 'Android'),
      isAggressiveOem: Boolean(res?.isAggressiveOem),
      batteryOptimizationIgnored: Boolean(res?.batteryOptimizationIgnored),
    };
  } catch {
    return null;
  }
}

export async function getInstalledMessagingApps(): Promise<InstalledMessagingApps> {
  if (!isNativeCapacitor()) {
    return { whatsapp: true, telegram: true, instagram: true };
  }
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.getInstalledMessagingApps !== 'function') {
    return { whatsapp: true, telegram: true, instagram: true };
  }
  try {
    const res = await plugin.getInstalledMessagingApps();
    return {
      whatsapp: Boolean(res?.whatsapp),
      telegram: Boolean(res?.telegram),
      instagram: Boolean(res?.instagram),
    };
  } catch {
    return { whatsapp: true, telegram: true, instagram: true };
  }
}

export async function updateNativeMissedCallSettings(opts: {
  enabled: boolean;
  delayMinutes: 5 | 7 | 10;
  outgoingReminderEnabled?: boolean;
  outgoingReminderDelayMinutes?: 5 | 10 | 15 | 30;
  quietHoursEnabled: boolean;
  quietStartHour: number;
  quietEndHour: number;
  onlySavedContacts?: boolean;
  savedNumberKeys?: string[];
  sim1Enabled?: boolean;
  sim2Enabled?: boolean;
}): Promise<void> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.updateMissedCallSettings !== 'function') return;
  try {
    await plugin.updateMissedCallSettings(opts);
  } catch {
    // ignore native settings sync error
  }
}

export async function markNativeMissedCallReturned(number: string): Promise<void> {
  const plugin = getCapacitor()?.Plugins?.CallLogSync;
  if (!plugin || typeof plugin.markMissedCallReturned !== 'function') return;
  try {
    await plugin.markMissedCallReturned({ number });
  } catch {
    // ignore
  }
}

export async function fetchNativeRecentCalls(sinceMs = 0): Promise<CallRecord[]> {
  if (hasNativeCallLogSyncPlugin()) {
    const res = await syncNativeCallLogIncremental({ fullResync: sinceMs <= 0 });
    return res.calls;
  }
  const plugin = getCapacitor()?.Plugins?.CallLog;
  if (!plugin || typeof plugin.getRecentCalls !== 'function') return [];
  const res = await plugin.getRecentCalls({ since: sinceMs });
  const rawList = Array.isArray(res?.calls) ? res.calls : [];
  return mapNativeCallEntries(rawList);
}

export async function subscribeNativeCallLog(
  onChanged: () => void,
): Promise<() => void> {
  const cap = getCapacitor();
  const callLogSync = cap?.Plugins?.CallLogSync;
  const callLog = cap?.Plugins?.CallLog;
  const activePlugin = callLogSync || callLog;
  if (!activePlugin) return () => {};

  const handles: CapacitorPluginHandle[] = [];
  try {
    if (typeof activePlugin.startListening === 'function') {
      await activePlugin.startListening().catch(() => {});
    }
    if (typeof activePlugin.addListener === 'function') {
      const h = await activePlugin.addListener('callLogChanged', onChanged);
      if (h) handles.push(h);
    }
    const appPlugin = cap?.Plugins?.App;
    if (appPlugin && typeof appPlugin.addListener === 'function') {
      const h = await appPlugin.addListener('appStateChange', ({ isActive }) => {
        if (isActive) onChanged();
      });
      if (h) handles.push(h);
    }
  } catch {
    // ignore listener setup errors
  }

  return () => {
    handles.forEach((h) => {
      try {
        void h.remove?.();
      } catch {
        // ignore
      }
    });
    try {
      void activePlugin.stopListening?.();
    } catch {
      // ignore
    }
  };
}

export function hasNativeNotificationsPlugin(): boolean {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  return Boolean(
    plugin &&
      (typeof plugin.getPermissionStatus === 'function' ||
        typeof plugin.showNotification === 'function'),
  );
}

function normalisePermState(raw?: string): NativeAppNotificationPermissionState {
  if (raw === 'granted') return 'granted';
  if (raw === 'denied') return 'denied';
  return 'prompt';
}

export async function getNativeNotificationPermission(): Promise<
  NativeAppNotificationPermissionState | 'unsupported'
> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.getPermissionStatus !== 'function') {
    return 'unsupported';
  }
  try {
    const res = await plugin.getPermissionStatus();
    return normalisePermState(res?.state);
  } catch {
    return 'unsupported';
  }
}

export async function requestNativeNotificationPermission(): Promise<
  NativeAppNotificationPermissionState | 'unsupported'
> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.requestPermission !== 'function') {
    return 'unsupported';
  }
  try {
    const res = await plugin.requestPermission();
    return normalisePermState(res?.state);
  } catch {
    return 'denied';
  }
}

export function hashNotificationId(key: string): number {
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0;
  }
  return Math.abs(hash % 99_999_000) + 100;
}

export async function showNativeNotification(
  idKey: string,
  title: string,
  body: string,
  meta?: NotificationMeta,
): Promise<boolean> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.showNotification !== 'function') return false;
  try {
    await plugin.showNotification({
      id: hashNotificationId(idKey),
      idKey,
      title,
      body,
      category: meta?.category ?? 'other',
      number: meta?.number ?? null,
      contactKey: meta?.contactKey ?? null,
      eventId: meta?.eventId ?? null,
      muteKey: meta?.muteKey ?? null,
      wishText: meta?.wishText ?? null,
      occasionType: meta?.occasionType ?? null,
      occasionKey: meta?.occasionKey ?? null,
    });
    return true;
  } catch {
    return false;
  }
}

export type NativeScheduleResult = {
  scheduled: boolean;
  mode: 'alarm_clock' | 'exact' | 'inexact' | 'immediate' | 'unavailable';
};

export async function scheduleNativeNotificationDetailed(
  idKey: string,
  title: string,
  body: string,
  triggerAtMs: number,
  meta?: NotificationMeta,
): Promise<NativeScheduleResult> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.scheduleNotification !== 'function') {
    return { scheduled: false, mode: 'unavailable' };
  }
  try {
    const res = await plugin.scheduleNotification({
      id: hashNotificationId(idKey),
      idKey,
      title,
      body,
      triggerAtMs,
      category: meta?.category ?? 'schedule',
      number: meta?.number ?? null,
      contactKey: meta?.contactKey ?? null,
      eventId: meta?.eventId ?? null,
      muteKey: meta?.muteKey ?? null,
      wishText: meta?.wishText ?? null,
      occasionType: meta?.occasionType ?? null,
      occasionKey: meta?.occasionKey ?? null,
    });
    const rawMode = res && typeof res === 'object' ? res.mode : undefined;
    const mode: NativeScheduleResult['mode'] =
      rawMode === 'alarm_clock' ||
      rawMode === 'exact' ||
      rawMode === 'inexact' ||
      rawMode === 'immediate' ||
      rawMode === 'unavailable'
        ? rawMode
        : 'exact';
    const scheduled =
      res && typeof res === 'object' && typeof res.scheduled === 'boolean'
        ? res.scheduled
        : mode !== 'unavailable';
    return { scheduled, mode };
  } catch {
    return { scheduled: false, mode: 'unavailable' };
  }
}

export async function scheduleNativeNotification(
  idKey: string,
  title: string,
  body: string,
  triggerAtMs: number,
  meta?: NotificationMeta,
): Promise<boolean> {
  const res = await scheduleNativeNotificationDetailed(idKey, title, body, triggerAtMs, meta);
  return res.scheduled;
}

export async function cancelNativeNotification(
  idKey: string,
  options?: { keepDisplayed?: boolean },
): Promise<void> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.cancelNotification !== 'function') return;
  try {
    await plugin.cancelNotification({
      id: hashNotificationId(idKey),
      keepDisplayed: Boolean(options?.keepDisplayed),
    });
  } catch {
    // ignore
  }
}

export async function consumeDeliveredNativeNotificationKeys(): Promise<string[]> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.getDeliveredKeys !== 'function') return [];
  try {
    const res = await plugin.getDeliveredKeys();
    return Array.isArray(res?.keys)
      ? res.keys.filter((k): k is string => typeof k === 'string' && k.trim().length > 0)
      : [];
  } catch {
    return [];
  }
}

export type NativeAlarmReliabilityStatus = {
  ready: boolean;
  notifications: NativeAppNotificationPermissionState | 'unsupported';
  exactAlarm: 'granted' | 'denied';
  batteryOptimizationIgnored: boolean;
  oemFamily: string;
  isAggressiveOem: boolean;
};

export async function getNativeAlarmReliabilityStatus(): Promise<NativeAlarmReliabilityStatus> {
  if (!isNativeCapacitor()) {
    return {
      ready: false,
      notifications: 'unsupported',
      exactAlarm: 'granted',
      batteryOptimizationIgnored: true,
      oemFamily: 'Web',
      isAggressiveOem: false,
    };
  }
  const appNotifs = getCapacitor()?.Plugins?.AppNotifications;
  if (appNotifs && typeof appNotifs.getAlarmReliabilityStatus === 'function') {
    try {
      const res = await appNotifs.getAlarmReliabilityStatus();
      return {
        ready: true,
        notifications: normalisePermState(res?.notifications),
        exactAlarm: res?.exactAlarm === 'granted' ? 'granted' : 'denied',
        batteryOptimizationIgnored: Boolean(res?.batteryOptimizationIgnored),
        oemFamily: String(res?.oemFamily || 'Android'),
        isAggressiveOem: Boolean(res?.isAggressiveOem),
      };
    } catch {
      // fall through to CallLogSync
    }
  }
  const [perm, brand, notif] = await Promise.all([
    getCallLogSyncPermissionStatus(),
    getNativeDeviceBrandInfo(),
    getNativeNotificationPermission(),
  ]);
  if (perm || brand) {
    return {
      ready: true,
      notifications: perm ? perm.notifications : notif,
      exactAlarm: perm?.exactAlarm === 'granted' ? 'granted' : 'denied',
      batteryOptimizationIgnored: Boolean(
        perm?.batteryOptimizationIgnored ?? brand?.batteryOptimizationIgnored,
      ),
      oemFamily: brand?.oemFamily || 'Android',
      isAggressiveOem: Boolean(brand?.isAggressiveOem),
    };
  }
  return {
    ready: false,
    notifications: notif,
    exactAlarm: 'denied',
    batteryOptimizationIgnored: false,
    oemFamily: 'Android',
    isAggressiveOem: false,
  };
}

export async function rescheduleNativeScheduledAlarms(): Promise<number> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.rescheduleScheduledAlarms !== 'function') return 0;
  try {
    const res = await plugin.rescheduleScheduledAlarms();
    return typeof res?.rescheduled === 'number' ? res.rescheduled : 0;
  } catch {
    return 0;
  }
}

export async function updateNativeMorningSummarySettings(opts: {
  enabled: boolean;
  hour: number;
  sim1RatePerMin: number;
  sim2RatePerMin: number;
  billingMode: 'per-second' | 'per-minute';
  lang: 'english' | 'amharic';
}): Promise<boolean> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.updateMorningSummarySettings !== 'function') return false;
  try {
    const res = await plugin.updateMorningSummarySettings(opts);
    return Boolean(res?.saved);
  } catch {
    return false;
  }
}

export async function consumePendingNotificationActions(): Promise<NotificationActionEvent[]> {
  const plugin = getCapacitor()?.Plugins?.AppNotifications;
  if (!plugin || typeof plugin.getPendingActions !== 'function') return [];
  try {
    const res = await plugin.getPendingActions();
    return Array.isArray(res?.actions) ? res.actions : [];
  } catch {
    return [];
  }
}

export async function subscribeNativeNotificationActions(
  onAction: (event: NotificationActionEvent) => void,
): Promise<() => void> {
  const cap = getCapacitor();
  const plugin = cap?.Plugins?.AppNotifications;
  if (!plugin) return () => {};

  const handles: CapacitorPluginHandle[] = [];
  const flushPending = async () => {
    const pending = await consumePendingNotificationActions();
    pending.forEach(onAction);
  };

  try {
    await flushPending();
    if (typeof plugin.addListener === 'function') {
      const h = await plugin.addListener('notificationAction', onAction);
      if (h) handles.push(h);
    }
    const appPlugin = cap?.Plugins?.App;
    if (appPlugin && typeof appPlugin.addListener === 'function') {
      const h = await appPlugin.addListener('appStateChange', ({ isActive }) => {
        if (isActive) {
          void flushPending();
        }
      });
      if (h) handles.push(h);
    }
  } catch {
    // ignore listener errors
  }

  return () => {
    handles.forEach((h) => {
      try {
        void h.remove?.();
      } catch {
        // ignore
      }
    });
  };
}

export function hasNativeFileExportPlugin(): boolean {
  return typeof getCapacitor()?.Plugins?.FileExport?.saveAndShare === 'function';
}

export function hasNativeChunkedFileExportPlugin(): boolean {
  const plugin = getCapacitor()?.Plugins?.FileExport;
  return Boolean(
    plugin &&
      typeof plugin.beginChunkedSave === 'function' &&
      typeof plugin.appendChunk === 'function' &&
      typeof plugin.finishChunkedSave === 'function',
  );
}

function bytesToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

export async function runNativeFileExport(opts: {
  filename: string;
  mimeType: string;
  base64Data: string;
  shareTitle?: string;
  openShare?: boolean;
}): Promise<{ saved?: boolean; shared?: boolean; path?: string } | null> {
  const plugin = getCapacitor()?.Plugins?.FileExport;
  if (!plugin || typeof plugin.saveAndShare !== 'function') return null;
  return plugin.saveAndShare(opts);
}

export async function runNativeChunkedFileExport(opts: {
  filename: string;
  mimeType: string;
  bytes: Uint8Array;
  shareTitle?: string;
  openShare?: boolean;
}): Promise<{ saved?: boolean; shared?: boolean; path?: string } | null> {
  const plugin = getCapacitor()?.Plugins?.FileExport;
  if (
    !plugin ||
    typeof plugin.beginChunkedSave !== 'function' ||
    typeof plugin.appendChunk !== 'function' ||
    typeof plugin.finishChunkedSave !== 'function'
  ) {
    return null;
  }

  const started = await plugin.beginChunkedSave({ filename: opts.filename });
  const transferId = started?.transferId;
  if (!transferId) return null;

  // 192 KB raw bytes (~256 KB base64) per bridge call avoids Android Binder limits
  const chunkBytes = 192 * 1024;
  for (let offset = 0; offset < opts.bytes.length; offset += chunkBytes) {
    const slice = opts.bytes.subarray(offset, Math.min(opts.bytes.length, offset + chunkBytes));
    await plugin.appendChunk({
      transferId,
      base64Chunk: bytesToBase64(slice),
    });
  }

  return plugin.finishChunkedSave({
    transferId,
    filename: opts.filename,
    mimeType: opts.mimeType,
    shareTitle: opts.shareTitle,
    openShare: opts.openShare,
  });
}

export async function installDownloadedNativeApk(opts: {
  fileName: string;
  bytes?: Uint8Array | null;
}): Promise<{
  launched: boolean;
  method: 'apk-installer' | 'file-export' | 'browser';
  error?: string;
}> {
  const cap = getCapacitor();
  const apkPlugin = cap?.Plugins?.ApkInstaller;

  try {
    // 1. Save APK to native app storage via chunked FileExport bridge when bytes exist
    let savedPath: string | undefined;
    if (opts.bytes && opts.bytes.length > 0 && hasNativeChunkedFileExportPlugin()) {
      const exportResult = await runNativeChunkedFileExport({
        filename: opts.fileName,
        mimeType: 'application/vnd.android.package-archive',
        bytes: opts.bytes,
        shareTitle: 'Install Call Analyzer Update',
        openShare: typeof apkPlugin?.installApk !== 'function',
      });
      savedPath = exportResult?.path;

      if (typeof apkPlugin?.installApk === 'function') {
        const installRes = await apkPlugin.installApk({
          filePath: savedPath,
          fileName: opts.fileName,
        });
        if (installRes?.launched) {
          return { launched: true, method: 'apk-installer' };
        }
        return {
          launched: false,
          method: 'apk-installer',
          error: installRes?.error,
        };
      }

      if (exportResult?.saved || exportResult?.shared) {
        return { launched: true, method: 'file-export' };
      }
    }

    // 2. If native ApkInstaller plugin exists without chunked FileExport
    if (typeof apkPlugin?.installApk === 'function') {
      const smallBase64 =
        opts.bytes && opts.bytes.length > 0 && opts.bytes.length <= 256 * 1024
          ? bytesToBase64(opts.bytes)
          : undefined;
      const installRes = await apkPlugin.installApk({
        filePath: savedPath,
        fileName: opts.fileName,
        base64Data: smallBase64,
      });
      return {
        launched: Boolean(installRes?.launched),
        method: 'apk-installer',
        error: installRes?.error,
      };
    }

    // 3. Fallback single-call FileExport saveAndShare for smaller APKs
    if (
      isNativeCapacitor() &&
      opts.bytes &&
      opts.bytes.length > 0 &&
      hasNativeFileExportPlugin()
    ) {
      const exportRes = await runNativeFileExport({
        filename: opts.fileName,
        mimeType: 'application/vnd.android.package-archive',
        base64Data: bytesToBase64(opts.bytes),
        shareTitle: 'Install Call Analyzer Update',
        openShare: true,
      });
      if (exportRes?.saved || exportRes?.shared) {
        return { launched: true, method: 'file-export' };
      }
    }
  } catch (err) {
    return {
      launched: false,
      method: isNativeCapacitor() ? 'file-export' : 'browser',
      error: err instanceof Error ? err.message : 'Native APK installer handoff failed.',
    };
  }

  return { launched: false, method: 'browser' };
}

export function hasNativePhoneContactsPlugin(): boolean {
  const cap = getCapacitor();
  if (!cap) return false;
  if (typeof cap.isPluginAvailable === 'function') {
    try {
      if (cap.isPluginAvailable('PhoneContacts')) {
        return typeof cap.Plugins?.PhoneContacts?.pickContact === 'function';
      }
    } catch {
      // fall through
    }
  }
  return typeof cap.Plugins?.PhoneContacts?.pickContact === 'function';
}

export async function pickNativePhoneContacts(): Promise<{
  cancelled: boolean;
  contacts: Array<{ name: string; number: string }>;
}> {
  const plugin = getCapacitor()?.Plugins?.PhoneContacts;
  if (!plugin || typeof plugin.pickContact !== 'function') {
    throw new Error('NATIVE_PHONE_CONTACTS_UNAVAILABLE');
  }
  const res = await plugin.pickContact();
  const list = Array.isArray(res?.contacts)
    ? res.contacts
        .filter((c) => c && typeof c.number === 'string' && c.number.trim().length > 0)
        .map((c) => ({
          name: typeof c.name === 'string' && c.name.trim() ? c.name.trim() : String(c.number).trim(),
          number: String(c.number).trim(),
        }))
    : [];
  return {
    cancelled: Boolean(res?.cancelled),
    contacts: list,
  };
}

export function hasNativeBulkContactsSync(): boolean {
  const cap = getCapacitor();
  if (!cap) return false;
  if (typeof cap.isPluginAvailable === 'function') {
    try {
      if (cap.isPluginAvailable('PhoneContacts')) {
        return typeof cap.Plugins?.PhoneContacts?.getAllContacts === 'function';
      }
    } catch {
      // fall through
    }
  }
  return typeof cap.Plugins?.PhoneContacts?.getAllContacts === 'function';
}

function mapNativePhoneContactsResponse(res: {
  granted?: boolean;
  contacts?: Array<{ name?: string; number?: string; birthday?: string | null }>;
}): {
  granted: boolean;
  contacts: Array<{ name: string; number: string; birthday: string | null }>;
} {
  const granted = res?.granted !== false;
  const list = Array.isArray(res?.contacts)
    ? res.contacts
        .filter((c) => c && typeof c.number === 'string' && c.number.trim().length > 0)
        .map((c) => ({
          name: typeof c.name === 'string' && c.name.trim() ? c.name.trim() : String(c.number).trim(),
          number: String(c.number).trim(),
          birthday: typeof c.birthday === 'string' && c.birthday.trim() ? c.birthday.trim() : null,
        }))
    : [];
  return { granted, contacts: list };
}

export async function syncAllNativePhoneContacts(): Promise<{
  granted: boolean;
  contacts: Array<{ name: string; number: string; birthday: string | null }>;
}> {
  const plugin = getCapacitor()?.Plugins?.PhoneContacts;
  if (!plugin || typeof plugin.getAllContacts !== 'function') {
    throw new Error('NATIVE_BULK_CONTACTS_UNAVAILABLE');
  }
  const res = await plugin.getAllContacts();
  return mapNativePhoneContactsResponse(res);
}

export async function syncAllNativePhoneContactsIfGranted(): Promise<{
  granted: boolean;
  contacts: Array<{ name: string; number: string; birthday: string | null }>;
}> {
  const plugin = getCapacitor()?.Plugins?.PhoneContacts;
  if (!plugin) {
    return { granted: false, contacts: [] };
  }
  if (typeof plugin.getAllContactsIfGranted === 'function') {
    const res = await plugin.getAllContactsIfGranted();
    return mapNativePhoneContactsResponse(res);
  }
  if (typeof plugin.hasContactsPermission === 'function' && typeof plugin.getAllContacts === 'function') {
    const perm = await plugin.hasContactsPermission();
    if (!perm?.granted) return { granted: false, contacts: [] };
    const res = await plugin.getAllContacts();
    return mapNativePhoneContactsResponse(res);
  }
  return { granted: false, contacts: [] };
}

export async function getNativeContactsPermission(): Promise<
  'granted' | 'denied' | 'prompt' | 'unsupported'
> {
  const plugin = getCapacitor()?.Plugins?.PhoneContacts;
  if (!plugin || typeof plugin.hasContactsPermission !== 'function') {
    return 'unsupported';
  }
  try {
    const res = await plugin.hasContactsPermission();
    return res?.granted ? 'granted' : 'prompt';
  } catch {
    return 'unsupported';
  }
}

export async function requestNativeContactsPermission(): Promise<
  'granted' | 'denied' | 'prompt' | 'unsupported'
> {
  const plugin = getCapacitor()?.Plugins?.PhoneContacts;
  if (!plugin) return 'unsupported';
  try {
    if (typeof plugin.requestContactsPermission === 'function') {
      const res = await plugin.requestContactsPermission();
      return res?.granted ? 'granted' : 'denied';
    }
    if (typeof plugin.getAllContacts === 'function') {
      const res = await plugin.getAllContacts();
      return res?.granted ? 'granted' : 'denied';
    }
    return 'unsupported';
  } catch {
    return 'denied';
  }
}

export async function syncNativeHomeWidget(snapshot: {
  ecDateLabel: string;
  unreturnedMissedCount: number;
  missedLabel: string;
  missedValueLabel: string;
  bundleLabel: string;
  bundleRemainingLabel: string;
  bundleStatusLevel: 'ok' | 'low' | 'expired' | 'none';
  lang: 'en' | 'am';
  isDark: boolean;
}): Promise<{ updated: boolean; widgetCount: number }> {
  if (!isNativeCapacitor()) return { updated: false, widgetCount: 0 };
  const plugin = getCapacitor()?.Plugins?.HomeWidgetBridge;
  if (!plugin || typeof plugin.updateSnapshot !== 'function') {
    return { updated: false, widgetCount: 0 };
  }
  try {
    const res = await plugin.updateSnapshot(snapshot);
    return {
      updated: Boolean(res?.updated),
      widgetCount: typeof res?.widgetCount === 'number' ? res.widgetCount : 0,
    };
  } catch {
    return { updated: false, widgetCount: 0 };
  }
}

export async function getNativeHomeWidgetStatus(): Promise<{
  supported: boolean;
  widgetCount: number;
  canPinWidget: boolean;
}> {
  if (!isNativeCapacitor()) {
    return { supported: false, widgetCount: 0, canPinWidget: false };
  }
  const plugin = getCapacitor()?.Plugins?.HomeWidgetBridge;
  if (!plugin || typeof plugin.getStatus !== 'function') {
    return { supported: false, widgetCount: 0, canPinWidget: false };
  }
  try {
    const res = await plugin.getStatus();
    return {
      supported: Boolean(res?.supported),
      widgetCount: typeof res?.widgetCount === 'number' ? res.widgetCount : 0,
      canPinWidget: Boolean(res?.canPinWidget),
    };
  } catch {
    return { supported: false, widgetCount: 0, canPinWidget: false };
  }
}

export async function requestPinNativeHomeWidget(): Promise<boolean> {
  if (!isNativeCapacitor()) return false;
  const plugin = getCapacitor()?.Plugins?.HomeWidgetBridge;
  if (!plugin || typeof plugin.requestPinWidget !== 'function') return false;
  try {
    const res = await plugin.requestPinWidget();
    return Boolean(res?.requested);
  } catch {
    return false;
  }
}
