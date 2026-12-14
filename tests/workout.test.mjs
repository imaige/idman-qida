import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  startSession, logSet, nextStep, skipExercise, isDone, serialize, restore, currentStep, addToTemplate, sessionSummary,
} from '../js/core/workout.js';
import { EXERCISES, AREAS, exerciseById } from '../data/exercises.js';
import { TEMPLATES } from '../data/templates.js';

const tpl = {
  id: 'T',
  items: [
    { exerciseId: 'qoblet-comelme', sets: 3, reps: '8', rest: 60 },
    { exerciseId: 'planka', sets: 1, reps: '30 s', rest: 30 },
  ],
};

test('3 set sonra növbəti hərəkət', () => {
  let s = startSession(tpl, 0);
  for (let i = 0; i < 3; i++) {
    s = logSet(s, { reps: 8, weight: 16 }, 1000 * i);
    assert.equal(s.phase, 'rest');
    assert.equal(s.restEndsAt, 1000 * i + 60000);
    s = nextStep(s, 1000 * i + 60000);
  }
  assert.equal(currentStep(s).exerciseId, 'planka');
  assert.equal(s.steps[0].logged.length, 3);
});

test('son hərəkətin son seti sessiyanı bitirir', () => {
  let s = startSession(tpl, 0);
  s = skipExercise(s, 'pain', null, 1);
  s = logSet(s, {}, 2);
  assert.ok(isDone(s));
});

test('"Ağrı var" keçir, set yazmır', () => {
  let s = startSession(tpl, 0);
  s = skipExercise(s, 'pain', null, 1);
  assert.equal(s.steps[0].skipped, 'pain');
  assert.equal(s.steps[0].logged.length, 0);
  assert.equal(currentStep(s).exerciseId, 'planka');
  assert.equal(isDone(s), false);
});

test('alternativ hərəkəti əvəzləyir', () => {
  let s = startSession(tpl, 0);
  s = skipExercise(s, 'equipment', 'ayaq-presi', 1);
  assert.equal(currentStep(s).exerciseId, 'ayaq-presi');
  assert.equal(currentStep(s).replacedFrom, 'qoblet-comelme');
});

test('alternativə keçəndə əvvəlki setlər itmir', () => {
  let s = startSession(tpl, 0);
  s = nextStep(logSet(s, { reps: 10, weight: 16 }, 1), 2);
  s = skipExercise(s, 'equipment', 'ayaq-presi', 3);
  assert.equal(s.steps.length, 3);
  assert.deepEqual(s.steps[0].logged.map((l) => l.weight), [16]);
  assert.equal(currentStep(s).exerciseId, 'ayaq-presi');
  assert.equal(sessionSummary(s).volume, 160);
});

test('serialize / restore setləri saxlayır', () => {
  let s = logSet(startSession(tpl, 0), { reps: '8', weight: '17,5' }, 5);
  const r = restore(serialize(s));
  assert.deepEqual(r.steps[0].logged, [{ reps: 8, weight: 17.5, at: 5 }]);
  assert.equal(restore('{pozuq'), null);
});

test('xülasə', () => {
  let s = logSet(startSession(tpl, 0), { reps: 10, weight: 20 }, 1);
  assert.deepEqual(sessionSummary(s), { sets: 1, volume: 200, skipped: 0 });
});

test('tutuş və sabitlik: 4 sahənin hər birində hərəkət var', () => {
  for (const area of Object.keys(AREAS)) {
    assert.ok(EXERCISES.some((e) => e.area === area), area);
  }
});

test('plana əlavə etmək', () => {
  const t = addToTemplate(TEMPLATES, 'A', 'bilek-bukme');
  assert.equal(t[0].items.at(-1).exerciseId, 'bilek-bukme');
  assert.equal(TEMPLATES[0].items.at(-1).exerciseId, 'kardio');
});

test('bütün şablon və alternativ id-ləri mövcuddur, pozalar tamdır', () => {
  const joints = ['head', 'neck', 'hip', 'lKnee', 'lFoot', 'lToe', 'rKnee', 'rFoot', 'rToe', 'lElbow', 'lHand', 'rElbow', 'rHand'];
  for (const t of TEMPLATES) for (const i of t.items) assert.ok(exerciseById(i.exerciseId), i.exerciseId);
  for (const e of EXERCISES) {
    for (const a of e.alternatives) assert.ok(exerciseById(a), `${e.id} -> ${a}`);
    for (const p of ['a', 'b']) for (const j of joints) assert.equal(e.poses[p][j]?.length, 2, `${e.id}.${p}.${j}`);
  }
});
