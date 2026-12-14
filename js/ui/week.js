// Həftəlik görünüş: son 7 gün, qeyd əhatəsi, istinadla fərq, qida alternativləri.

import { h, shiftDate, prettyDate, sourceLink } from './dom.js';
import { weekSummary, formatNumber, alternativesFor, dayTotals } from '../core/nutrition.js';
import { NUTRIENTS, TARGET_SOURCES } from '../../data/targets.js';

export function weekScreen(ctx) {
  const { state, foods } = ctx;
  const dates = Array.from({ length: 7 }, (_, i) => shiftDate(ctx.date, i - 6));
  const days = dates.map((d) => state.days[d]).filter(Boolean);
  const w = weekSummary(days, foods, state.settings.targets);
  const from = dates[0];
  const workouts = state.workouts.filter((s) => {
    const d = new Date(s.startedAt);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return iso >= from && iso <= ctx.date;
  });

  return h('div', { class: 'screen week' },
    h('h1', {}, 'Həftə'),
    h('p', { class: 'muted' }, `${prettyDate(dates[0])} – ${prettyDate(dates[6])}`),
    h('section', { class: 'card' },
      h('div', { class: 'stats3' },
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Qeydli gün'), h('div', { class: 'val' }, `${w.daysLogged} / 7`)),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Məşq'), h('div', { class: 'val' }, String(workouts.length))),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Orta kkal'), h('div', { class: 'val' }, avgKcal(days, foods, w.daysLogged))))),
    w.daysLogged === 0
      ? h('section', { class: 'card' }, h('p', {}, 'Bu həftə hələ "yeyildi" işarəsi yoxdur. Bu gün ekranında yeməkləri işarələ, burada xülasə görünəcək.'))
      : h('section', { class: 'card' },
        h('h3', {}, 'Orta gündəlik (yalnız qidadan)'),
        h('table', { class: 'micro' },
          h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Orta'), h('th', {}, 'İstinad'), h('th', {}, 'Əhatə'))),
          h('tbody', {}, NUTRIENTS.map((n) => {
            const r = w.byNutrient[n.key];
            const low = r.diff != null && r.diff < 0;
            return h('tr', { class: low ? 'low' : '' },
              h('th', { scope: 'row' }, n.az, h('div', { class: 'sub' }, n.unit, ' · ', sourceLink(TARGET_SOURCES[n.key]))),
              h('td', {}, r.avg == null ? '—' : formatNumber(r.avg)),
              h('td', { class: 'muted' }, formatNumber(r.target)),
              h('td', { class: 'muted' }, r.coverage == null ? '—' : `${Math.round(r.coverage * 100)}%`));
          }))),
        h('p', { class: 'fine' }, '«Əhatə» = qeyd olunan qidaların neçə faizində bu göstəricinin dəyəri məlumdur. Əhatə aşağıdırsa, orta dəyər real miqdardan az görünə bilər.')),
    w.daysLogged ? altCard(w, foods) : null,
    h('p', { class: 'fine' }, 'Bu, qida qeydlərinin xülasəsidir. Diaqnoz, çatışmazlıq qiymətləndirməsi və ya əlavə dozası deyil.'));
}

function avgKcal(days, foods, n) {
  if (!n) return '—';
  const logged = days.filter((d) => (d.meals || []).some((m) => m.eaten) || Number(d.drinksMl) > 0);
  const sum = logged.reduce((a, d) => a + dayTotals(d, foods).eaten.kcal.value, 0);
  return formatNumber(sum / n);
}

function altCard(w, foods) {
  const lows = NUTRIENTS.filter((n) => n.key !== 'water' && w.byNutrient[n.key].diff != null && w.byNutrient[n.key].diff < 0);
  if (!lows.length) return null;
  return h('section', { class: 'card' },
    h('h3', {}, 'Qida seçimləri'),
    h('p', { class: 'fine' }, 'Ortası istinaddan aşağı olan göstəricilər üçün bazada 100 q-da ən zəngin qidalar:'),
    h('ul', { class: 'items' }, lows.map((n) => h('li', {},
      h('span', {}, n.az),
      h('span', { class: 'muted' }, alternativesFor(n.key, foods, 3).map((f) => f.az).join(', ') || '—')))));
}
