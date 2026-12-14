// "Zal" ekranı: şablon, böyük hərəkət kartı, məşq axını, tutuş və sabitlik.

import { h, mmss } from './dom.js';
import { figure, legend } from './figure.js';
import { EXERCISES, GROUPS, AREAS, exerciseById } from '../../data/exercises.js';
import {
  startSession, logSet, nextStep, skipExercise, finishSession, currentStep, extendRest,
  sessionSummary, lastLogFor, addToTemplate, removeFromTemplate, restore,
} from '../core/workout.js';
import { formatNumber } from '../core/nutrition.js';

export function gymScreen(ctx) {
  const s = ctx.state.activeSession ? restore(ctx.state.activeSession) : null;
  if (s) return sessionView(ctx, s);
  return planView(ctx);
}

function suggestedTemplate(state) {
  const last = state.workouts.at(-1);
  if (!last) return state.templates[0].id;
  const i = state.templates.findIndex((t) => t.id === last.templateId);
  return state.templates[(i + 1) % state.templates.length].id;
}

function animControls(ctx, fig) {
  const anim = ctx.state.settings.animations;
  return h('div', { class: 'row gap center' },
    anim ? h('button', {
      class: 'btn small ghost',
      onclick: (e) => { const on = fig.toggle(); e.currentTarget.textContent = on ? '⏸ Pauza' : '▶ Davam'; },
    }, '⏸ Pauza') : null,
    h('button', {
      class: 'btn small ghost',
      onclick: () => { ctx.state.settings.animations = !anim; ctx.save(); ctx.render(); },
    }, anim ? 'Animasiyanı söndür' : 'Animasiyanı aç'));
}

function exerciseVisual(ctx, ex) {
  const fig = figure(ex, { animate: ctx.state.settings.animations });
  ctx.onCleanup(() => fig.destroy());
  return h('div', { class: 'visual' }, fig.el, animControls(ctx, fig), legend(ex),
    h('details', { class: 'textalt' }, h('summary', {}, 'Mətnlə izah'),
      h('p', {}, ex.note),
      h('p', {}, h('b', {}, 'Asan variant: '), ex.easier),
      h('p', {}, h('b', {}, 'Çətin variant: '), ex.harder),
      h('p', {}, h('b', {}, 'Avadanlıq: '), ex.equipment)));
}

function planView(ctx) {
  const { state } = ctx;
  if (!ctx.ui.tpl || !state.templates.some((t) => t.id === ctx.ui.tpl)) ctx.ui.tpl = suggestedTemplate(state);
  const tpl = state.templates.find((t) => t.id === ctx.ui.tpl);
  const hero = exerciseById(tpl.items.find((i) => exerciseById(i.exerciseId)?.group === 'main')?.exerciseId) || exerciseById(tpl.items[0]?.exerciseId);

  return h('div', { class: 'screen gym' },
    h('div', { class: 'seg', role: 'group', 'aria-label': 'Şablon' },
      state.templates.map((t) => h('button', {
        class: t.id === tpl.id ? 'on' : '', 'aria-pressed': String(t.id === tpl.id),
        onclick: () => { ctx.ui.tpl = t.id; ctx.ui.open = null; ctx.render(); },
      }, `Məşq ${t.id}`))),
    h('section', { class: 'card hero' },
      h('div', { class: 'muted' }, tpl.az),
      hero ? [h('h2', {}, hero.az), exerciseVisual(ctx, hero)] : h('p', {}, 'Şablon boşdur, aşağıdan hərəkət əlavə et.'),
      h('button', {
        class: 'btn huge-btn', disabled: !tpl.items.length,
        onclick: () => { ctx.state.activeSession = startSession(tpl); ctx.save(); ctx.render(); window.scrollTo(0, 0); },
      }, 'Məşqə başla')),
    Object.entries(GROUPS).map(([g, label]) => {
      const items = tpl.items.map((it, idx) => ({ it, idx })).filter(({ it }) => exerciseById(it.exerciseId)?.group === g);
      if (!items.length) return null;
      return h('section', { class: 'card' }, h('h3', {}, label), items.map(({ it, idx }) => planRow(ctx, tpl, it, idx)));
    }),
    addExerciseCard(ctx, tpl),
    stabilitySection(ctx),
    historyCard(state));
}

function planRow(ctx, tpl, it, idx) {
  const ex = exerciseById(it.exerciseId);
  const key = `${tpl.id}:${idx}`;
  const open = ctx.ui.open === key;
  const num = (field, label, type = 'text') => h('label', { class: 'mini' }, label, h('input', {
    type, value: it[field], inputmode: type === 'number' ? 'numeric' : null,
    onchange: (e) => { it[field] = type === 'number' ? Math.max(0, Number(e.target.value) || 0) : e.target.value; ctx.save(); },
  }));
  return h('div', { class: `plan-row ${open ? 'open' : ''}` },
    h('button', { class: 'plan-head', 'aria-expanded': String(open), onclick: () => { ctx.ui.open = open ? null : key; ctx.render(); } },
      h('span', {}, ex.az, ex.area ? h('span', { class: 'tag' }, AREAS[ex.area]) : null),
      h('span', { class: 'muted' }, `${it.sets} × ${it.reps}`)),
    open ? h('div', { class: 'plan-body' },
      exerciseVisual(ctx, ex),
      h('div', { class: 'row gap wrap' }, num('sets', 'Set', 'number'), num('reps', 'Təkrar'), num('rest', 'İstirahət (s)', 'number')),
      h('button', {
        class: 'btn small ghost danger',
        onclick: () => { ctx.state.templates = removeFromTemplate(ctx.state.templates, tpl.id, idx); ctx.ui.open = null; ctx.save(); ctx.render(); },
      }, 'Plandan çıxar')) : null);
}

function addExerciseCard(ctx, tpl) {
  const sel = h('select', { 'aria-label': 'Hərəkət seç' },
    Object.entries(GROUPS).map(([g, label]) => h('optgroup', { label },
      EXERCISES.filter((e) => e.group === g).map((e) => h('option', { value: e.id }, e.az)))));
  return h('section', { class: 'card' }, h('h3', {}, 'Hərəkət əlavə et'),
    h('div', { class: 'item-row add' }, sel, h('button', {
      class: 'btn small',
      onclick: () => { ctx.state.templates = addToTemplate(ctx.state.templates, tpl.id, sel.value); ctx.save(); ctx.toast('Plana əlavə olundu'); ctx.render(); },
    }, 'Əlavə et')));
}

function stabilitySection(ctx) {
  const area = ctx.ui.area || 'grip';
  const list = EXERCISES.filter((e) => e.area === area);
  return h('section', { class: 'card stability' },
    h('h3', {}, 'Tutuş və sabitlik'),
    h('p', { class: 'fine' }, 'İstəyə bağlı qrup: sağlam idman üçün seçimdir, zədə reabilitasiyası deyil. Ağrı varsa etmə.'),
    h('div', { class: 'chips', role: 'group', 'aria-label': 'Nahiyə' }, Object.entries(AREAS).map(([k, label]) => h('button', {
      class: k === area ? 'on' : '', 'aria-pressed': String(k === area), onclick: () => { ctx.ui.area = k; ctx.ui.stabOpen = null; ctx.render(); },
    }, label))),
    list.map((ex) => {
      const open = ctx.ui.stabOpen === ex.id;
      return h('div', { class: `plan-row ${open ? 'open' : ''}` },
        h('button', { class: 'plan-head', 'aria-expanded': String(open), onclick: () => { ctx.ui.stabOpen = open ? null : ex.id; ctx.render(); } },
          h('span', {}, ex.az), h('span', { class: 'muted' }, `${ex.sets} × ${ex.reps}`)),
        open ? h('div', { class: 'plan-body' }, exerciseVisual(ctx, ex),
          h('div', { class: 'row gap wrap' }, ctx.state.templates.map((t) => h('button', {
            class: 'btn small',
            onclick: () => { ctx.state.templates = addToTemplate(ctx.state.templates, t.id, ex.id); ctx.save(); ctx.toast(`Məşq ${t.id}-yə əlavə olundu`); },
          }, `Məşq ${t.id}-yə əlavə et`)))) : null);
    }));
}

function historyCard(state) {
  if (!state.workouts.length) return null;
  return h('section', { class: 'card' }, h('h3', {}, 'Son məşqlər'),
    h('ul', { class: 'items' }, state.workouts.slice(-5).reverse().map((w) => {
      const sm = sessionSummary(w);
      const d = new Date(w.startedAt);
      return h('li', {}, h('span', {}, `Məşq ${w.templateId} · ${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}`),
        h('span', { class: 'muted' }, `${sm.sets} set${sm.volume ? ` · ${formatNumber(sm.volume)} kq` : ''}${sm.skipped ? ` · ${sm.skipped} keçildi` : ''}`));
    })));
}

function persist(ctx, s) {
  ctx.state.activeSession = s;
  ctx.save();
  ctx.render();
}

function sessionView(ctx, s) {
  const total = s.steps.length;
  const header = h('div', { class: 'session-top' },
    h('div', {}, h('b', {}, `Məşq ${s.templateId}`), h('span', { class: 'muted' }, ` · hərəkət ${Math.min(s.idx + 1, total)} / ${total}`)),
    s.phase !== 'done' ? h('button', { class: 'btn small ghost', onclick: () => persist(ctx, finishSession(s)) }, 'Bitir') : null);
  const bar = h('div', { class: 'progress' }, h('div', { style: { width: `${(s.steps.filter((x) => x.skipped || x.logged.length >= x.sets).length / total) * 100}%` } }));

  if (s.phase === 'done') return h('div', { class: 'screen gym' }, header, bar, doneView(ctx, s));
  if (s.phase === 'rest') return h('div', { class: 'screen gym' }, header, bar, restView(ctx, s));
  return h('div', { class: 'screen gym' }, header, bar, exerciseView(ctx, s));
}

function restView(ctx, s) {
  const step = currentStep(s);
  const done = step.logged.length >= step.sets;
  const nextIdx = done ? s.steps.findIndex((x, i) => i > s.idx && !(x.skipped || x.logged.length >= x.sets)) : s.idx;
  const next = nextIdx >= 0 ? s.steps[nextIdx] : null;
  const nextEx = next ? exerciseById(next.exerciseId) : null;
  const clock = h('div', { class: 'clock' }, mmss((s.restEndsAt - Date.now()) / 1000));
  const timer = setInterval(() => {
    const left = (s.restEndsAt - Date.now()) / 1000;
    clock.textContent = mmss(left);
    if (left <= 0) {
      clearInterval(timer);
      if (navigator.vibrate) navigator.vibrate(300);
      persist(ctx, nextStep(s));
    }
  }, 250);
  ctx.onCleanup(() => clearInterval(timer));
  return h('section', { class: 'card rest' },
    h('div', { class: 'label' }, 'İstirahət'),
    clock,
    h('div', { class: 'row gap center' },
      h('button', { class: 'btn ghost', onclick: () => persist(ctx, extendRest(s, 15)) }, '+15 s'),
      h('button', { class: 'btn', onclick: () => persist(ctx, nextStep(s)) }, 'Keç →')),
    nextEx ? h('p', { class: 'muted' }, `Növbəti: ${nextEx.az} — set ${next.logged.length + 1} / ${next.sets}`) : null);
}

function exerciseView(ctx, s) {
  const step = currentStep(s);
  const ex = exerciseById(step.exerciseId);
  const prev = step.logged.at(-1) || lastLogFor(ctx.state.workouts, ex.id);
  const reps = h('input', { type: 'number', inputmode: 'numeric', min: '0', value: prev?.reps ?? '', 'aria-label': 'Təkrar' });
  const weight = h('input', { type: 'number', inputmode: 'decimal', min: '0', step: '0.5', value: prev?.weight ?? '', 'aria-label': 'Çəki (kq)' });
  const showAlt = ctx.ui.showAlt === `${s.idx}`;
  const timed = /dəq|s\b|m\b/.test(String(step.reps));

  return h('div', {},
    h('div', { class: 'muted group-label' }, GROUPS[ex.group]),
    step.optional ? h('div', { class: 'banner' }, 'İstəyə bağlıdır. Bu gün etmək istəmirsənsə keç.',
      h('button', { class: 'btn small ghost', onclick: () => persist(ctx, skipExercise(s, 'optional')) }, 'Keç')) : null,
    h('section', { class: 'card hero' },
      h('h2', {}, ex.az),
      step.replacedFrom ? h('div', { class: 'muted' }, `Əvəz: ${exerciseById(step.replacedFrom)?.az}`) : null,
      h('div', { class: 'setline' }, h('span', { class: 'big' }, `Set ${step.logged.length + 1} / ${step.sets}`), h('span', {}, ` · ${step.reps}`), step.rest ? h('span', { class: 'muted' }, ` · istirahət ${step.rest} s`) : null),
      exerciseVisual(ctx, ex),
      h('p', { class: 'note' }, ex.note)),
    h('section', { class: 'card' },
      h('div', { class: 'row gap' },
        h('label', { class: 'mini grow' }, timed ? 'Təkrar / dəqiqə' : 'Təkrar', reps),
        h('label', { class: 'mini grow' }, 'Çəki (kq)', weight)),
      h('button', {
        class: 'btn huge-btn',
        onclick: () => { ctx.ui.showAlt = null; persist(ctx, logSet(s, { reps: reps.value, weight: weight.value })); },
      }, 'Seti qeyd et ✓'),
      step.logged.length ? h('ul', { class: 'items' }, step.logged.map((l, i) => h('li', {}, h('span', {}, `Set ${i + 1}`),
        h('span', { class: 'muted' }, `${l.reps ?? '—'} təkrar${l.weight ? ` · ${formatNumber(l.weight)} kq` : ''}`)))) : null),
    h('section', { class: 'card' },
      h('div', { class: 'row gap wrap' },
        h('button', {
          class: 'btn ghost',
          onclick: () => { ctx.toast('Bu hərəkəti keçdik. Ağrı davam edirsə məşqi dayandır.'); persist(ctx, skipExercise(s, 'pain')); },
        }, 'Ağrı var — keç'),
        h('button', { class: 'btn ghost', onclick: () => { ctx.ui.showAlt = showAlt ? null : `${s.idx}`; ctx.render(); } }, 'Avadanlıq yoxdur')),
      showAlt ? h('div', { class: 'alts' },
        ex.alternatives.length ? h('p', { class: 'fine' }, 'Əvəzinə seç:') : h('p', { class: 'fine' }, 'Bu hərəkət üçün alternativ yoxdur.'),
        ex.alternatives.map((id) => h('button', {
          class: 'btn small', onclick: () => { ctx.ui.showAlt = null; persist(ctx, skipExercise(s, 'equipment', id)); },
        }, exerciseById(id).az)),
        h('button', { class: 'btn small ghost', onclick: () => { ctx.ui.showAlt = null; persist(ctx, skipExercise(s, 'equipment')); } }, 'Sadəcə keç')) : null,
      h('p', { class: 'fine' }, 'Ağrı və ya zədə varsa tətbiq məşqi zorlamır: keç və ya məşqi bitir.')));
}

function doneView(ctx, s) {
  const sm = sessionSummary(s);
  return h('section', { class: 'card hero' },
    h('h2', {}, 'Məşq bitdi'),
    h('div', { class: 'stats3' },
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Set'), h('div', { class: 'val' }, String(sm.sets))),
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Həcm'), h('div', { class: 'val' }, sm.volume ? `${formatNumber(sm.volume)} kq` : '—')),
      h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Keçildi'), h('div', { class: 'val' }, String(sm.skipped)))),
    h('button', {
      class: 'btn huge-btn',
      onclick: () => {
        ctx.state.workouts.push(s);
        ctx.state.activeSession = null;
        ctx.ui.tpl = null;
        ctx.save();
        ctx.render();
      },
    }, 'Saxla'));
}
