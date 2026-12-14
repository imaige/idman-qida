// Kegel (çanaq dibi) taymeri. İstəyə bağlı, zal və kaloriyə təsir etmir.
// Parametrlər mənbəsi: NHS kişi çanaq dibi məşqləri vərəqələri
// (sıx və saxla 10 s-ə qədər, ~4 s rahatla, 10 təkrara qədər).

export const KEGEL_DEFAULT = { squeeze: 5, relax: 4, reps: 10 };
export const KEGEL_LIMITS = { squeeze: [2, 10], relax: [2, 10], reps: [1, 10] };
export const KEGEL_SOURCE = 'https://www.gloshospitals.nhs.uk/your-visit/patient-information-leaflets/pelvic-floor-exercises-men/';

export function clampKegel(cfg) {
  const out = {};
  for (const [k, [lo, hi]] of Object.entries(KEGEL_LIMITS)) {
    const v = Math.round(Number(cfg?.[k]));
    out[k] = Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : KEGEL_DEFAULT[k];
  }
  return out;
}

export function kegelStart(cfg) {
  const c = clampKegel(cfg);
  return { cfg: c, phase: 'squeeze', rep: 1, left: c.squeeze, paused: false, completedReps: 0, stopped: false };
}

export function kegelTick(st, dt) {
  if (st.paused || st.phase === 'done') return st;
  let { phase, rep, left, completedReps } = st;
  left -= dt;
  while (left <= 0 && phase !== 'done') {
    if (phase === 'squeeze') {
      phase = 'relax';
      left += st.cfg.relax;
    } else {
      completedReps += 1;
      if (rep >= st.cfg.reps) {
        phase = 'done';
        left = 0;
      } else {
        rep += 1;
        phase = 'squeeze';
        left += st.cfg.squeeze;
      }
    }
  }
  return { ...st, phase, rep, left, completedReps };
}

export const kegelPause = (st) => ({ ...st, paused: true });
export const kegelResume = (st) => ({ ...st, paused: false });
export const kegelStop = (st) => (st.phase === 'done' ? st : { ...st, phase: 'done', stopped: true, left: 0 });

export function kegelHistoryEntry(st, now = Date.now()) {
  return { at: now, completedReps: st.completedReps, planned: st.cfg.reps, squeeze: st.cfg.squeeze, stopped: st.stopped };
}
