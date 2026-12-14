# İdman və Qida

iPhone-da açılan, oflayn işləyən şəxsi plan: **"Bu gün nə yeyəcəyəm?"** və **"Zalda nə edəcəyəm?"** bir yerdə.

- **Bu gün**: gündüz / gecə növbəsi / istirahət rejimi, yeməklər (porsiya, saat, kkal, zülal / karbohidrat / yağ, əvəzetmə, "yeyildi"), planlanan və faktiki toplam, su, lif, D, B12, Mg, Zn, Fe, Ca, K. Naməlum dəyər "Məlum deyil" qalır (0 sayılmır). Əlavələr ayrıca. Yuxu / enerji / bərpa qeydi.
- **Zal**: 3 məşq şablonu, böyük hərəkət kartı, orijinal animasiya (pauza, söndür, mətnlə izah), set qeydi, istirahət taymeri, "Ağrı var", alternativ hərəkət, "Tutuş və sabitlik" qrupu.
- **Həftə**: 7 günlük orta, istinadla fərq, qeyd əhatəsi, qida seçimləri.
- **Kegel**: istəyə bağlı (Ayarlarda açılır), taymer, tarixçə yalnız cihazda.
- **Ayarlar**: hədəflər, yemək saatları, JSON ixrac / idxal, CSV ilə yemək idxalı.

Data yalnız telefonda qalır (IndexedDB). Hesab, reklam, izləmə, xarici sorğu yoxdur. Tətbiq tibbi məsləhət vermir.

## iPhone-da quraşdırma

1. Safari-də saytı aç.
2. Paylaş düyməsi → **Ana ekrana əlavə et**.
3. Ana ekrandakı ikonla aç. İlk açılışdan sonra internetsiz də işləyir.

Quraşdırılmamış saytın datasını iOS uzun müddət istifadə olunmayanda silə bilər: ana ekrandan istifadə et və arabir **Ayarlar → JSON ixrac et**.

## Yerli işə salma və testlər

```bash
python -m http.server 8790 --bind 127.0.0.1   # http://127.0.0.1:8790
node --test tests/*.test.mjs                  # məntiq testləri
```

Fayl dəyişəndə `sw.js`-dəki `VERSION`-u artır, yoxsa telefon köhnə keşi göstərir. Yeni fayl əlavə edəndə `sw.js` siyahısına da yaz (test bunu yoxlayır).

## Data mənbələri

- Qida dəyərləri: [USDA FoodData Central](https://fdc.nal.usda.gov/), SR Legacy 2018-04 (ictimai domen). `tools/build_foods.py` CSV-dən `data/foods.js` yaradır.
- Gündəlik istinadlar: NIH Office of Dietary Supplements və NASEM DRI (yetkin kişi), Ayarlarda redaktə olunur.
- Kegel parametrləri: NHS kişi çanaq dibi məşqləri vərəqələri.
- Hərəkət animasiyaları və ikon orijinaldır (`tools/make_icons.py`).
