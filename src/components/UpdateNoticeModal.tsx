import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Loader2,
  Pause,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { APP_VERSION_CODE, APP_VERSION_NAME } from '@/src/lib/appInfo';
import {
  ApkDownloader,
  formatBytesSize,
  formatSpeedAndEta,
  type DownloadProgressState,
} from '@/src/lib/apkDownloader';
import { useBackHandler } from '@/src/lib/backNavigation';
import { installDownloadedNativeApk, isNativeCapacitor } from '@/src/lib/capacitor';
import { triggerHaptic } from '@/src/lib/haptics';
import type { AppUpdateNotice } from '@/src/types/call';

type UpdateNoticeModalProps = {
  update: AppUpdateNotice | null;
  onDismiss: (force?: boolean) => void;
  onPauseUpdate?: () => void | Promise<void>;
};

export function UpdateNoticeModal({ update, onDismiss, onPauseUpdate }: UpdateNoticeModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const open = Boolean(update);
  const mandatory = Boolean(update?.mandatory);

  const [minimized, setMinimized] = useState(false);
  const [notesExpanded, setNotesExpanded] = useState(false);
  const [downloadState, setDownloadState] = useState<DownloadProgressState>({
    status: 'idle',
    loadedBytes: 0,
    totalBytes: 27 * 1024 * 1024,
    progressPercent: 0,
  });
  const [installStep, setInstallStep] = useState<'ready_to_install' | 'installing' | 'done'>('ready_to_install');
  const [installFeedback, setInstallFeedback] = useState<string | null>(null);
  const [pausingUpdate, setPausingUpdate] = useState(false);

  const downloaderRef = useRef<ApkDownloader | null>(null);
  if (!downloaderRef.current) {
    downloaderRef.current = new ApkDownloader();
  }

  useEffect(() => {
    if (!open) {
      downloaderRef.current?.cancel();
      setDownloadState({
        status: 'idle',
        loadedBytes: 0,
        totalBytes: 27 * 1024 * 1024,
        progressPercent: 0,
      });
      setInstallStep('ready_to_install');
      setInstallFeedback(null);
      setPausingUpdate(false);
      setMinimized(false);
      setNotesExpanded(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open || minimized || mandatory || downloadState.status === 'downloading') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMinimized(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, minimized, mandatory, downloadState.status]);

  useBackHandler({
    id: 'update-notice-modal',
    active: open && !minimized,
    priority: 60,
    onBack: () => {
      if (downloadState.status === 'downloading') {
        setMinimized(true);
        return;
      }
      if (!mandatory) {
        downloaderRef.current?.cancel();
        onDismiss();
      } else {
        setMinimized(true);
      }
    },
  });

  const resolvedApkFileName = update
    ? `CallAnalyzer-v${update.versionName}-release.apk`
    : 'CallAnalyzer-release.apk';

  const handleStartDownload = async () => {
    if (!update) return;
    triggerHaptic('tap');
    setInstallStep('ready_to_install');
    setInstallFeedback(null);
    downloaderRef.current?.cancel();
    downloaderRef.current = new ApkDownloader();
    const success = await downloaderRef.current.downloadApk(
      update.apkUrl,
      resolvedApkFileName,
      (state) => {
        setDownloadState(state);
        if (state.status === 'completed') {
          setInstallStep('ready_to_install');
          setMinimized(false);
        }
      },
    );
    if (success) {
      triggerHaptic('success');
      setInstallStep('ready_to_install');
      setMinimized(false);
    }
  };

  const handleInstallApk = async () => {
    triggerHaptic('tap');
    setInstallStep('installing');
    setInstallFeedback(null);
    setMinimized(false);

    if (isNativeCapacitor()) {
      const result = await installDownloadedNativeApk({
        fileName: resolvedApkFileName,
        bytes: downloadState.downloadedBytes,
      });
      if (result.error) {
        setInstallFeedback(result.error);
      } else if (result.launched) {
        setInstallFeedback('Android installer launched. Follow system prompt to finish updating.');
      }
      setInstallStep('done');
      triggerHaptic('success');
      return;
    }

    setTimeout(() => {
      setInstallStep('done');
      triggerHaptic('success');
    }, 650);
  };

  const handleCancelDownload = () => {
    triggerHaptic('tap');
    downloaderRef.current?.cancel();
    setDownloadState({
      status: 'idle',
      loadedBytes: 0,
      totalBytes: 27 * 1024 * 1024,
      progressPercent: 0,
    });
    setInstallStep('ready_to_install');
    setInstallFeedback(null);
  };

  const speedEtaText = formatSpeedAndEta(downloadState.speedBytesPerSec, downloadState.etaSeconds);

  const versionLabel = update
    ? update.fromBroadcast
      ? update.broadcastTitle || `v${APP_VERSION_NAME} (${APP_VERSION_CODE})`
      : `v${APP_VERSION_NAME} (${APP_VERSION_CODE}) → v${update.versionName} (${update.versionCode})`
    : '';

  const handlePauseClick = async () => {
    if (!onPauseUpdate || pausingUpdate) return;
    triggerHaptic('tap');
    setPausingUpdate(true);
    try {
      downloaderRef.current?.cancel();
      await onPauseUpdate();
    } finally {
      setPausingUpdate(false);
    }
  };

  const bannerContent = (
    <AnimatePresence>
      {update && (
        <div
          aria-live="polite"
          className="fixed top-[calc(3.75rem+var(--ca-inset-top))] md:top-14 inset-x-0 z-[70] px-2.5 sm:px-4 pointer-events-none flex justify-center"
        >
          {minimized ? (
            <motion.div
              key="update-notice-pill"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.97 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto relative overflow-hidden w-full max-w-lg rounded-2xl bg-white/95 dark:bg-[var(--dark-surface)]/95 backdrop-blur-md border border-[#FF6A00]/40 dark:border-[#FF6A00]/35 shadow-lg px-3 py-2 flex items-center justify-between gap-2.5"
            >
              {downloadState.status === 'downloading' && (
                <div
                  className="absolute bottom-0 left-0 h-[2.5px] bg-[#FF6A00] transition-all duration-200"
                  style={{ width: `${downloadState.progressPercent}%` }}
                />
              )}

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  setMinimized(false);
                }}
                className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    downloadState.status === 'completed'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : mandatory
                        ? 'bg-[#EF4444]/15 text-[#EF4444]'
                        : 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                  }`}
                >
                  {downloadState.status === 'downloading' ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : downloadState.status === 'completed' ? (
                    <CheckCircle2 size={15} />
                  ) : mandatory ? (
                    <ShieldAlert size={15} />
                  ) : (
                    <Download size={15} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#08246B] dark:text-white truncate">
                    {downloadState.status === 'downloading'
                      ? `Downloading v${update.versionName} · ${downloadState.progressPercent}%`
                      : downloadState.status === 'completed'
                        ? installStep === 'done'
                          ? 'Update ready'
                          : `v${update.versionName} downloaded`
                        : mandatory
                          ? `Update v${update.versionName} (${update.versionCode})`
                          : `Update v${update.versionName} available`}
                  </p>
                  <p className="text-[10px] font-mono text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                    {downloadState.status === 'downloading'
                      ? `${formatBytesSize(downloadState.loadedBytes)} / ${formatBytesSize(downloadState.totalBytes)}${
                          speedEtaText ? ` · ${speedEtaText}` : ''
                        }`
                      : 'Tap to expand'}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                {downloadState.status === 'idle' && (
                  <button
                    type="button"
                    onClick={handleStartDownload}
                    className="min-h-[32px] px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white transition-colors"
                  >
                    Download
                  </button>
                )}
                {downloadState.status === 'completed' && installStep === 'ready_to_install' && (
                  <button
                    type="button"
                    onClick={handleInstallApk}
                    className="min-h-[32px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white transition-colors"
                  >
                    Install
                  </button>
                )}
                {downloadState.status === 'completed' && installStep === 'done' && (
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      onDismiss(true);
                    }}
                    className="min-h-[32px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white transition-colors"
                  >
                    Done
                  </button>
                )}
                {onPauseUpdate && downloadState.status !== 'downloading' && installStep !== 'done' && (
                  <button
                    type="button"
                    disabled={pausingUpdate}
                    onClick={() => void handlePauseClick()}
                    aria-label="Pause required update"
                    className="min-h-[32px] px-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1 transition-colors"
                  >
                    <Pause size={12} />
                    <span>{pausingUpdate ? 'Pausing...' : 'Pause'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('tap');
                    setMinimized(false);
                  }}
                  aria-label="Expand update notice"
                  className="min-h-[32px] min-w-[32px] rounded-lg flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                >
                  <ChevronDown size={15} />
                </button>
                {!mandatory && downloadState.status !== 'downloading' && (
                  <button
                    type="button"
                    onClick={() => {
                      downloaderRef.current?.cancel();
                      onDismiss();
                    }}
                    aria-label="Dismiss update notice"
                    className="min-h-[32px] min-w-[32px] rounded-lg flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="update-notice-top-banner"
              role="region"
              aria-labelledby="update-notice-title"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.985 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.985 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto w-full max-w-lg rounded-2xl bg-white/95 dark:bg-[var(--dark-surface)]/95 backdrop-blur-md border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 shadow-xl space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      downloadState.status === 'completed'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : mandatory
                          ? 'bg-[#EF4444]/15 text-[#EF4444]'
                          : 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]'
                    }`}
                  >
                    {downloadState.status === 'downloading' ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : downloadState.status === 'completed' ? (
                      <CheckCircle2 size={18} />
                    ) : mandatory ? (
                      <ShieldAlert size={18} />
                    ) : (
                      <Download size={18} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="update-notice-title"
                      className="text-sm font-bold text-[#08246B] dark:text-white leading-tight truncate"
                    >
                      {downloadState.status === 'downloading'
                        ? 'Downloading update'
                        : downloadState.status === 'completed'
                          ? 'Download complete'
                          : mandatory
                            ? 'Required Update Available'
                            : 'Update available'}
                    </h2>
                    <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] mt-0.5 truncate">
                      {versionLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 -mr-1 -mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      setMinimized(true);
                    }}
                    aria-label="Minimize update banner"
                    title="Minimize to top bar"
                    className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <ChevronUp size={17} />
                  </button>
                  {(!mandatory || installStep === 'done') && downloadState.status !== 'downloading' && (
                    <button
                      type="button"
                      onClick={() => {
                        downloaderRef.current?.cancel();
                        onDismiss(installStep === 'done');
                      }}
                      aria-label="Dismiss update notice"
                      className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                    >
                      <X size={17} />
                    </button>
                  )}
                </div>
              </div>

              {downloadState.status === 'downloading' && (
                <div className="rounded-xl bg-[#FFF0E6]/60 dark:bg-[#FF6A00]/10 border border-[#FF6A00]/30 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold tabular-nums text-[#08246B] dark:text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <span>Downloading APK package...</span>
                    </span>
                    <span className="font-mono">{downloadState.progressPercent}%</span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#E5E7EB] dark:bg-[var(--dark-canvas)] overflow-hidden">
                    <div
                      className="h-full bg-[#FF6A00] transition-all duration-300 rounded-full"
                      style={{ width: `${downloadState.progressPercent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    <span>
                      {formatBytesSize(downloadState.loadedBytes)} of {formatBytesSize(downloadState.totalBytes)}
                    </span>
                    <span>{speedEtaText || 'Secure In-App Download'}</span>
                  </div>
                </div>
              )}

              {downloadState.status === 'completed' && installStep === 'ready_to_install' && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 px-3 py-2.5 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="leading-snug">
                      Download finished! Tap &quot;Install APK&quot; to launch the installer for v{update.versionName}.
                    </p>
                    {downloadState.sha256Verified && (
                      <p className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                        <ShieldCheck size={12} />
                        <span>
                          Verified APK{downloadState.sha256 ? ` · SHA-256 ${downloadState.sha256.slice(0, 8)}` : ''}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {installStep === 'installing' && (
                <div className="rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/10 border border-[#FF6A00]/30 px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-[#08246B] dark:text-white">
                  <Loader2 size={18} className="animate-spin text-[#FF6A00] shrink-0" />
                  <p>Preparing and launching package installer...</p>
                </div>
              )}

              {installStep === 'done' && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 px-3 py-2.5 flex items-center gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <p className="leading-snug">
                    {installFeedback ||
                      'Installation package ready! Open the downloaded APK from your Downloads or device prompts to finish installing.'}
                  </p>
                </div>
              )}

              {downloadState.status === 'error' && (
                <div className="rounded-xl bg-[#FEF2F2] dark:bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
                  {downloadState.errorMessage || 'APK download failed. Please try again.'}
                </div>
              )}

              {downloadState.status !== 'downloading' && downloadState.status !== 'completed' && (
                <div className="rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      What&apos;s new
                    </p>
                    {update.notes.length > 90 && (
                      <button
                        type="button"
                        onClick={() => setNotesExpanded((v) => !v)}
                        className="text-[10px] font-semibold text-[#FF6A00] hover:underline"
                      >
                        {notesExpanded ? 'Less' : 'More'}
                      </button>
                    )}
                  </div>
                  <p
                    className={`text-xs leading-snug text-[#08246B] dark:text-white whitespace-pre-line ${
                      notesExpanded ? '' : 'line-clamp-2'
                    }`}
                  >
                    {update.notes}
                  </p>
                </div>
              )}

              {downloadState.status === 'downloading' && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      setMinimized(true);
                    }}
                    className="flex-1 min-h-[38px] px-3 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ChevronUp size={15} />
                    <span>Download in background</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCancelDownload}
                    className="min-h-[38px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {downloadState.status === 'completed' && (
                <div className="flex items-center gap-2">
                  {installStep === 'ready_to_install' && (
                    <button
                      type="button"
                      onClick={handleInstallApk}
                      className="flex-1 min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                    >
                      <CheckCircle2 size={15} />
                      <span>Install APK</span>
                    </button>
                  )}

                  {installStep === 'installing' && (
                    <button
                      type="button"
                      disabled
                      className="flex-1 min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600/60 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-not-allowed"
                    >
                      <Loader2 size={15} className="animate-spin" />
                      <span>Installing...</span>
                    </button>
                  )}

                  {installStep === 'done' && (
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        onDismiss(true);
                      }}
                      className="flex-1 min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                    >
                      <CheckCircle2 size={15} />
                      <span>Done</span>
                    </button>
                  )}

                  {installStep !== 'installing' && (
                    <button
                      type="button"
                      onClick={() => {
                        downloaderRef.current?.cancel();
                        onDismiss(true);
                      }}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                    >
                      Close
                    </button>
                  )}
                </div>
              )}

              {downloadState.status !== 'downloading' && downloadState.status !== 'completed' && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleStartDownload}
                    className="flex-1 min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Download size={15} />
                    <span>{update.actionLabel || 'Download'}</span>
                  </button>

                  {onPauseUpdate && (
                    <button
                      type="button"
                      disabled={pausingUpdate}
                      onClick={() => void handlePauseClick()}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Pause size={14} />
                      <span>{pausingUpdate ? 'Pausing...' : 'Pause'}</span>
                    </button>
                  )}

                  {!mandatory ? (
                    <button
                      type="button"
                      onClick={() => {
                        downloaderRef.current?.cancel();
                        onDismiss();
                      }}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                    >
                      Later
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        setMinimized(true);
                      }}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                    >
                      Minimize
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return bannerContent;
  return createPortal(bannerContent, document.body);
}
