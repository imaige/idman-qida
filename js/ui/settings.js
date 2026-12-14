// Ayarlar: hədəflər, yemək saatları, animasiya, Kegel, ixrac / idxal.

import { h, download, pickFile, isoDate, sourceLink } from './dom.js';
import { exportJson, importJson } from '../core/store.js';
import { MODES, MODE_LABELS, MEAL_SLOTS, DEFAULT_TIMES } from '../core/schedule.js';
import { NUTRIENTS, MACROS, TARGET_PRESETS, PRESET_LABELS, TARGET_SOURCES, FOOD_SOURCE } from '../../data/targets.js';
import { CSV_HEADER } from '../core/importers.js';

export function settingsScreen(ctx) {
  const { state } = ctx;
  const st = state.settings;
  const save = (rerender = false) => { ctx.save(); if (rerender) ctx.render(); };

  const numInput = (obj, key, label, unit) => h('label', { class: 'mini' }, `${label}${unit ? `, ${unit}` : ''}`, h('input', {
    type: 'number', inputmode: 'decimal', min: '0', step: 'any', value: obj[key] ?? '', placeholder: '—',
    onchange: (e) => { obj[key] = e.target.value === '' ? null : Math.max(0, Number(e.target.value)); save(); },
  }));

  const toggle = (label, value, onChange) => h('label', { class: 'switch' },
    h('input', { type: 'checkbox', checked: !!value, onchange: (e) => onChange(e.target.checked) }),
    h('span', {}, label));

  return h('div', { class: 'screen settings' },
    h('h1', {}, 'Ayarlar'),

    h('section', { class: 'card warn' },
      h('h3', {}, 'Datan yalnız bu telefondadır'),
      h('p', {}, 'Hesab yoxdur, heç nə serverə getmir. Safari-də saytı «Ana ekrana əlavə et» ilə quraşdır: belə olmasa iOS uzun müddət açılmayan saytın datasını silə bilər. Arabir ixrac et.'),
      h('div', { class: 'row gap wrap' },
        h('button', { class: 'btn', onclick: () => { download(`idman-qida-${isoDate()}.json`, exportJson(state)); ctx.toast('İxrac faylı hazırlandı'); } }, 'JSON ixrac et'),
        h('button', {
          class: 'btn ghost',
          onclick: async () => {
            const text = await pickFile('.json,application/json');
            if (text == null) return;
            const r = importJson(text);
            if (!r.ok) { ctx.toast(r.error); return; }
            const prev = ctx.state;
            ctx.state = r.state;
            if (!(await ctx.save())) { ctx.state = prev; return; }
            ctx.ui = {};
            ctx.toast('Data idxal olundu');
            ctx.render();
          },
        }, 'JSON idxal et'))),

    h('section', { class: 'card' },
      h('h3', {}, 'Qida hədəfləri'),
      h('p', { class: 'fine' }, 'Kalori və makro hədəfi boşdur: tətbiq fərdi hədəf uydurmur. Özün və ya mütəxəssislə müəyyən etdiyin rəqəmi yaz.'),
      h('div', { class: 'grid2' }, MACROS.map((m) => numInput(st.macroTargets, m.key, m.az, m.unit))),
      h('h3', {}, 'Vitamin / mineral istinadları'),
      h('label', {}, 'Yaş qrupu', h('select', {
        onchange: (e) => { st.preset = e.target.value; st.targets = { ...TARGET_PRESETS[e.target.value] }; save(true); },
      }, Object.entries(PRESET_LABELS).map(([k, v]) => h('option', { value: k, selected: k === st.preset }, v)))),
      h('div', { class: 'grid2' }, NUTRIENTS.map((n) => h('div', {}, numInput(st.targets, n.key, n.az, n.unit), sourceLink(TARGET_SOURCES[n.key])))),
      h('p', { class: 'fine' }, 'Standart dəyərlər NIH ODS və NASEM (yetkin kişi) istinadlarıdır, tibbi tövsiyə deyil. Yaş qrupunu dəyişəndə dəyərlər həmin qrupa qayıdır.')),

    h('section', { class: 'card' },
      h('h3', {}, 'Yemək saatları'),
      h('label', {}, 'Yeni gün üçün rejim', h('select', {
        onchange: (e) => { st.defaultMode = e.target.value; save(); },
      }, MODES.map((m) => h('option', { value: m, selected: m === st.defaultMode }, MODE_LABELS[m])))),
      MODES.map((m) => h('div', { class: 'times' },
        h('div', { class: 'label' }, MODE_LABELS[m]),
        h('div', { class: 'grid2' }, MEAL_SLOTS[m].map((label, i) => h('label', { class: 'mini' }, label, h('input', {
          type: 'time', value: st.times[m][i],
          onchange: (e) => { st.times[m][i] = e.target.value || DEFAULT_TIMES[m][i]; save(); },
        })))))),
      h('p', { class: 'fine' }, 'Saatlar rejim seçiləndə tətbiq olunur (Bu gün ekranında rejim düyməsi).')),

    h('section', { class: 'card' },
      h('h3', {}, 'Görünüş və bölmələr'),
      toggle('Hərəkət animasiyaları', st.animations, (v) => { st.animations = v; save(); }),
      toggle('Kegel bölməsini göstər (istəyə bağlı)', st.kegelEnabled, (v) => { st.kegelEnabled = v; save(true); })),

    h('section', { class: 'card' },
      h('h3', {}, 'Yeməkləri fayldan idxal (CSV)'),
      h('p', { class: 'fine' }, `Başlıq: ${CSV_HEADER.join(',')}. Məsələn:`),
      h('pre', { class: 'code' }, `${CSV_HEADER.join(',')}\n08:00,Səhər yeməyi,yumurta,100\n08:00,Səhər yeməyi,tam-corek,30`),
      h('details', {}, h('summary', {}, 'qida_id siyahısı'),
        h('ul', { class: 'items small' }, ctx.foods.map((f) => h('li', {}, h('code', {}, f.id), h('span', { class: 'muted' }, f.az)))))),

    h('section', { class: 'card' },
      h('h3', {}, 'Haqqında'),
      h('p', { class: 'fine' }, `Versiya ${ctx.version}. Qida dəyərləri: `, sourceLink(FOOD_SOURCE, 'USDA FoodData Central'), ' (SR Legacy, ictimai domen). Hərəkət animasiyaları orijinaldır. Reklam, izləmə və hesab yoxdur.')));
}
