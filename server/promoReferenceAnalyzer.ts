import type { GoogleGenAI } from '@google/genai';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';

export const MAX_REFERENCE_FRAMES = 10;
export const MAX_FRAME_BASE64_CHARS = 650_000; // ~485 KB binary per JPEG frame

export const PROMO_CONTENT_MODES = [
  'story',
  'features',
  'shotcraft',
  'explainer',
  'higgsfield',
] as const;

export const PROMO_FEATURE_IDS = [
  'hook',
  'tariffs',
  'topCallers',
  'trends',
  'ussd',
  'hotlines',
  'streaks',
  'calendar',
  'birthdayWish',
  'missedReminders',
  'reports',
  'profileSetup',
  'savedContacts',
  'privacy',
] as const;

export const PROMO_STORY_IDS = ['interview', 'hustle', 'forgot'] as const;
export const PROMO_SHOTCRAFT_IDS = [
  'spotlightHero',
  'deckDeal',
  'gaugeReadout',
  'crashPunch',
  'logoLockup',
] as const;
export const PROMO_EXPLAINER_IDS = ['highEnergy', 'spotlight', 'interactiveDuo'] as const;
export const PROMO_HIGGSFIELD_IDS = [
  'editorialCollage',
  'paperDiorama',
  'channelMotion',
  'studioCover',
] as const;
export const PROMO_PALETTES = ['navy', 'obsidian', 'bright'] as const;
export const PROMO_ASPECTS = ['9:16', '1:1', '16:9'] as const;

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const BASE64_PATTERN = /^[A-Za-z0-9+/=]+$/;

type AuthedRequest = Request & {
  authUser?: {
    uid: string;
    email: string;
  };
};

type VerifyBearerMiddleware = (req: AuthedRequest, res: Response, next: NextFunction) => Promise<void>;

export interface ReferenceFrameInput {
  timestampSec: number;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  base64Data: string;
}

export interface SceneCatalogEntry {
  id: string;
  shortTitle: string;
}

export interface ValidatedReferenceAnalyzeInput {
  frames: ReferenceFrameInput[];
  durationSec: number;
  language: 'en' | 'am' | 'both';
  goal: string;
  sourceFileName: string;
  sceneCatalog: SceneCatalogEntry[];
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
  recommendedMode: (typeof PROMO_CONTENT_MODES)[number];
  recommendedPackId: string;
  recommendedFeatureIds: Array<(typeof PROMO_FEATURE_IDS)[number]>;
  recommendedPalette: (typeof PROMO_PALETTES)[number];
  recommendedAspect: (typeof PROMO_ASPECTS)[number];
  shots: AnalyzedReferenceShot[];
  sceneScriptsEn: Record<string, string>;
  sceneScriptsAm: Record<string, string>;
}

const analyzeRateWindow = new Map<string, number[]>();
const ANALYZE_RATE_WINDOW_MS = 60_000;
const ANALYZE_RATE_MAX = 8;

function checkAnalyzeRateLimit(uid: string): boolean {
  const now = Date.now();
  const recent = (analyzeRateWindow.get(uid) ?? []).filter(
    (ts) => now - ts < ANALYZE_RATE_WINDOW_MS,
  );
  if (recent.length >= ANALYZE_RATE_MAX) {
    analyzeRateWindow.set(uid, recent);
    return false;
  }
  recent.push(now);
  analyzeRateWindow.set(uid, recent);
  return true;
}

export function validateReferenceAnalyzeRequest(
  rawBody: unknown,
): { ok: true; value: ValidatedReferenceAnalyzeInput } | { ok: false; error: string } {
  if (!rawBody || typeof rawBody !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }
  const body = rawBody as Record<string, unknown>;
  if (!Array.isArray(body.frames) || body.frames.length === 0) {
    return { ok: false, error: 'At least 1 extracted keyframe is required.' };
  }
  if (body.frames.length > MAX_REFERENCE_FRAMES) {
    return {
      ok: false,
      error: `Too many frames attached (max ${MAX_REFERENCE_FRAMES} keyframes per video).`,
    };
  }

  const frames: ReferenceFrameInput[] = [];
  for (let i = 0; i < body.frames.length; i++) {
    const item = body.frames[i];
    if (!item || typeof item !== 'object') {
      return { ok: false, error: `Invalid frame payload at index ${i}.` };
    }
    const f = item as Record<string, unknown>;
    const mimeType = typeof f.mimeType === 'string' ? f.mimeType.trim().toLowerCase() : '';
    if (!ALLOWED_IMAGE_MIMES.has(mimeType)) {
      return { ok: false, error: `Unsupported image format for frame ${i + 1}.` };
    }
    const rawData = typeof f.base64Data === 'string' ? f.base64Data.trim() : '';
    const cleaned = rawData.replace(/^data:image\/[a-z0-9.+-]+;base64,/i, '').replace(/\s+/g, '');
    if (!cleaned || cleaned.length < 32 || cleaned.length > MAX_FRAME_BASE64_CHARS) {
      return { ok: false, error: `Frame ${i + 1} exceeds size limit or is empty.` };
    }
    if (!BASE64_PATTERN.test(cleaned)) {
      return { ok: false, error: `Frame ${i + 1} contains invalid base64 image data.` };
    }
    const tsRaw = Number(f.timestampSec);
    const timestampSec =
      Number.isFinite(tsRaw) && tsRaw >= 0 && tsRaw <= 600 ? Number(tsRaw.toFixed(2)) : i * 2;
    frames.push({
      timestampSec,
      mimeType: mimeType as ReferenceFrameInput['mimeType'],
      base64Data: cleaned,
    });
  }

  const durationRaw = Number(body.durationSec);
  const durationSec =
    Number.isFinite(durationRaw) && durationRaw > 0 && durationRaw <= 600
      ? Number(durationRaw.toFixed(2))
      : 20;

  const langRaw = typeof body.language === 'string' ? body.language.trim().toLowerCase() : 'both';
  const language: 'en' | 'am' | 'both' =
    langRaw === 'en' || langRaw === 'am' || langRaw === 'both' ? langRaw : 'both';

  const goal =
    typeof body.goal === 'string' ? body.goal.replace(/\s+/g, ' ').trim().slice(0, 280) : '';
  const sourceFileName =
    typeof body.sourceFileName === 'string'
      ? body.sourceFileName.replace(/[^\w.\- ()]/g, '').trim().slice(0, 120) || 'reference-video'
      : 'reference-video';

  const sceneCatalog: SceneCatalogEntry[] = [];
  if (Array.isArray(body.sceneCatalog)) {
    for (const rawEntry of body.sceneCatalog.slice(0, 40)) {
      if (!rawEntry || typeof rawEntry !== 'object') continue;
      const e = rawEntry as Record<string, unknown>;
      const id = typeof e.id === 'string' ? e.id.trim().slice(0, 48) : '';
      const shortTitle = typeof e.shortTitle === 'string' ? e.shortTitle.trim().slice(0, 64) : '';
      if (id && shortTitle) {
        sceneCatalog.push({ id, shortTitle });
      }
    }
  }

  return {
    ok: true,
    value: {
      frames,
      durationSec,
      language,
      goal,
      sourceFileName,
      sceneCatalog,
    },
  };
}

function pickValidPackId(
  mode: (typeof PROMO_CONTENT_MODES)[number],
  rawPackId: unknown,
): string {
  const candidate = typeof rawPackId === 'string' ? rawPackId.trim() : '';
  if (mode === 'story') {
    return (PROMO_STORY_IDS as readonly string[]).includes(candidate) ? candidate : 'interview';
  }
  if (mode === 'shotcraft') {
    return (PROMO_SHOTCRAFT_IDS as readonly string[]).includes(candidate)
      ? candidate
      : 'spotlightHero';
  }
  if (mode === 'explainer') {
    return (PROMO_EXPLAINER_IDS as readonly string[]).includes(candidate)
      ? candidate
      : 'highEnergy';
  }
  if (mode === 'higgsfield') {
    return (PROMO_HIGGSFIELD_IDS as readonly string[]).includes(candidate)
      ? candidate
      : 'editorialCollage';
  }
  return 'custom';
}

export function normalizeAnalysisPayload(raw: unknown): ReferenceStoryboardResult {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};

  const modeRaw = typeof obj.recommendedMode === 'string' ? obj.recommendedMode.trim() : '';
  const recommendedMode: (typeof PROMO_CONTENT_MODES)[number] = (
    PROMO_CONTENT_MODES as readonly string[]
  ).includes(modeRaw)
    ? (modeRaw as (typeof PROMO_CONTENT_MODES)[number])
    : 'shotcraft';

  const recommendedPackId = pickValidPackId(recommendedMode, obj.recommendedPackId);

  const paletteRaw =
    typeof obj.recommendedPalette === 'string' ? obj.recommendedPalette.trim() : '';
  const recommendedPalette: (typeof PROMO_PALETTES)[number] = (
    PROMO_PALETTES as readonly string[]
  ).includes(paletteRaw)
    ? (paletteRaw as (typeof PROMO_PALETTES)[number])
    : 'navy';

  const aspectRaw = typeof obj.recommendedAspect === 'string' ? obj.recommendedAspect.trim() : '';
  const recommendedAspect: (typeof PROMO_ASPECTS)[number] = (
    PROMO_ASPECTS as readonly string[]
  ).includes(aspectRaw)
    ? (aspectRaw as (typeof PROMO_ASPECTS)[number])
    : '9:16';

  const validFeatureSet = new Set<string>(PROMO_FEATURE_IDS);
  const rawFeatures = Array.isArray(obj.recommendedFeatureIds) ? obj.recommendedFeatureIds : [];
  const featureOut: Array<(typeof PROMO_FEATURE_IDS)[number]> = [];
  for (const item of rawFeatures) {
    if (typeof item === 'string' && validFeatureSet.has(item) && !featureOut.includes(item as (typeof PROMO_FEATURE_IDS)[number])) {
      featureOut.push(item as (typeof PROMO_FEATURE_IDS)[number]);
    }
  }
  if (featureOut.length === 0) {
    featureOut.push('hook', 'tariffs', 'topCallers', 'calendar', 'missedReminders', 'privacy');
  }

  const str = (val: unknown, maxLen: number, fallback: string): string =>
    typeof val === 'string' && val.trim() ? val.trim().slice(0, maxLen) : fallback;

  const sceneScriptsEn: Record<string, string> = {};
  const sceneScriptsAm: Record<string, string> = {};

  if (Array.isArray(obj.sceneLines)) {
    for (const row of obj.sceneLines.slice(0, 24)) {
      if (!row || typeof row !== 'object') continue;
      const r = row as Record<string, unknown>;
      const sceneId = typeof r.sceneId === 'string' ? r.sceneId.trim().slice(0, 48) : '';
      if (!sceneId) continue;
      const en = typeof r.voiceoverEn === 'string' ? r.voiceoverEn.trim().slice(0, 220) : '';
      const am = typeof r.voiceoverAm === 'string' ? r.voiceoverAm.trim().slice(0, 220) : '';
      if (en) sceneScriptsEn[sceneId] = en;
      if (am) sceneScriptsAm[sceneId] = am;
    }
  }

  const shots: AnalyzedReferenceShot[] = [];
  if (Array.isArray(obj.shots)) {
    for (const row of obj.shots.slice(0, 12)) {
      if (!row || typeof row !== 'object') continue;
      const r = row as Record<string, unknown>;
      const mappedSceneId =
        typeof r.mappedSceneId === 'string' && r.mappedSceneId.trim()
          ? r.mappedSceneId.trim().slice(0, 48)
          : featureOut[Math.min(shots.length, featureOut.length - 1)] ?? 'hook';
      const voiceoverEn = str(r.voiceoverEn, 220, '');
      const voiceoverAm = str(r.voiceoverAm, 220, '');
      if (voiceoverEn && !sceneScriptsEn[mappedSceneId]) {
        sceneScriptsEn[mappedSceneId] = voiceoverEn;
      }
      if (voiceoverAm && !sceneScriptsAm[mappedSceneId]) {
        sceneScriptsAm[mappedSceneId] = voiceoverAm;
      }
      shots.push({
        timestampLabel: str(r.timestampLabel, 24, `0:${String(shots.length * 3).padStart(2, '0')}`),
        visualCue: str(r.visualCue, 180, 'App UI focus & motion card'),
        pacingNote: str(r.pacingNote, 140, 'Crisp 3s cut with punchy headline'),
        mappedSceneId,
        voiceoverEn,
        voiceoverAm,
      });
    }
  }

  return {
    summary: str(
      obj.summary,
      400,
      'Fast-paced mobile promo pairing high-contrast hooks with clean UI callouts.',
    ),
    hookStyle: str(obj.hookStyle, 140, 'Direct problem-to-solution hook in the first 3 seconds'),
    pacingNotes: str(obj.pacingNotes, 180, '3–4s per scene with kinetic typography & QR end card'),
    hookHeadline: str(obj.hookHeadline, 75, 'Know every call. Track every Birr.'),
    ctaText: str(obj.ctaText, 44, 'Get Call Analyzer - ETH APK'),
    recommendedMode,
    recommendedPackId,
    recommendedFeatureIds: featureOut,
    recommendedPalette,
    recommendedAspect,
    shots,
    sceneScriptsEn,
    sceneScriptsAm,
  };
}

export function registerPromoReferenceRoutes(
  app: Express,
  verifyFirebaseBearer: VerifyBearerMiddleware,
  getGeminiClient: () => Promise<GoogleGenAI | null>,
): void {
  app.post(
    '/api/admin/promo/analyze-reference',
    express.json({ limit: '6mb' }),
    verifyFirebaseBearer,
    async (req: AuthedRequest, res: Response) => {
      const uid = req.authUser?.uid ?? '';
      if (!uid) {
        res.status(401).json({ ok: false, error: 'Admin authentication required.' });
        return;
      }

      if (!checkAnalyzeRateLimit(uid)) {
        res.status(429).json({
          ok: false,
          error: 'Please wait a moment before analyzing another reference video.',
        });
        return;
      }

      const validation = validateReferenceAnalyzeRequest(req.body);
      if (validation.ok === false) {
        res.status(400).json({ ok: false, error: validation.error });
        return;
      }

      const ai = await getGeminiClient();
      if (!ai) {
        res.status(503).json({
          ok: false,
          error:
            'Video analyzer is unavailable because GEMINI_API_KEY is not configured in Settings → Secrets.',
        });
        return;
      }

      const { frames, durationSec, language, goal, sourceFileName, sceneCatalog } = validation.value;

      const sceneListText =
        sceneCatalog.length > 0
          ? sceneCatalog.map((s) => `${s.id} (${s.shortTitle})`).join(', ')
          : PROMO_FEATURE_IDS.join(', ');

      const promptLines = [
        `Analyze these ${frames.length} extracted keyframes from "${sourceFileName}" (~${durationSec}s total).`,
        'Target app to promote: "Call Analyzer - ETH" (Ethiopian dual-SIM call log analytics, Ethio Telecom & Safaricom Birr spend tracker, Ethiopian 13-month calendar holidays/birthday wishes, missed-call reminders, PDF backup, and private on-device storage).',
        goal ? `Admin focus / creative goal: ${goal}` : '',
        `Script language preference: ${
          language === 'en'
            ? 'English only'
            : language === 'am'
              ? 'Amharic (Geʽez script) prioritized plus short English'
              : 'Both natural English and concise Amharic (Geʽez script)'
        }.`,
        `Keyframes timestamps: ${frames.map((f, i) => `Frame ${i + 1} @ ${f.timestampSec}s`).join(', ')}.`,
        `Available Promo Studio modes: story (packs: ${PROMO_STORY_IDS.join(', ')}), shotcraft (packs: ${PROMO_SHOTCRAFT_IDS.join(', ')}), explainer (packs: ${PROMO_EXPLAINER_IDS.join(', ')}), higgsfield (packs: ${PROMO_HIGGSFIELD_IDS.join(', ')}), features (scenes: ${PROMO_FEATURE_IDS.join(', ')}).`,
        `Target scene IDs to map voiceover lines to: ${sceneListText}.`,
        'Return a structured storyboard adapting the pacing, hook, visual energy, and shot flow of the reference video to Call Analyzer - ETH.',
      ].filter(Boolean);

      const parts = [
        ...frames.map((frame) => ({
          inlineData: {
            mimeType: frame.mimeType,
            data: frame.base64Data,
          },
        })),
        { text: promptLines.join('\n') },
      ];

      try {
        const { Type } = await import('@google/genai');
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: { parts },
          config: {
            systemInstruction:
              'You are a senior mobile product video director for Ethiopian fintech/utility apps. Keep summaries concise, hooks punchy, CTA labels short (<= 44 chars), and voiceover lines natural, rhythmic, and ready for TTS.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                hookStyle: { type: Type.STRING },
                pacingNotes: { type: Type.STRING },
                hookHeadline: { type: Type.STRING },
                ctaText: { type: Type.STRING },
                recommendedMode: {
                  type: Type.STRING,
                  enum: [...PROMO_CONTENT_MODES],
                },
                recommendedPackId: { type: Type.STRING },
                recommendedFeatureIds: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.STRING,
                    enum: [...PROMO_FEATURE_IDS],
                  },
                },
                recommendedPalette: {
                  type: Type.STRING,
                  enum: [...PROMO_PALETTES],
                },
                recommendedAspect: {
                  type: Type.STRING,
                  enum: [...PROMO_ASPECTS],
                },
                shots: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      timestampLabel: { type: Type.STRING },
                      visualCue: { type: Type.STRING },
                      pacingNote: { type: Type.STRING },
                      mappedSceneId: { type: Type.STRING },
                      voiceoverEn: { type: Type.STRING },
                      voiceoverAm: { type: Type.STRING },
                    },
                    required: [
                      'timestampLabel',
                      'visualCue',
                      'pacingNote',
                      'mappedSceneId',
                      'voiceoverEn',
                      'voiceoverAm',
                    ],
                  },
                },
                sceneLines: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      sceneId: { type: Type.STRING },
                      voiceoverEn: { type: Type.STRING },
                      voiceoverAm: { type: Type.STRING },
                    },
                    required: ['sceneId', 'voiceoverEn', 'voiceoverAm'],
                  },
                },
              },
              required: [
                'summary',
                'hookStyle',
                'pacingNotes',
                'hookHeadline',
                'ctaText',
                'recommendedMode',
                'recommendedPackId',
                'recommendedFeatureIds',
                'recommendedPalette',
                'recommendedAspect',
                'shots',
                'sceneLines',
              ],
            },
          },
        });

        const text = (response.text ?? '').trim();
        if (!text) {
          res.status(502).json({
            ok: false,
            error: 'Video analyzer returned an empty response. Please try again.',
          });
          return;
        }

        const parsed = JSON.parse(text) as unknown;
        const storyboard = normalizeAnalysisPayload(parsed);
        res.json({ ok: true, storyboard });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Reference video analysis failed.';
        console.error('[promo/analyze-reference] failed:', msg.slice(0, 260));
        if (/PERMISSION_DENIED|API_KEY_INVALID|403|401/i.test(msg)) {
          res.status(403).json({
            ok: false,
            error: 'Gemini API key permission issue. Check GEMINI_API_KEY in Settings → Secrets.',
          });
          return;
        }
        if (/RESOURCE_EXHAUSTED|429/i.test(msg)) {
          res.status(429).json({
            ok: false,
            error: 'Gemini quota limit reached. Please retry in a moment.',
          });
          return;
        }
        res.status(500).json({
          ok: false,
          error: 'Could not analyze reference video right now. Please try a shorter clip.',
        });
      }
    },
  );
}
