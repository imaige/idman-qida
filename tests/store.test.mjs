import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createStore, memoryBackend, defaultState, exportJson, importJson, getDay, newDay,
} from '../js/core/store.js';
import { importMealsCsv } from '../js/core/importers.js';
import { FOODS } from '../data/foods.js';

test('ixrac → idxal eyni state', async () => {
  const st = defaultState();
  getDay(st, '2026-12-14').meals[0].eaten = true;
  const r = importJson(exportJson(st));
  assert.equal(r.ok, true);
  assert.deepEqual(r.state, st);
});

test('səhv JSON rədd olunur', () => {
  assert.equal(importJson('{pozuq').ok, false);
  assert.equal(importJson('{"a":1}').ok, false);
  assert.equal(importJson('{"schema":99}').ok, false);
  assert.equal(importJson('{"schema":1,"days":[1],"settings":{},"templates":[],"workouts":[]}').ok, false);
});

test('natamam fayl rədd olunur', () => {
  assert.equal(importJson('{"schema":1}').ok, false);
  assert.equal(importJson('{"schema":1,"settings":{},"days":{}}').ok, false);
});

test('köhnə state çatışmayan sahələri defolt alır', () => {
  const r = importJson('{"schema":1,"settings":{"animations":false},"days":{},"templates":[],"workouts":[]}');
  assert.equal(r.ok, true);
  assert.equal(r.state.settings.animations, false);
  assert.equal(r.state.settings.targets.vitD, 15);
  assert.deepEqual(r.state.workouts, []);
});

test('store yaddaşda saxlayır və yükləyir', async () => {
  const s = createStore(memoryBackend());
  const st = await s.load();
  st.settings.kegelEnabled = true;
  await s.save(st);
  assert.equal((await s.load()).settings.kegelEnabled, true);
});

test('ilk gün nümunədir, sonrakılar boş', () => {
  const st = defaultState();
  assert.equal(getDay(st, '2026-12-14').sample, true);
  assert.equal(getDay(st, '2026-12-15').sample, false);
  assert.equal(getDay(st, '2026-12-15').meals.length, 0);
});

test('yeni gün rejimə uyğun saat alır', () => {
  const d = newDay('2026-12-14', 'night', undefined);
  assert.equal(d.meals[1].time, '23:30');
});

test('CSV: eyni vaxt+ad bir yeməyə yığılır', () => {
  const r = importMealsCsv('vaxt,ad,qida_id,qram\n08:00,Səhər,yumurta,100\n08:00,Səhər,ag-corek,30\n13:00,Nahar,duyu,160', FOODS);
  assert.equal(r.ok, true);
  assert.equal(r.meals.length, 2);
  assert.equal(r.meals[0].items.length, 2);
});

test('CSV: naməlum qida sətir nömrəsi ilə', () => {
  const r = importMealsCsv('vaxt,ad,qida_id,qram\n08:00,Səhər,pizza,100', FOODS);
  assert.equal(r.ok, false);
  assert.match(r.error, /2-ci sətir/);
});

test('CSV: BOM ilə başlayan fayl', () => {
  assert.equal(importMealsCsv('\uFEFFvaxt,ad,qida_id,qram\n08:00,S,yumurta,50', FOODS).ok, true);
});

test('CSV: səhv başlıq', () => {
  assert.equal(importMealsCsv('a,b,c\n1,2,3', FOODS).ok, false);
});
