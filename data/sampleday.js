// Nümunə gün. Fərdi plan deyil: istifadəçi öz yeməklərini və porsiyalarını yazır.
// slot: 0..3 (schedule.js MEAL_SLOTS).

export const SAMPLE_MEALS = [
  {
    slot: 0, name: 'Yulaf sıyığı, banan, qoz',
    items: [{ foodId: 'yulaf', grams: 40 }, { foodId: 'sud', grams: 200 }, { foodId: 'banan', grams: 120 }, { foodId: 'qoz', grams: 15 }],
    swap: 'Yulaf əvəzinə: 2 yumurta + 1 dilim tam taxıl çörəyi',
  },
  {
    slot: 1, name: 'Toyuq, düyü, salat',
    items: [{ foodId: 'toyuq-dos', grams: 150 }, { foodId: 'duyu', grams: 160 }, { foodId: 'xiyar', grams: 150 }, { foodId: 'pomidor', grams: 120 }, { foodId: 'zeytun-yagi', grams: 10 }],
    swap: 'Toyuq əvəzinə: alabalıq və ya mərci',
  },
  {
    slot: 2, name: 'Qatıq və alma',
    items: [{ foodId: 'qatiq', grams: 200 }, { foodId: 'alma', grams: 180 }],
    swap: 'Qatıq əvəzinə: kefir',
  },
  {
    slot: 3, name: 'Qızılbalıq, qarabaşaq, ispanaq',
    items: [{ foodId: 'qizilbaliq', grams: 120 }, { foodId: 'qarabasaq', grams: 170 }, { foodId: 'ispanaq', grams: 30 }],
    swap: 'Qızılbalıq əvəzinə: sardina və ya mal əti',
  },
];
