import { SOUND_CN_DATA_URIS, type UiSoundKind } from '@/src/lib/soundcnAssets';

export type { UiSoundKind };

const UI_SOUNDS_ENABLED_KEY = 'callanalyzer.ui_sounds.v1';

const DEFAULT_GAIN_BY_KIND: Record<UiSoundKind, number> = {
  tap: 0.22,
  tick: 0.2,
  toggle: 0.26,
  switchOn: 0.26,
  switchOff: 0.24,
  success: 0.28,
  chime: 0.28,
  pop: 0.3,
  warning: 0.24,
};

let sharedCtx: AudioContext | null = null;
const decodedCache = new Map<UiSoundKind, AudioBuffer>();
const inflightDecode = new Map<UiSoundKind, Promise<AudioBuffer | null>>();
let lastPlayedAtMs: Partial<Record<UiSoundKind, number>> = {};

export function isUiSoundsEnabled(): boolean {
  try {
    return localStorage.getItem(UI_SOUNDS_ENABLED_KEY) === '1';
  } catch {
    return false;
  }
}

export function setUiSoundsEnabledStorage(enabled: boolean): void {
  try {
    localStorage.setItem(UI_SOUNDS_ENABLED_KEY, enabled ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}

export function decodeBase64DataUriToArrayBuffer(dataUri: string): ArrayBuffer {
  const base64 = dataUri.split(',')[1] ?? '';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx || sharedCtx.state === 'closed') {
    sharedCtx = new AudioCtx();
  }
  return sharedCtx;
}

async function getDecodedUiSoundBuffer(kind: UiSoundKind): Promise<AudioBuffer | null> {
  const existing = decodedCache.get(kind);
  if (existing) return existing;

  const pending = inflightDecode.get(kind);
  if (pending) return pending;

  const ctx = getOrCreateAudioContext();
  if (!ctx) return null;

  const job = (async () => {
    try {
      const dataUri = SOUND_CN_DATA_URIS[kind];
      const raw = decodeBase64DataUriToArrayBuffer(dataUri);
      const buffer = await ctx.decodeAudioData(raw.slice(0));
      decodedCache.set(kind, buffer);
      return buffer;
    } catch {
      return null;
    } finally {
      inflightDecode.delete(kind);
    }
  })();

  inflightDecode.set(kind, job);
  return job;
}

export function playUiSound(kind: UiSoundKind = 'tap', volumeScale = 1): void {
  if (typeof window === 'undefined' || !isUiSoundsEnabled()) return;

  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const prev = lastPlayedAtMs[kind] ?? 0;
  const minGapMs = kind === 'tap' || kind === 'tick' ? 36 : 70;
  if (now - prev < minGapMs) return;
  lastPlayedAtMs[kind] = now;

  const ctx = getOrCreateAudioContext();
  if (!ctx) return;

  const triggerBuffer = (buf: AudioBuffer) => {
    try {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      const base = DEFAULT_GAIN_BY_KIND[kind] ?? 0.24;
      gain.gain.value = Math.max(0.02, Math.min(0.85, base * volumeScale));
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore playback errors in locked autoplay state
    }
  };

  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => undefined);
  }

  const cached = decodedCache.get(kind);
  if (cached) {
    triggerBuffer(cached);
    return;
  }

  void getDecodedUiSoundBuffer(kind).then((buf) => {
    if (buf && isUiSoundsEnabled()) {
      triggerBuffer(buf);
    }
  });
}

export async function decodeSoundCnToOfflineBuffer(
  ctx: OfflineAudioContext,
  kind: UiSoundKind,
): Promise<AudioBuffer | null> {
  try {
    const raw = decodeBase64DataUriToArrayBuffer(SOUND_CN_DATA_URIS[kind]);
    const buf = await ctx.decodeAudioData(raw.slice(0));
    return buf && buf.length > 0 ? buf : null;
  } catch {
    return null;
  }
}
