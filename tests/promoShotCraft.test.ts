import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AMHARIC_SHOTCRAFT_SCENE_LINES,
  ENGLISH_SHOTCRAFT_SCENE_LINES,
  PROMO_SHOTCRAFT_PACKS,
  PROMO_SHOTCRAFT_SCENE_CATALOG,
  PROMO_SHOTCRAFT_SCENES,
  computeDeckDealCueNormalized,
  getPromoShotCraftPackById,
  isPromoShotCraftSceneId,
} from '@/src/lib/promoShotCraftRenderer';
import { AMHARIC_SCENE_LINES, ENGLISH_SCENE_LINES } from '@/src/lib/promoAudio';
import { buildPromoSfxTimeline, buildSocialPostCaption, type PromoSfxKind } from '@/src/lib/promoKit';

test('Video ShotCraft exposes 5 promo campaigns, 15 unique cinema shot recipes, and bilingual scripts', () => {
  const catalogList = Object.values(PROMO_SHOTCRAFT_SCENE_CATALOG);
  assert.equal(PROMO_SHOTCRAFT_PACKS.length, 5);
  assert.equal(catalogList.length, 15);
  assert.equal(PROMO_SHOTCRAFT_SCENES.length, 5);
  assert.equal(getPromoShotCraftPackById('newVersionUpdate').scenes.length, 5);

  const uniqueRecipes = new Set(catalogList.map((s) => s.recipeName));
  assert.equal(uniqueRecipes.size, 15);

  for (const shot of catalogList) {
    assert.equal(isPromoShotCraftSceneId(shot.id), true);
    assert.ok(shot.durationSec >= 3.5);
    assert.ok(AMHARIC_SHOTCRAFT_SCENE_LINES[shot.id].length > 10);
    assert.ok(ENGLISH_SHOTCRAFT_SCENE_LINES[shot.id].length > 10);
    assert.equal(AMHARIC_SCENE_LINES[shot.id], AMHARIC_SHOTCRAFT_SCENE_LINES[shot.id]);
    assert.equal(ENGLISH_SCENE_LINES[shot.id], ENGLISH_SHOTCRAFT_SCENE_LINES[shot.id]);
  }

  for (const pack of PROMO_SHOTCRAFT_PACKS) {
    assert.equal(getPromoShotCraftPackById(pack.id).id, pack.id);
    assert.ok(pack.scenes.length >= 4);
    assert.ok(pack.defaultHeadline.length > 6);
    const caption = buildSocialPostCaption({
      contentType: 'shotcraft',
      storyId: 'holiday',
      shotCraftPackId: pack.id,
      ctaText: 'Download on Telegram',
      downloadUrl: 'https://t.me/callanalyzer_eth',
      socialHandle: '@callanalyzer_eth',
      lang: 'both',
    });
    assert.ok(caption.includes('#CallAnalyzerETH'));
  }

  // Verify hard-accelerating card deal gaps shrink monotonically across cards
  const cues = [0, 1, 2, 3, 4, 5].map((i) => computeDeckDealCueNormalized(i, 6));
  assert.equal(cues[0], 0);
  assert.equal(cues[5], 1);
  for (let i = 1; i < cues.length - 1; i++) {
    const prevGap = cues[i] - cues[i - 1];
    const nextGap = cues[i + 1] - cues[i];
    assert.ok(nextGap < prevGap, `Expected accelerating card deal gap at index ${i}`);
  }
});

test('Phone & Cinema SFX timeline emits expanded phone and motion sound cues across ShotCraft packs', () => {
  const allCues = new Set<PromoSfxKind>();
  for (const pack of PROMO_SHOTCRAFT_PACKS) {
    let cursor = 0;
    const timelineScenes = pack.scenes.map((s) => {
      const startSec = cursor;
      cursor = Number((cursor + s.durationSec).toFixed(2));
      return { id: s.id, startSec, durationSec: s.durationSec };
    });
    const events = buildPromoSfxTimeline(timelineScenes);
    assert.ok(events.length >= pack.scenes.length * 2, `Expected rich SFX cues for ${pack.id}`);
    for (const ev of events) {
      allCues.add(ev.kind);
      assert.ok(Number.isFinite(ev.timeSec) && ev.timeSec >= 0);
      assert.ok(typeof ev.gain === 'number' && ev.gain > 0 && ev.gain <= 1);
    }
  }

  const expectedKinds: PromoSfxKind[] = [
    'vibrate',
    'ring',
    'dtmf',
    'callConnect',
    'smsPop',
    'cameraShutter',
    'whoosh',
    'impact',
    'tap',
    'chime',
    'alert',
    'success',
  ];
  for (const kind of expectedKinds) {
    assert.ok(allCues.has(kind), `Expected ShotCraft packs to schedule '${kind}' phone/cinema SFX`);
  }
});
