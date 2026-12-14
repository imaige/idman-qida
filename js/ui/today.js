// "Bu gün" ekranı: rejim, yeməklər, toplamlar, mikroelementlər, əlavələr, bərpa.

import { h, prettyDate, shiftDate, isoDate, pickFile, sourceLink } from './dom.js';
import { getDay, newId } from '../core/store.js';
import { applyMode, orderedMeals, slotLabel, MODES, MODE_SHORT, MODE_HINTS } from '../core/schedule.js';
import { dayTotals, formatAmount, formatNumber, itemNutrients } from '../core/nutrition.js';
import { importMealsCsv } from '../core/importers.js';
import { NUTRIENTS, MACROS, TARGET_SOURCES, FOOD_SOURCE } from '../../data/targets.js';

export function todayScreen(ctx) {
  const { state, foods } = ctx;
  const day = getDay(state, ctx.date);
  const totals = dayTotals(day, foods);
  const commit = (rerender = true) => { ctx.save(); if (rerender) ctx.render(); };

  return h('div', { class: 'screen today' },
    dateBar(ctx),
    day.sample ? sampleBanner(day, commit) : null,
    modePicker(ctx, day),
    summaryCard(state, totals),
    h('h2', {}, 'Yeməklər'),
    orderedMeals(day).map((m) => mealCard(ctx, day, m, commit)),
    h('div', { class: 'row gap' },
      h('button', { class: 'btn ghost', onclick: () => addMeal(day, commit) }, '+ Yemək əlavə et'),
      h('button', { class: 'btn ghost', onclick: () => importCsv(ctx, day, commit) }, 'Fayldan idxal (CSV)')),
    waterCard(day, totals, commit),
    microCard(state, totals),
    supplementCard(day, totals, commit),
    recoveryCard(day, commit));
}

function dateBar(ctx) {
  const today = isoDate();
  const move = (d) => { ctx.date = shiftDate(ctx.date, d); ctx.ui.dateTouched = ctx.date !== today; ctx.ui.editing = null; ctx.render(); };
  return h('div', { class: 'datebar' },
    h('button', { class: 'icon-btn', 'aria-label': 'Əvvəlki gün', onclick: () => move(-1) }, '‹'),
    h('div', { class: 'date' }, h('div', { class: 'big' }, ctx.date === today ? 'Bu gün' : prettyDate(ctx.date)),
      ctx.date === today ? h('div', { class: 'muted' }, prettyDate(ctx.date)) : h('button', { class: 'link', onclick: () => { ctx.date = today; ctx.ui.dateTouched = false; ctx.render(); } }, 'Bu günə qayıt')),
    h('button', { class: 'icon-btn', 'aria-label': 'Növbəti gün', onclick: () => move(1) }, '›'));
}

function sampleBanner(day, commit) {
  return h('div', { class: 'banner' },
    h('b', {}, 'Nümunə gün. '), 'Bu fərdi plan deyil: porsiyalar və yeməklər misal üçündür. Öz yeməklərini yaz və ya dəyiş.',
    h('div', { class: 'row gap' },
      h('button', { class: 'btn small', onclick: () => { day.sample = false; commit(); } }, 'Saxla, mənim planımdır'),
      h('button', { class: 'btn small ghost', onclick: () => { day.sample = false; day.meals = []; commit(); } }, 'Təmizlə')));
}

function modePicker(ctx, day) {
  return h('div', {},
    h('div', { class: 'seg', role: 'group', 'aria-label': 'Günün rejimi' },
      MODES.map((m) => h('button', {
        class: m === day.mode ? 'on' : '',
        'aria-pressed': String(m === day.mode),
        onclick: () => {
          ctx.state.days[ctx.date] = applyMode(day, m, ctx.state.settings.times);
          ctx.save();
          ctx.render();
        },
      }, MODE_SHORT[m]))),
    MODE_HINTS[day.mode] ? h('p', { class: 'hint' }, MODE_HINTS[day.mode]) : null);
}

function summaryCard(state, totals) {
  const mt = state.settings.macroTargets;
  const cell = (m) => h('div', { class: 'stat' },
    h('div', { class: 'label' }, m.az),
    h('div', { class: 'val' }, formatAmount(totals.eaten[m.key])),
    h('div', { class: 'sub' }, `plan: ${formatAmount(totals.planned[m.key])} ${m.unit}`),
    mt[m.key] ? h('div', { class: 'sub' }, `hədəf: ${formatNumber(mt[m.key])}`) : null);
  return h('section', { class: 'card summary' },
    h('div', { class: 'kcal' },
      h('div', { class: 'label' }, 'Yeyildi'),
      h('div', { class: 'huge' }, formatAmount(totals.eaten.kcal), h('small', {}, ' kkal')),
      h('div', { class: 'sub' }, `Plan: ${formatAmount(totals.planned.kcal)} kkal`,
        mt.kcal ? ` · hədəf: ${formatNumber(mt.kcal)}` : ' · hədəf yoxdur (Ayarlarda yaz)')),
    h('div', { class: 'stats3' }, MACROS.slice(1).map(cell)),
    h('p', { class: 'fine' }, 'Dəyərlər təxminidir: USDA qida bazası, 100 q üzrə. ', sourceLink(FOOD_SOURCE, 'USDA')));
}

function foodLabel(foods, id) {
  return foods.find((f) => f.id === id)?.az ?? `Naməlum (${id})`;
}

function mealCard(ctx, day, meal, commit) {
  const { foods } = ctx;
  const editing = ctx.ui.editing === meal.id;
  const kcal = meal.items.reduce((a, it) => a + (itemNutrients(it, foods).kcal || 0), 0);
  const p = meal.items.reduce((a, it) => a + (itemNutrients(it, foods).protein || 0), 0);
  return h('section', { class: `card meal ${meal.eaten ? 'eaten' : ''}` },
    h('div', { class: 'meal-head' },
      h('div', {},
        h('div', { class: 'time' }, meal.time || '—'),
        h('div', { class: 'slot' }, slotLabel(day.mode, meal.slot))),
      h('div', { class: 'meal-kcal' }, `${formatNumber(kcal)} kkal`, h('div', { class: 'sub' }, `Z ${formatNumber(p)} q`))),
    editing ? mealEditor(ctx, day, meal, commit) : [
      h('div', { class: 'meal-name' }, meal.name),
      h('ul', { class: 'items' }, meal.items.map((it) => {
        const f = foods.find((x) => x.id === it.foodId);
        const n = itemNutrients(it, foods);
        return h('li', {}, h('span', {}, foodLabel(foods, it.foodId)),
          h('span', { class: 'muted' }, `${formatNumber(it.grams)} q${f && Math.abs(f.portion.g - it.grams) < 1 ? ` (${f.portion.label})` : ''} · ${n.kcal == null ? '?' : formatNumber(n.kcal)} kkal`));
      })),
      meal.swap ? h('div', { class: 'swap' }, '↔ ', meal.swap) : null,
      h('div', { class: 'row gap' },
        h('button', {
          class: `btn big ${meal.eaten ? 'done' : ''}`,
          'aria-pressed': String(!!meal.eaten),
          onclick: () => { meal.eaten = !meal.eaten; commit(); },
        }, meal.eaten ? '✓ Yeyildi' : 'Yeyildi işarələ'),
        h('button', { class: 'btn ghost', onclick: () => { ctx.ui.editing = meal.id; ctx.render(); } }, 'Dəyiş')),
    ]);
}

function mealEditor(ctx, day, meal, commit) {
  const { foods } = ctx;
  const sel = h('select', { 'aria-label': 'Qida seç' }, foods.map((f) => h('option', { value: f.id }, f.az)));
  const grams = h('input', { type: 'number', inputmode: 'decimal', min: '1', value: foods[0].portion.g, 'aria-label': 'Qram' });
  sel.addEventListener('change', () => { grams.value = foods.find((f) => f.id === sel.value).portion.g; });
  return h('div', { class: 'editor' },
    h('label', {}, 'Ad', h('input', { value: meal.name, onchange: (e) => { meal.name = e.target.value; ctx.save(); } })),
    h('label', {}, 'Saat', h('input', { type: 'time', value: meal.time, onchange: (e) => { meal.time = e.target.value; ctx.save(); } })),
    h('div', { class: 'label' }, 'Tərkib'),
    meal.items.map((it, i) => h('div', { class: 'item-row' },
      h('span', {}, foodLabel(foods, it.foodId)),
      h('input', {
        type: 'number', inputmode: 'decimal', min: '0', value: it.grams, 'aria-label': 'Qram',
        onchange: (e) => { it.grams = Math.max(0, Number(e.target.value) || 0); commit(); },
      }), h('span', { class: 'muted' }, 'q'),
      h('button', { class: 'icon-btn', 'aria-label': 'Sil', onclick: () => { meal.items.splice(i, 1); commit(); } }, '×'))),
    h('div', { class: 'item-row add' }, sel, grams, h('span', { class: 'muted' }, 'q'),
      h('button', {
        class: 'btn small',
        onclick: () => {
          const g = Number(grams.value);
          if (!(g > 0)) { ctx.toast('Qram müsbət olmalıdır'); return; }
          meal.items.push({ foodId: sel.value, grams: g });
          commit();
        },
      }, 'Əlavə et')),
    h('label', {}, 'Əvəzetmə', h('input', { value: meal.swap || '', placeholder: 'məs. toyuq əvəzinə balıq', onchange: (e) => { meal.swap = e.target.value; ctx.save(); } })),
    h('div', { class: 'row gap' },
      h('button', { class: 'btn', onclick: () => { ctx.ui.editing = null; day.sample = false; commit(); } }, 'Hazırdır'),
      h('button', { class: 'btn ghost danger', onclick: () => { day.meals = day.meals.filter((m) => m !== meal); ctx.ui.editing = null; commit(); } }, 'Yeməyi sil')));
}

function addMeal(day, commit) {
  day.meals.push({ id: newId('m'), slot: null, name: 'Yeni yemək', time: '12:00', eaten: false, items: [], swap: '' });
  day.sample = false;
  commit();
}

async function importCsv(ctx, day, commit) {
  const text = await pickFile('.csv,text/csv,text/plain');
  if (text == null) return;
  const r = importMealsCsv(text, ctx.foods);
  if (!r.ok) { ctx.toast(r.error.split('\n')[0]); return; }
  for (const m of r.meals) day.meals.push({ ...m, id: newId('m') });
  day.sample = false;
  ctx.toast(`${r.meals.length} yemək idxal olundu`);
  commit();
}

function waterCard(day, totals, commit) {
  const add = (ml) => { day.drinksMl = Math.max(0, (Number(day.drinksMl) || 0) + ml); commit(); };
  return h('section', { class: 'card' },
    h('h3', {}, 'Su'),
    h('div', { class: 'row between' },
      h('div', {}, h('div', { class: 'huge sm' }, `${formatNumber((day.drinksMl || 0) / 1000)} L`), h('div', { class: 'sub' }, 'içilən')),
      h('div', { class: 'row gap' },
        h('button', { class: 'btn ghost', onclick: () => add(-250), 'aria-label': '250 ml azalt' }, '−'),
        h('button', { class: 'btn', onclick: () => add(250) }, '+250 ml'),
        h('button', { class: 'btn', onclick: () => add(500) }, '+500 ml'))),
    h('p', { class: 'fine' }, `Ümumi su (qida + içki): ${formatAmount(totals.eaten.water)} L`));
}

function microCard(state, totals) {
  const t = state.settings.targets;
  return h('section', { class: 'card' },
    h('h3', {}, 'Vitamin, mineral, lif'),
    h('table', { class: 'micro' },
      h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Yeyildi'), h('th', {}, 'Plan'), h('th', {}, 'İstinad'))),
      h('tbody', {}, NUTRIENTS.map((n) => h('tr', {},
        h('th', { scope: 'row' }, n.az, h('div', { class: 'sub' }, n.unit, ' · ', sourceLink(TARGET_SOURCES[n.key]))),
        h('td', {}, formatAmount(totals.eaten[n.key])),
        h('td', { class: 'muted' }, formatAmount(totals.planned[n.key])),
        h('td', { class: 'muted' }, t[n.key] != null ? formatNumber(t[n.key]) : '—'))))),
    h('p', { class: 'fine' }, 'Yalnız qidadan təxmini miqdar. «Məlum deyil» = USDA-da ölçülməyib, 0 demək deyil. «natamam» = bəzi qidaların dəyəri yoxdur, real miqdar göstəriləndən çox ola bilər. İstinad dəyərləri ümumidir, diaqnoz və ya tövsiyə deyil.'));
}

function supplementCard(day, totals, commit) {
  const name = h('input', { placeholder: 'Ad (məs. D vitamini)', 'aria-label': 'Əlavənin adı' });
  const key = h('select', { 'aria-label': 'Göstərici' }, NUTRIENTS.filter((n) => n.key !== 'water' && n.key !== 'fiber').map((n) => h('option', { value: n.key }, `${n.az} (${n.unit})`)));
  const amt = h('input', { type: 'number', inputmode: 'decimal', min: '0', placeholder: 'Miqdar', 'aria-label': 'Miqdar' });
  const supTotals = Object.entries(totals.supplements);
  return h('section', { class: 'card' },
    h('h3', {}, 'Əlavələr (öz qeydin)'),
    h('p', { class: 'fine' }, 'Burada yazdığın əlavələr qida toplamına qarışmır, ayrıca göstərilir. Tətbiq doza təklif etmir.'),
    day.supplements.length ? h('ul', { class: 'items' }, day.supplements.map((s, i) => h('li', {},
      h('span', {}, s.name),
      h('span', { class: 'muted' }, Object.entries(s.amounts).map(([k, v]) => `${formatNumber(Number(v))} ${NUTRIENTS.find((n) => n.key === k)?.unit ?? ''}`).join(', ')),
      h('button', { class: 'icon-btn', 'aria-label': 'Sil', onclick: () => { day.supplements.splice(i, 1); commit(); } }, '×')))) : null,
    supTotals.length ? h('p', { class: 'sub' }, 'Əlavələrdən: ', supTotals.map(([k, v]) => `${NUTRIENTS.find((n) => n.key === k)?.az} ${formatNumber(v)}`).join(' · ')) : null,
    h('div', { class: 'item-row add' }, name, key, amt,
      h('button', {
        class: 'btn small',
        onclick: () => {
          const v = Number(amt.value);
          if (!name.value.trim() || !(v > 0)) return;
          day.supplements.push({ name: name.value.trim(), amounts: { [key.value]: v } });
          commit();
        },
      }, 'Əlavə et')));
}

function scale(label, value, onPick) {
  return h('div', { class: 'scale' }, h('div', { class: 'label' }, label),
    h('div', { class: 'seg small' }, [1, 2, 3, 4, 5].map((n) => h('button', {
      class: value === n ? 'on' : '', 'aria-pressed': String(value === n), onclick: () => onPick(value === n ? null : n),
    }, String(n)))));
}

function recoveryCard(day, commit) {
  const r = day.recovery;
  return h('section', { class: 'card' },
    h('h3', {}, 'Yuxu, bərpa, enerji'),
    h('label', {}, 'Yuxu (saat)', h('input', {
      type: 'number', inputmode: 'decimal', min: '0', max: '24', step: '0.5', value: r.sleepH ?? '',
      onchange: (e) => { r.sleepH = e.target.value === '' ? null : Number(e.target.value); commit(false); },
    })),
    scale('Enerji (1 aşağı – 5 yüksək)', r.energy, (v) => { r.energy = v; commit(); }),
    scale('Bərpa / əzələ yorğunluğu (1 pis – 5 yaxşı)', r.recovery, (v) => { r.recovery = v; commit(); }),
    h('label', {}, 'Qeyd', h('textarea', { rows: 2, value: r.note, onchange: (e) => { r.note = e.target.value; commit(false); } })));
}
