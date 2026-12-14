// Avtomatik yaradilib: tools/build_foods.py. Elle deyishme.
// Menbe: USDA FoodData Central, SR Legacy (2018-04), ictimai domen.
// Deyerler 100 q ucundur. null = USDA-da olculmeyib (0 demek deyil).
export const FOODS = [
 {
  "id": "yumurta",
  "az": "Yumurta",
  "usda": "Egg, whole, raw, fresh",
  "fdcId": 171287,
  "per100": {
   "kcal": 143.0,
   "protein": 12.56,
   "carb": 0.72,
   "fat": 9.51,
   "fiber": 0.0,
   "water": 76.15,
   "vitD": 2.0,
   "b12": 0.89,
   "mg": 12.0,
   "zn": 1.29,
   "fe": 1.75,
   "ca": 56.0,
   "k": 138.0
  },
  "portion": {
   "label": "1 ədəd",
   "g": 50
  }
 },
 {
  "id": "toyuq-dos",
  "az": "Toyuq döşü (bişmiş)",
  "usda": "Chicken, broilers or fryers, breast, meat only, cooked, roasted",
  "fdcId": 171477,
  "per100": {
   "kcal": 165.0,
   "protein": 31.02,
   "carb": 0.0,
   "fat": 3.57,
   "fiber": 0.0,
   "water": 65.26,
   "vitD": 0.1,
   "b12": 0.34,
   "mg": 29.0,
   "zn": 1.0,
   "fe": 1.04,
   "ca": 15.0,
   "k": 256.0
  },
  "portion": {
   "label": "1 ovuc boyda tikə",
   "g": 120
  }
 },
 {
  "id": "mal-qiyme",
  "az": "Mal əti qiyməsi, 90% yağsız (bişmiş)",
  "usda": "Beef, ground, 90% lean meat / 10% fat, patty, cooked, broiled",
  "fdcId": 174031,
  "per100": {
   "kcal": 217.0,
   "protein": 26.11,
   "carb": 0.0,
   "fat": 11.75,
   "fiber": 0.0,
   "water": 61.24,
   "vitD": 0.0,
   "b12": 2.56,
   "mg": 22.0,
   "zn": 6.37,
   "fe": 2.71,
   "ca": 13.0,
   "k": 333.0
  },
  "portion": {
   "label": "1 kotlet",
   "g": 100
  }
 },
 {
  "id": "qoyun-eti",
  "az": "Qoyun əti, yağsız (bişmiş)",
  "usda": "Lamb, leg, shank half, separable lean only, trimmed to 1/4\" fat, choice, cooked, roasted",
  "fdcId": 172487,
  "per100": {
   "kcal": 180.0,
   "protein": 28.17,
   "carb": 0.0,
   "fat": 6.67,
   "fiber": 0.0,
   "water": 64.92,
   "vitD": null,
   "b12": 2.71,
   "mg": 26.0,
   "zn": 5.02,
   "fe": 2.06,
   "ca": 8.0,
   "k": 342.0
  },
  "portion": {
   "label": "1 porsiya",
   "g": 100
  }
 },
 {
  "id": "qizilbaliq",
  "az": "Qızılbalıq (bişmiş)",
  "usda": "Fish, salmon, Atlantic, farmed, cooked, dry heat",
  "fdcId": 175168,
  "per100": {
   "kcal": 206.0,
   "protein": 22.1,
   "carb": 0.0,
   "fat": 12.35,
   "fiber": 0.0,
   "water": 64.75,
   "vitD": 13.1,
   "b12": 2.8,
   "mg": 30.0,
   "zn": 0.43,
   "fe": 0.34,
   "ca": 15.0,
   "k": 384.0
  },
  "portion": {
   "label": "1 tikə",
   "g": 120
  }
 },
 {
  "id": "alabaliq",
  "az": "Alabalıq (bişmiş)",
  "usda": "Fish, trout, rainbow, farmed, cooked, dry heat",
  "fdcId": 173718,
  "per100": {
   "kcal": 168.0,
   "protein": 23.8,
   "carb": 0.0,
   "fat": 7.38,
   "fiber": 0.0,
   "water": 68.72,
   "vitD": 19.0,
   "b12": 4.11,
   "mg": 30.0,
   "zn": 0.54,
   "fe": 0.36,
   "ca": 30.0,
   "k": 450.0
  },
  "portion": {
   "label": "1 balıq",
   "g": 140
  }
 },
 {
  "id": "tuna",
  "az": "Tuna konservi (suda)",
  "usda": "Fish, tuna, light, canned in water, drained solids (Includes foods for USDA's Food Distribution Program)",
  "fdcId": 173709,
  "per100": {
   "kcal": 86.0,
   "protein": 19.44,
   "carb": 0.0,
   "fat": 0.96,
   "fiber": 0.0,
   "water": 78.14,
   "vitD": 1.2,
   "b12": 2.55,
   "mg": 23.0,
   "zn": 0.69,
   "fe": 1.63,
   "ca": 17.0,
   "k": 179.0
  },
  "portion": {
   "label": "1 banka",
   "g": 120
  }
 },
 {
  "id": "sardina",
  "az": "Sardina konservi (yağda)",
  "usda": "Fish, sardine, Atlantic, canned in oil, drained solids with bone",
  "fdcId": 175139,
  "per100": {
   "kcal": 208.0,
   "protein": 24.62,
   "carb": 0.0,
   "fat": 11.45,
   "fiber": 0.0,
   "water": 59.61,
   "vitD": 4.8,
   "b12": 8.94,
   "mg": 39.0,
   "zn": 1.31,
   "fe": 2.92,
   "ca": 382.0,
   "k": 397.0
  },
  "portion": {
   "label": "1 banka",
   "g": 90
  }
 },
 {
  "id": "mal-ciyeri",
  "az": "Mal ciyəri (qızardılmış)",
  "usda": "Beef, variety meats and by-products, liver, cooked, pan-fried",
  "fdcId": 168627,
  "per100": {
   "kcal": 175.0,
   "protein": 26.52,
   "carb": 5.16,
   "fat": 4.68,
   "fiber": 0.0,
   "water": 62.01,
   "vitD": 1.2,
   "b12": 83.13,
   "mg": 22.0,
   "zn": 5.23,
   "fe": 6.17,
   "ca": 6.0,
   "k": 351.0
  },
  "portion": {
   "label": "1 porsiya",
   "g": 80
  }
 },
 {
  "id": "qatiq",
  "az": "Qatıq (tam yağlı)",
  "usda": "Yogurt, plain, whole milk",
  "fdcId": 171284,
  "per100": {
   "kcal": 61.0,
   "protein": 3.47,
   "carb": 4.66,
   "fat": 3.25,
   "fiber": 0.0,
   "water": 87.9,
   "vitD": 0.1,
   "b12": 0.37,
   "mg": 12.0,
   "zn": 0.59,
   "fe": 0.05,
   "ca": 121.0,
   "k": 155.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 200
  }
 },
 {
  "id": "kefir",
  "az": "Kefir (az yağlı)",
  "usda": "Kefir, lowfat, plain, LIFEWAY",
  "fdcId": 170904,
  "per100": {
   "kcal": 43.0,
   "protein": 3.79,
   "carb": 4.77,
   "fat": 1.02,
   "fiber": 0.0,
   "water": 89.7,
   "vitD": 1.0,
   "b12": 0.29,
   "mg": 12.0,
   "zn": 0.46,
   "fe": 0.04,
   "ca": 130.0,
   "k": 164.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 240
  }
 },
 {
  "id": "sud",
  "az": "Süd 3,2%",
  "usda": "Milk, whole, 3.25% milkfat, with added vitamin D",
  "fdcId": 171265,
  "per100": {
   "kcal": 61.0,
   "protein": 3.15,
   "carb": 4.8,
   "fat": 3.25,
   "fiber": 0.0,
   "water": 88.13,
   "vitD": 1.3,
   "b12": 0.45,
   "mg": 10.0,
   "zn": 0.37,
   "fe": 0.03,
   "ca": 113.0,
   "k": 132.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 240
  }
 },
 {
  "id": "ag-pendir",
  "az": "Ağ pendir (feta)",
  "usda": "Cheese, feta",
  "fdcId": 173420,
  "per100": {
   "kcal": 265.0,
   "protein": 14.21,
   "carb": 3.88,
   "fat": 21.49,
   "fiber": 0.0,
   "water": 55.22,
   "vitD": 0.4,
   "b12": 1.69,
   "mg": 19.0,
   "zn": 2.88,
   "fe": 0.65,
   "ca": 493.0,
   "k": 62.0
  },
  "portion": {
   "label": "1 dilim",
   "g": 30
  }
 },
 {
  "id": "mozzarella",
  "az": "Mozzarella",
  "usda": "Cheese, mozzarella, whole milk",
  "fdcId": 170845,
  "per100": {
   "kcal": 299.0,
   "protein": 22.17,
   "carb": 2.4,
   "fat": 22.14,
   "fiber": 0.0,
   "water": 50.01,
   "vitD": 0.4,
   "b12": 2.28,
   "mg": 20.0,
   "zn": 2.92,
   "fe": 0.44,
   "ca": 505.0,
   "k": 76.0
  },
  "portion": {
   "label": "1 dilim",
   "g": 30
  }
 },
 {
  "id": "kesmik",
  "az": "Kəsmik 2%",
  "usda": "Cheese, cottage, lowfat, 2% milkfat",
  "fdcId": 172182,
  "per100": {
   "kcal": 81.0,
   "protein": 10.45,
   "carb": 4.76,
   "fat": 2.27,
   "fiber": 0.0,
   "water": 81.24,
   "vitD": 0.0,
   "b12": 0.47,
   "mg": 9.0,
   "zn": 0.51,
   "fe": 0.13,
   "ca": 111.0,
   "k": 125.0
  },
  "portion": {
   "label": "yarım stəkan",
   "g": 110
  }
 },
 {
  "id": "duyu",
  "az": "Düyü (bişmiş)",
  "usda": "Rice, white, long-grain, regular, enriched, cooked",
  "fdcId": 168878,
  "per100": {
   "kcal": 130.0,
   "protein": 2.69,
   "carb": 28.17,
   "fat": 0.28,
   "fiber": 0.4,
   "water": 68.44,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 12.0,
   "zn": 0.49,
   "fe": 1.2,
   "ca": 10.0,
   "k": 35.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 160
  }
 },
 {
  "id": "qarabasaq",
  "az": "Qarabaşaq (bişmiş)",
  "usda": "Buckwheat groats, roasted, cooked",
  "fdcId": 170686,
  "per100": {
   "kcal": 92.0,
   "protein": 3.38,
   "carb": 19.94,
   "fat": 0.62,
   "fiber": 2.7,
   "water": 75.63,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 51.0,
   "zn": 0.61,
   "fe": 0.8,
   "ca": 7.0,
   "k": 88.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 170
  }
 },
 {
  "id": "bulqur",
  "az": "Bulqur (bişmiş)",
  "usda": "Bulgur, cooked",
  "fdcId": 170287,
  "per100": {
   "kcal": 83.0,
   "protein": 3.08,
   "carb": 18.58,
   "fat": 0.24,
   "fiber": 4.5,
   "water": 77.76,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 32.0,
   "zn": 0.57,
   "fe": 0.96,
   "ca": 10.0,
   "k": 68.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 180
  }
 },
 {
  "id": "yulaf",
  "az": "Yulaf (quru)",
  "usda": "Cereals, oats, regular and quick, not fortified, dry",
  "fdcId": 173904,
  "per100": {
   "kcal": 379.0,
   "protein": 13.15,
   "carb": 67.7,
   "fat": 6.52,
   "fiber": 10.1,
   "water": 10.84,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 138.0,
   "zn": 3.64,
   "fe": 4.25,
   "ca": 52.0,
   "k": 362.0
  },
  "portion": {
   "label": "yarım stəkan",
   "g": 40
  }
 },
 {
  "id": "ag-corek",
  "az": "Ağ çörək",
  "usda": "Bread, white, commercially prepared (includes soft bread crumbs)",
  "fdcId": 174924,
  "per100": {
   "kcal": 266.0,
   "protein": 8.85,
   "carb": 49.42,
   "fat": 3.33,
   "fiber": 2.7,
   "water": 36.42,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 23.0,
   "zn": 0.74,
   "fe": 3.61,
   "ca": 144.0,
   "k": 126.0
  },
  "portion": {
   "label": "1 dilim",
   "g": 30
  }
 },
 {
  "id": "tam-corek",
  "az": "Tam taxıl çörəyi",
  "usda": "Bread, whole-wheat, commercially prepared",
  "fdcId": 172688,
  "per100": {
   "kcal": 252.0,
   "protein": 12.45,
   "carb": 42.71,
   "fat": 3.5,
   "fiber": 6.0,
   "water": 39.01,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 75.0,
   "zn": 1.77,
   "fe": 2.47,
   "ca": 161.0,
   "k": 254.0
  },
  "portion": {
   "label": "1 dilim",
   "g": 30
  }
 },
 {
  "id": "makaron",
  "az": "Makaron (bişmiş)",
  "usda": "Pasta, cooked, enriched, without added salt",
  "fdcId": 169737,
  "per100": {
   "kcal": 158.0,
   "protein": 5.8,
   "carb": 30.86,
   "fat": 0.93,
   "fiber": 1.8,
   "water": 62.13,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 18.0,
   "zn": 0.51,
   "fe": 1.28,
   "ca": 7.0,
   "k": 44.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 140
  }
 },
 {
  "id": "kartof",
  "az": "Kartof (qaynadılmış)",
  "usda": "Potatoes, boiled, cooked without skin, flesh, without salt",
  "fdcId": 170440,
  "per100": {
   "kcal": 86.0,
   "protein": 1.71,
   "carb": 20.01,
   "fat": 0.1,
   "fiber": 1.8,
   "water": 77.46,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 20.0,
   "zn": 0.27,
   "fe": 0.31,
   "ca": 8.0,
   "k": 328.0
  },
  "portion": {
   "label": "1 orta ədəd",
   "g": 150
  }
 },
 {
  "id": "merci",
  "az": "Mərci (bişmiş)",
  "usda": "Lentils, mature seeds, cooked, boiled, without salt",
  "fdcId": 172421,
  "per100": {
   "kcal": 116.0,
   "protein": 9.02,
   "carb": 20.13,
   "fat": 0.38,
   "fiber": 7.9,
   "water": 69.64,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 36.0,
   "zn": 1.27,
   "fe": 3.33,
   "ca": 19.0,
   "k": 369.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 200
  }
 },
 {
  "id": "noxud",
  "az": "Noxud (bişmiş)",
  "usda": "Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt",
  "fdcId": 173757,
  "per100": {
   "kcal": 164.0,
   "protein": 8.86,
   "carb": 27.42,
   "fat": 2.59,
   "fiber": 7.6,
   "water": 60.21,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 48.0,
   "zn": 1.53,
   "fe": 2.89,
   "ca": 49.0,
   "k": 291.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 160
  }
 },
 {
  "id": "lobya",
  "az": "Qırmızı lobya (bişmiş)",
  "usda": "Beans, kidney, all types, mature seeds, cooked, boiled, without salt",
  "fdcId": 173740,
  "per100": {
   "kcal": 127.0,
   "protein": 8.67,
   "carb": 22.8,
   "fat": 0.5,
   "fiber": 6.4,
   "water": 66.94,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 42.0,
   "zn": 1.0,
   "fe": 2.22,
   "ca": 35.0,
   "k": 405.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 180
  }
 },
 {
  "id": "pomidor",
  "az": "Pomidor",
  "usda": "Tomatoes, red, ripe, raw, year round average",
  "fdcId": 170457,
  "per100": {
   "kcal": 18.0,
   "protein": 0.88,
   "carb": 3.89,
   "fat": 0.2,
   "fiber": 1.2,
   "water": 94.52,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 11.0,
   "zn": 0.17,
   "fe": 0.27,
   "ca": 10.0,
   "k": 237.0
  },
  "portion": {
   "label": "1 orta ədəd",
   "g": 120
  }
 },
 {
  "id": "xiyar",
  "az": "Xiyar",
  "usda": "Cucumber, with peel, raw",
  "fdcId": 168409,
  "per100": {
   "kcal": 15.0,
   "protein": 0.65,
   "carb": 3.63,
   "fat": 0.11,
   "fiber": 0.5,
   "water": 95.23,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 13.0,
   "zn": 0.2,
   "fe": 0.28,
   "ca": 16.0,
   "k": 147.0
  },
  "portion": {
   "label": "1 orta ədəd",
   "g": 150
  }
 },
 {
  "id": "kahi",
  "az": "Kahı",
  "usda": "Lettuce, green leaf, raw",
  "fdcId": 169249,
  "per100": {
   "kcal": 15.0,
   "protein": 1.36,
   "carb": 2.87,
   "fat": 0.15,
   "fiber": 1.3,
   "water": 94.98,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 13.0,
   "zn": 0.18,
   "fe": 0.86,
   "ca": 36.0,
   "k": 194.0
  },
  "portion": {
   "label": "1 ovuc",
   "g": 40
  }
 },
 {
  "id": "ispanaq",
  "az": "İspanaq",
  "usda": "Spinach, raw",
  "fdcId": 168462,
  "per100": {
   "kcal": 23.0,
   "protein": 2.86,
   "carb": 3.63,
   "fat": 0.39,
   "fiber": 2.2,
   "water": 91.4,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 79.0,
   "zn": 0.53,
   "fe": 2.71,
   "ca": 99.0,
   "k": 558.0
  },
  "portion": {
   "label": "1 ovuc",
   "g": 30
  }
 },
 {
  "id": "kelem",
  "az": "Kələm",
  "usda": "Cabbage, raw",
  "fdcId": 169975,
  "per100": {
   "kcal": 25.0,
   "protein": 1.28,
   "carb": 5.8,
   "fat": 0.1,
   "fiber": 2.5,
   "water": 92.18,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 12.0,
   "zn": 0.18,
   "fe": 0.47,
   "ca": 40.0,
   "k": 170.0
  },
  "portion": {
   "label": "1 stəkan doğranmış",
   "g": 90
  }
 },
 {
  "id": "yerkoku",
  "az": "Yerkökü",
  "usda": "Carrots, raw",
  "fdcId": 170393,
  "per100": {
   "kcal": 41.0,
   "protein": 0.93,
   "carb": 9.58,
   "fat": 0.24,
   "fiber": 2.8,
   "water": 88.29,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 12.0,
   "zn": 0.24,
   "fe": 0.3,
   "ca": 33.0,
   "k": 320.0
  },
  "portion": {
   "label": "1 orta ədəd",
   "g": 60
  }
 },
 {
  "id": "bibar",
  "az": "Qırmızı bolqar bibəri",
  "usda": "Peppers, sweet, red, raw",
  "fdcId": 170108,
  "per100": {
   "kcal": 26.0,
   "protein": 0.99,
   "carb": 6.03,
   "fat": 0.3,
   "fiber": 2.1,
   "water": 92.21,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 12.0,
   "zn": 0.25,
   "fe": 0.43,
   "ca": 7.0,
   "k": 211.0
  },
  "portion": {
   "label": "1 ədəd",
   "g": 120
  }
 },
 {
  "id": "brokoli",
  "az": "Brokoli",
  "usda": "Broccoli, raw",
  "fdcId": 170379,
  "per100": {
   "kcal": 34.0,
   "protein": 2.82,
   "carb": 6.64,
   "fat": 0.37,
   "fiber": 2.6,
   "water": 89.3,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 21.0,
   "zn": 0.41,
   "fe": 0.73,
   "ca": 47.0,
   "k": 316.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 90
  }
 },
 {
  "id": "gobelek",
  "az": "Göbələk (ağ)",
  "usda": "Mushrooms, white, raw",
  "fdcId": 169251,
  "per100": {
   "kcal": 22.0,
   "protein": 3.09,
   "carb": 3.26,
   "fat": 0.34,
   "fiber": 1.0,
   "water": 92.45,
   "vitD": 0.2,
   "b12": 0.04,
   "mg": 9.0,
   "zn": 0.52,
   "fe": 0.5,
   "ca": 3.0,
   "k": 318.0
  },
  "portion": {
   "label": "1 stəkan",
   "g": 70
  }
 },
 {
  "id": "sogan",
  "az": "Soğan",
  "usda": "Onions, raw",
  "fdcId": 170000,
  "per100": {
   "kcal": 40.0,
   "protein": 1.1,
   "carb": 9.34,
   "fat": 0.1,
   "fiber": 1.7,
   "water": 89.11,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 10.0,
   "zn": 0.17,
   "fe": 0.21,
   "ca": 23.0,
   "k": 146.0
  },
  "portion": {
   "label": "1 orta ədəd",
   "g": 110
  }
 },
 {
  "id": "alma",
  "az": "Alma",
  "usda": "Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)",
  "fdcId": 171688,
  "per100": {
   "kcal": 52.0,
   "protein": 0.26,
   "carb": 13.81,
   "fat": 0.17,
   "fiber": 2.4,
   "water": 85.56,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 5.0,
   "zn": 0.04,
   "fe": 0.12,
   "ca": 6.0,
   "k": 107.0
  },
  "portion": {
   "label": "1 orta ədəd",
   "g": 180
  }
 },
 {
  "id": "banan",
  "az": "Banan",
  "usda": "Bananas, raw",
  "fdcId": 173944,
  "per100": {
   "kcal": 89.0,
   "protein": 1.09,
   "carb": 22.84,
   "fat": 0.33,
   "fiber": 2.6,
   "water": 74.91,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 27.0,
   "zn": 0.15,
   "fe": 0.26,
   "ca": 5.0,
   "k": 358.0
  },
  "portion": {
   "label": "1 orta ədəd",
   "g": 120
  }
 },
 {
  "id": "portagal",
  "az": "Portağal",
  "usda": "Oranges, raw, all commercial varieties",
  "fdcId": 169097,
  "per100": {
   "kcal": 47.0,
   "protein": 0.94,
   "carb": 11.75,
   "fat": 0.12,
   "fiber": 2.4,
   "water": 86.75,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 10.0,
   "zn": 0.07,
   "fe": 0.1,
   "ca": 40.0,
   "k": 181.0
  },
  "portion": {
   "label": "1 orta ədəd",
   "g": 140
  }
 },
 {
  "id": "nar",
  "az": "Nar",
  "usda": "Pomegranates, raw",
  "fdcId": 169134,
  "per100": {
   "kcal": 83.0,
   "protein": 1.67,
   "carb": 18.7,
   "fat": 1.17,
   "fiber": 4.0,
   "water": 77.93,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 12.0,
   "zn": 0.35,
   "fe": 0.3,
   "ca": 10.0,
   "k": 236.0
  },
  "portion": {
   "label": "yarım ədəd",
   "g": 140
  }
 },
 {
  "id": "qarpiz",
  "az": "Qarpız",
  "usda": "Watermelon, raw",
  "fdcId": 167765,
  "per100": {
   "kcal": 30.0,
   "protein": 0.61,
   "carb": 7.55,
   "fat": 0.15,
   "fiber": 0.4,
   "water": 91.45,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 10.0,
   "zn": 0.1,
   "fe": 0.24,
   "ca": 7.0,
   "k": 112.0
  },
  "portion": {
   "label": "1 dilim",
   "g": 280
  }
 },
 {
  "id": "xurma",
  "az": "Xurma (medjool)",
  "usda": "Dates, medjool",
  "fdcId": 168191,
  "per100": {
   "kcal": 277.0,
   "protein": 1.81,
   "carb": 74.97,
   "fat": 0.15,
   "fiber": 6.7,
   "water": 21.32,
   "vitD": 0.0,
   "b12": null,
   "mg": 54.0,
   "zn": 0.44,
   "fe": 0.9,
   "ca": 64.0,
   "k": 696.0
  },
  "portion": {
   "label": "1 ədəd",
   "g": 24
  }
 },
 {
  "id": "qaysi-qurusu",
  "az": "Qaysı qurusu",
  "usda": "Apricots, dried, sulfured, uncooked",
  "fdcId": 173941,
  "per100": {
   "kcal": 241.0,
   "protein": 3.39,
   "carb": 62.64,
   "fat": 0.51,
   "fiber": 7.3,
   "water": 30.89,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 32.0,
   "zn": 0.39,
   "fe": 2.66,
   "ca": 55.0,
   "k": 1162.0
  },
  "portion": {
   "label": "5 ədəd",
   "g": 35
  }
 },
 {
  "id": "qoz",
  "az": "Qoz",
  "usda": "Nuts, walnuts, english",
  "fdcId": 170187,
  "per100": {
   "kcal": 654.0,
   "protein": 15.23,
   "carb": 13.71,
   "fat": 65.21,
   "fiber": 6.7,
   "water": 4.07,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 158.0,
   "zn": 3.09,
   "fe": 2.91,
   "ca": 98.0,
   "k": 441.0
  },
  "portion": {
   "label": "1 ovuc",
   "g": 30
  }
 },
 {
  "id": "badam",
  "az": "Badam",
  "usda": "Nuts, almonds",
  "fdcId": 170567,
  "per100": {
   "kcal": 579.0,
   "protein": 21.15,
   "carb": 21.55,
   "fat": 49.93,
   "fiber": 12.5,
   "water": 4.41,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 270.0,
   "zn": 3.12,
   "fe": 3.71,
   "ca": 269.0,
   "k": 733.0
  },
  "portion": {
   "label": "1 ovuc",
   "g": 30
  }
 },
 {
  "id": "findiq",
  "az": "Fındıq",
  "usda": "Nuts, hazelnuts or filberts",
  "fdcId": 170581,
  "per100": {
   "kcal": 628.0,
   "protein": 14.95,
   "carb": 16.7,
   "fat": 60.75,
   "fiber": 9.7,
   "water": 5.31,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 163.0,
   "zn": 2.45,
   "fe": 4.7,
   "ca": 114.0,
   "k": 680.0
  },
  "portion": {
   "label": "1 ovuc",
   "g": 30
  }
 },
 {
  "id": "gunebaxan",
  "az": "Günəbaxan tumu (təmiz)",
  "usda": "Seeds, sunflower seed kernels, dried",
  "fdcId": 170562,
  "per100": {
   "kcal": 584.0,
   "protein": 20.78,
   "carb": 20.0,
   "fat": 51.46,
   "fiber": 8.6,
   "water": 4.73,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 325.0,
   "zn": 5.0,
   "fe": 5.25,
   "ca": 78.0,
   "k": 645.0
  },
  "portion": {
   "label": "1 ovuc",
   "g": 30
  }
 },
 {
  "id": "zeytun-yagi",
  "az": "Zeytun yağı",
  "usda": "Oil, olive, salad or cooking",
  "fdcId": 171413,
  "per100": {
   "kcal": 884.0,
   "protein": 0.0,
   "carb": 0.0,
   "fat": 100.0,
   "fiber": 0.0,
   "water": 0.0,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 0.0,
   "zn": 0.0,
   "fe": 0.56,
   "ca": 1.0,
   "k": 1.0
  },
  "portion": {
   "label": "1 xörək qaşığı",
   "g": 14
  }
 },
 {
  "id": "kere-yagi",
  "az": "Kərə yağı",
  "usda": "Butter, without salt",
  "fdcId": 173430,
  "per100": {
   "kcal": 717.0,
   "protein": 0.85,
   "carb": 0.06,
   "fat": 81.11,
   "fiber": 0.0,
   "water": 16.17,
   "vitD": 0.0,
   "b12": 0.17,
   "mg": 2.0,
   "zn": 0.09,
   "fe": 0.02,
   "ca": 24.0,
   "k": 24.0
  },
  "portion": {
   "label": "1 çay qaşığı",
   "g": 5
  }
 },
 {
  "id": "bal",
  "az": "Bal",
  "usda": "Honey",
  "fdcId": 169640,
  "per100": {
   "kcal": 304.0,
   "protein": 0.3,
   "carb": 82.4,
   "fat": 0.0,
   "fiber": 0.2,
   "water": 17.1,
   "vitD": 0.0,
   "b12": 0.0,
   "mg": 2.0,
   "zn": 0.22,
   "fe": 0.42,
   "ca": 6.0,
   "k": 52.0
  },
  "portion": {
   "label": "1 xörək qaşığı",
   "g": 21
  }
 }
];
