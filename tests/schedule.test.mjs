import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyMode, orderedMeals, DEFAULT_TIMES } from '../js/core/schedule.js';

const day = {
  mode: 'day',
  meals: [0, 1, 2, 3].map((slot) => ({ id: `m${slot}`, slot, time: DEFAULT_TIMES.day[slot], eaten: slot === 0, items: [] })),
};

test('rejim dəyişəndə saatlar uyğunlaşır', () => {
  const n = applyMode(day, 'night');
  assert.equal(n.mode, 'night');
  assert.equal(n.meals[1].time, '23:30');
});

test('rejim dəyişəndə "yeyildi" qalır', () => {
  const n = applyMode(day, 'rest');
  assert.equal(n.meals[0].eaten, true);
  assert.equal(day.meals[1].time, '13:00');
});

test('gecə sırası slot sırasıdır, saat yox', () => {
  const n = applyMode(day, 'night');
  const shuffled = { ...n, meals: [n.meals[3], n.meals[2], n.meals[0], n.meals[1]] };
  assert.deepEqual(orderedMeals(shuffled).map((m) => m.time), ['18:30', '23:30', '03:30', '08:30']);
});

test('fərdi saatlar', () => {
  const times = { ...DEFAULT_TIMES, day: ['06:00', '12:00', '15:00', '19:00'] };
  assert.equal(applyMode({ ...day, mode: 'rest' }, 'day', times).meals[0].time, '06:00');
});

test('naməlum rejim xəta verir', () => {
  assert.throws(() => applyMode(day, 'x'));
});
