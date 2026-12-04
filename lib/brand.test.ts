import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { markSvg, MARK_LAYERS } from './brand.ts';

test('tab icon file matches the mark source', () => {
  const file = readFileSync(new URL('../app/icon.svg', import.meta.url), 'utf8').trim();
  assert.equal(file, markSvg({ plate: true }));
});

test('mark has three layers, foundation to growth, the top one in the accent colour', () => {
  assert.equal(MARK_LAYERS.length, 3);
  assert.equal(MARK_LAYERS[2].opacity, 1);
  assert.equal(MARK_LAYERS[0].fill, 'accent');
  const svg = markSvg({ accent: '#123456' });
  assert.ok(svg.includes('#123456'));
  for (const l of MARK_LAYERS) assert.ok(svg.includes(l.d));
});
