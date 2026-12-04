import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { markSvg, MARK_LINES, MARK_SHAPE } from './brand.ts';
import { BRAND } from './site.ts';

test('tab icon file matches the mark source', () => {
  const file = readFileSync(new URL('../app/icon.svg', import.meta.url), 'utf8').trim();
  assert.equal(file, markSvg({ plate: true }));
});

test('mark is two peaks with four contour lines, accent at the summit', () => {
  assert.equal(MARK_LINES.length, 4);
  const svg = markSvg({ accent: '#123456' });
  assert.ok(svg.includes('#123456'));
  assert.ok(svg.includes(MARK_SHAPE));
  for (const d of MARK_LINES) assert.ok(svg.includes(d));
});

test('brand name is Topo Money', () => {
  assert.equal(BRAND, 'Topo Money');
});
