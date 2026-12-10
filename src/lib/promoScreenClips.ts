export interface SceneScreenClipMeta {
  kind: 'image' | 'video';
  name: string;
  durationSec: number | null;
  trimStartSec: number;
}

export interface TimelineSceneTiming {
  id: string;
  indexLabel: string;
  shortTitle: string;
  startSec: number;
  endSec: number;
  durationSec: number;
}

export interface ResolvedScreenPlayback {
  sourceKey: '__global__' | string;
  sceneId: string;
  kind: 'image' | 'video';
  targetVideoSec: number;
}

const NON_SUFFIX_OUTRO_IDS = new Set([
  'outro',
  'exp_eng_pullback',
  'exp_def_close',
  'hf_ch_payoff',
]);

export function isPromoOutroSceneId(sceneId: string): boolean {
  return sceneId.endsWith('_outro') || NON_SUFFIX_OUTRO_IDS.has(sceneId);
}

/**
 * Recommended phone recording duration for a scene so the creator has a
 * comfortable ~1s buffer while staying tightly aligned with the narration script.
 */
export function computeSceneRecordingTargetSec(sceneDurationSec: number): number {
  const safe = Number.isFinite(sceneDurationSec) && sceneDurationSec > 0 ? sceneDurationSec : 3;
  return Math.max(2, Math.ceil(safe + 1));
}

export function formatSceneTimeRange(startSec: number, endSec: number): string {
  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${String(rem).padStart(2, '0')}`;
  };
  return `${fmt(startSec)}–${fmt(endSec)}`;
}

export function computeClipVideoTime(
  elapsedSec: number,
  clipDurationSec: number | null,
  trimStartSec: number,
): number {
  const safeElapsed = Math.max(0, Number.isFinite(elapsedSec) ? elapsedSec : 0);
  if (!clipDurationSec || !Number.isFinite(clipDurationSec) || clipDurationSec <= 0.05) {
    return safeElapsed;
  }
  const safeTrim = Math.max(0, Math.min(Math.max(0, clipDurationSec - 0.15), trimStartSec || 0));
  const playableSpan = Math.max(0.15, clipDurationSec - safeTrim);
  const offsetInsideSpan = safeElapsed % playableSpan;
  return Math.min(clipDurationSec - 0.02, safeTrim + offsetInsideSpan);
}

export function findSceneAtTime<T extends TimelineSceneTiming>(
  scenes: ReadonlyArray<T>,
  tSec: number,
): T | null {
  if (scenes.length === 0) return null;
  const clamped = Math.max(0, tSec);
  for (let i = 0; i < scenes.length; i += 1) {
    const sc = scenes[i];
    if (clamped < sc.endSec || i === scenes.length - 1) {
      return sc;
    }
  }
  return scenes[scenes.length - 1];
}

export function resolveSceneScreenPlayback(params: {
  tSec: number;
  activeScenes: ReadonlyArray<TimelineSceneTiming>;
  sceneClips: Record<string, SceneScreenClipMeta>;
  globalClip: (SceneScreenClipMeta & { enabled: boolean }) | null;
  disabledGlobalSceneIds?: Record<string, boolean>;
}): ResolvedScreenPlayback | null {
  const { tSec, activeScenes, sceneClips, globalClip, disabledGlobalSceneIds } = params;
  const activeScene = findSceneAtTime(activeScenes, tSec);
  if (!activeScene) return null;

  const perScene = sceneClips[activeScene.id];
  if (perScene) {
    const localElapsed = Math.max(0, tSec - activeScene.startSec);
    return {
      sourceKey: activeScene.id,
      sceneId: activeScene.id,
      kind: perScene.kind,
      targetVideoSec:
        perScene.kind === 'video'
          ? computeClipVideoTime(localElapsed, perScene.durationSec, perScene.trimStartSec)
          : 0,
    };
  }

  if (
    globalClip &&
    globalClip.enabled &&
    !isPromoOutroSceneId(activeScene.id) &&
    !disabledGlobalSceneIds?.[activeScene.id]
  ) {
    return {
      sourceKey: '__global__',
      sceneId: activeScene.id,
      kind: globalClip.kind,
      targetVideoSec:
        globalClip.kind === 'video'
          ? computeClipVideoTime(Math.max(0, tSec), globalClip.durationSec, globalClip.trimStartSec)
          : 0,
    };
  }

  return null;
}

export function buildRecordingShotListText(params: {
  title: string;
  totalDurationSec: number;
  activeScenes: ReadonlyArray<TimelineSceneTiming>;
  englishScripts: Record<string, string>;
  amharicScripts: Record<string, string>;
  sceneClips?: Record<string, SceneScreenClipMeta>;
}): string {
  const { title, totalDurationSec, activeScenes, englishScripts, amharicScripts, sceneClips } = params;
  const lines: string[] = [
    `${title} — Real Phone Screen Recording Shot List (${totalDurationSec.toFixed(1)}s total)`,
    'Tip: Enable Do Not Disturb, record vertical 9:16 in Guest Preview (or enable Mask Top Contact), and tap slowly.',
    '',
  ];

  for (const sc of activeScenes) {
    const isOutro = isPromoOutroSceneId(sc.id);
    const recSec = computeSceneRecordingTargetSec(sc.durationSec);
    const range = formatSceneTimeRange(sc.startSec, sc.endSec);
    const uploaded = sceneClips?.[sc.id];
    const status = uploaded
      ? `[Loaded: ${uploaded.name}${uploaded.durationSec ? ` (${uploaded.durationSec.toFixed(1)}s)` : ''}]`
      : isOutro
        ? '[Auto QR Outro — no recording needed]'
        : `[Record ~${recSec}s]`;

    lines.push(`${sc.indexLabel}. ${sc.shortTitle} — ${sc.durationSec.toFixed(1)}s (${range}) ${status}`);
    const en = englishScripts[sc.id]?.trim();
    const am = amharicScripts[sc.id]?.trim();
    if (en) lines.push(`   EN: ${en}`);
    if (am) lines.push(`   AM: ${am}`);
    lines.push('');
  }

  return lines.join('\n').trim();
}
