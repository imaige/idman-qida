// Növbə rejimi: gündüz / gecə / istirahət. Yemək saatları slot üzrə.

export const MODES = ['day', 'night', 'rest'];

export const MODE_LABELS = { day: 'Gündüz növbəsi', night: 'Gecə növbəsi', rest: 'İstirahət' };
export const MODE_SHORT = { day: 'Gündüz', night: 'Gecə', rest: 'İstirahət' };

export const DEFAULT_TIMES = {
  day: ['07:00', '13:00', '16:30', '21:00'],
  night: ['18:30', '23:30', '03:30', '08:30'],
  rest: ['09:00', '13:30', '17:00', '20:00'],
};

export const MEAL_SLOTS = {
  day: ['Səhər yeməyi', 'Nahar', 'Qəlyanaltı', 'Şam yeməyi'],
  night: ['Növbədən əvvəl', 'Gecə yeməyi', 'Yüngül qəlyanaltı', 'Yuxudan əvvəl (yüngül)'],
  rest: ['Səhər yeməyi', 'Nahar', 'Qəlyanaltı', 'Şam yeməyi'],
};

export const MODE_HINTS = {
  day: '',
  night: 'Gecə növbəsi: ağır yeməyi növbədən əvvələ qoy, səhər yuxudan əvvəl yüngül ye.',
  rest: '',
};

export function slotLabel(mode, slot) {
  return MEAL_SLOTS[mode]?.[slot] ?? 'Əlavə yemək';
}

export function applyMode(day, mode, times = DEFAULT_TIMES) {
  if (!MODES.includes(mode)) throw new Error(`Naməlum rejim: ${mode}`);
  const meals = (day.meals || []).map((m) => {
    const t = times[mode]?.[m.slot];
    return t && m.slot != null ? { ...m, time: t } : { ...m };
  });
  return { ...day, mode, meals };
}

// Gecə növbəsində saat sərhədi keçir (23:30 → 03:30): sıra saata görə yox, slota görə.
export function orderedMeals(day) {
  return [...(day.meals || [])].sort((a, b) => (a.slot ?? 99) - (b.slot ?? 99));
}
