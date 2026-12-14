// Sadə fayldan yemək idxalı (CSV). Sütunlar: vaxt,ad,qida_id,qram
// Eyni vaxt + ad olan sətirlər bir yeməyə yığılır.

export const CSV_HEADER = ['vaxt', 'ad', 'qida_id', 'qram'];

function splitLine(line) {
  const sep = line.includes(';') && !line.includes(',') ? ';' : ',';
  return line.split(sep).map((c) => c.trim().replace(/^"|"$/g, ''));
}

export function importMealsCsv(text, foods) {
  const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim());
  if (!lines.length) return { ok: false, error: 'Fayl boşdur.' };
  const head = splitLine(lines[0]).map((h) => h.toLowerCase());
  if (CSV_HEADER.some((h, i) => head[i] !== h)) return { ok: false, error: `Başlıq belə olmalıdır: ${CSV_HEADER.join(',')}` };
  const errors = [];
  const meals = [];
  const byKey = new Map();
  lines.slice(1).forEach((line, i) => {
    const n = i + 2;
    const [time, name, foodId, gramsRaw] = splitLine(line);
    if (!/^\d{1,2}:\d{2}$/.test(time || '')) return errors.push(`${n}-ci sətir: vaxt HH:MM olmalıdır`);
    if (!foods.some((f) => f.id === foodId)) return errors.push(`${n}-ci sətir: naməlum qida_id "${foodId}"`);
    const grams = Number(String(gramsRaw).replace(',', '.'));
    if (!(grams > 0)) return errors.push(`${n}-ci sətir: qram müsbət rəqəm olmalıdır`);
    const key = `${time}|${name}`;
    if (!byKey.has(key)) {
      const meal = { slot: null, name: name || 'Yemək', time: time.padStart(5, '0'), eaten: false, items: [], swap: '' };
      byKey.set(key, meal);
      meals.push(meal);
    }
    byKey.get(key).items.push({ foodId, grams });
    return null;
  });
  if (errors.length) return { ok: false, error: errors.join('\n') };
  if (!meals.length) return { ok: false, error: 'Faylda yemək sətri yoxdur.' };
  return { ok: true, meals };
}
