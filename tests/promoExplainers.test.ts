import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AMHARIC_EXPLAINER_SCENE_LINES,
  ENGLISH_EXPLAINER_SCENE_LINES,
  PROMO_EXPLAINER_PACKS,
  PROMO_EXPLAINER_SCENE_CATALOG,
  getPromoExplainerPackById,
  isPromoExplainerSceneId,
} from '@/src/lib/promoExplainerRenderer';
import { AMHARIC_SCENE_LINES, ENGLISH_SCENE_LINES } from '@/src/lib/promoAudio';
import { buildPromoSfxTimeline, buildSocialPostCaption, type PromoSfxKind } from '@/src/lib/promoKit';
import {
  SOUND_CN_DATA_URIS,
  type UiSoundKind,
} from '@/src/lib/soundcnAssets';
import { decodeBase64DataUriToArrayBuffer, playUiSound } from '@/src/lib/uiSounds';
import { triggerHaptic } from '@/src/lib/haptics';

test('Motion-Graphics Explainers expose 3 campaigns, 12 unique scenes, bilingual scripts, and social captions', () => {
  const scenes = Object.values(PROMO_EXPLAINER_SCENE_CATALOG);
  assert.equal(PROMO_EXPLAINER_PACKS.length, 3);
  assert.equal(scenes.length, 12);

  for (const sc of scenes) {
    assert.equal(isPromoExplainerSceneId(sc.id), true);
    assert.ok(sc.durationSec >= 3.5);
    assert.ok(AMHARIC_EXPLAINER_SCENE_LINES[sc.id].length > 10);
    assert.ok(ENGLISH_EXPLAINER_SCENE_LINES[sc.id].length > 10);
    assert.equal(AMHARIC_SCENE_LINES[sc.id], AMHARIC_EXPLAINER_SCENE_LINES[sc.id]);
    assert.equal(ENGLISH_SCENE_LINES[sc.id], ENGLISH_EXPLAINER_SCENE_LINES[sc.id]);
  }

  for (const pack of PROMO_EXPLAINER_PACKS) {
    assert.equal(getPromoExplainerPackById(pack.id).id, pack.id);
    assert.equal(pack.scenes.length, 4);
    assert.ok(pack.defaultHeadline.length > 6);

    const caption = buildSocialPostCaption({
      contentType: 'explainer',
      storyId: 'interview',
      explainerPackId: pack.id,
      ctaText: 'Download on Telegram',
      downloadUrl: 'https://t.me/callanalyzer_eth',
      socialHandle: '@callanalyzer_eth',
      lang: 'both',
    });
    assert.ok(caption.includes('#CallAnalyzerETH'));
  }
});

test('Explainer SFX timelines emit new CC0 studio cues (riser, tick, typing, impact, whoosh) alongside phone SFX', () => {
  const emitted = new Set<PromoSfxKind>();
  for (const pack of PROMO_EXPLAINER_PACKS) {
    let cursor = 0;
    const timeline = pack.scenes.map((sc) => {
      const startSec = cursor;
      cursor = Number((cursor + sc.durationSec).toFixed(2));
      return { id: sc.id, startSec, durationSec: sc.durationSec };
    });
    const events = buildPromoSfxTimeline(timeline);
    assert.ok(events.length >= pack.scenes.length * 2);
    for (const ev of events) {
      emitted.add(ev.kind);
      assert.ok(Number.isFinite(ev.timeSec) && ev.timeSec >= 0);
      assert.ok(typeof ev.gain === 'number' && ev.gain > 0 && ev.gain <= 1);
    }
  }

  const requiredStudioCues: PromoSfxKind[] = [
    'riser',
    'tick',
    'typing',
    'impact',
    'whoosh',
    'tap',
    'smsPop',
    'chime',
    'success',
    'ring',
  ];
  for (const kind of requiredStudioCues) {
    assert.ok(emitted.has(kind), `Expected Explainer timelines to schedule '${kind}' SFX cue`);
  }
});

test('soundcn CC0 UI sound assets include all 9 inline MP3 data URIs and execute safely in headless environments', () => {
  const expectedKinds: UiSoundKind[] = [
    'tap',
    'tick',
    'toggle',
    'switchOn',
    'switchOff',
    'success',
    'chime',
    'pop',
    'warning',
  ];

  for (const kind of expectedKinds) {
    const uri = SOUND_CN_DATA_URIS[kind];
    assert.ok(uri.startsWith('data:audio/mpeg;base64,'), `Expected inline MP3 URI for ${kind}`);
    const buf = decodeBase64DataUriToArrayBuffer(uri);
    assert.ok(buf.byteLength > 200, `Expected decoded audio bytes for ${kind}`);
    playUiSound(kind);
  }

  triggerHaptic('tap');
  triggerHaptic('success');
  triggerHaptic('warning');
});
