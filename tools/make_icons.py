"""Tətbiq ikonları (orijinal): tünd fon, vurğu rəngli qantel. Istifade: python -I tools/make_icons.py"""
from pathlib import Path

from PIL import Image, ImageDraw

BG = (21, 23, 26)
ACCENT = (198, 244, 50)
OUT = Path(__file__).resolve().parent.parent / "icons"


def icon(size: int) -> Image.Image:
    scale = 4
    s = size * scale
    img = Image.new("RGB", (s, s), BG)
    d = ImageDraw.Draw(img)
    u = s / 100  # 100 vahidlik şəbəkə, maskable üçün mərkəzdə 60% sahə
    d.rounded_rectangle([30 * u, 47 * u, 70 * u, 53 * u], radius=2 * u, fill=ACCENT)
    for x in (22, 70):
        d.rounded_rectangle([x * u, 33 * u, (x + 8) * u, 67 * u], radius=2.5 * u, fill=ACCENT)
    for x in (16, 78):
        d.rounded_rectangle([x * u, 39 * u, (x + 6) * u, 61 * u], radius=2 * u, fill=ACCENT)
    return img.resize((size, size), Image.LANCZOS)


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for size in (180, 192, 512):
        icon(size).save(OUT / f"icon-{size}.png", optimize=True)
    print("ikonlar yazildi:", OUT)


if __name__ == "__main__":
    main()
