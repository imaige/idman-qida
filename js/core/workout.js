// Məşq sessiyası: hərəkət → set qeydi → istirahət → növbəti. DOM-suz.

import { exerciseById } from '../../data/exercises.js';

export function startSession(template, now = Date.now()) {
  return {
    templateId: template.id,
    startedAt: now,
    finishedAt: null,
    idx: 0,
    phase: 'exercise', // exercise | rest | done
    restEndsAt: null,
    steps: template.items.map((i) => ({ ...i, logged: [], skipped: null, replacedFrom: null })),
  };
}

const stepDone = (st) => st.skipped != null || st.logged.length >= st.sets;

export function currentStep(s) {
  return s.phase === 'done' ? null : s.steps[s.idx];
}

function advance(s, now) {
  let idx = s.idx;
  while (idx < s.steps.length && stepDone(s.steps[idx])) idx += 1;
  if (idx >= s.steps.length) return { ...s, idx: s.steps.length - 1, phase: 'done', restEndsAt: null, finishedAt: now };
  return { ...s, idx, phase: 'exercise', restEndsAt: null };
}

export function logSet(s, { reps = null, weight = null } = {}, now = Date.now()) {
  if (s.phase === 'done') return s;
  const steps = s.steps.map((st, i) => (i === s.idx
    ? { ...st, logged: [...st.logged, { reps: numOrNull(reps), weight: numOrNull(weight), at: now }] }
    : st));
  const step = steps[s.idx];
  const lastStep = steps.slice(s.idx + 1).every(stepDone);
  if (stepDone(step) && lastStep) return advance({ ...s, steps }, now);
  const rest = Number(step.rest) || 0;
  if (rest <= 0) return advance({ ...s, steps }, now);
  return { ...s, steps, phase: 'rest', restEndsAt: now + rest * 1000 };
}

export function nextStep(s, now = Date.now()) {
  if (s.phase === 'done') return s;
  return advance({ ...s, phase: 'exercise' }, now);
}

export function extendRest(s, sec) {
  return s.phase === 'rest' ? { ...s, restEndsAt: s.restEndsAt + sec * 1000 } : s;
}

// reason: 'pain' | 'equipment' | 'optional'. altId verilsə hərəkət əvəzlənir.
export function skipExercise(s, reason, altId = null, now = Date.now()) {
  if (s.phase === 'done') return s;
  const cur = s.steps[s.idx];
  if (altId && exerciseById(altId)) {
    const alt = { ...cur, exerciseId: altId, replacedFrom: cur.exerciseId, logged: [], skipped: null };
    if (!cur.logged.length) {
      const steps = s.steps.map((st, i) => (i === s.idx ? alt : st));
      return { ...s, steps, phase: 'exercise', restEndsAt: null };
    }
    // artıq qeyd olunmuş setlər itməsin: köhnə addım qalır, alternativ ardınca gəlir
    const steps = [...s.steps.slice(0, s.idx), { ...cur, skipped: reason }, alt, ...s.steps.slice(s.idx + 1)];
    return { ...s, steps, idx: s.idx + 1, phase: 'exercise', restEndsAt: null };
  }
  const steps = s.steps.map((st, i) => (i === s.idx ? { ...st, skipped: reason } : st));
  return advance({ ...s, steps }, now);
}

export function finishSession(s, now = Date.now()) {
  return { ...s, phase: 'done', restEndsAt: null, finishedAt: s.finishedAt ?? now };
}

export const isDone = (s) => s.phase === 'done';

export function sessionSummary(s) {
  let sets = 0;
  let volume = 0;
  for (const st of s.steps) {
    for (const l of st.logged) {
      sets += 1;
      if (l.reps && l.weight) volume += l.reps * l.weight;
    }
  }
  return { sets, volume, skipped: s.steps.filter((st) => st.skipped).length };
}

export function lastLogFor(history, exerciseId) {
  for (let i = history.length - 1; i >= 0; i--) {
    const st = history[i].steps.find((x) => x.exerciseId === exerciseId && x.logged.length);
    if (st) return st.logged[st.logged.length - 1];
  }
  return null;
}

export function serialize(s) {
  return JSON.stringify(s);
}

export function restore(json) {
  try {
    const s = typeof json === 'string' ? JSON.parse(json) : json;
    if (!s || !Array.isArray(s.steps) || typeof s.idx !== 'number') return null;
    return s;
  } catch {
    return null;
  }
}

export function addToTemplate(templates, templateId, exerciseId) {
  const ex = exerciseById(exerciseId);
  if (!ex) return templates;
  return templates.map((t) => (t.id !== templateId ? t : {
    ...t,
    items: [...t.items, { exerciseId, sets: ex.sets, reps: ex.reps, rest: ex.rest, optional: ex.group === 'cardio' || ex.group === 'swim' }],
  }));
}

export function removeFromTemplate(templates, templateId, index) {
  return templates.map((t) => (t.id !== templateId ? t : { ...t, items: t.items.filter((_, i) => i !== index) }));
}

function numOrNull(v) {
  if (v === '' || v == null) return null;
  const n = Number(String(v).replace(',', '.'));
  return Number.isFinite(n) && n >= 0 ? n : null;
}
