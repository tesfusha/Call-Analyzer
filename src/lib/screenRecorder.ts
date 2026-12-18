const PREFERRED_AUDIO_VIDEO_MIME_TYPES = [
  'video/webm;codecs=vp9,opus',
  'video/webm;codecs=vp8,opus',
  'video/webm;codecs=vp9',
  'video/webm;codecs=vp8',
  'video/webm',
] as const;

const PREFERRED_VIDEO_ONLY_MIME_TYPES = [
  'video/webm;codecs=vp9',
  'video/webm;codecs=vp8',
  'video/webm',
] as const;

export function isScreenRecordingSupported(): boolean {
  if (typeof navigator === 'undefined' || typeof window === 'undefined') {
    return false;
  }
  return (
    typeof navigator.mediaDevices?.getDisplayMedia === 'function' &&
    typeof window.MediaRecorder === 'function'
  );
}

export function pickSupportedRecordingMimeType(
  hasAudio = true,
  isTypeSupported?: (mimeType: string) => boolean,
): string | undefined {
  const checker =
    isTypeSupported ??
    (typeof window !== 'undefined' &&
    typeof window.MediaRecorder?.isTypeSupported === 'function'
      ? (type: string) => window.MediaRecorder.isTypeSupported(type)
      : undefined);

  if (!checker) return undefined;
  const candidates = hasAudio
    ? PREFERRED_AUDIO_VIDEO_MIME_TYPES
    : PREFERRED_VIDEO_ONLY_MIME_TYPES;

  for (const candidate of candidates) {
    try {
      if (checker(candidate)) {
        return candidate;
      }
    } catch {
      // Ignore browser-specific probe errors and try next codec
    }
  }
  return undefined;
}

export function isDisplayCaptureBlockedByPolicy(error?: unknown): boolean {
  if (typeof document !== 'undefined') {
    const doc = document as Document & {
      permissionsPolicy?: { allowsFeature?: (feature: string) => boolean };
      featurePolicy?: { allowsFeature?: (feature: string) => boolean };
    };
    try {
      if (doc.permissionsPolicy?.allowsFeature?.('display-capture') === false) {
        return true;
      }
      if (doc.featurePolicy?.allowsFeature?.('display-capture') === false) {
        return true;
      }
    } catch {
      // Ignore policy API errors
    }
  }

  if (!error || typeof error !== 'object') return false;
  const name = String((error as { name?: unknown }).name ?? '');
  const message = String((error as { message?: unknown }).message ?? '');
  if (name === 'SecurityError') return true;
  return /permissions policy|feature policy|disallowed by/i.test(message);
}

export function formatRecordingFilename(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `recording-${year}-${month}-${day}-${hours}${minutes}.webm`;
}

export function formatRecordingDuration(totalSeconds: number): string {
  const safeSeconds = Number.isFinite(totalSeconds) && totalSeconds > 0
    ? Math.floor(totalSeconds)
    : 0;
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function isScreenCaptureCancelledError(error: unknown): boolean {
  if (isDisplayCaptureBlockedByPolicy(error)) return false;
  if (!error || typeof error !== 'object') return false;
  const name = (error as { name?: unknown }).name;
  return (
    name === 'NotAllowedError' ||
    name === 'AbortError' ||
    name === 'NotFoundError' ||
    name === 'PermissionDeniedError'
  );
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 10_000);
}
