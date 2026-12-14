"""USDA FoodData Central (SR Legacy, ictimai domen) CSV-dən data/foods.js yaradır.

Istifade:
    python -I tools/build_foods.py <FoodData_Central_sr_legacy_food_csv_2018-04 qovlugu> data/foods.js

USDA-da olmayan deyer null qalir (0 deyil).
"""
import csv
import json
import sys
from pathlib import Path

# nutrient_id (FDC) -> acar
NUTRIENTS = {
    1008: "kcal", 1003: "protein", 1005: "carb", 1004: "fat",
    1079: "fiber", 1051: "water", 1114: "vitD", 1178: "b12",
    1090: "mg", 1095: "zn", 1089: "fe", 1087: "ca", 1092: "k",
}

# (id, az ad, fdcId, ev olchusu etiketi, qram)
FOODS = [
    ("yumurta", "Yumurta", 171287, "1 ədəd", 50),
    ("toyuq-dos", "Toyuq döşü (bişmiş)", 171477, "1 ovuc boyda tikə", 120),
    ("mal-qiyme", "Mal əti qiyməsi, 90% yağsız (bişmiş)", 174031, "1 kotlet", 100),
    ("qoyun-eti", "Qoyun əti, yağsız (bişmiş)", 172487, "1 porsiya", 100),
    ("qizilbaliq", "Qızılbalıq (bişmiş)", 175168, "1 tikə", 120),
    ("alabaliq", "Alabalıq (bişmiş)", 173718, "1 balıq", 140),
    ("tuna", "Tuna konservi (suda)", 173709, "1 banka", 120),
    ("sardina", "Sardina konservi (yağda)", 175139, "1 banka", 90),
    ("mal-ciyeri", "Mal ciyəri (qızardılmış)", 168627, "1 porsiya", 80),
    ("qatiq", "Qatıq (tam yağlı)", 171284, "1 stəkan", 200),
    ("kefir", "Kefir (az yağlı)", 170904, "1 stəkan", 240),
    ("sud", "Süd 3,2%", 171265, "1 stəkan", 240),
    ("ag-pendir", "Ağ pendir (feta)", 173420, "1 dilim", 30),
    ("mozzarella", "Mozzarella", 170845, "1 dilim", 30),
    ("kesmik", "Kəsmik 2%", 172182, "yarım stəkan", 110),
    ("duyu", "Düyü (bişmiş)", 168878, "1 stəkan", 160),
    ("qarabasaq", "Qarabaşaq (bişmiş)", 170686, "1 stəkan", 170),
    ("bulqur", "Bulqur (bişmiş)", 170287, "1 stəkan", 180),
    ("yulaf", "Yulaf (quru)", 173904, "yarım stəkan", 40),
    ("ag-corek", "Ağ çörək", 174924, "1 dilim", 30),
    ("tam-corek", "Tam taxıl çörəyi", 172688, "1 dilim", 30),
    ("makaron", "Makaron (bişmiş)", 169737, "1 stəkan", 140),
    ("kartof", "Kartof (qaynadılmış)", 170440, "1 orta ədəd", 150),
    ("merci", "Mərci (bişmiş)", 172421, "1 stəkan", 200),
    ("noxud", "Noxud (bişmiş)", 173757, "1 stəkan", 160),
    ("lobya", "Qırmızı lobya (bişmiş)", 173740, "1 stəkan", 180),
    ("pomidor", "Pomidor", 170457, "1 orta ədəd", 120),
    ("xiyar", "Xiyar", 168409, "1 orta ədəd", 150),
    ("kahi", "Kahı", 169249, "1 ovuc", 40),
    ("ispanaq", "İspanaq", 168462, "1 ovuc", 30),
    ("kelem", "Kələm", 169975, "1 stəkan doğranmış", 90),
    ("yerkoku", "Yerkökü", 170393, "1 orta ədəd", 60),
    ("bibar", "Qırmızı bolqar bibəri", 170108, "1 ədəd", 120),
    ("brokoli", "Brokoli", 170379, "1 stəkan", 90),
    ("gobelek", "Göbələk (ağ)", 169251, "1 stəkan", 70),
    ("sogan", "Soğan", 170000, "1 orta ədəd", 110),
    ("alma", "Alma", 171688, "1 orta ədəd", 180),
    ("banan", "Banan", 173944, "1 orta ədəd", 120),
    ("portagal", "Portağal", 169097, "1 orta ədəd", 140),
    ("nar", "Nar", 169134, "yarım ədəd", 140),
    ("qarpiz", "Qarpız", 167765, "1 dilim", 280),
    ("xurma", "Xurma (medjool)", 168191, "1 ədəd", 24),
    ("qaysi-qurusu", "Qaysı qurusu", 173941, "5 ədəd", 35),
    ("qoz", "Qoz", 170187, "1 ovuc", 30),
    ("badam", "Badam", 170567, "1 ovuc", 30),
    ("findiq", "Fındıq", 170581, "1 ovuc", 30),
    ("gunebaxan", "Günəbaxan tumu (təmiz)", 170562, "1 ovuc", 30),
    ("zeytun-yagi", "Zeytun yağı", 171413, "1 xörək qaşığı", 14),
    ("kere-yagi", "Kərə yağı", 173430, "1 çay qaşığı", 5),
    ("bal", "Bal", 169640, "1 xörək qaşığı", 21),
]


def main(src: str, out: str) -> None:
    src_dir = Path(src)
    ids = {f[2] for f in FOODS}
    descr = {}
    with open(src_dir / "food.csv", newline="", encoding="utf-8") as fh:
        for row in csv.DictReader(fh):
            fid = int(row["fdc_id"])
            if fid in ids:
                descr[fid] = row["description"]
    values: dict[int, dict[str, float]] = {i: {} for i in ids}
    with open(src_dir / "food_nutrient.csv", newline="", encoding="utf-8") as fh:
        for row in csv.DictReader(fh):
            fid = int(row["fdc_id"])
            if fid not in ids:
                continue
            nid = int(row["nutrient_id"])
            if nid in NUTRIENTS and row["amount"] != "":
                values[fid][NUTRIENTS[nid]] = round(float(row["amount"]), 3)
    missing = ids - descr.keys()
    if missing:
        sys.exit(f"USDA-da tapilmadi: {sorted(missing)}")
    foods = []
    for fid_key, az, fid, label, grams in FOODS:
        per100 = {k: values[fid].get(k) for k in NUTRIENTS.values()}
        foods.append({
            "id": fid_key, "az": az, "usda": descr[fid], "fdcId": fid,
            "per100": per100, "portion": {"label": label, "g": grams},
        })
    body = json.dumps(foods, ensure_ascii=False, indent=1)
    Path(out).write_text(
        "// Avtomatik yaradilib: tools/build_foods.py. Elle deyishme.\n"
        "// Menbe: USDA FoodData Central, SR Legacy (2018-04), ictimai domen.\n"
        "// Deyerler 100 q ucundur. null = USDA-da olculmeyib (0 demek deyil).\n"
        f"export const FOODS = {body};\n",
        encoding="utf-8",
    )
    print(f"{len(foods)} qida yazildi -> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
