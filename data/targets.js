// Gündəlik istinad dəyərləri: yetkin kişi. Hamısı Ayarlarda redaktə olunur.
// Mənbə: NIH Office of Dietary Supplements (RDA / AI) və NASEM DRI cədvəlləri.
// Bunlar ümumi istinaddır, fərdi tibbi hədəf deyil.

export const NUTRIENTS = [
  { key: 'water', az: 'Su (ümumi)', unit: 'L' },
  { key: 'fiber', az: 'Lif', unit: 'q' },
  { key: 'vitD', az: 'D vitamini', unit: 'mkq' },
  { key: 'b12', az: 'B12 vitamini', unit: 'mkq' },
  { key: 'mg', az: 'Maqnezium', unit: 'mq' },
  { key: 'zn', az: 'Sink', unit: 'mq' },
  { key: 'fe', az: 'Dəmir', unit: 'mq' },
  { key: 'ca', az: 'Kalsium', unit: 'mq' },
  { key: 'k', az: 'Kalium', unit: 'mq' },
];

export const MACROS = [
  { key: 'kcal', az: 'Kalori', unit: 'kkal' },
  { key: 'protein', az: 'Zülal', unit: 'q' },
  { key: 'carb', az: 'Karbohidrat', unit: 'q' },
  { key: 'fat', az: 'Yağ', unit: 'q' },
];

const base = { water: 3.7, fiber: 38, vitD: 15, b12: 2.4, zn: 11, fe: 8, ca: 1000, k: 3400 };

export const TARGET_PRESETS = {
  'm19-30': { ...base, mg: 400 },
  'm31-50': { ...base, mg: 420 },
};

export const PRESET_LABELS = { 'm19-30': 'Kişi, 19–30 yaş', 'm31-50': 'Kişi, 31–50 yaş' };

const ods = (n) => `https://ods.od.nih.gov/factsheets/${n}-HealthProfessional/`;
const dri = 'https://www.ncbi.nlm.nih.gov/books/NBK545442/';

export const TARGET_SOURCES = {
  water: dri,
  fiber: dri,
  vitD: ods('VitaminD'),
  b12: ods('VitaminB12'),
  mg: ods('Magnesium'),
  zn: ods('Zinc'),
  fe: ods('Iron'),
  ca: ods('Calcium'),
  k: ods('Potassium'),
};

export const FOOD_SOURCE = 'https://fdc.nal.usda.gov/';
