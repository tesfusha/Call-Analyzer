import { getConfiguredApiBaseUrl, isStaticOnlyClient, resolveApiUrl } from '@/src/lib/apiBase';
import { auth } from '@/src/lib/firebase';

export interface ExtractedVideoFrame {
  timestampSec: number;
  mimeType: 'image/jpeg';
  base64Data: string;
  previewDataUrl: string;
}

export interface ExtractedReferenceVideo {
  fileName: string;
  durationSec: number;
  frames: ExtractedVideoFrame[];
  candidateCount: number;
}

export interface AnalyzedReferenceShot {
  timestampLabel: string;
  visualCue: string;
  pacingNote: string;
  mappedSceneId: string;
  voiceoverEn: string;
  voiceoverAm: string;
}

export interface ReferenceStoryboardResult {
  summary: string;
  hookStyle: string;
  pacingNotes: string;
  hookHeadline: string;
  ctaText: string;
  recommendedMode: 'story' | 'features' | 'shotcraft' | 'explainer' | 'higgsfield';
  recommendedPackId: string;
  recommendedFeatureIds: string[];
  recommendedPalette: 'navy' | 'obsidian' | 'bright';
  recommendedAspect: '9:16' | '1:1' | '16:9';
  shots: AnalyzedReferenceShot[];
  sceneScriptsEn: Record<string, string>;
  sceneScriptsAm: Record<string, string>;
}

/**
 * Mean Absolute Difference (MAD) across two equal-length RGBA/grayscale sample buffers (0..255).
 * Mirrors scene-aware keyframe deduplication so static frames don't waste multimodal budget.
 */
export function computeFrameMadScore(a: Uint8ClampedArray | Uint8Array, b: Uint8ClampedArray | Uint8Array): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let totalDiff = 0;
  for (let i = 0; i < len; i++) {
    totalDiff += Math.abs(a[i] - b[i]);
  }
  return totalDiff / len;
}

async function seekVideoTo(video: HTMLVideoElement, timeSec: number): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    let settled = false;
    const timeoutId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve();
    }, 2500);

    const onSeeked = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve();
    };
    const onError = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('Could not decode video frame.'));
    };
    const cleanup = () => {
      window.clearTimeout(timeoutId);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
    };

    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onError, { once: true });
    video.currentTime = Math.max(0, timeSec);
  });
}

export async function extractReferenceKeyframes(
  file: File,
  options: {
    maxFrames?: number;
    candidateSamples?: number;
    madThreshold?: number;
    onProgress?: (percent: number, status: string) => void;
  } = {},
): Promise<ExtractedReferenceVideo> {
  const maxFrames = Math.min(10, Math.max(3, options.maxFrames ?? 8));
  const candidateSamples = Math.min(20, Math.max(maxFrames, options.candidateSamples ?? 14));
  const madThreshold = options.madThreshold ?? 6.5;

  if (!file.type.startsWith('video/') && !/\.(mp4|mov|webm|mkv|m4v)$/i.test(file.name)) {
    throw new Error('Please pick a video file (.mp4, .mov, or .webm).');
  }
  if (file.size > 180 * 1024 * 1024) {
    throw new Error('Video file is over 180 MB. Trim it under ~90s first.');
  }

  options.onProgress?.(8, 'Loading video metadata...');

  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.src = objectUrl;

  try {
    await new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(() => reject(new Error('Timed out loading video.')), 12000);
      video.addEventListener(
        'loadeddata',
        () => {
          window.clearTimeout(timer);
          resolve();
        },
        { once: true },
      );
      video.addEventListener(
        'error',
        () => {
          window.clearTimeout(timer);
          reject(new Error('Browser could not decode this video codec. Try standard MP4/H.264 or WebM.'));
        },
        { once: true },
      );
    });

    const durationSec =
      Number.isFinite(video.duration) && video.duration > 0 ? Math.min(180, video.duration) : 15;
    const srcW = video.videoWidth || 720;
    const srcH = video.videoHeight || 1280;

    // Resize keyframes to <= 448px max dimension so 8–10 frames stay lightweight & fast
    const scale = Math.min(1, 448 / Math.max(srcW, srcH));
    const drawW = Math.max(120, Math.round(srcW * scale));
    const drawH = Math.max(120, Math.round(srcH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = drawW;
    canvas.height = drawH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable for frame extraction.');
    }

    // Tiny thumbnail canvas for fast scene-change MAD deduplication
    const madW = 48;
    const madH = 48;
    const madCanvas = document.createElement('canvas');
    madCanvas.width = madW;
    madCanvas.height = madH;
    const madCtx = madCanvas.getContext('2d', { willReadFrequently: true });

    const candidateTimes: number[] = [];
    for (let i = 0; i < candidateSamples; i++) {
      const ratio = candidateSamples === 1 ? 0 : i / (candidateSamples - 1);
      const ts = Math.min(Math.max(0.1, durationSec - 0.15), ratio * durationSec);
      candidateTimes.push(Number(ts.toFixed(2)));
    }

    const candidates: Array<ExtractedVideoFrame & { luma: Uint8Array }> = [];

    for (let i = 0; i < candidateTimes.length; i++) {
      const ts = candidateTimes[i];
      await seekVideoTo(video, ts);
      ctx.drawImage(video, 0, 0, drawW, drawH);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
      const base64Data = dataUrl.replace(/^data:image\/jpeg;base64,/, '');

      let luma = new Uint8Array(0);
      if (madCtx) {
        madCtx.drawImage(video, 0, 0, madW, madH);
        const rgba = madCtx.getImageData(0, 0, madW, madH).data;
        luma = new Uint8Array(madW * madH);
        for (let p = 0, q = 0; p < rgba.length; p += 4, q++) {
          luma[q] = Math.round(rgba[p] * 0.299 + rgba[p + 1] * 0.587 + rgba[p + 2] * 0.114);
        }
      }

      candidates.push({
        timestampSec: ts,
        mimeType: 'image/jpeg',
        base64Data,
        previewDataUrl: dataUrl,
        luma,
      });

      const pct = 12 + Math.round(((i + 1) / candidateTimes.length) * 58);
      options.onProgress?.(pct, `Scanning scenes (${i + 1}/${candidateTimes.length})...`);
    }

    // Scene-aware MAD deduplication: always keep first & last frame, drop near-duplicates
    const deduplicated: Array<ExtractedVideoFrame & { luma: Uint8Array }> = [];
    for (let i = 0; i < candidates.length; i++) {
      const curr = candidates[i];
      if (i === 0 || i === candidates.length - 1 || deduplicated.length === 0) {
        deduplicated.push(curr);
        continue;
      }
      const prev = deduplicated[deduplicated.length - 1];
      const mad =
        curr.luma.length > 0 && prev.luma.length > 0
          ? computeFrameMadScore(curr.luma, prev.luma)
          : 999;
      if (mad >= madThreshold) {
        deduplicated.push(curr);
      }
    }

    // Uniformly downsample if still above maxFrames
    let finalFrames: ExtractedVideoFrame[] = [];
    if (deduplicated.length <= maxFrames) {
      finalFrames = deduplicated.map(({ luma: _luma, ...rest }) => rest);
    } else {
      for (let i = 0; i < maxFrames; i++) {
        const idx = Math.min(
          deduplicated.length - 1,
          Math.round((i / (maxFrames - 1)) * (deduplicated.length - 1)),
        );
        const { luma: _luma, ...rest } = deduplicated[idx];
        finalFrames.push(rest);
      }
    }

    options.onProgress?.(75, `Extracted ${finalFrames.length} key scenes.`);

    return {
      fileName: file.name,
      durationSec: Number(durationSec.toFixed(1)),
      frames: finalFrames,
      candidateCount: candidates.length,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function analyzeReferenceVideoWithGemini(params: {
  extracted: ExtractedReferenceVideo;
  language: 'en' | 'am' | 'both';
  goal: string;
  sceneCatalog: Array<{ id: string; shortTitle: string }>;
}): Promise<ReferenceStoryboardResult> {
  if (isStaticOnlyClient() && !getConfiguredApiBaseUrl()) {
    throw new Error(
      'Video analyzer requires a live backend server. Configure your Cloud Run Server URL in Audio Settings first.',
    );
  }

  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Sign in with your verified admin account before analyzing a reference video.');
  }

  const token = await user.getIdToken();
  const res = await fetch(resolveApiUrl('/api/admin/promo/analyze-reference'), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sourceFileName: params.extracted.fileName,
      durationSec: params.extracted.durationSec,
      language: params.language,
      goal: params.goal,
      sceneCatalog: params.sceneCatalog,
      frames: params.extracted.frames.map((f) => ({
        timestampSec: f.timestampSec,
        mimeType: f.mimeType,
        base64Data: f.base64Data,
      })),
    }),
  });

  const ct = (res.headers.get('content-type') ?? '').toLowerCase();
  if (!ct.includes('application/json')) {
    throw new Error('Video analyzer endpoint returned non-JSON response. Check your server URL.');
  }

  const data = (await res.json()) as {
    ok?: boolean;
    error?: string;
    storyboard?: ReferenceStoryboardResult;
  };
  if (!res.ok || !data.ok || !data.storyboard) {
    throw new Error(data.error || `Reference video analysis failed (HTTP ${res.status}).`);
  }

  return data.storyboard;
}
