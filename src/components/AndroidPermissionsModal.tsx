import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BatteryCharging,
  BellRing,
  Check,
  ChevronRight,
  PhoneCall,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  type NativeCallLogSyncPermissionStatus,
  type NativeDeviceBrandInfo,
  getCallLogSyncPermissionStatus,
  getNativeContactsPermission,
  getNativeDeviceBrandInfo,
  hasNativeBulkContactsSync,
  hasNativeCallLogSyncPlugin,
  isNativeCapacitor,
  openAutostartSettings,
  openBatteryOptimizationSettings,
  openExactAlarmSettings,
  requestCallLogSyncPermissions,
  requestNativeContactsPermission,
} from '@/src/lib/capacitor';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';


import { useAlerts } from '@/src/store/callsSlices';
type SetupStep = 'permissions' | 'battery';
type SimplePermState = 'granted' | 'denied' | 'prompt' | 'unsupported';

function StatusText({
  granted,
  grantedLabel = 'Allowed',
  pendingLabel = 'Allow',
}: {
  granted: boolean;
  grantedLabel?: string;
  pendingLabel?: string;
}) {
  if (granted) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0">
        <Check size={13} strokeWidth={2.5} aria-hidden="true" />
        {grantedLabel}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#FF6A00] whitespace-nowrap shrink-0">
      {pendingLabel}
      <ChevronRight size={13} aria-hidden="true" />
    </span>
  );
}

export function AndroidPermissionsModal({
  open,
  initialStep = 'permissions',
  onClose,
  onCompleted,
}: {
  open: boolean;
  initialStep?: SetupStep;
  onClose: () => void;
  onCompleted: () => void;
}) {
  useLockBodyScroll(open);
  const {
    notificationPermission,
    requestAlertPermissions,
    refreshNativeAlarmReliability,
  } = useAlerts();

  const [status, setStatus] = useState<NativeCallLogSyncPermissionStatus | null>(null);
  const [contactsPerm, setContactsPerm] = useState<SimplePermState>('prompt');
  const [brandInfo, setBrandInfo] = useState<NativeDeviceBrandInfo | null>(null);
  const [requesting, setRequesting] = useState(false);
  const [showAutostartHint, setShowAutostartHint] = useState(initialStep === 'battery');

  const isNative = isNativeCapacitor();
  const hasCallSync = hasNativeCallLogSyncPlugin();
  const hasContactsSync = hasNativeBulkContactsSync();

  useBackHandler({
    id: 'android-permissions-modal',
    active: open,
    priority: 65,
    onBack: onClose,
  });

  const refreshStatus = useCallback(async () => {
    const [permStatus, contactStatus, brand] = await Promise.all([
      hasCallSync ? getCallLogSyncPermissionStatus() : Promise.resolve(null),
      hasContactsSync ? getNativeContactsPermission() : Promise.resolve('unsupported' as const),
      hasCallSync ? getNativeDeviceBrandInfo() : Promise.resolve(null),
    ]);
    if (permStatus) setStatus(permStatus);
    setContactsPerm(contactStatus);
    if (brand) {
      setBrandInfo(brand);
      if (brand.isAggressiveOem) {
        setShowAutostartHint(true);
      }
    }
    void refreshNativeAlarmReliability();
  }, [hasCallSync, hasContactsSync, refreshNativeAlarmReliability]);

  useEffect(() => {
    if (!open) return;
    setShowAutostartHint(initialStep === 'battery');
    void refreshStatus();
  }, [open, initialStep, refreshStatus]);

  useEffect(() => {
    if (!open) return;
    const onFocus = () => void refreshStatus();
    const onVis = () => {
      if (document.visibilityState === 'visible') {
        void refreshStatus();
      }
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [open, refreshStatus]);

  if (!open) return null;

  const callsGranted = hasCallSync
    ? status?.callLog === 'granted' && status?.phoneState === 'granted'
    : true;
  const contactsGranted = hasContactsSync ? contactsPerm === 'granted' : true;
  const notificationsGranted = hasCallSync
    ? status?.notifications === 'granted'
    : notificationPermission === 'granted';
  const exactAlarmGranted = hasCallSync ? status?.exactAlarm === 'granted' : true;
  const batteryExempt = hasCallSync ? Boolean(status?.batteryOptimizationIgnored) : true;

  const coreReady = callsGranted && notificationsGranted && contactsGranted;
  const allReady = coreReady && exactAlarmGranted && batteryExempt;

  const handleRequestAll = async () => {
    setRequesting(true);
    try {
      let nextCallStatus = status;
      let nextWebNotif = notificationPermission;
      if (hasCallSync && (!callsGranted || !notificationsGranted)) {
        nextCallStatus = await requestCallLogSyncPermissions();
        if (nextCallStatus) setStatus(nextCallStatus);
      } else if (!hasCallSync && !notificationsGranted) {
        nextWebNotif = await requestAlertPermissions();
      }

      let nextContacts = contactsPerm;
      if (hasContactsSync && contactsPerm !== 'granted') {
        nextContacts = await requestNativeContactsPermission();
        setContactsPerm(nextContacts);
      }

      await refreshStatus();

      const coreNowReady =
        (!hasCallSync || Boolean(nextCallStatus?.allCoreGranted)) &&
        (!hasContactsSync || nextContacts === 'granted') &&
        (hasCallSync || nextWebNotif === 'granted');

      if (coreNowReady && (!hasCallSync || nextCallStatus?.exactAlarm === 'granted')) {
        onCompleted();
        if (!hasCallSync || nextCallStatus?.batteryOptimizationIgnored) {
          onClose();
        }
      }
    } finally {
      setRequesting(false);
    }
  };

  const handleRequestCallsRow = async () => {
    if (!hasCallSync || callsGranted || requesting) return;
    setRequesting(true);
    try {
      const next = await requestCallLogSyncPermissions();
      if (next) setStatus(next);
    } finally {
      setRequesting(false);
    }
  };

  const handleRequestContactsRow = async () => {
    if (!hasContactsSync || contactsGranted || requesting) return;
    setRequesting(true);
    try {
      const next = await requestNativeContactsPermission();
      setContactsPerm(next);
    } finally {
      setRequesting(false);
    }
  };

  const handleRequestNotificationsRow = async () => {
    if (notificationsGranted || requesting) return;
    setRequesting(true);
    try {
      if (hasCallSync) {
        const next = await requestCallLogSyncPermissions();
        if (next) setStatus(next);
      } else {
        await requestAlertPermissions();
      }
    } finally {
      setRequesting(false);
    }
  };

  const handleOpenExactAlarm = async () => {
    await openExactAlarmSettings();
    setTimeout(() => void refreshStatus(), 500);
  };

  const handleBatteryExemption = async () => {
    await openBatteryOptimizationSettings();
    setTimeout(() => void refreshStatus(), 600);
  };

  const handleFinish = () => {
    void refreshNativeAlarmReliability();
    onCompleted();
    onClose();
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-50 bg-[#08246B]/55 dark:bg-black/75 flex items-end sm:items-center justify-center p-3 pb-[calc(0.75rem+var(--ca-inset-bottom))] overflow-y-auto overscroll-contain"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="android-setup-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[380px] rounded-3xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3.5 shadow-2xl my-auto"
      >
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
              <ShieldCheck size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="android-setup-title"
                className="text-sm font-bold text-[#08246B] dark:text-white leading-tight"
              >
                App Permissions
              </h2>
              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                Private on-device access for sync &amp; alerts.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close permissions"
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors shrink-0"
          >
            <X size={17} />
          </button>
        </div>

        <div className="rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] divide-y divide-[#DDE4EA]/80 dark:divide-[var(--dark-border)] overflow-hidden">
          {hasCallSync && (
            <button
              type="button"
              disabled={callsGranted || requesting}
              onClick={() => void handleRequestCallsRow()}
              className="w-full min-h-[52px] px-3 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-white/70 dark:hover:bg-[var(--dark-surface)]/70 disabled:hover:bg-transparent transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] shrink-0">
                  <PhoneCall size={15} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight">
                    Calls &amp; SIM
                  </p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                    Sync dual-SIM call history
                  </p>
                </div>
              </div>
              <StatusText granted={callsGranted} />
            </button>
          )}

          <button
            type="button"
            disabled={!hasContactsSync || contactsGranted || requesting}
            onClick={() => void handleRequestContactsRow()}
            className="w-full min-h-[52px] px-3 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-white/70 dark:hover:bg-[var(--dark-surface)]/70 disabled:hover:bg-transparent transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] shrink-0">
                <Users size={15} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight">
                  Contacts
                </p>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                  Match caller names &amp; birthdays
                </p>
              </div>
            </div>
            <StatusText
              granted={hasContactsSync ? contactsGranted : true}
              grantedLabel={hasContactsSync ? 'Allowed' : 'On pick'}
            />
          </button>

          <button
            type="button"
            disabled={notificationsGranted || requesting}
            onClick={() => void handleRequestNotificationsRow()}
            className="w-full min-h-[52px] px-3 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-white/70 dark:hover:bg-[var(--dark-surface)]/70 disabled:hover:bg-transparent transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] shrink-0">
                <BellRing size={15} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight">
                  Notifications
                </p>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                  Missed-call &amp; holiday alerts
                </p>
              </div>
            </div>
            <StatusText granted={notificationsGranted} />
          </button>

          {(isNative || hasCallSync) && (
            <div className="px-3 py-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] shrink-0">
                    <BatteryCharging size={15} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-tight">
                      Alarms &amp; Battery
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                      {!exactAlarmGranted
                        ? 'Allow Exact Alarms so scheduled calls ring when closed'
                        : brandInfo?.oemFamily
                          ? `Keep alerts on time · ${brandInfo.oemFamily}`
                          : 'Keep background alerts on time'}
                    </p>
                  </div>
                </div>
                {exactAlarmGranted && batteryExempt ? (
                  <StatusText granted />
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowAutostartHint((v) => !v)}
                    className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap shrink-0"
                  >
                    {showAutostartHint ? 'Hide' : 'Configure'}
                  </button>
                )}
              </div>

              {(!exactAlarmGranted || !batteryExempt || showAutostartHint) && (
                <div className="pl-[42px] flex flex-wrap items-center gap-1.5">
                  {!exactAlarmGranted && (
                    <button
                      type="button"
                      onClick={() => void handleOpenExactAlarm()}
                      className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap transition-colors"
                    >
                      Exact Alarms
                    </button>
                  )}
                  {!batteryExempt && (
                    <button
                      type="button"
                      onClick={() => void handleBatteryExemption()}
                      className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap transition-colors"
                    >
                      Unrestricted Battery
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void openAutostartSettings()}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap transition-colors"
                  >
                    Autostart
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-3.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors"
          >
            Later
          </button>

          {coreReady ? (
            <button
              type="button"
              onClick={handleFinish}
              className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap active:scale-[0.98] transition-[transform,background-color]"
            >
              {allReady ? 'Done' : exactAlarmGranted ? 'Continue' : 'Continue anyway'}
            </button>
          ) : (
            <button
              type="button"
              disabled={requesting}
              onClick={() => void handleRequestAll()}
              className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-55 text-xs font-semibold text-white whitespace-nowrap active:scale-[0.98] transition-[transform,background-color,opacity]"
            >
              {requesting ? 'Requesting...' : 'Allow All'}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
}
