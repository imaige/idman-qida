// Kegel bölməsi: istəyə bağlı, Ayarlarda açılır. Tarixçə yalnız cihazda, bildiriş yoxdur.

import { h, mmss, sourceLink } from './dom.js';
import {
  kegelStart, kegelTick, kegelPause, kegelResume, kegelStop, kegelHistoryEntry, clampKegel, KEGEL_SOURCE, KEGEL_LIMITS,
} from '../core/kegel.js';

const PHASE_TEXT = { squeeze: 'Sıx və saxla', relax: 'Burax, rahatla', done: 'Bitdi' };

export function kegelScreen(ctx) {
  const { state } = ctx;
  const cfg = clampKegel(state.settings.kegel);
  let st = ctx.ui.kegel || null;

  const ring = h('div', { class: 'ring' });
  const phase = h('div', { class: 'phase' });
  const count = h('div', { class: 'clock' });
  const reps = h('div', { class: 'muted' });
  const controls = h('div', { class: 'row gap center' });

  function paint() {
    if (!st) {
      ring.className = 'ring';
      phase.textContent = 'Hazırsan?';
      count.textContent = `${cfg.reps} × ${cfg.squeeze} s`;
      reps.textContent = '';
    } else {
      ring.className = `ring ${st.phase}${st.paused ? ' paused' : ''}`;
      ring.style.setProperty('--dur', `${st.phase === 'squeeze' ? st.cfg.squeeze : st.cfg.relax}s`);
      phase.textContent = st.paused ? 'Pauza' : PHASE_TEXT[st.phase];
      count.textContent = st.phase === 'done' ? `${st.completedReps} / ${st.cfg.reps}` : mmss(st.left);
      reps.textContent = st.phase === 'done' ? (st.stopped ? 'Yarımçıq dayandırıldı' : 'Seans tamamlandı') : `Təkrar ${st.rep} / ${st.cfg.reps}`;
    }
    controls.replaceChildren(...buttons());
  }

  const hist = h('div');
  const refreshHist = () => hist.replaceChildren(...[historyCard(state)].filter(Boolean));

  function finish() {
    state.kegelHistory.push(kegelHistoryEntry(st));
    state.kegelHistory = state.kegelHistory.slice(-200);
    ctx.save();
    refreshHist();
  }

  let last = performance.now();
  const timer = setInterval(() => {
    const now = performance.now();
    const dt = (now - last) / 1000;
    last = now;
    if (!st || st.paused || st.phase === 'done') return;
    const before = st.phase;
    st = kegelTick(st, dt);
    ctx.ui.kegel = st;
    if (st.phase === 'done') finish();
    if (before !== st.phase && navigator.vibrate) navigator.vibrate(80);
    paint();
  }, 100);
  ctx.onCleanup(() => {
    clearInterval(timer);
    // ekrandan çıxanda seans pauzaya düşür
    if (st && st.phase !== 'done') ctx.ui.kegel = kegelPause(st);
  });

  function buttons() {
    if (!st || st.phase === 'done') {
      return [h('button', { class: 'btn huge-btn', onclick: () => { st = kegelStart(cfg); ctx.ui.kegel = st; last = performance.now(); paint(); } }, st ? 'Yenidən başlat' : 'Başlat')];
    }
    return [
      h('button', { class: 'btn', onclick: () => { st = st.paused ? kegelResume(st) : kegelPause(st); ctx.ui.kegel = st; last = performance.now(); paint(); } }, st.paused ? '▶ Davam' : '⏸ Pauza'),
      h('button', { class: 'btn ghost', onclick: () => { st = kegelStop(st); ctx.ui.kegel = st; finish(); paint(); } }, '■ Dayandır'),
    ];
  }

  const field = (key, label) => {
    const [lo, hi] = KEGEL_LIMITS[key];
    return h('label', { class: 'mini' }, `${label} (${lo}–${hi})`, h('input', {
      type: 'number', inputmode: 'numeric', min: String(lo), max: String(hi), value: cfg[key],
      onchange: (e) => { state.settings.kegel = clampKegel({ ...cfg, [key]: e.target.value }); ctx.ui.kegel = null; ctx.save(); ctx.render(); },
    }));
  };

  paint();
  refreshHist();
  return h('div', { class: 'screen kegel' },
    h('h1', {}, 'Çanaq dibi məşqi'),
    h('section', { class: 'card center' }, ring, phase, count, reps, controls),
    h('section', { class: 'card' },
      h('h3', {}, 'Parametrlər'),
      h('div', { class: 'row gap wrap' }, field('squeeze', 'Sıxma, s'), field('relax', 'Rahatlama, s'), field('reps', 'Təkrar')),
      h('p', { class: 'fine' }, 'Başlanğıc: saxlaya bildiyin qədər sıx (10 s-ə qədər), ~4 s rahatla, 10 təkrara qədər. Nəfəsi saxlama, qarın, omba və bud əzələlərini sıxma. ',
        'Mənbə: NHS xəstə vərəqəsi, ', sourceLink(KEGEL_SOURCE, 'Gloucestershire Hospitals NHS')),
      h('p', { class: 'fine' }, 'Bu bölmə fərdi müalicə planı deyil və nəticə vəd etmir. Ağrı və ya narahatlıq olarsa dayandır. Zal planına və kaloriyə təsir etmir. Bildiriş göndərmir.')),
    hist);
}

function historyCard(state) {
  const list = state.kegelHistory.slice(-10).reverse();
  if (!list.length) return null;
  return h('section', { class: 'card' }, h('h3', {}, 'Tarixçə (yalnız bu cihazda)'),
    h('ul', { class: 'items' }, list.map((e) => {
      const d = new Date(e.at);
      return h('li', {}, h('span', {}, `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`),
        h('span', { class: 'muted' }, `${e.completedReps} / ${e.planned} təkrar · ${e.squeeze} s${e.stopped ? ' · yarımçıq' : ''}`));
    })));
}
