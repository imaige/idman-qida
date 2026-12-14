import { FOODS } from '../data/foods.js';
import { createStore, idbBackend, memoryBackend } from './core/store.js';
import { h, isoDate } from './ui/dom.js';
import { todayScreen } from './ui/today.js';
import { weekScreen } from './ui/week.js';
import { gymScreen } from './ui/gym.js';
import { kegelScreen } from './ui/kegel.js';
import { settingsScreen } from './ui/settings.js';

export const VERSION = '1.0.0';

const ROUTES = {
  bugun: { label: 'Bu gün', icon: '🍽', screen: todayScreen },
  zal: { label: 'Zal', icon: '🏋', screen: gymScreen },
  hefte: { label: 'Həftə', icon: '📊', screen: weekScreen },
  kegel: { label: 'Kegel', icon: '◎', screen: kegelScreen, hidden: (st) => !st.settings.kegelEnabled },
  ayarlar: { label: 'Ayarlar', icon: '⚙', screen: settingsScreen },
};

let store;
try {
  store = createStore(typeof indexedDB !== 'undefined' ? idbBackend() : memoryBackend());
} catch {
  store = createStore(memoryBackend());
}

const ctx = {
  state: null,
  foods: FOODS,
  date: isoDate(),
  ui: {},
  cleanups: [],
  version: VERSION,
  async save() {
    try {
      await store.save(ctx.state);
      return true;
    } catch (e) {
      ctx.toast(`Yadda saxlanmadı: ${e.message || e}`);
      return false;
    }
  },
  render,
  onCleanup(fn) { ctx.cleanups.push(fn); },
  toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 2600);
  },
  go(route) { location.hash = `#${route}`; },
};

function route() {
  const r = location.hash.replace('#', '') || 'bugun';
  const def = ROUTES[r];
  if (!def || def.hidden?.(ctx.state)) return 'bugun';
  return r;
}

function render() {
  for (const fn of ctx.cleanups.splice(0)) {
    try { fn(); } catch { /* yox */ }
  }
  const r = route();
  const view = document.getElementById('view');
  const scrollKeep = ctx.ui._lastRoute === r ? window.scrollY : 0;
  view.replaceChildren(ROUTES[r].screen(ctx));
  ctx.ui._lastRoute = r;
  window.scrollTo(0, scrollKeep);
  const nav = document.getElementById('nav');
  nav.replaceChildren(...Object.entries(ROUTES)
    .filter(([, d]) => !d.hidden?.(ctx.state))
    .map(([key, d]) => h('a', { href: `#${key}`, class: key === r ? 'active' : '', 'aria-current': key === r ? 'page' : null },
      h('span', { class: 'ico', 'aria-hidden': 'true' }, d.icon), h('span', {}, d.label))));
}

async function boot() {
  ctx.state = await store.load();
  window.addEventListener('hashchange', render);
  // Gün dəyişəndə (gecə növbəsində tətbiq açıq qalanda) tarixi yenilə.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !ctx.ui.dateTouched && ctx.date !== isoDate()) {
      ctx.date = isoDate();
      render();
    }
  });
  render();
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

boot().catch((e) => {
  document.getElementById('view').textContent = `Tətbiq açılmadı: ${e.message || e}`;
});
