// Hərəkət kitabxanası. Pozalar orijinal çöp-fiqur koordinatlarıdır (100×100, yan görünüş, yer y=94).
// Oynaqlar: head, neck, hip, lKnee, lFoot, lToe, rKnee, rFoot, rToe, lElbow, lHand, rElbow, rHand.
// "l" yaxın tərəf, "r" uzaq tərəf (solğun çəkilir).
// Seqmentlər (vurğu üçün): torso, lUpper, lFore, rUpper, rFore, lThigh, lShin, rThigh, rShin, lFootSeg, rFootSeg.

const STAND = {
  head: [50, 12], neck: [50, 22], hip: [50, 50],
  lKnee: [51, 71], lFoot: [50, 91], lToe: [57, 94],
  rKnee: [49, 71], rFoot: [50, 91], rToe: [57, 94],
  lElbow: [51, 36], lHand: [52, 49], rElbow: [49, 36], rHand: [48, 49],
};

const P = (over) => ({ ...STAND, ...over });
const both = (o) => {
  // eyni koordinatı yaxın və uzaq tərəfə yaz
  const out = {};
  for (const [k, v] of Object.entries(o)) {
    if (k.startsWith('x')) {
      const name = k.slice(1);
      out[`l${name}`] = v;
      out[`r${name}`] = [v[0] - 2, v[1]];
    } else out[k] = v;
  }
  return out;
};

const LEGS = ['lThigh', 'rThigh'];
const SHINS = ['lShin', 'rShin'];
const ARMS_UP = ['lUpper', 'rUpper'];
const FORE = ['lFore', 'rFore'];
const FEET = ['lFootSeg', 'rFootSeg'];

export const AREAS = {
  grip: 'Əl tutuşu',
  wrist: 'Əl biləyi',
  knee: 'Diz ətrafı',
  ankle: 'Ayaq biləyi və balans',
};

export const GROUPS = {
  warmup: 'İsinmə',
  main: 'Əsas məşq',
  cardio: 'Kardio (istəyə bağlı)',
  swim: 'Üzgüçülük (istəyə bağlı)',
};

export const EXERCISES = [
  {
    id: 'yeris-isinme', az: 'Yüngül yeriş / velotrenajor', group: 'warmup', area: null,
    equipment: 'Qaçış yolu və ya velotrenajor', sets: 1, reps: '5 dəq', rest: 0,
    note: 'Rahat tempdə, danışa biləcəyin sürətdə. Bədəni qızdırmaq üçündür.',
    primaryAz: 'Bud, baldır', stabAz: 'Gövdə', hl: { primary: [...LEGS, ...SHINS], stab: ['torso'] },
    easier: 'Daha yavaş temp', harder: 'Yüngül yoxuş', alternatives: [], props: [], tempo: 1.2,
    poses: {
      a: P({ lKnee: [56, 70], lFoot: [60, 90], lToe: [66, 94], rKnee: [45, 71], rFoot: [40, 91], rToe: [46, 94], lHand: [44, 46], lElbow: [47, 36], rHand: [58, 46], rElbow: [53, 36] }),
      b: P({ lKnee: [45, 71], lFoot: [40, 91], lToe: [46, 94], rKnee: [56, 70], rFoot: [60, 90], rToe: [66, 94], lHand: [58, 46], lElbow: [53, 36], rHand: [44, 46], rElbow: [47, 36] }),
    },
  },
  {
    id: 'qol-dairesi', az: 'Qol və çiyin dairələri', group: 'warmup', area: null,
    equipment: 'Avadanlıqsız', sets: 1, reps: '10 + 10', rest: 0,
    note: 'Qolları yavaş, böyük dairə ilə irəli və geri fırlat. Çiyində ağrı varsa dairəni kiçilt.',
    primaryAz: 'Çiyin', stabAz: 'Kürək, gövdə', hl: { primary: ARMS_UP, stab: ['torso'] },
    easier: 'Kiçik dairələr', harder: 'Yüngül rezinlə', alternatives: [], props: [], tempo: 2,
    poses: {
      a: P(both({ xElbow: [60, 18], xHand: [66, 6] })),
      b: P(both({ xElbow: [57, 40], xHand: [64, 52] })),
    },
  },
  {
    id: 'cokme-cekisiz', az: 'Çəkisiz çömbəlmə', group: 'warmup', area: 'knee',
    equipment: 'Avadanlıqsız', sets: 1, reps: '10', rest: 30,
    note: 'Dizlər ayaq barmaqları istiqamətində, daban yerdə. Ağrısız dərinliyə qədər en.',
    primaryAz: 'Bud ön əzələsi, omba', stabAz: 'Gövdə, baldır', hl: { primary: [...LEGS, ...SHINS], stab: ['torso'] },
    easier: 'Stula oturub-qalxma', harder: 'Yavaş enmə (3 s)', alternatives: [], props: [], tempo: 2.4,
    poses: {
      a: P(both({ xElbow: [60, 26], xHand: [72, 26] })),
      b: P({ head: [58, 32], neck: [55, 41], hip: [38, 66], lKnee: [60, 70], rKnee: [58, 70], lElbow: [66, 44], lHand: [78, 44], rElbow: [64, 44], rHand: [76, 44] }),
    },
  },
  {
    id: 'qoblet-comelme', az: 'Qoblet çömbəlmə', group: 'main', area: 'knee',
    equipment: 'Qantel və ya girya', sets: 3, reps: '8–10', rest: 90,
    note: 'Qanteli sinəyə yaxın saxla, kürək düz. Dizlər içə yığılmasın.',
    primaryAz: 'Bud ön əzələsi (kvadriseps), omba', stabAz: 'Gövdə, kürəyin aşağı hissəsi', hl: { primary: [...LEGS], stab: ['torso', ...SHINS] },
    easier: 'Yüngül qantel və ya çəkisiz', harder: 'Ağır qantel, enmədə 2 s pauza', alternatives: ['ayaq-presi', 'cokme-cekisiz'], props: ['dumbbell'], tempo: 2.6,
    poses: {
      a: P(both({ xElbow: [55, 36], xHand: [57, 28] })),
      b: P({ head: [57, 31], neck: [54, 40], hip: [38, 66], lKnee: [60, 70], rKnee: [58, 70], lElbow: [60, 50], lHand: [62, 42], rElbow: [58, 50], rHand: [60, 42] }),
    },
  },
  {
    id: 'skamya-sixma', az: 'Qantellə skamyada sıxma', group: 'main', area: null,
    equipment: 'Skamya, qantel', sets: 3, reps: '8–10', rest: 90,
    note: 'Ayaqlar yerdə, kürək skamyaya basılı. Qantelləri sinə səviyyəsinə endir, yuxarı it.',
    primaryAz: 'Döş əzələsi, triseps', stabAz: 'Çiyin, kürək', hl: { primary: [...ARMS_UP, ...FORE], stab: ['torso'] },
    easier: 'Divardan təkan', harder: 'Ağır qantel, yavaş enmə', alternatives: ['tekan'], props: ['bench', 'dumbbell'], tempo: 2.4,
    poses: {
      a: { head: [20, 56], neck: [28, 58], hip: [60, 58], lKnee: [74, 58], lFoot: [80, 91], lToe: [86, 94], rKnee: [72, 58], rFoot: [78, 91], rToe: [84, 94], lElbow: [38, 66], lHand: [36, 52], rElbow: [36, 66], rHand: [34, 52] },
      b: { head: [20, 56], neck: [28, 58], hip: [60, 58], lKnee: [74, 58], lFoot: [80, 91], lToe: [86, 94], rKnee: [72, 58], rFoot: [78, 91], rToe: [84, 94], lElbow: [33, 45], lHand: [33, 33], rElbow: [31, 45], rHand: [31, 33] },
    },
  },
  {
    id: 'tekan', az: 'Təkan (push-up)', group: 'main', area: null,
    equipment: 'Avadanlıqsız', sets: 3, reps: '6–12', rest: 75,
    note: 'Bədən baş-dan dabana düz xətt. Asan olsun deyə dizlər yerdə ola bilər.',
    primaryAz: 'Döş əzələsi, triseps', stabAz: 'Gövdə, çiyin', hl: { primary: [...ARMS_UP, ...FORE], stab: ['torso'] },
    easier: 'Dizlər yerdə və ya divardan', harder: 'Ayaqlar skamyada', alternatives: ['skamya-sixma'], props: [], tempo: 2.2,
    poses: {
      a: { head: [24, 58], neck: [32, 62], hip: [60, 70], lKnee: [73, 78], lFoot: [86, 90], lToe: [88, 94], rKnee: [71, 78], rFoot: [84, 90], rToe: [86, 94], lElbow: [32, 77], lHand: [32, 93], rElbow: [30, 77], rHand: [30, 93] },
      b: { head: [24, 80], neck: [32, 83], hip: [60, 85], lKnee: [73, 88], lFoot: [86, 90], lToe: [88, 94], rKnee: [71, 88], rFoot: [84, 90], rToe: [86, 94], lElbow: [43, 78], lHand: [32, 93], rElbow: [41, 78], rHand: [30, 93] },
    },
  },
  {
    id: 'basustu-sixma', az: 'Qantellə başüstü sıxma', group: 'main', area: null,
    equipment: 'Qantel', sets: 3, reps: '8–10', rest: 90,
    note: 'Qarnı sıx, beli əymə. Qantelləri çiyin səviyyəsindən başın üstünə it.',
    primaryAz: 'Çiyin (deltoid), triseps', stabAz: 'Gövdə, kürək', hl: { primary: [...ARMS_UP, ...FORE], stab: ['torso'] },
    easier: 'Oturaq, yüngül qantel', harder: 'Ayaq üstə, ağır qantel', alternatives: [], props: ['dumbbell'], tempo: 2.4,
    poses: {
      a: P(both({ xElbow: [58, 32], xHand: [57, 21] })),
      b: P(both({ xElbow: [53, 11], xHand: [52, 2] })),
    },
  },
  {
    id: 'bolunmus-comelme', az: 'Bölünmüş çömbəlmə', group: 'main', area: 'knee',
    equipment: 'Avadanlıqsız və ya qantel', sets: 3, reps: '8 hər ayaq', rest: 75,
    note: 'Ön diz ayaq barmaqları istiqamətində, arxa diz yerə yaxınlaşır. Gövdə dik.',
    primaryAz: 'Bud ön əzələsi, omba', stabAz: 'Budun arxası, ayaq biləyi, gövdə', hl: { primary: ['lThigh'], stab: ['rThigh', 'lShin', 'torso'] },
    easier: 'Az dərinlik, divardan tutaraq', harder: 'Qantellə', alternatives: ['platforma-cixma'], props: [], tempo: 2.6,
    poses: {
      a: P({ lKnee: [58, 71], lFoot: [64, 91], lToe: [71, 94], rKnee: [42, 71], rFoot: [33, 90], rToe: [38, 94] }),
      b: P({ head: [50, 26], neck: [50, 36], hip: [50, 64], lKnee: [64, 72], lFoot: [64, 91], lToe: [71, 94], rKnee: [42, 88], rFoot: [31, 90], rToe: [36, 94], lElbow: [51, 50], lHand: [52, 63], rElbow: [49, 50], rHand: [48, 63] }),
    },
  },
  {
    id: 'ayaq-presi', az: 'Ayaq presi', group: 'main', area: 'knee',
    equipment: 'Ayaq presi trenajoru', sets: 3, reps: '10–12', rest: 90,
    note: 'Bel oturacaqdan qalxmasın. Dizləri sonda tam kilidləmə.',
    primaryAz: 'Bud ön əzələsi, omba', stabAz: 'Budun arxası', hl: { primary: LEGS, stab: SHINS },
    easier: 'Az çəki, qısa amplituda', harder: 'Tək ayaqla', alternatives: ['qoblet-comelme'], props: ['seat'], tempo: 2.6,
    poses: {
      a: { head: [20, 42], neck: [26, 50], hip: [40, 70], lKnee: [52, 48], lFoot: [68, 56], lToe: [72, 50], rKnee: [50, 48], rFoot: [66, 56], rToe: [70, 50], lElbow: [36, 64], lHand: [44, 72], rElbow: [34, 64], rHand: [42, 72] },
      b: { head: [20, 42], neck: [26, 50], hip: [40, 70], lKnee: [60, 60], lFoot: [80, 52], lToe: [84, 46], rKnee: [58, 60], rFoot: [78, 52], rToe: [82, 46], lElbow: [36, 64], lHand: [44, 72], rElbow: [34, 64], rHand: [42, 72] },
    },
  },
  {
    id: 'yuxari-blok', az: 'Yuxarı blokdan çəkmə', group: 'main', area: null,
    equipment: 'Blok trenajoru', sets: 3, reps: '10–12', rest: 90,
    note: 'Dəstəyi sinənin yuxarısına çək, kürək sümüklərini aşağı sal. Gövdəni yelləmə.',
    primaryAz: 'Enli kürək əzələsi, biseps', stabAz: 'Gövdə, ön qol', hl: { primary: [...ARMS_UP], stab: [...FORE, 'torso'] },
    easier: 'Az çəki', harder: 'Turnikdə dartınma', alternatives: ['oturaq-cekme'], props: ['seat', 'handle'], tempo: 2.4,
    poses: {
      a: { head: [50, 26], neck: [50, 36], hip: [50, 64], lKnee: [66, 64], lFoot: [68, 90], lToe: [74, 94], rKnee: [64, 64], rFoot: [66, 90], rToe: [72, 94], lElbow: [52, 18], lHand: [53, 6], rElbow: [50, 18], rHand: [51, 6] },
      b: { head: [50, 26], neck: [50, 36], hip: [50, 64], lKnee: [66, 64], lFoot: [68, 90], lToe: [74, 94], rKnee: [64, 64], rFoot: [66, 90], rToe: [72, 94], lElbow: [57, 46], lHand: [55, 30], rElbow: [55, 46], rHand: [53, 30] },
    },
  },
  {
    id: 'oturaq-cekme', az: 'Oturaq kabel çəkmə', group: 'main', area: null,
    equipment: 'Kabel trenajoru və ya rezin', sets: 3, reps: '10–12', rest: 90,
    note: 'Gövdə dik, dəstəyi qarına çək, kürək sümüklərini sıx. Beldən geri yellənmə.',
    primaryAz: 'Orta kürək, biseps', stabAz: 'Gövdə, ön qol', hl: { primary: [...ARMS_UP], stab: [...FORE, 'torso'] },
    easier: 'Rezinlə', harder: 'Tək qolla', alternatives: ['yuxari-blok'], props: ['handle'], tempo: 2.4,
    poses: {
      a: { head: [46, 28], neck: [44, 38], hip: [40, 66], lKnee: [58, 58], lFoot: [72, 66], lToe: [74, 60], rKnee: [56, 58], rFoot: [70, 66], rToe: [72, 60], lElbow: [58, 44], lHand: [72, 46], rElbow: [56, 44], rHand: [70, 46] },
      b: { head: [44, 28], neck: [42, 38], hip: [40, 66], lKnee: [58, 58], lFoot: [72, 66], lToe: [74, 60], rKnee: [56, 58], rFoot: [70, 66], rToe: [72, 60], lElbow: [32, 48], lHand: [48, 50], rElbow: [30, 48], rHand: [46, 50] },
    },
  },
  {
    id: 'rumin-dartma', az: 'Rumın dartması (qantellə)', group: 'main', area: 'knee',
    equipment: 'Qantel və ya ştanq', sets: 3, reps: '8–10', rest: 90,
    note: 'Dizlər yüngül bükülü, ombanı geri ver, kürək düz qalsın. Budun arxasında dartılma hiss et.',
    primaryAz: 'Budun arxası, omba', stabAz: 'Kürəyin aşağı hissəsi, ön qol', hl: { primary: LEGS, stab: ['torso', ...FORE] },
    easier: 'Yüngül qantel, qısa amplituda', harder: 'Tək ayaqla', alternatives: ['omba-korpusu'], props: ['dumbbell'], tempo: 2.8,
    poses: {
      a: P(both({ xElbow: [51, 38], xHand: [53, 54] })),
      b: P({ head: [80, 40], neck: [72, 42], hip: [42, 52], lKnee: [50, 72], rKnee: [48, 72], lElbow: [72, 54], lHand: [70, 68], rElbow: [70, 54], rHand: [68, 68] }),
    },
  },
  {
    id: 'planka', az: 'Planka', group: 'main', area: null,
    equipment: 'Avadanlıqsız', sets: 3, reps: '20–40 s', rest: 45,
    note: 'Dirsəklər çiyin altında, bədən düz xətt. Nəfəsi saxlama.',
    primaryAz: 'Qarın əzələləri', stabAz: 'Çiyin, omba', hl: { primary: ['torso'], stab: ARMS_UP },
    easier: 'Dizlər yerdə', harder: 'Bir ayağı qaldır', alternatives: [], props: [], tempo: 3,
    poses: {
      a: { head: [22, 76], neck: [30, 79], hip: [60, 81], lKnee: [73, 85], lFoot: [86, 90], lToe: [88, 94], rKnee: [71, 85], rFoot: [84, 90], rToe: [86, 94], lElbow: [30, 93], lHand: [42, 93], rElbow: [28, 93], rHand: [40, 93] },
      b: { head: [22, 75], neck: [30, 78], hip: [60, 79], lKnee: [73, 84], lFoot: [86, 90], lToe: [88, 94], rKnee: [71, 84], rFoot: [84, 90], rToe: [86, 94], lElbow: [30, 93], lHand: [42, 93], rElbow: [28, 93], rHand: [40, 93] },
    },
  },
  {
    id: 'omba-korpusu', az: 'Omba körpüsü', group: 'main', area: 'knee',
    equipment: 'Avadanlıqsız', sets: 3, reps: '12', rest: 60,
    note: 'Dabanlarla it, ombanı qaldır, yuxarıda 1 s saxla. Beli artıq əymə.',
    primaryAz: 'Omba (sağrı əzələsi)', stabAz: 'Budun arxası, gövdə', hl: { primary: LEGS, stab: ['torso'] },
    easier: 'Kiçik amplituda', harder: 'Tək ayaqla', alternatives: ['rumin-dartma'], props: [], tempo: 2.4,
    poses: {
      a: { head: [16, 88], neck: [24, 89], hip: [50, 90], lKnee: [64, 74], lFoot: [72, 91], lToe: [78, 94], rKnee: [62, 74], rFoot: [70, 91], rToe: [76, 94], lElbow: [34, 93], lHand: [44, 93], rElbow: [32, 93], rHand: [42, 93] },
      b: { head: [16, 88], neck: [24, 87], hip: [50, 72], lKnee: [66, 71], lFoot: [72, 91], lToe: [78, 94], rKnee: [64, 71], rFoot: [70, 91], rToe: [76, 94], lElbow: [34, 93], lHand: [44, 93], rElbow: [32, 93], rHand: [42, 93] },
    },
  },
  {
    id: 'platforma-cixma', az: 'Platformaya çıxma', group: 'main', area: 'knee',
    equipment: 'Alçaq platforma və ya pillə', sets: 3, reps: '8 hər ayaq', rest: 60,
    note: 'Yuxarıdakı ayaqla it, diz içə yığılmasın. Yavaş en.',
    primaryAz: 'Bud ön əzələsi, omba', stabAz: 'Ayaq biləyi, gövdə', hl: { primary: ['lThigh'], stab: ['lShin', 'torso'] },
    easier: 'Alçaq pillə, tutacaqla', harder: 'Hündür pillə, qantellə', alternatives: ['bolunmus-comelme'], props: ['box'], tempo: 2.6,
    poses: {
      a: { head: [48, 12], neck: [48, 22], hip: [48, 50], lKnee: [60, 64], lFoot: [64, 83], lToe: [71, 84], rKnee: [48, 71], rFoot: [48, 91], rToe: [55, 94], lElbow: [49, 36], lHand: [50, 49], rElbow: [47, 36], rHand: [46, 49] },
      b: { head: [62, 4], neck: [62, 14], hip: [62, 42], lKnee: [63, 63], lFoot: [64, 83], lToe: [71, 84], rKnee: [61, 63], rFoot: [60, 83], rToe: [67, 84], lElbow: [63, 28], lHand: [64, 41], rElbow: [61, 28], rHand: [60, 41] },
    },
  },
  {
    id: 'fermer-gezintisi', az: 'Fermer gəzintisi', group: 'main', area: 'grip',
    equipment: 'İki ağır qantel', sets: 3, reps: '30 m', rest: 60,
    note: 'Qantelləri yanlarda möhkəm tut, çiyinlər aşağı, düz gəz.',
    primaryAz: 'Ön qol və barmaq əzələləri (tutuş)', stabAz: 'Çiyin, gövdə', hl: { primary: FORE, stab: ['torso', ...ARMS_UP] },
    easier: 'Yüngül qantel, qısa məsafə', harder: 'Ağır qantel, uzun məsafə', alternatives: ['turnikden-asilma'], props: ['dumbbell'], tempo: 1.2,
    poses: {
      a: P({ lKnee: [55, 70], lFoot: [58, 90], lToe: [64, 94], rKnee: [46, 71], rFoot: [42, 91], rToe: [48, 94], lElbow: [50, 37], lHand: [51, 54], rElbow: [48, 37], rHand: [49, 54] }),
      b: P({ lKnee: [46, 71], lFoot: [42, 91], lToe: [48, 94], rKnee: [55, 70], rFoot: [58, 90], rToe: [64, 94], lElbow: [50, 37], lHand: [51, 54], rElbow: [48, 37], rHand: [49, 54] }),
    },
  },
  {
    id: 'turnikden-asilma', az: 'Turnikdən asılma', group: 'main', area: 'grip',
    equipment: 'Turnik', sets: 3, reps: '15–30 s', rest: 60,
    note: 'Barmaqlarla möhkəm tut, çiyinləri qulaqdan uzaqlaşdır. Ayaqlar yerə yaxın olsun.',
    primaryAz: 'Ön qol və barmaq əzələləri (tutuş)', stabAz: 'Kürək, çiyin', hl: { primary: FORE, stab: [...ARMS_UP, 'torso'] },
    easier: 'Ayaqlar yerdə, yarım çəki ilə', harder: 'Uzun müddət', alternatives: ['fermer-gezintisi'], props: ['bar'], tempo: 3,
    poses: {
      a: { head: [54, 18], neck: [50, 24], hip: [50, 52], lKnee: [51, 72], lFoot: [50, 88], lToe: [56, 90], rKnee: [49, 72], rFoot: [50, 88], rToe: [56, 90], lElbow: [51, 14], lHand: [51, 5], rElbow: [49, 14], rHand: [49, 5] },
      b: { head: [54, 15], neck: [50, 21], hip: [50, 49], lKnee: [51, 69], lFoot: [50, 85], lToe: [56, 87], rKnee: [49, 69], rFoot: [50, 85], rToe: [56, 87], lElbow: [51, 13], lHand: [51, 5], rElbow: [49, 13], rHand: [49, 5] },
    },
  },
  {
    id: 'bilek-bukme', az: 'Bilək bükmə', group: 'main', area: 'wrist',
    equipment: 'Yüngül qantel, skamya', sets: 2, reps: '12–15', rest: 45,
    note: 'Ön qol budun üstündə, yalnız bilək hərəkət edir. Yavaş və nəzarətli.',
    primaryAz: 'Ön qolun içəri tərəfi (bilək bükənlər)', stabAz: 'Barmaq əzələləri', hl: { primary: ['lFore'], stab: [] },
    easier: 'Çəkisiz və ya rezinlə', harder: 'Bir az ağır qantel', alternatives: ['ters-bilek-bukme'], props: ['dumbbell', 'seat'], tempo: 2,
    poses: {
      a: { head: [48, 28], neck: [46, 38], hip: [40, 66], lKnee: [60, 66], lFoot: [62, 91], lToe: [68, 94], rKnee: [58, 66], rFoot: [60, 91], rToe: [66, 94], lElbow: [50, 62], lHand: [66, 68], rElbow: [44, 52], rHand: [52, 60] },
      b: { head: [48, 28], neck: [46, 38], hip: [40, 66], lKnee: [60, 66], lFoot: [62, 91], lToe: [68, 94], rKnee: [58, 66], rFoot: [60, 91], rToe: [66, 94], lElbow: [50, 62], lHand: [66, 57], rElbow: [44, 52], rHand: [52, 60] },
    },
  },
  {
    id: 'ters-bilek-bukme', az: 'Tərs bilək bükmə', group: 'main', area: 'wrist',
    equipment: 'Yüngül qantel, skamya', sets: 2, reps: '12–15', rest: 45,
    note: 'Ovuc aşağı baxır, ön qol budun üstündə. Bilək yuxarı-aşağı, yavaş.',
    primaryAz: 'Ön qolun üst tərəfi (bilək açanlar)', stabAz: 'Barmaq əzələləri', hl: { primary: ['lFore'], stab: [] },
    easier: 'Çəkisiz', harder: 'Bir az ağır qantel', alternatives: ['bilek-bukme'], props: ['dumbbell', 'seat'], tempo: 2,
    poses: {
      a: { head: [48, 28], neck: [46, 38], hip: [40, 66], lKnee: [60, 66], lFoot: [62, 91], lToe: [68, 94], rKnee: [58, 66], rFoot: [60, 91], rToe: [66, 94], lElbow: [50, 62], lHand: [66, 70], rElbow: [44, 52], rHand: [52, 60] },
      b: { head: [48, 28], neck: [46, 38], hip: [40, 66], lKnee: [60, 66], lFoot: [62, 91], lToe: [68, 94], rKnee: [58, 66], rFoot: [60, 91], rToe: [66, 94], lElbow: [50, 62], lHand: [66, 59], rElbow: [44, 52], rHand: [52, 60] },
    },
  },
  {
    id: 'baldir-qaldirma', az: 'Baldır qaldırma', group: 'main', area: 'ankle',
    equipment: 'Avadanlıqsız və ya pillə', sets: 3, reps: '12–15', rest: 45,
    note: 'Pəncələrin üstünə qalx, yuxarıda 1 s saxla, yavaş en. Divardan tuta bilərsən.',
    primaryAz: 'Baldır əzələləri', stabAz: 'Ayaq biləyi ətrafı, gövdə', hl: { primary: SHINS, stab: [...FEET, 'torso'] },
    easier: 'İki ayaqla, tutacaqla', harder: 'Tək ayaqla', alternatives: ['tek-ayaq-balans'], props: [], tempo: 2,
    poses: {
      a: P({}),
      b: P({ head: [50, 7], neck: [50, 17], hip: [50, 45], lKnee: [51, 66], lFoot: [50, 86], rKnee: [49, 66], rFoot: [50, 86], lElbow: [51, 31], lHand: [52, 44], rElbow: [49, 31], rHand: [48, 44] }),
    },
  },
  {
    id: 'tek-ayaq-balans', az: 'Bir ayaq üstə balans', group: 'main', area: 'ankle',
    equipment: 'Avadanlıqsız', sets: 2, reps: '30 s hər ayaq', rest: 30,
    note: 'Bir ayaq üstə dur, diz yüngül bükülü. Lazım olsa divara toxun.',
    primaryAz: 'Ayaq biləyi və baldır sabitləyiciləri', stabAz: 'Omba, gövdə', hl: { primary: ['lShin', 'lFootSeg'], stab: ['lThigh', 'torso'] },
    easier: 'Divardan tutaraq', harder: 'Gözlər yumulu və ya yumşaq yastıqda', alternatives: ['baldir-qaldirma'], props: [], tempo: 3,
    poses: {
      a: P({ rKnee: [60, 60], rFoot: [56, 76], rToe: [62, 78], lElbow: [60, 33], lHand: [70, 36], rElbow: [40, 33], rHand: [30, 36] }),
      b: P({ head: [52, 12], neck: [51, 22], rKnee: [60, 60], rFoot: [56, 76], rToe: [62, 78], lElbow: [60, 31], lHand: [70, 32], rElbow: [40, 35], rHand: [30, 40] }),
    },
  },
  {
    id: 'pence-qaldirma', az: 'Pəncə qaldırma (divara söykənib)', group: 'main', area: 'ankle',
    equipment: 'Divar', sets: 2, reps: '15', rest: 30,
    note: 'Kürək divara söykənir, dabanlar yerdə, pəncələri yuxarı qaldır.',
    primaryAz: 'Baldırın ön əzələsi', stabAz: 'Ayaq biləyi', hl: { primary: SHINS, stab: FEET },
    easier: 'Divara yaxın dur', harder: 'Divardan uzaq dur', alternatives: ['baldir-qaldirma'], props: ['wall'], tempo: 1.8,
    poses: {
      a: P({ head: [44, 12], neck: [44, 22], hip: [44, 50], lKnee: [48, 71], lFoot: [52, 91], lToe: [59, 94], rKnee: [46, 71], rFoot: [50, 91], rToe: [57, 94] }),
      b: P({ head: [44, 12], neck: [44, 22], hip: [44, 50], lKnee: [48, 71], lFoot: [52, 91], lToe: [58, 86], rKnee: [46, 71], rFoot: [50, 91], rToe: [56, 86] }),
    },
  },
  {
    id: 'kardio', az: 'Kardio: qaçış yolu və ya velotrenajor', group: 'cardio', area: null,
    equipment: 'Qaçış yolu / velotrenajor', sets: 1, reps: '15–20 dəq', rest: 0,
    note: 'Orta temp: nəfəs sürətlənir, amma qısa cümlə deyə bilirsən.',
    primaryAz: 'Ürək-damar, ayaqlar', stabAz: 'Gövdə', hl: { primary: [...LEGS, ...SHINS], stab: ['torso'] },
    easier: '10 dəq yüngül', harder: 'İnterval: 1 dəq sürətli / 2 dəq yavaş', alternatives: ['uzguculuk'], props: [], tempo: 0.9,
    poses: {
      a: P({ head: [53, 13], neck: [52, 23], lKnee: [62, 64], lFoot: [64, 82], lToe: [70, 84], rKnee: [44, 72], rFoot: [34, 84], rToe: [38, 90], lElbow: [44, 34], lHand: [48, 44], rElbow: [58, 34], rHand: [64, 28] }),
      b: P({ head: [53, 13], neck: [52, 23], rKnee: [62, 64], rFoot: [64, 82], rToe: [70, 84], lKnee: [44, 72], lFoot: [34, 84], lToe: [38, 90], rElbow: [44, 34], rHand: [48, 44], lElbow: [58, 34], lHand: [64, 28] }),
    },
  },
  {
    id: 'uzguculuk', az: 'Üzgüçülük', group: 'swim', area: null,
    equipment: 'Hovuz', sets: 1, reps: '20–30 dəq', rest: 0,
    note: 'Sərbəst üslub və ya brass, rahat tempdə. Yorulanda kənarda dincəl.',
    primaryAz: 'Bütün bədən, çiyin, kürək', stabAz: 'Gövdə', hl: { primary: [...ARMS_UP, ...FORE], stab: ['torso', ...LEGS] },
    easier: 'Qısa məsafələr, aralarda fasilə', harder: 'Uzun dayanmadan üzmə', alternatives: ['kardio'], props: ['water'], tempo: 1.6,
    poses: {
      a: { head: [80, 48], neck: [72, 50], hip: [44, 52], lKnee: [28, 50], lFoot: [12, 52], lToe: [6, 50], rKnee: [28, 54], rFoot: [12, 56], rToe: [6, 58], lElbow: [84, 46], lHand: [96, 48], rElbow: [62, 58], rHand: [52, 62] },
      b: { head: [80, 48], neck: [72, 50], hip: [44, 52], lKnee: [28, 54], lFoot: [12, 56], lToe: [6, 58], rKnee: [28, 50], rFoot: [12, 52], rToe: [6, 50], rElbow: [84, 46], rHand: [96, 48], lElbow: [62, 58], lHand: [52, 62] },
    },
  },
];

export function exerciseById(id) {
  return EXERCISES.find((e) => e.id === id) || null;
}
