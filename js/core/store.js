// Saxlama: IndexedDB (brauzer) və ya yaddaş (testlər). Bütün data cihazda qalır.

import { TARGET_PRESETS } from '../../data/targets.js';
import { TEMPLATES } from '../../data/templates.js';
import { SAMPLE_MEALS } from '../../data/sampleday.js';
import { DEFAULT_TIMES, applyMode, MODES } from './schedule.js';
import { KEGEL_DEFAULT } from './kegel.js';

export const SCHEMA = 1;
const KEY = 'state';

const clone = (o) => JSON.parse(JSON.stringify(o));

export function defaultSettings() {
  return {
    preset: 'm19-30',
    targets: { ...TARGET_PRESETS['m19-30'] },
    macroTargets: { kcal: null, protein: null, carb: null, fat: null },
    times: clone(DEFAULT_TIMES),
    defaultMode: 'day',
    animations: true,
    kegelEnabled: false,
    kegel: { ...KEGEL_DEFAULT },
  };
}

export function defaultState() {
  return {
    schema: SCHEMA,
    settings: defaultSettings(),
    days: {},
    templates: clone(TEMPLATES),
    workouts: [],
    activeSession: null,
    kegelHistory: [],
  };
}

let seq = 0;
export const newId = (p = 'id') => `${p}-${Date.now().toString(36)}-${(seq++).toString(36)}`;

export function newDay(date, mode, times, { sample = true } = {}) {
  const day = {
    date,
    mode,
    sample,
    meals: sample ? SAMPLE_MEALS.map((m) => ({ ...clone(m), id: newId('m'), eaten: false, time: '' })) : [],
    supplements: [],
    drinksMl: 0,
    recovery: { sleepH: null, energy: null, recovery: null, note: '' },
  };
  return applyMode(day, mode, times);
}

export function getDay(state, date) {
  if (!state.days[date]) {
    const isFirst = Object.keys(state.days).length === 0;
    state.days[date] = newDay(date, state.settings.defaultMode, state.settings.times, { sample: isFirst });
  }
  return state.days[date];
}

// Köhnə və ya yarımçıq state-i tamamlayır (yeni sahələr defolt alır).
export function normalize(raw) {
  const d = defaultState();
  const s = { ...d, ...raw };
  s.settings = { ...d.settings, ...(raw.settings || {}) };
  s.settings.targets = { ...d.settings.targets, ...(raw.settings?.targets || {}) };
  s.settings.macroTargets = { ...d.settings.macroTargets, ...(raw.settings?.macroTargets || {}) };
  s.settings.times = { ...d.settings.times, ...(raw.settings?.times || {}) };
  s.settings.kegel = { ...d.settings.kegel, ...(raw.settings?.kegel || {}) };
  if (!MODES.includes(s.settings.defaultMode)) s.settings.defaultMode = 'day';
  for (const k of ['workouts', 'kegelHistory']) if (!Array.isArray(s[k])) s[k] = [];
  if (!Array.isArray(s.templates) || !s.templates.length) s.templates = d.templates;
  if (!s.days || typeof s.days !== 'object' || Array.isArray(s.days)) s.days = {};
  return s;
}

export function memoryBackend() {
  const m = new Map();
  return {
    async get(k) { return m.has(k) ? clone(m.get(k)) : undefined; },
    async set(k, v) { m.set(k, clone(v)); },
  };
}

export function idbBackend(name = 'idman-qida') {
  const open = () => new Promise((resolve, reject) => {
    const req = indexedDB.open(name, 1);
    req.onupgradeneeded = () => req.result.createObjectStore('kv');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  const run = async (mode, fn) => {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('kv', mode);
      const req = fn(tx.objectStore('kv'));
      tx.oncomplete = () => { db.close(); resolve(req?.result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  };
  return {
    get: (k) => run('readonly', (st) => st.get(k)),
    set: (k, v) => run('readwrite', (st) => st.put(v, k)),
  };
}

export function createStore(backend) {
  return {
    async load() {
      const raw = await backend.get(KEY);
      return raw ? normalize(raw) : defaultState();
    },
    async save(state) {
      await backend.set(KEY, state);
    },
  };
}

export function exportJson(state, now = new Date()) {
  return JSON.stringify({ app: 'idman-qida', exportedAt: now.toISOString(), state }, null, 1);
}

// Səhv faylda mövcud state-ə toxunmur: {ok:false, error}.
export function importJson(text) {
  let obj;
  try {
    obj = JSON.parse(text);
  } catch {
    return { ok: false, error: 'Fayl JSON deyil.' };
  }
  const st = obj && obj.app === 'idman-qida' ? obj.state : obj;
  if (!st || typeof st !== 'object' || st.schema == null) return { ok: false, error: 'Bu fayl bu tətbiqin ixracı deyil.' };
  if (st.schema > SCHEMA) return { ok: false, error: 'Fayl tətbiqin daha yeni versiyasındandır.' };
  const isObj = (v) => v != null && typeof v === 'object' && !Array.isArray(v);
  // natamam fayl mövcud datanın üstünə boş state yazmasın
  if (!isObj(st.settings) || !isObj(st.days) || !Array.isArray(st.templates) || !Array.isArray(st.workouts)) {
    return { ok: false, error: 'Fayl natamamdır: ayarlar, günlər, şablonlar və ya məşqlər yoxdur.' };
  }
  return { ok: true, state: normalize(st) };
}
