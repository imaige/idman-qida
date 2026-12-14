import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  itemNutrients, sumItems, dayTotals, formatAmount, formatNumber, weekSummary, alternativesFor,
} from '../js/core/nutrition.js';

const foods = [
  { id: 'a', az: 'A', per100: { kcal: 100, protein: 10, carb: 0, fat: 5, fiber: 0, water: 50, vitD: 2, b12: 1, mg: 10, zn: 1, fe: 1, ca: 50, k: 100 } },
  { id: 'b', az: 'B', per100: { kcal: 200, protein: 0, carb: 40, fat: 0, fiber: 4, water: 10, vitD: null, b12: null, mg: 20, zn: 0.5, fe: 2, ca: 10, k: 300 } },
];

test('qram üzrə hesablama', () => {
  const n = itemNutrients({ foodId: 'a', grams: 150 }, foods);
  assert.equal(n.kcal, 150);
  assert.equal(n.vitD, 3);
});

test('naməlum dəyər cəmə düşmür, sayılır', () => {
  const s = sumItems([{ foodId: 'a', grams: 100 }, { foodId: 'b', grams: 100 }], foods);
  assert.deepEqual(s.vitD, { value: 2, unknownCount: 1, total: 2 });
  assert.equal(s.kcal.value, 300);
  assert.equal(s.kcal.unknownCount, 0);
});

test('hamısı naməlum: "Məlum deyil"', () => {
  const s = sumItems([{ foodId: 'b', grams: 100 }], foods);
  assert.equal(formatAmount(s.b12), 'Məlum deyil');
  assert.equal(formatAmount(s.vitD), 'Məlum deyil');
});

test('qismən naməlum: natamam qeydi', () => {
  const s = sumItems([{ foodId: 'a', grams: 100 }, { foodId: 'b', grams: 100 }], foods);
  assert.equal(formatAmount(s.vitD), '2 (natamam: 1 qida)');
});

test('grams <= 0 töhfə vermir və naməlum sayılmır', () => {
  const s = sumItems([{ foodId: 'b', grams: 0 }, { foodId: 'a', grams: -50 }], foods);
  assert.deepEqual(s.vitD, { value: 0, unknownCount: 0, total: 0 });
  assert.equal(s.kcal.value, 0);
});

test('tanınmayan qida id-si naməlum sayılır', () => {
  const s = sumItems([{ foodId: 'yoxdur', grams: 100 }], foods);
  assert.equal(s.kcal.unknownCount, 1);
  assert.equal(formatAmount(s.kcal), 'Məlum deyil');
});

const day = {
  meals: [
    { eaten: true, items: [{ foodId: 'a', grams: 100 }] },
    { eaten: false, items: [{ foodId: 'b', grams: 100 }] },
  ],
  supplements: [{ name: 'D', amounts: { vitD: 25 } }],
  drinksMl: 1500,
};

test('faktiki toplam yalnız yeyilmiş yeməklər', () => {
  const t = dayTotals(day, foods);
  assert.equal(t.planned.kcal.value, 300);
  assert.equal(t.eaten.kcal.value, 100);
});

test('əlavə qida toplamına qarışmır', () => {
  const t = dayTotals(day, foods);
  assert.equal(t.eaten.vitD.value, 2);
  assert.equal(t.planned.vitD.value, 2);
  assert.equal(t.supplements.vitD, 25);
});

test('su litrdir: qidadakı su + içilən', () => {
  const t = dayTotals(day, foods);
  assert.equal(t.eaten.water.value, 0.05 + 1.5);
  assert.equal(t.planned.water.value, 0.06);
});

test('rəqəm vergüllə', () => {
  assert.equal(formatNumber(2.4), '2,4');
  assert.equal(formatNumber(1234.6), '1235');
  assert.equal(formatNumber(0.123), '0,12');
});

test('həftəlik xülasə: orta, hədəf, fərq, əhatə', () => {
  const w = weekSummary([day, { meals: [], supplements: [], drinksMl: 0 }], foods, { vitD: 15, k: 3400 });
  assert.equal(w.daysLogged, 1);
  assert.equal(w.byNutrient.vitD.avg, 2);
  assert.equal(w.byNutrient.vitD.target, 15);
  assert.equal(w.byNutrient.vitD.diff, -13);
  assert.equal(w.byNutrient.vitD.coverage, 1);
});

test('alternativlər: ən zəngin, null xaric', () => {
  const alt = alternativesFor('vitD', foods, 3);
  assert.deepEqual(alt.map((f) => f.id), ['a']);
});
