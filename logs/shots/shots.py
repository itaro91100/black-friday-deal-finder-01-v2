"""Take the four screenshots of Friday Beacon with headless Chromium, then
convert them to JPEG (<=256 KiB each) in screenshots/. Views:
1 cover = desktop list sorted by biggest % off
2 tvs   = desktop list filtered to TVs (filters visibly working)
3 deal  = desktop deal detail with the cross-store table
4 phone = phone-size list view (390 x 844)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent.parent
CHROME = Path.home() / ".cache/ms-playwright/chromium-1255/chrome-linux64/chrome"
RAW = HERE / "logs" / "shots"
OUT = HERE / "screenshots"
RAW.mkdir(parents=True, exist_ok=True)
OUT.mkdir(parents=True, exist_ok=True)

VIEWS = [
    ("01-cover", "http://localhost:8080/", 1280, 900),
    ("02-tvs", "http://localhost:8080/#/?category=TVs", 1280, 900),
    ("03-deal", "http://localhost:8080/#/deal/airpods-pro-3-amazon", 1280, 1000),
    ("04-phone", "http://localhost:8080/", 390, 844),
]

for name, url, w, h in VIEWS:
    png = RAW / f"{name}.png"
    cmd = [str(CHROME), "--headless=new", "--no-sandbox", "--disable-gpu",
           f"--window-size={w},{h}", "--hide-scrollbars",
           "--virtual-time-budget=6000", f"--screenshot={png}", url]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    print(name, "chrome exit", r.returncode, png.exists())
    if r.returncode != 0:
        print(r.stderr[-500:], file=sys.stderr)

from PIL import Image
for name, _url, _w, _h in VIEWS:
    png = RAW / f"{name}.png"
    jpg = OUT / f"{name}.jpg"
    img = Image.open(png).convert("RGB")
    for q in (85, 75, 65, 55):
        img.save(jpg, "JPEG", quality=q, optimize=True)
        if jpg.stat().st_size <= 262144:
            break
    print(name, img.size, jpg.stat().st_size, "bytes")
