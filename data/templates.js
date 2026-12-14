// Həftədə 3 məşq üçün başlanğıc şablonu. Ayarlarda / Zal ekranında redaktə olunur.
// optional: true = istəyə bağlı (kardio, üzgüçülük).

const it = (exerciseId, sets, reps, rest, optional = false) => ({ exerciseId, sets, reps, rest, optional });

export const TEMPLATES = [
  {
    id: 'A', az: 'Məşq A: itələmə + diz',
    items: [
      it('yeris-isinme', 1, '5 dəq', 0),
      it('qol-dairesi', 1, '10 + 10', 0),
      it('qoblet-comelme', 3, '8–10', 90),
      it('skamya-sixma', 3, '8–10', 90),
      it('basustu-sixma', 3, '8–10', 90),
      it('bolunmus-comelme', 3, '8 hər ayaq', 75),
      it('planka', 3, '20–40 s', 45),
      it('kardio', 1, '15–20 dəq', 0, true),
    ],
  },
  {
    id: 'B', az: 'Məşq B: çəkmə + tutuş',
    items: [
      it('yeris-isinme', 1, '5 dəq', 0),
      it('qol-dairesi', 1, '10 + 10', 0),
      it('yuxari-blok', 3, '10–12', 90),
      it('oturaq-cekme', 3, '10–12', 90),
      it('rumin-dartma', 3, '8–10', 90),
      it('fermer-gezintisi', 3, '30 m', 60),
      it('turnikden-asilma', 2, '15–30 s', 60),
      it('bilek-bukme', 2, '12–15', 45),
      it('uzguculuk', 1, '20–30 dəq', 0, true),
    ],
  },
  {
    id: 'C', az: 'Məşq C: ayaq + ayaq biləyi',
    items: [
      it('yeris-isinme', 1, '5 dəq', 0),
      it('cokme-cekisiz', 1, '10', 30),
      it('ayaq-presi', 3, '10–12', 90),
      it('platforma-cixma', 3, '8 hər ayaq', 60),
      it('omba-korpusu', 3, '12', 60),
      it('baldir-qaldirma', 3, '12–15', 45),
      it('tek-ayaq-balans', 2, '30 s hər ayaq', 30),
      it('pence-qaldirma', 2, '15', 30),
      it('kardio', 1, '15–20 dəq', 0, true),
    ],
  },
];
