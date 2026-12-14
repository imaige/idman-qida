import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FOODS } from '../data/foods.js';
import { NUTRIENTS, TARGET_PRESETS, TARGET_SOURCES } from '../data/targets.js';

test('hər qidada fdcId və kkal var', () => {
  assert.ok(FOODS.length >= 40);
  for (const f of FOODS) {
    assert.equal(typeof f.fdcId, 'number', f.id);
    assert.equal(typeof f.per100.kcal, 'number', f.id);
    assert.ok(f.portion.g > 0, f.id);
  }
});

test('naməlum dəyər null qalır, 0-a çevrilmir', () => {
  assert.ok(FOODS.some((f) => f.per100.vitD === null));
});

test('yumurtada B12 var', () => {
  const egg = FOODS.find((f) => f.fdcId === 171287);
  assert.ok(egg.per100.b12 > 0);
});

test('qida id-ləri unikaldır', () => {
  assert.equal(new Set(FOODS.map((f) => f.id)).size, FOODS.length);
});

test('normalar NIH dəyərləri ilə', () => {
  const a = TARGET_PRESETS['m19-30'];
  const b = TARGET_PRESETS['m31-50'];
  assert.equal(a.vitD, 15);
  assert.equal(a.b12, 2.4);
  assert.equal(a.mg, 400);
  assert.equal(b.mg, 420);
  assert.equal(a.zn, 11);
  assert.equal(a.fe, 8);
  assert.equal(a.ca, 1000);
  assert.equal(a.k, 3400);
  assert.equal(a.fiber, 38);
  assert.equal(a.water, 3.7);
  for (const n of NUTRIENTS) assert.ok(TARGET_SOURCES[n.key], n.key);
});
