// Orijinal çöp-fiqur animasiyası: iki poza arası hamar keçid, əsas və sabitləyici nahiyələr rənglə.

import { h, s } from './dom.js';

const SEGMENTS = {
  torso: ['neck', 'hip'],
  lUpper: ['neck', 'lElbow'], lFore: ['lElbow', 'lHand'],
  rUpper: ['neck', 'rElbow'], rFore: ['rElbow', 'rHand'],
  lThigh: ['hip', 'lKnee'], lShin: ['lKnee', 'lFoot'], lFootSeg: ['lFoot', 'lToe'],
  rThigh: ['hip', 'rKnee'], rShin: ['rKnee', 'rFoot'], rFootSeg: ['rFoot', 'rToe'],
};
const FAR = ['rUpper', 'rFore', 'rThigh', 'rShin', 'rFootSeg'];
const ORDER = [...FAR, 'torso', 'lThigh', 'lShin', 'lFootSeg', 'lUpper', 'lFore'];

// app.css-dəki --accent / --stab ilə eyni (SVG atributunda var() hər brauzerdə işləmir)
const COLORS = { base: '#cfd5dc', primary: '#c6f432', stab: '#4fb3ff' };

function lerp(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function staticProps(svg, props) {
  const g = s('g', { class: 'props' });
  g.append(s('line', { x1: 0, y1: 94.5, x2: 100, y2: 94.5, stroke: '#3a3f46', 'stroke-width': 1 }));
  if (props.includes('bench')) {
    g.append(s('rect', { x: 14, y: 61, width: 54, height: 4, rx: 1, fill: '#454b53' }));
    g.append(s('rect', { x: 20, y: 65, width: 3, height: 29, fill: '#454b53' }));
    g.append(s('rect', { x: 60, y: 65, width: 3, height: 29, fill: '#454b53' }));
  }
  if (props.includes('seat')) g.append(s('rect', { x: 30, y: 67, width: 20, height: 27, rx: 2, fill: '#2f343a' }));
  if (props.includes('box')) g.append(s('rect', { x: 56, y: 84, width: 26, height: 10, rx: 1, fill: '#454b53' }));
  if (props.includes('bar')) g.append(s('line', { x1: 28, y1: 5, x2: 72, y2: 5, stroke: '#8a9099', 'stroke-width': 2, 'stroke-linecap': 'round' }));
  if (props.includes('wall')) g.append(s('rect', { x: 34, y: 0, width: 4, height: 94, fill: '#2f343a' }));
  if (props.includes('water')) g.append(s('rect', { x: 0, y: 47, width: 100, height: 47, fill: 'rgba(79,179,255,0.12)' }));
  svg.append(g);
}

function buildSvg(ex, cls = 'figure') {
  const svg = s('svg', { viewBox: '0 0 100 100', class: cls, role: 'img', 'aria-label': `${ex.az}: animasiya` });
  staticProps(svg, ex.props || []);
  const primary = new Set(ex.hl?.primary || []);
  const stab = new Set(ex.hl?.stab || []);
  const lines = {};
  for (const name of ORDER) {
    const color = primary.has(name) ? COLORS.primary : stab.has(name) ? COLORS.stab : COLORS.base;
    const ln = s('line', {
      stroke: color, 'stroke-width': primary.has(name) || stab.has(name) ? 4.2 : 3.4,
      'stroke-linecap': 'round', opacity: FAR.includes(name) ? 0.45 : 1,
    });
    lines[name] = ln;
    svg.append(ln);
  }
  const head = s('circle', { r: 5.5, fill: COLORS.base });
  svg.append(head);
  const dumbbells = (ex.props || []).includes('dumbbell') ? ['lHand', 'rHand'].map((j) => {
    const r = s('rect', { width: 7, height: 3.4, rx: 1, fill: '#8a9099', opacity: j === 'rHand' ? 0.5 : 1 });
    svg.append(r);
    return [j, r];
  }) : [];
  const handle = (ex.props || []).includes('handle') ? s('line', { stroke: '#8a9099', 'stroke-width': 2, 'stroke-linecap': 'round' }) : null;
  if (handle) svg.append(handle);

  function draw(p) {
    for (const [name, [a, b]] of Object.entries(SEGMENTS)) {
      const ln = lines[name];
      ln.setAttribute('x1', p[a][0]); ln.setAttribute('y1', p[a][1]);
      ln.setAttribute('x2', p[b][0]); ln.setAttribute('y2', p[b][1]);
    }
    head.setAttribute('cx', p.head[0]); head.setAttribute('cy', p.head[1]);
    for (const [j, r] of dumbbells) { r.setAttribute('x', p[j][0] - 3.5); r.setAttribute('y', p[j][1] - 1.7); }
    if (handle) {
      handle.setAttribute('x1', p.lHand[0] - 4); handle.setAttribute('y1', p.lHand[1]);
      handle.setAttribute('x2', p.lHand[0] + 4); handle.setAttribute('y2', p.lHand[1]);
    }
  }
  return { svg, draw };
}

export function legend(ex) {
  return h('div', { class: 'legend' },
    h('div', {}, h('span', { class: 'dot primary' }), h('b', {}, 'Əsas işləyən: '), ex.primaryAz),
    ex.stabAz ? h('div', {}, h('span', { class: 'dot stab' }), h('b', {}, 'Sabitliyə kömək edən: '), ex.stabAz) : null);
}

// opts: { animate: bool }
export function figure(ex, opts = {}) {
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate = opts.animate !== false && !reduced;
  if (!animate) {
    const a = buildSvg(ex, 'figure small');
    const b = buildSvg(ex, 'figure small');
    a.draw(ex.poses.a);
    b.draw(ex.poses.b);
    const el = h('div', { class: 'figure-static' },
      h('figure', {}, a.svg, h('figcaption', {}, 'Başlanğıc')),
      h('figure', {}, b.svg, h('figcaption', {}, 'Son')));
    return { el, playing: () => false, toggle() {}, destroy() {} };
  }
  const { svg, draw } = buildSvg(ex);
  const tempo = ex.tempo || 2.4;
  let raf = 0;
  let playing = true;
  let t0 = performance.now();
  let pausedAt = 0;
  const frame = (now) => {
    const cycle = (now - t0) / 1000 / tempo;
    const u = cycle % 2 <= 1 ? cycle % 2 : 2 - (cycle % 2);
    const e = 0.5 - 0.5 * Math.cos(Math.PI * u);
    const p = {};
    for (const k of Object.keys(ex.poses.a)) p[k] = lerp(ex.poses.a[k], ex.poses.b[k], e);
    draw(p);
    if (playing) raf = requestAnimationFrame(frame);
  };
  draw(ex.poses.a);
  raf = requestAnimationFrame(frame);
  const el = h('div', { class: 'figure-wrap' }, svg);
  return {
    el,
    playing: () => playing,
    toggle() {
      playing = !playing;
      if (playing) {
        t0 += performance.now() - pausedAt;
        raf = requestAnimationFrame(frame);
      } else {
        pausedAt = performance.now();
        cancelAnimationFrame(raf);
      }
      return playing;
    },
    destroy() { playing = false; cancelAnimationFrame(raf); },
  };
}
