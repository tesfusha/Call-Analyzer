import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, ExternalLink, Loader2, Square, Video, X } from 'lucide-react';
import {
  formatRecordingDuration,
  formatRecordingFilename,
  isDisplayCaptureBlockedByPolicy,
  isScreenCaptureCancelledError,
  isScreenRecordingSupported,
  pickSupportedRecordingMimeType,
  triggerBlobDownload,
} from '@/src/lib/screenRecorder';

export interface ScreenRecorderController {
  isSupported: boolean;
  isRecording: boolean;
  isStarting: boolean;
  elapsedSeconds: number;
  policyBlocked: boolean;
  clearPolicyBlocked: () => void;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
}

function createMediaRecorderWithFallback(stream: MediaStream): {
  recorder: MediaRecorder;
  mimeType: string;
} {
  const hasAudio = stream.getAudioTracks().length > 0;
  const preferredMime = pickSupportedRecordingMimeType(hasAudio);
  if (preferredMime) {
    try {
      const recorder = new MediaRecorder(stream, { mimeType: preferredMime });
      return { recorder, mimeType: recorder.mimeType || preferredMime };
    } catch {
      // Fall back to browser default MediaRecorder configuration
    }
  }
  const recorder = new MediaRecorder(stream);
  return { recorder, mimeType: recorder.mimeType || 'video/webm' };
}

export function useScreenRecorder(enabled: boolean): ScreenRecorderController {
  const isSupported = isScreenRecordingSupported();
  const [isRecording, setIsRecording] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [policyBlocked, setPolicyBlocked] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);
  const trackEndedCleanupRef = useRef<(() => void) | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const releaseMediaResources = useCallback(() => {
    clearTimer();
    if (trackEndedCleanupRef.current) {
      trackEndedCleanupRef.current();
      trackEndedCleanupRef.current = null;
    }
    const stream = streamRef.current;
    if (stream) {
      for (const track of stream.getTracks()) {
        try {
          track.stop();
        } catch {
          // Ignore track teardown errors
        }
      }
      streamRef.current = null;
    }
    recorderRef.current = null;
  }, [clearTimer]);

  const clearPolicyBlocked = useCallback(() => {
    setPolicyBlocked(false);
  }, []);

  const stopRecording = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      try {
        recorder.stop();
        return;
      } catch {
        // Fall through to manual resource cleanup
      }
    }
    releaseMediaResources();
    setIsRecording(false);
    setElapsedSeconds(0);
  }, [releaseMediaResources]);

  const startRecording = useCallback(async () => {
    if (!enabled || !isSupported || isStarting || isRecording) return;
    setPolicyBlocked(false);

    if (isDisplayCaptureBlockedByPolicy()) {
      setPolicyBlocked(true);
      return;
    }

    setIsStarting(true);

    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: true,
        });
      } catch (initialError) {
        if (
          isDisplayCaptureBlockedByPolicy(initialError) ||
          isScreenCaptureCancelledError(initialError)
        ) {
          throw initialError;
        }
        // Retry without audio if the browser/OS rejects display audio capture
        stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
        });
      }

      const { recorder, mimeType } = createMediaRecorderWithFallback(stream);

      chunksRef.current = [];
      streamRef.current = stream;
      recorderRef.current = recorder;

      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const recordedChunks = chunksRef.current;
        chunksRef.current = [];
        const outputType = recorder.mimeType || mimeType || 'video/webm';
        releaseMediaResources();
        setIsRecording(false);
        setElapsedSeconds(0);

        if (recordedChunks.length > 0) {
          const blob = new Blob(recordedChunks, { type: outputType });
          if (blob.size > 0) {
            triggerBlobDownload(blob, formatRecordingFilename(new Date()));
          }
        }
      };

      recorder.onerror = () => {
        chunksRef.current = [];
        releaseMediaResources();
        setIsRecording(false);
        setElapsedSeconds(0);
      };

      const primaryTrack = stream.getVideoTracks()[0] ?? stream.getTracks()[0];
      if (primaryTrack) {
        const handleTrackEnded = () => {
          stopRecording();
        };
        primaryTrack.addEventListener('ended', handleTrackEnded);
        trackEndedCleanupRef.current = () => {
          primaryTrack.removeEventListener('ended', handleTrackEnded);
        };
      }

      startedAtRef.current = Date.now();
      setElapsedSeconds(0);
      setIsRecording(true);
      clearTimer();
      timerRef.current = window.setInterval(() => {
        const elapsed = Math.max(0, Math.floor((Date.now() - startedAtRef.current) / 1000));
        setElapsedSeconds(elapsed);
      }, 250);

      try {
        recorder.start(1000);
      } catch {
        recorder.start();
      }
    } catch (error) {
      chunksRef.current = [];
      releaseMediaResources();
      setIsRecording(false);
      setElapsedSeconds(0);
      if (isDisplayCaptureBlockedByPolicy(error)) {
        setPolicyBlocked(true);
      }
      // Genuine permission cancellation stays completely silent without popups
    } finally {
      setIsStarting(false);
    }
  }, [
    clearTimer,
    enabled,
    isRecording,
    isStarting,
    isSupported,
    releaseMediaResources,
    stopRecording,
  ]);

  useEffect(() => {
    if (!enabled && isRecording) {
      stopRecording();
    }
  }, [enabled, isRecording, stopRecording]);

  useEffect(() => {
    return () => {
      const recorder = recorderRef.current;
      if (recorder && recorder.state !== 'inactive') {
        try {
          recorder.ondataavailable = null;
          recorder.onstop = null;
          recorder.onerror = null;
          recorder.stop();
        } catch {
          // Ignore unmount stop error
        }
      }
      releaseMediaResources();
    };
  }, [releaseMediaResources]);

  return {
    isSupported,
    isRecording,
    isStarting,
    elapsedSeconds,
    policyBlocked,
    clearPolicyBlocked,
    startRecording,
    stopRecording,
  };
}

interface RecordScreenButtonProps {
  isRecording: boolean;
  isStarting: boolean;
  elapsedSeconds: number;
  onStart: () => void;
  onStop: () => void;
  compact?: boolean;
}

export function RecordScreenButton({
  isRecording,
  isStarting,
  elapsedSeconds,
  onStart,
  onStop,
  compact = false,
}: RecordScreenButtonProps) {
  const handleClick = isRecording ? onStop : onStart;

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isStarting}
      aria-label={isRecording ? 'Stop screen recording' : 'Record Screen'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] ${
        compact ? 'min-h-[36px] px-2.5 py-1.5 text-[11px]' : 'min-h-[36px] px-3.5 py-1.5 text-xs'
      } ${
        isRecording
          ? 'border-red-300 dark:border-red-500/45 bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-500/25'
          : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-elevated)] text-[#08246B] dark:text-white hover:border-[#FF6A00] hover:text-[#FF6A00] disabled:opacity-60'
      }`}
    >
      {isStarting ? (
        <>
          <Loader2 size={compact ? 13 : 14} className="animate-spin text-[#FF6A00]" />
          <span>Starting...</span>
        </>
      ) : isRecording ? (
        <>
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-red-600 motion-safe:animate-pulse shrink-0"
          />
          <span className="font-mono tabular-nums">
            {compact ? formatRecordingDuration(elapsedSeconds) : `Recording · ${formatRecordingDuration(elapsedSeconds)}`}
          </span>
          <Square size={9} className="fill-current shrink-0" />
        </>
      ) : (
        <>
          <Video size={compact ? 13 : 14} className="text-[#FF6A00]" />
          <span>Record Screen</span>
        </>
      )}
    </button>
  );
}

interface ScreenRecordingPillProps {
  elapsedSeconds: number;
  onStop: () => void;
}

export function ScreenRecordingPill({ elapsedSeconds, onStop }: ScreenRecordingPillProps) {
  const pill = (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(5.25rem+var(--ca-inset-bottom))] md:bottom-5 left-1/2 -translate-x-1/2 z-[90] max-w-[calc(100vw-2rem)]"
    >
      <div className="inline-flex items-center gap-2.5 rounded-full bg-white/95 dark:bg-[#17191D]/95 backdrop-blur-md border border-red-200 dark:border-red-500/40 pl-3 pr-1.5 py-1.5 shadow-lg">
        <span
          aria-hidden="true"
          className="w-2.5 h-2.5 rounded-full bg-red-600 motion-safe:animate-pulse shrink-0"
        />
        <span className="text-xs font-mono font-semibold tabular-nums text-[#08246B] dark:text-white whitespace-nowrap shrink-0">
          {formatRecordingDuration(elapsedSeconds)}
        </span>
        <button
          type="button"
          onClick={onStop}
          className="inline-flex items-center gap-1 rounded-full bg-red-600 hover:bg-red-700 active:scale-[0.98] px-3 py-1 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-1"
        >
          <Square size={10} className="fill-current" />
          <span>Stop</span>
        </button>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return pill;
  return createPortal(pill, document.body);
}

interface ScreenRecorderPolicyPromptProps {
  onClose: () => void;
}

export function ScreenRecorderPolicyPrompt({ onClose }: ScreenRecorderPolicyPromptProps) {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopy = async () => {
    if (!currentUrl || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const content = (
    <div
      role="region"
      aria-label="Open in browser tab to record"
      className="fixed top-[calc(3.75rem+var(--ca-inset-top))] md:top-14 inset-x-0 z-[85] px-3 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto w-full max-w-md rounded-2xl bg-white/95 dark:bg-[#17191D]/95 backdrop-blur-md border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl p-3.5 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#08246B] dark:text-white">
              Preview frame blocks screen capture
            </p>
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug mt-0.5">
              Chrome blocks screen recording inside embedded frames. Open this app in its own browser tab to record.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss"
            className="min-h-[30px] min-w-[30px] rounded-lg flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0"
          >
            <X size={15} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex-1 min-h-[36px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
          >
            <ExternalLink size={13} />
            <span>Open in New Tab</span>
          </a>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy URL'}</span>
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return content;
  return createPortal(content, document.body);
}
