import test from 'node:test';
import assert from 'node:assert/strict';

import {
  CAREER_SKILLS_BY_CATEGORY,
  computeSourceCropRect,
  computeSquareCropGeometry,
  getCategoryQuickSkills,
  suggestCareerSkills,
} from '@/src/lib/careerSkills';

test('suggestCareerSkills suggests Illustrator and category-matched skills while excluding duplicates', () => {
  const designMatches = suggestCareerSkills('ill', 'Design & Creative', []);
  assert.ok(designMatches.some((m) => m.skill === 'Illustrator'));
  assert.ok(designMatches.some((m) => m.skill === 'Adobe Illustrator'));
  assert.equal(designMatches[0].skill, 'Illustrator');
  assert.equal(designMatches[0].isActiveCategory, true);

  // Excludes skills already added
  const afterAdding = suggestCareerSkills('ill', 'Design & Creative', ['Illustrator']);
  assert.ok(!afterAdding.some((m) => m.skill === 'Illustrator'));
  assert.ok(afterAdding.some((m) => m.skill === 'Adobe Illustrator'));

  // Cross-category typing still surfaces Illustrator when typing from another category
  const crossCat = suggestCareerSkills('illus', 'Software & Tech', []);
  assert.equal(crossCat[0]?.skill, 'Illustrator');
  assert.equal(crossCat[0]?.category, 'Design & Creative');
  assert.equal(crossCat[0]?.isActiveCategory, false);
});

test('getCategoryQuickSkills prioritizes skills belonging to each career category', () => {
  const categories = Object.keys(CAREER_SKILLS_BY_CATEGORY);
  assert.equal(categories.length, 6);

  const techQuick = getCategoryQuickSkills('Software & Tech', ['React'], 6);
  assert.equal(techQuick.length, 6);
  assert.ok(!techQuick.includes('React'));
  assert.ok(techQuick.includes('TypeScript'));

  const financeQuick = getCategoryQuickSkills('Business & Finance', [], 6);
  assert.ok(financeQuick.includes('Accounting'));
});

test('computeSquareCropGeometry and computeSourceCropRect clamp pan offsets safely within image bounds', () => {
  // Landscape 800x400 image inside a 240x240 frame at zoom=1 -> height covers 240, width=480
  const geom1x = computeSquareCropGeometry({
    naturalWidth: 800,
    naturalHeight: 400,
    frameSize: 240,
    zoom: 1,
    offsetX: 9999,
    offsetY: 9999,
  });
  assert.equal(geom1x.scaledWidth, 480);
  assert.equal(geom1x.scaledHeight, 240);
  assert.equal(geom1x.offsetX, 120); // max horizontal pan = (480 - 240)/2
  assert.equal(geom1x.offsetY, 0); // cannot pan vertically when exact fit height

  const rect = computeSourceCropRect({
    naturalWidth: 800,
    naturalHeight: 400,
    frameSize: 240,
    zoom: 2,
    offsetX: -50,
    offsetY: 30,
  });
  assert.ok(rect.sx >= 0);
  assert.ok(rect.sy >= 0);
  assert.ok(rect.sx + rect.sWidth <= 800.001);
  assert.ok(rect.sy + rect.sHeight <= 400.001);
  assert.ok(Math.abs(rect.sWidth - rect.sHeight) < 0.01);
});
