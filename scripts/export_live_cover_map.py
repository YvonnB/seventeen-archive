#!/usr/bin/env python3
"""Create a Muse-readable map for the concert / CARAT LAND cover folders.

Inputs (local-only originals):
  assets/pledis-originals/concert/
  assets/pledis-originals/carat land/

Outputs:
  LIVE_COVER_MAP.md
  data/live_cover_map.csv
  live-cover-previews/concert-contact.jpg
  live-cover-previews/caratland-contact.jpg

Run:
  py scripts/export_live_cover_map.py
"""

from __future__ import annotations

import csv
import os
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
CONCERT_DIR = ROOT / "assets" / "pledis-originals" / "concert"
CARATLAND_DIR = ROOT / "assets" / "pledis-originals" / "carat land"
PREVIEW_DIR = ROOT / "live-cover-previews"
DATA_DIR = ROOT / "data"


# ---------------------------------------------------------------------------
# Curated metadata. Keep files in chronological order.
# `date` is ISO when a single day is known; otherwise the year is in `year`.
# `confidence` records whether the event was read from the poster, a venue
# listing, or inferred from the filename/year.
# ---------------------------------------------------------------------------
CONCERT = [
    {
        "file": "DIAMOND EDGE.jpg",
        "id": "concert-2017-diamond-edge-manila",
        "event": "2017 SEVENTEEN 1st World Tour 'DIAMOND EDGE' in Manila",
        "short": "DIAMOND EDGE · Manila",
        "series": "DIAMOND EDGE",
        "date": "2017-10-06",
        "year": 2017,
        "venue": "Mall of Asia Arena",
        "city": "Manila",
        "country": "Philippines",
        "kind": "Tour poster",
        "suggested": "2017-DIAMOND-EDGE-Manila.jpg",
        "confidence": "poster text",
        "note": "Poster reads MALL OF ASIA ARENA / 2017.10.06 FRI 8PM / IN MANILA.",
    },
    {
        "file": "ODE TO YOU.jpg",
        "id": "concert-2019-ode-to-you",
        "event": "2019 SEVENTEEN World Tour 'ODE TO YOU'",
        "short": "ODE TO YOU · tour key visual",
        "series": "ODE TO YOU",
        "date": "",
        "year": 2019,
        "venue": "KSPO Dome (Seoul opener)",
        "city": "",
        "country": "South Korea",
        "kind": "Tour key visual",
        "suggested": "2019-ODE-TO-YOU.jpg",
        "confidence": "poster artwork + tour record",
        "note": "The poster is the tour key visual rather than a city-date poster. The tour opened at KSPO Dome, Seoul on 2019-08-30.",
    },
    {
        "file": "image.webp",
        "id": "concert-2022-be-the-sun-seoul",
        "event": "2022 SEVENTEEN World Tour [BE THE SUN] in Seoul",
        "short": "BE THE SUN · Seoul",
        "series": "BE THE SUN",
        "date": "2022-06-25",
        "year": 2022,
        "venue": "Gocheok Sky Dome",
        "city": "Seoul",
        "country": "South Korea",
        "kind": "Tour poster",
        "suggested": "2022-BE-THE-SUN-Seoul.webp",
        "confidence": "poster text",
        "note": "Generic filename. Bottom text reads 06.25 SAT / 06.26 SUN and GOCHEOK SKY DOME.",
    },
    {
        "file": "BETHESUN1.jpg",
        "id": "concert-2022-be-the-sun-houston",
        "event": "2022 SEVENTEEN World Tour [BE THE SUN] in Houston",
        "short": "BE THE SUN · Houston",
        "series": "BE THE SUN",
        "date": "2022-08-20",
        "year": 2022,
        "venue": "Toyota Center",
        "city": "Houston",
        "country": "United States",
        "kind": "Tour poster",
        "suggested": "2022-BE-THE-SUN-Houston.jpg",
        "confidence": "poster text + venue listing",
        "note": "Numbered filename. Poster reads BE THE SUN / Houston; Toyota Center lists the date as 2022-08-20.",
    },
    {
        "file": "bethesun.jpg",
        "id": "concert-2022-be-the-sun-stage-still",
        "event": "BE THE SUN tour — live stage still",
        "short": "BE THE SUN · stage still",
        "series": "BE THE SUN",
        "date": "",
        "year": 2022,
        "venue": "BE THE SUN tour",
        "city": "",
        "country": "",
        "kind": "Live stage still",
        "suggested": "2022-BE-THE-SUN-stage.jpg",
        "confidence": "visual only",
        "note": "Not a cover/poster. Wide live shot used as a banner image; location and exact date are not visible.",
    },
    {
        "file": "FOLLOW.jpg",
        "id": "concert-2024-follow-macau",
        "event": "2024 SEVENTEEN Tour 'FOLLOW' to Macau",
        "short": "FOLLOW · Macau",
        "series": "FOLLOW",
        "date": "2024-01-20",
        "year": 2024,
        "venue": "Olympic Sports Center Stadium",
        "city": "Macau",
        "country": "Macau SAR",
        "kind": "Tour poster",
        "suggested": "2024-FOLLOW-Macau.jpg",
        "confidence": "poster text",
        "note": "Square crop. Poster reads 2024.01.20 SAT 6PM / 2024.01.21 SUN 6PM, Olympic Sports Center Stadium.",
    },
    {
        "file": "FOLLOW AGAIN.jpg",
        "id": "concert-2024-follow-again-incheon",
        "event": "2024 SEVENTEEN Tour 'FOLLOW' Again to Incheon",
        "short": "FOLLOW AGAIN · Incheon",
        "series": "FOLLOW AGAIN",
        "date": "2024-03-30",
        "year": 2024,
        "venue": "Incheon Asiad Main Stadium",
        "city": "Incheon",
        "country": "South Korea",
        "kind": "Tour poster / online live streaming",
        "suggested": "2024-FOLLOW-AGAIN-Incheon.jpg",
        "confidence": "poster text + ticket listing",
        "note": "Filename omits the city; this is the Incheon encore, 2024-03-30/31, not a Japanese date.",
    },
    {
        "file": "NEW.jpg",
        "id": "concert-2025-new-incheon",
        "event": "2025 SEVENTEEN World Tour [NEW] in Incheon",
        "short": "NEW · Incheon",
        "series": "NEW",
        "date": "2025-09-13",
        "year": 2025,
        "venue": "Incheon Asiad Main Stadium",
        "city": "Incheon",
        "country": "South Korea",
        "kind": "Tour poster",
        "suggested": "2025-NEW-Incheon.jpg",
        "confidence": "poster text",
        "note": "Poster reads 2025.09.13 SAT / 2025.09.14 SUN, Incheon Asiad Main Stadium + online live streaming.",
    },
    {
        "file": "NEW_ENCORE.gif",
        "id": "concert-2026-new-encore-incheon",
        "event": "2026 SEVENTEEN World Tour [NEW_] Encore",
        "short": "NEW_ ENCORE · Incheon",
        "series": "NEW",
        "date": "2026-04-04",
        "year": 2026,
        "venue": "Incheon Asiad Main Stadium",
        "city": "Incheon",
        "country": "South Korea",
        "kind": "Encore poster",
        "suggested": "2026-NEW-ENCORE-Incheon.gif",
        "confidence": "poster text",
        "note": "GIF extension but single-frame in the current file. Poster reads 2026.04.04 SAT / 2026.04.05 SUN, 6:30PM KST.",
    },
]

CARATLAND = [
    {
        "file": "2017.jpg",
        "id": "caratland-2017-1st",
        "edition": "1st",
        "event": "SEVENTEEN in CARAT LAND 2017",
        "year": 2017,
        "kind": "Fan meeting poster",
        "suggested": "2017-CARATLAND-1st.jpg",
        "primary": "yes",
        "note": "Vintage frame / dining-room key visual.",
    },
    {
        "file": "2018.webp",
        "id": "caratland-2018-2nd",
        "edition": "2nd",
        "event": "SEVENTEEN in CARAT LAND 2018",
        "year": 2018,
        "kind": "Fan meeting key visual",
        "suggested": "2018-CARATLAND-2nd.webp",
        "primary": "yes",
        "note": "Wide white line-art background with the 13 in maroon suits.",
    },
    {
        "file": "2019.jpg",
        "id": "caratland-2019-3rd",
        "edition": "3rd",
        "event": "SEVENTEEN in CARAT LAND 2019",
        "year": 2019,
        "kind": "Fan meeting poster",
        "suggested": "2019-CARATLAND-3rd.jpg",
        "primary": "yes",
        "note": "Bright illustration with member photos and a summer-room set.",
    },
    {
        "file": "2020.webp",
        "id": "caratland-2020-4th-wide",
        "edition": "4th",
        "event": "SEVENTEEN in CARAT LAND 2020",
        "year": 2020,
        "kind": "Fan meeting key visual (wide)",
        "suggested": "2020-CARATLAND-4th-wide.webp",
        "primary": "yes",
        "note": "Wide full composition with the purple frame; preferred over the square 2020.jpg.",
    },
    {
        "file": "2020.jpg",
        "id": "caratland-2020-4th-square",
        "edition": "4th",
        "event": "SEVENTEEN in CARAT LAND 2020",
        "year": 2020,
        "kind": "Fan meeting key visual (square)",
        "suggested": "2020-CARATLAND-4th-square.jpg",
        "primary": "no",
        "note": "Square crop of the same 2020 artwork; use for grid thumbnails only.",
    },
    {
        "file": "2021.jpg",
        "id": "caratland-2021-5th",
        "edition": "5th",
        "event": "SEVENTEEN in CARAT LAND 2021",
        "year": 2021,
        "kind": "Fan meeting key visual",
        "suggested": "2021-CARATLAND-5th.jpg",
        "primary": "yes",
        "note": "Wide '2021 MEMORY BOOK' composition; current file is 597×335.",
    },
    {
        "file": "2022.gif",
        "id": "caratland-2022-6th",
        "edition": "6th",
        "event": "SEVENTEEN in CARAT LAND 2022",
        "year": 2022,
        "kind": "Fan meeting poster",
        "suggested": "2022-CARATLAND-6th.gif",
        "primary": "yes",
        "note": "GIF extension but single-frame in the current file; poster includes the 2022 dates.",
    },
    {
        "file": "2023.webp",
        "id": "caratland-2023-7th",
        "edition": "7th",
        "event": "SEVENTEEN in CARAT LAND 2023",
        "year": 2023,
        "kind": "Fan meeting poster",
        "suggested": "2023-CARATLAND-7th.webp",
        "primary": "yes",
        "note": "High-resolution 1414×1999 poster; illustrated rooftop / cloud composition.",
    },
    {
        "file": "2024.jpg",
        "id": "caratland-2024-8th",
        "edition": "8th",
        "event": "SEVENTEEN in CARAT LAND 2024",
        "year": 2024,
        "kind": "Fan meeting poster",
        "suggested": "2024-CARATLAND-8th.jpg",
        "primary": "yes",
        "note": "Blue building / Paris-style illustration.",
    },
    {
        "file": "2025.jpg",
        "id": "caratland-2025-9th",
        "edition": "9th",
        "event": "SEVENTEEN in CARAT LAND 2025",
        "year": 2025,
        "kind": "Fan meeting poster",
        "suggested": "2025-CARATLAND-9th.jpg",
        "primary": "yes",
        "note": "Stadium / running-track composition.",
    },
    {
        "file": "2026.webp",
        "id": "caratland-2026-10th-wide",
        "edition": "10th",
        "event": "SEVENTEEN in CARAT LAND 2026",
        "year": 2026,
        "kind": "Fan meeting poster",
        "suggested": "2026-CARATLAND-10th.webp",
        "primary": "yes",
        "note": "High-resolution 750×1000 poster: 2026.06.20/21, Incheon Asiad Main Stadium + online live streaming, 'Play & Stay' train concept.",
    },
    {
        "file": "2026.jpg",
        "id": "caratland-2026-10th-thumb",
        "edition": "10th",
        "event": "SEVENTEEN in CARAT LAND 2026",
        "year": 2026,
        "kind": "Fan meeting poster (thumbnail)",
        "suggested": "2026-CARATLAND-10th-thumb.jpg",
        "primary": "no",
        "note": "Low-resolution 194×259 thumbnail of the same 2026 artwork; use only when a tiny preview is needed.",
    },
]


def read_meta(path: Path) -> dict:
    if not path.is_file():
        raise FileNotFoundError(path)
    im = Image.open(path)
    frames = getattr(im, "n_frames", 1)
    return {
        "format": im.format or path.suffix.lstrip(".").upper(),
        "width": im.width,
        "height": im.height,
        "frames": frames,
        "animated": "yes" if frames > 1 else "no",
        "bytes": path.stat().st_size,
    }


def size_label(meta: dict) -> str:
    return "{}×{}".format(meta["width"], meta["height"])


def bytes_label(n: int) -> str:
    return "{:.0f} KB".format(n / 1024) if n < 1024 * 1024 else "{:.2f} MB".format(n / (1024 * 1024))


def load_group(rows, folder: Path, prefix: str):
    out = []
    missing = []
    for row in rows:
        path = folder / row["file"]
        try:
            meta = read_meta(path)
        except FileNotFoundError:
            missing.append(str(path))
            continue
        item = dict(row)
        item["folder"] = prefix
        item["path"] = path
        item["meta"] = meta
        out.append(item)
    if missing:
        raise SystemExit("Missing expected files:\n" + "\n".join(missing))
    return out


def contact_sheet(items, title: str, out_path: Path, cols: int = 4):
    cell_w, cell_h = 340, 430
    header_h = 92
    rows = (len(items) + cols - 1) // cols
    width = cell_w * cols
    height = header_h + rows * cell_h
    sheet = Image.new("RGB", (width, height), "#F7F4EE")
    draw = ImageDraw.Draw(sheet)
    try:
        font_title = ImageFont.truetype("C:/Windows/Fonts/georgia.ttf", 34)
        font_name = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 17)
        font_small = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 13)
    except OSError:
        font_title = ImageFont.load_default()
        font_name = ImageFont.load_default()
        font_small = ImageFont.load_default()

    draw.text((28, 24), title, fill="#1A191D", font=font_title)
    draw.text((28, 66), "{} files · source thumbnails · see LIVE_COVER_MAP.md".format(len(items)), fill="#6E6A65", font=font_small)
    draw.line((28, header_h - 10, width - 28, header_h - 10), fill="#D8D3C9", width=1)

    for i, item in enumerate(items):
        x = (i % cols) * cell_w
        y = header_h + (i // cols) * cell_h
        im = Image.open(item["path"])
        im.seek(0)
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((cell_w - 40, 300), Image.LANCZOS)
        sheet.paste(im, (x + (cell_w - im.width) // 2, y + 10))
        draw.text((x + 16, y + 322), item["file"], fill="#1A191D", font=font_name)
        draw.text((x + 16, y + 348), item["short"] if "short" in item else item["event"], fill="#4A4642", font=font_small)
        draw.text((x + 16, y + 370), "{} · {} · {}".format(size_label(item["meta"]), item["meta"]["format"], item["kind"]), fill="#6E6A65", font=font_small)
        if item.get("primary") == "no":
            draw.text((x + 16, y + 392), "alternate crop", fill="#B07A55", font=font_small)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, "JPEG", quality=88, optimize=True)
    print("wrote", out_path.relative_to(ROOT), sheet.size)


def md_table(rows, headers):
    out = ["| " + " | ".join(headers) + " |", "|" + "|".join(["---"] * len(headers)) + "|"]
    for row in rows:
        out.append("| " + " | ".join(str(v).replace("|", "\\|") for v in row) + " |")
    return "\n".join(out)


def main():
    concert = load_group(CONCERT, CONCERT_DIR, "concert")
    caratland = load_group(CARATLAND, CARATLAND_DIR, "carat land")

    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    contact_sheet(concert, "CONCERT — SEVENTEEN tour covers", PREVIEW_DIR / "concert-contact.jpg")
    contact_sheet(caratland, "CARAT LAND — fan meeting covers 2017–2026", PREVIEW_DIR / "caratland-contact.jpg")

    concert_rows = []
    for i, item in enumerate(concert, 1):
        concert_rows.append([
            i,
            "`{}`".format(item["file"]),
            item["event"],
            item["date"] or str(item["year"]),
            item["venue"] + ((", " + item["city"]) if item["city"] else ""),
            item["kind"],
            "{} · {}".format(size_label(item["meta"]), item["meta"]["format"]),
            "`{}`".format(item["suggested"]),
        ])

    caratland_rows = []
    for i, item in enumerate(caratland, 1):
        caratland_rows.append([
            i,
            "`{}`".format(item["file"]),
            item["edition"],
            item["event"],
            item["year"],
            item["kind"],
            "{} · {}".format(size_label(item["meta"]), item["meta"]["format"]),
            item["primary"],
            "`{}`".format(item["suggested"]),
        ])

    notes = []
    for item in concert:
        notes.append("- **`{}`** — {} ({}, {}). {} Suggested name: `{}`.".format(
            item["file"], item["event"], item["date"] or str(item["year"]),
            item["kind"], item["note"], item["suggested"]))
    carat_notes = []
    for item in caratland:
        carat_notes.append("- **`{}`** — {} CARAT LAND ({}, {}). {} Suggested name: `{}`.".format(
            item["file"], item["edition"], item["year"], item["kind"], item["note"], item["suggested"]))

    total = len(concert) + len(caratland)
    body = """# LIVE COVER MAP — Concerts & CARAT LAND

> Muse handoff file. This is the companion to `ALBUM_COVER_MAP.md`, but for the two live folders the user added under `assets/pledis-originals/`.
>
> **中文说明**：这份文件把 `concert/` 与 `carat land/` 里的 21 张图逐张对应到巡演 / 克拉岛场次，并标出文件名有歧义的地方。它不是专辑封面表；专辑请看 `ALBUM_COVER_MAP.md` 和 `JP_ALBUM_COVER_MAP.md`。
>
> **Read this first:** these are *local-only originals*, not site assets yet. Nothing in this folder is wired into `music.json`, the 36-album shelf, or the website build. Use this file to identify, rename, convert, and place them when the site gets a concert / fan-meeting section.

## 1. Folder map

| Folder | Actual path | Files | Purpose |
|---|---|---|---|
| Concert | `assets/pledis-originals/concert/` | {concert_count} | Tour posters, key visuals and one live stage still |
| CARAT LAND | `assets/pledis-originals/carat land/` | {carat_count} | Fan meeting key visuals, 2017–2026 |
| **Total** | — | **{total}** | — |

The folder is named **`carat land`** (lowercase, with a space), not `catat land`. Keep that exact name in scripts.

## 2. Visual index

### Concert

![Concert cover contact sheet](live-cover-previews/concert-contact.jpg)

### CARAT LAND

![CARAT LAND cover contact sheet](live-cover-previews/caratland-contact.jpg)

## 3. Concert files

{concert_table}

### Concert file notes

{concert_notes}

## 4. CARAT LAND files

{carat_table}

### CARAT LAND file notes

{carat_notes}

## 5. What is ambiguous (read before editing)

1. **`image.webp` is Seoul, not a generic duplicate.** `BETHESUN1.jpg` is Houston. Both lack city in the filename.
2. **`FOLLOW.jpg` is Macau; `FOLLOW AGAIN.jpg` is Incheon.** They are different tours/legs.
3. **`bethesun.jpg` is not a cover.** It is a wide live stage photo; use it as a banner, never as a poster thumbnail.
4. **`2020.jpg` / `2020.webp` are the same 4th CARAT LAND artwork; `2026.jpg` / `2026.webp` are the same 10th CARAT LAND artwork.** In both pairs, the WEBP is the larger composition and the JPG is a smaller crop/thumbnail. Pick one per context.
5. **`NEW_ENCORE.gif` and `2022.gif` are single-frame in the current files**, despite the `.gif` extension. Do not promise animation in the UI.
6. **`2021.jpg` is currently 597×335**, a wide “2021 MEMORY BOOK” composition. The older 447×447 version is not present anymore.
7. **Do not assume exact CARAT LAND dates from filenames.** The filename gives the year and the edition number; the posters may show dates, but the archive only needs the year/edition for filtering. (`2020`, `2022` and `2026` happen to have dates printed on the artwork.)

## 6. Suggested integration (when the site gets a live section)

The current site has no concert or fan-meeting route, so these covers are *not* in `public/`. A safe integration path:

1. Convert to WebP, max 1200 px on the long edge, quality 82–86. Keep the original files untouched.
2. Put page assets under `public/images/live/concert/` and `public/images/live/caratland/`.
3. Add a small data file, e.g. `src/data/live.json`, with:
   `id, year, type ('concert' | 'fanmeeting'), title, edition, date, venue, city, cover, suggestedName`.
4. Use the existing `asset()` helper and hide missing links (the site’s established pattern).
5. Keep `assets/pledis-originals/` local-only: it is gitignored and about 5.9 GB.

## 7. Naming rules

- Concert: `YYYY-TOUR-City.ext` → `2017-DIAMOND-EDGE-Manila.jpg`
- CARAT LAND: `YYYY-CARATLAND-Nth.ext` → `2024-CARATLAND-8th.jpg`
- Use ASCII, hyphens, no spaces for anything that will become a URL.
- Keep the original filename in the table so Muse can trace the source.

## 8. Verification notes

- `DIAMOND EDGE.jpg`: poster text — Mall of Asia Arena, 2017.10.06, Manila.
- `FOLLOW.jpg`: poster text — Olympic Sports Center Stadium, 2024.01.20/21, Macau.
- `FOLLOW AGAIN.jpg`: [NOL ticket listing](https://world.nol.com/en/ticket/products/24002351) — 2024-03-30/31, Incheon Asiad Main Stadium.
- `NEW.jpg`: poster text — 2025.09.13/14, Incheon Asiad Main Stadium.
- `NEW_ENCORE.gif`: poster text — 2026.04.04/05, Incheon Asiad Main Stadium.
- `image.webp`: poster text — 06.25/26, Gocheok Sky Dome.
- `BETHESUN1.jpg`: [Toyota Center listing](https://www.toyotacenter.com/events/detail/seventeen) — 2022-08-20, Houston.
- `ODE TO YOU.jpg`: [Ode to You World Tour](https://en.wikipedia.org/wiki/Ode_to_You_World_Tour) — tour opened 2019-08-30 at KSPO Dome, Seoul.
- CARAT LAND dates: year + edition from the official poster artwork; exact dates intentionally not asserted here.

## 9. Machine-readable version

`data/live_cover_map.csv` has one row per image:

`group,id,file,path,event,short,series,date,year,venue,city,country,kind,suggested,format,width,height,frames,animated,bytes,primary,note`

Use the CSV for scripts; use this Markdown for narrative context.

## 10. 给 Muse 的下一步建议

如果目标是把这个版本继续细化，建议先做“Live Archive”而不是直接改首页：

1. 新增 `/live/` 路由，分成 **Concerts** 与 **CARAT LAND** 两个 tab。
2. 先做 9 + 11 张封面的静态索引，不急着补每场歌单；封面、年份、场次、场馆已经足够成立。
3. 卡片沿用站内 `ResourceCard` / `PageHero` / `SectionHeading` 的视觉语言，不要另起一套卡片。
4. 演唱会卡片可以加 `type=concert`，克拉岛卡片加 `type=fanmeeting`，用同一个年份筛选器。
5. 如果要接视频，再给每场加 `videoIds`，不要在没有官方链接时伪造 embed。

*Generated by `scripts/export_live_cover_map.py` from the current files on disk. Re-run it after adding or renaming a cover.*
""".format(
        concert_count=len(concert),
        carat_count=len(caratland),
        total=total,
        concert_table=md_table(concert_rows, ["#", "Current file", "Event", "Date", "Venue", "Type", "Size", "Suggested name"]),
        carat_table=md_table(caratland_rows, ["#", "Current file", "Edition", "Event", "Year", "Type", "Size", "Primary", "Suggested name"]),
        concert_notes="\n".join(notes),
        carat_notes="\n".join(carat_notes),
    )

    md_path = ROOT / "LIVE_COVER_MAP.md"
    md_path.write_text(body, encoding="utf-8")
    print("wrote", md_path.relative_to(ROOT), "{} chars".format(len(body)))

    csv_path = DATA_DIR / "live_cover_map.csv"
    fieldnames = [
        "group", "id", "file", "path", "event", "short", "series", "date", "year",
        "venue", "city", "country", "kind", "suggested", "format", "width",
        "height", "frames", "animated", "bytes", "primary", "note",
    ]
    with csv_path.open("w", encoding="utf-8-sig", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=fieldnames)
        writer.writeheader()
        for item in concert:
            row = {k: item.get(k, "") for k in fieldnames}
            row.update({
                "group": "concert",
                "format": item["meta"]["format"],
                "width": item["meta"]["width"],
                "height": item["meta"]["height"],
                "frames": item["meta"]["frames"],
                "animated": item["meta"]["animated"],
                "bytes": item["meta"]["bytes"],
                "primary": "yes",
            })
            row["path"] = str(item["path"].relative_to(ROOT)).replace("\\", "/")
            writer.writerow(row)
        for item in caratland:
            row = {k: item.get(k, "") for k in fieldnames}
            row.update({
                "group": "caratland",
                "format": item["meta"]["format"],
                "width": item["meta"]["width"],
                "height": item["meta"]["height"],
                "frames": item["meta"]["frames"],
                "animated": item["meta"]["animated"],
                "bytes": item["meta"]["bytes"],
            })
            row["path"] = str(item["path"].relative_to(ROOT)).replace("\\", "/")
            writer.writerow(row)
    print("wrote", csv_path.relative_to(ROOT))

    print("\nSummary:")
    print("  concert   :", len(concert))
    print("  carat land:", len(caratland))
    print("  total     :", total)
    print("  check     : all files present and readable")


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    main()
