import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import express, { type NextFunction, type Request, type Response } from 'express';
import type { GoogleGenAI } from '@google/genai';
import {
  normalizeAnalysisPayload,
  registerPromoReferenceRoutes,
  validateReferenceAnalyzeRequest,
} from '../server/promoReferenceAnalyzer';
import { computeFrameMadScore } from '../src/lib/promoVideoAnalyzer';

const SAMPLE_JPEG_BASE64 = Buffer.from('fake-jpeg-frame-bytes-for-unit-testing-payload-12345').toString(
  'base64',
);

test('computeFrameMadScore differentiates static vs scene-cut frames accurately', () => {
  const frameA = Uint8Array.from([20, 40, 60, 80]);
  const frameAIdentical = Uint8Array.from([20, 40, 60, 80]);
  const frameBChanged = Uint8Array.from([220, 200, 180, 140]);

  assert.equal(computeFrameMadScore(frameA, frameAIdentical), 0);
  assert.ok(computeFrameMadScore(frameA, frameBChanged) > 50);
});

test('validateReferenceAnalyzeRequest enforces frame limits and base64 hygiene', () => {
  const emptyCheck = validateReferenceAnalyzeRequest({ frames: [] });
  assert.equal(emptyCheck.ok, false);

  const badMimeCheck = validateReferenceAnalyzeRequest({
    frames: [{ timestampSec: 1, mimeType: 'image/svg+xml', base64Data: SAMPLE_JPEG_BASE64 }],
  });
  assert.equal(badMimeCheck.ok, false);

  const validCheck = validateReferenceAnalyzeRequest({
    sourceFileName: '../../promo clip.mp4',
    durationSec: 22.5,
    language: 'both',
    goal: 'Highlight Dual-SIM Birr savings',
    frames: [{ timestampSec: 0.5, mimeType: 'image/jpeg', base64Data: SAMPLE_JPEG_BASE64 }],
    sceneCatalog: [{ id: 'tariffs', shortTitle: 'Dual-SIM & Birr' }],
  });
  assert.equal(validCheck.ok, true);
  if (validCheck.ok) {
    assert.equal(validCheck.value.frames.length, 1);
    assert.equal(validCheck.value.language, 'both');
    assert.equal(validCheck.value.sceneCatalog.length, 1);
  }
});

test('normalizeAnalysisPayload clamps invalid fields to supported Promo Studio values', () => {
  const normalized = normalizeAnalysisPayload({
    summary: 'Punchy hook into Dual-SIM spend dashboard.',
    hookHeadline: 'Stop guessing your airtime.',
    ctaText: 'Get APK Free',
    recommendedMode: 'invalid_mode',
    recommendedPackId: 'unknown',
    recommendedFeatureIds: ['hook', 'not_a_real_scene', 'tariffs'],
    recommendedPalette: 'magenta',
    recommendedAspect: '99:1',
    shots: [
      {
        timestampLabel: '0:00–0:03',
        visualCue: 'Kinetic hook card',
        pacingNote: 'Fast cut',
        mappedSceneId: 'hook',
        voiceoverEn: 'Stop losing track of your SIM spend.',
        voiceoverAm: 'የሲም ወጪዎን በቀላሉ ይከታተሉ።',
      },
    ],
    sceneLines: [
      {
        sceneId: 'tariffs',
        voiceoverEn: 'Compare Ethio Telecom and Safaricom in seconds.',
        voiceoverAm: 'ኢትዮ ቴሌኮም እና ሳፋሪኮምን በሰከንዶች ያወዳድሩ።',
      },
    ],
  });

  assert.equal(normalized.recommendedMode, 'shotcraft');
  assert.equal(normalized.recommendedPackId, 'spotlightHero');
  assert.equal(normalized.recommendedPalette, 'navy');
  assert.equal(normalized.recommendedAspect, '9:16');
  assert.deepEqual(normalized.recommendedFeatureIds, ['hook', 'tariffs']);
  assert.equal(normalized.sceneScriptsEn.tariffs, 'Compare Ethio Telecom and Safaricom in seconds.');
  assert.equal(normalized.sceneScriptsAm.hook, 'የሲም ወጪዎን በቀላሉ ይከታተሉ።');
});

test('/api/admin/promo/analyze-reference requires auth and returns Gemini storyboard JSON', async () => {
  const app = express();
  const fakeAdminAuth = async (
    req: Request & { authUser?: { uid: string; email: string } },
    res: Response,
    next: NextFunction,
  ) => {
    if (req.header('authorization') !== 'Bearer admin-test-token') {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    req.authUser = { uid: 'admin-uid-1', email: 'tesfutilahun33@gmail.com' };
    next();
  };

  let mockGeminiAvailable = true;
  const fakeGeminiClient = {
    models: {
      generateContent: async () => ({
        text: JSON.stringify({
          summary: 'High-energy mobile reel with rapid metric callouts.',
          hookStyle: 'Metric contrast opening hook',
          pacingNotes: '3-second scene transitions with end-card QR',
          hookHeadline: 'Every call & Birr tracked cleanly.',
          ctaText: 'Download v1.0.10 APK',
          recommendedMode: 'features',
          recommendedPackId: 'custom',
          recommendedFeatureIds: ['hook', 'tariffs', 'calendar', 'privacy'],
          recommendedPalette: 'obsidian',
          recommendedAspect: '9:16',
          shots: [
            {
              timestampLabel: '0:00–0:03',
              visualCue: 'Hero call counter reveal',
              pacingNote: 'Fast punch-in',
              mappedSceneId: 'hook',
              voiceoverEn: 'Know where every airtime Birr goes.',
              voiceoverAm: 'የእያንዳንዱን ጥሪ ወጪ በግልጽ ይወቁ።',
            },
          ],
          sceneLines: [
            {
              sceneId: 'tariffs',
              voiceoverEn: 'Track Ethio Telecom and Safaricom separately.',
              voiceoverAm: 'ኢትዮ ቴሌኮም እና ሳፋሪኮምን ለይተው ይከታተሉ።',
            },
          ],
        }),
      }),
    },
  } as unknown as GoogleGenAI;

  registerPromoReferenceRoutes(app, fakeAdminAuth, async () =>
    mockGeminiAvailable ? fakeGeminiClient : null,
  );

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address();
  assert.ok(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    const unauthRes = await fetch(`${baseUrl}/api/admin/promo/analyze-reference`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ frames: [] }),
    });
    assert.equal(unauthRes.status, 401);

    mockGeminiAvailable = false;
    const missingKeyRes = await fetch(`${baseUrl}/api/admin/promo/analyze-reference`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer admin-test-token',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        durationSec: 12,
        language: 'both',
        frames: [{ timestampSec: 1, mimeType: 'image/jpeg', base64Data: SAMPLE_JPEG_BASE64 }],
      }),
    });
    assert.equal(missingKeyRes.status, 503);

    mockGeminiAvailable = true;
    const okRes = await fetch(`${baseUrl}/api/admin/promo/analyze-reference`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer admin-test-token',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sourceFileName: 'sample-reel.mp4',
        durationSec: 12,
        language: 'both',
        goal: 'Highlight SIM spend',
        frames: [{ timestampSec: 1, mimeType: 'image/jpeg', base64Data: SAMPLE_JPEG_BASE64 }],
      }),
    });
    assert.equal(okRes.status, 200);
    const json = (await okRes.json()) as {
      ok: boolean;
      storyboard: { recommendedMode: string; recommendedPalette: string; hookHeadline: string };
    };
    assert.equal(json.ok, true);
    assert.equal(json.storyboard.recommendedMode, 'features');
    assert.equal(json.storyboard.recommendedPalette, 'obsidian');
    assert.equal(json.storyboard.hookHeadline, 'Every call & Birr tracked cleanly.');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
