// Qida hesablamaları. DOM-suz, saf funksiyalar.
// Qayda: null = naməlum. Naməlum dəyər cəmə 0 kimi düşmür, ayrıca sayılır.

export const ALL_KEYS = ['kcal', 'protein', 'carb', 'fat', 'fiber', 'water', 'vitD', 'b12', 'mg', 'zn', 'fe', 'ca', 'k'];

// Qidada su qramla saxlanılır, ekranda litr göstərilir.
const SCALE = { water: 0.001 };

function round(n) {
  return Math.round(n * 1e6) / 1e6;
}

export function itemNutrients(item, foods) {
  const food = foods.find((f) => f.id === item.foodId);
  const grams = Number(item.grams) || 0;
  const out = {};
  for (const key of ALL_KEYS) {
    const per = food ? food.per100[key] : null;
    out[key] = per == null ? null : round((per * grams) / 100 * (SCALE[key] ?? 1));
  }
  return out;
}

export function sumItems(items, foods) {
  const res = {};
  for (const key of ALL_KEYS) res[key] = { value: 0, unknownCount: 0, total: 0 };
  for (const item of items || []) {
    if (!(Number(item.grams) > 0)) continue;
    const n = itemNutrients(item, foods);
    for (const key of ALL_KEYS) {
      res[key].total += 1;
      if (n[key] == null) res[key].unknownCount += 1;
      else res[key].value = round(res[key].value + n[key]);
    }
  }
  return res;
}

export function dayTotals(day, foods) {
  const meals = day.meals || [];
  const planned = sumItems(meals.flatMap((m) => m.items || []), foods);
  const eaten = sumItems(meals.filter((m) => m.eaten).flatMap((m) => m.items || []), foods);
  const drinks = (Number(day.drinksMl) || 0) / 1000;
  if (drinks > 0) eaten.water.value = round(eaten.water.value + drinks);
  const supplements = {};
  for (const s of day.supplements || []) {
    for (const [key, val] of Object.entries(s.amounts || {})) {
      const v = Number(val);
      if (Number.isFinite(v) && v > 0) supplements[key] = round((supplements[key] || 0) + v);
    }
  }
  return { planned, eaten, supplements };
}

export function formatNumber(n) {
  const a = Math.abs(n);
  const digits = a >= 100 ? 0 : a >= 10 ? 1 : 2;
  return String(Number(n.toFixed(digits))).replace('.', ',');
}

export function formatAmount(entry) {
  if (entry.total > 0 && entry.unknownCount === entry.total) return 'Məlum deyil';
  const v = formatNumber(entry.value);
  return entry.unknownCount > 0 ? `${v} (natamam: ${entry.unknownCount} qida)` : v;
}

export function weekSummary(days, foods, targets) {
  const logged = days.filter((d) => (d.meals || []).some((m) => m.eaten) || Number(d.drinksMl) > 0);
  const byNutrient = {};
  for (const key of Object.keys(targets)) {
    let sum = 0;
    let known = 0;
    let total = 0;
    for (const d of logged) {
      const e = dayTotals(d, foods).eaten[key];
      if (!e) continue;
      sum += e.value;
      total += e.total;
      known += e.total - e.unknownCount;
    }
    const avg = logged.length ? round(sum / logged.length) : null;
    byNutrient[key] = {
      avg,
      target: targets[key],
      diff: avg == null ? null : round(avg - targets[key]),
      coverage: total ? round(known / total) : null,
    };
  }
  return { daysLogged: logged.length, byNutrient };
}

export function alternativesFor(key, foods, n = 3) {
  return foods
    .filter((f) => f.per100[key] != null && f.per100[key] > 0)
    .sort((a, b) => b.per100[key] - a.per100[key])
    .slice(0, n);
}
