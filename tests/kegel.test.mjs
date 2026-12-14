import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  kegelStart, kegelTick, kegelPause, kegelResume, kegelStop, kegelHistoryEntry, clampKegel,
} from '../js/core/kegel.js';

test('5 s sıxdan sonra rahatla', () => {
  let s = kegelStart({ squeeze: 5, relax: 4, reps: 10 });
  s = kegelTick(s, 5);
  assert.equal(s.phase, 'relax');
});

test('10 təkrardan sonra bitir', () => {
  let s = kegelStart({ squeeze: 5, relax: 4, reps: 10 });
  for (let i = 0; i < 90; i++) s = kegelTick(s, 1);
  assert.equal(s.phase, 'done');
  assert.equal(s.completedReps, 10);
});

test('pauzada vaxt getmir', () => {
  let s = kegelPause(kegelStart({ squeeze: 5, relax: 4, reps: 2 }));
  s = kegelTick(s, 100);
  assert.equal(s.phase, 'squeeze');
  s = kegelTick(kegelResume(s), 1);
  assert.equal(s.left, 4);
});

test('dayandırma yarımçıq qeyd yaradır', () => {
  let s = kegelTick(kegelStart({ squeeze: 3, relax: 3, reps: 5 }), 7);
  s = kegelStop(s);
  assert.equal(s.phase, 'done');
  const h = kegelHistoryEntry(s, 1);
  assert.deepEqual(h, { at: 1, completedReps: 1, planned: 5, squeeze: 3, stopped: true });
});

test('sıxma 10 s-dən çox ola bilməz', () => {
  assert.equal(clampKegel({ squeeze: 30, relax: 4, reps: 10 }).squeeze, 10);
  assert.equal(clampKegel({}).reps, 10);
});
