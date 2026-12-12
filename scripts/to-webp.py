"""public/ altındakı JPG-lərin yanında eyni adlı .webp yaradır (yalnız olmayan və ya köhnə olanlar).

İstifadə: python3 scripts/to-webp.py
Saytda <img> WebP-ni göstərir (src/utils/img.js), JPG-lər OG/schema şəkilləri üçün qalır.
Yeni şəkil əlavə edəndə bu skripti işə sal və .webp faylını da commit et.
"""
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "public"
# (naxış, ən böyük tərəf px): partner loqoları saytda ən çox 112px görünür, 2x ekran üçün 240px kifayətdir
TARGETS = [("is-numuneleri/*.jpg", 1600), ("partners/*.jpg", 240), ("blog_img_*.jpg", 1600), ("smm-package-650.jpg", 1600)]

total_before = total_after = 0
for pattern, max_side in TARGETS:
    for jpg in sorted(ROOT.glob(pattern)):
        webp = jpg.with_suffix(".webp")
        if webp.exists() and webp.stat().st_mtime >= jpg.stat().st_mtime and "--force" not in sys.argv:
            continue
        with Image.open(jpg) as im:
            im = im.convert("RGB")
            if max(im.size) > max_side:
                im.thumbnail((max_side, max_side), Image.LANCZOS)
            im.save(webp, "WEBP", quality=75, method=6)
        b, a = jpg.stat().st_size, webp.stat().st_size
        total_before += b
        total_after += a
        print(f"{jpg.relative_to(ROOT)}: {b // 1024} KB -> {a // 1024} KB")

if total_before:
    print(f"Cəmi: {total_before // 1024} KB -> {total_after // 1024} KB")
