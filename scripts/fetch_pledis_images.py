#!/usr/bin/env python3
"""Download the official PLEDIS SEVENTEEN image archive.

Sources
-------
- profile.json      : 13 official profile portraits + common artist imagery
- gallery/list.json : every image in the official gallery (about 1,400)
- discography/list.json : official album covers

The originals are 4-15 MB each (about 5.8 GB for the full gallery), so each
image is resized and converted to WebP while it is downloaded. The untouched
source URL is kept in the manifest.

Usage
-----
    py scripts/fetch_pledis_images.py
    py scripts/fetch_pledis_images.py --limit 12          # smoke test
    py scripts/fetch_pledis_images.py --workers 6 --quality 78

Output
------
    public/images/pledis/profiles/<member>.webp
    public/images/pledis/gallery/<year>/<idx>.webp
    public/images/pledis/discography/<idx>.webp
    public/images/pledis/manifest.json

The files are copied into out/images/pledis by `npm run build`.
"""

from __future__ import annotations

import argparse
import io
import json
import math
import os
import re
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = None  # the official 12,500 px scans trip the warning

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images" / "pledis"
JSON_BASE = "https://www.pledis.co.kr/resources/_data/json/frontend/ENG/artist/seventeen/"
FILE_BASE = "https://www.pledis.co.kr/resources/_data/file/bbsData/"
SOURCE_PAGE = "https://www.pledis.co.kr/en/artist/detail/seventeen/profile/"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
    ),
    "Referer": SOURCE_PAGE,
    "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
}

MEMBER_SLUGS = {
    "S.COUPS": "scoups",
    "JEONGHAN": "jeonghan",
    "JOSHUA": "joshua",
    "JUN": "jun",
    "HOSHI": "hoshi",
    "WONWOO": "wonwoo",
    "WOOZI": "woozi",
    "THE 8": "the8",
    "MINGYU": "mingyu",
    "DK": "dk",
    "SEUNGKWAN": "seungkwan",
    "VERNON": "vernon",
    "DINO": "dino",
}

LOCK = threading.Lock()
DONE = 0
FAILED: list[dict] = []


def as_text(value) -> str:
    return "" if value is None else str(value).strip()


def fetch_json(name: str) -> object:
    req = Request(JSON_BASE + name, headers=HEADERS)
    with urlopen(req, timeout=60) as res:
        return json.loads(res.read().decode("utf-8"))


def fetch_bytes(url: str, attempts: int = 3) -> bytes:
    last: Exception | None = None
    for attempt in range(attempts):
        try:
            req = Request(url, headers=HEADERS)
            with urlopen(req, timeout=90) as res:
                return res.read()
        except (HTTPError, URLError, TimeoutError, ConnectionError) as exc:
            last = exc
            time.sleep(1.2 * (attempt + 1))
    raise RuntimeError(f"download failed: {last}")


def source_date(name: str) -> str | None:
    """The upload timestamp is the leading 10-digit part of bbs_file."""
    match = re.match(r"^(\d{10})", name or "")
    if not match:
        return None
    try:
        stamp = int(match.group(1))
        # SEVENTEEN's pre-debut starts in 2013; a leading 10-digit value
        # outside this window is an id/hash, not an upload timestamp.
        if 1356998400 <= stamp <= 4102444800:  # 2013-01-01 .. 2100-01-01
            return datetime.fromtimestamp(stamp, timezone.utc).strftime("%Y-%m-%d")
    except (ValueError, OSError):
        return None
    return None


def convert(raw: bytes, target: Path, max_px: int, quality: int) -> tuple[int, int, int]:
    """Decode once, downscale during JPEG decode when possible, write WebP."""
    target.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(io.BytesIO(raw)) as im:
        try:
            im.draft("RGB", (max_px, max_px))
        except Exception:
            pass
        im = ImageOps.exif_transpose(im)
        im.thumbnail((max_px, max_px), Image.LANCZOS)
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
        tmp = target.with_suffix(".tmp")
        im.save(tmp, "WEBP", quality=quality, method=4)
        width, height = im.size
    os.replace(tmp, target)
    return width, height, target.stat().st_size


def existing_size(path: Path) -> tuple[int, int] | None:
    try:
        with Image.open(path) as im:
            return im.size
    except Exception:
        return None


def build_tasks(gallery_limit: int | None):
    profile = fetch_json("profile.json")
    gallery = fetch_json("gallery/list.json")
    discography = fetch_json("discography/list.json")

    if not isinstance(profile, dict) or not isinstance(gallery, list):
        raise SystemExit("unexpected PLEDIS JSON shape")

    tasks: list[dict] = []

    for item in profile.get("profile_list") or []:
        slug = MEMBER_SLUGS.get(as_text(item.get("subject")))
        name = as_text(item.get("bbs_file"))
        if not slug or not name:
            continue
        tasks.append(
            {
                "id": f"profile-{slug}",
                "collection": "profile",
                "title": as_text(item.get("subject")),
                "subject": as_text(item.get("data1")),
                "date": None,
                "bbs_file": name,
                "url": FILE_BASE + name,
                "target": OUT / "profiles" / f"{slug}.webp",
                "max_px": 1400,
                "quality": 88,
            }
        )

    seen_gallery: set[str] = set()
    for item in gallery:
        name = as_text(item.get("bbs_file"))
        idx = as_text(item.get("idx"))
        if not name or not idx or idx in seen_gallery:
            continue
        seen_gallery.add(idx)
        date = source_date(name)
        year = date[:4] if date else "archive"
        tasks.append(
            {
                "id": f"gallery-{idx}",
                "collection": "gallery",
                "title": as_text(item.get("subject")) or "SEVENTEEN",
                "subject": as_text(item.get("subject")),
                "date": date,
                "bbs_file": name,
                "url": FILE_BASE + name,
                "target": OUT / "gallery" / year / f"{idx}.webp",
                "max_px": 1200,
                "quality": 78,
            }
        )
        if gallery_limit and len(seen_gallery) >= gallery_limit:
            break

    for item in discography:
        name = as_text(item.get("bbs_file"))
        idx = as_text(item.get("idx"))
        if not name or not idx:
            continue
        tasks.append(
            {
                "id": f"discography-{idx}",
                "collection": "discography",
                "title": as_text(item.get("subject")),
                "subject": as_text(item.get("subject")),
                "date": as_text(item.get("data5")).replace(".", "-") or None,
                "bbs_file": name,
                "url": FILE_BASE + name,
                "target": OUT / "discography" / f"{idx}.webp",
                "max_px": 1000,
                "quality": 86,
            }
        )

    return tasks


def run_task(task: dict) -> dict:
    global DONE
    target: Path = task["target"]
    entry = {
        "id": task["id"],
        "collection": task["collection"],
        "title": task["title"],
        "subject": task["subject"],
        "date": task["date"],
        "sourceUrl": task["url"],
        "path": "/" + target.relative_to(ROOT / "public").as_posix(),
    }

    if target.exists():
        size = existing_size(target)
        if size:
            entry.update(width=size[0], height=size[1], bytes=target.stat().st_size, cached=True)
            with LOCK:
                DONE += 1
            return entry

    try:
        raw = fetch_bytes(task["url"])
        width, height, size = convert(raw, target, task["max_px"], task["quality"])
        entry.update(width=width, height=height, bytes=size, cached=False)
    except Exception as exc:  # keep going; report at the end
        entry.update(error=str(exc))
        with LOCK:
            FAILED.append(entry)
        return entry
    with LOCK:
        DONE += 1
        if DONE % 25 == 0 or DONE == TOTAL:
            pct = DONE / TOTAL * 100
            elapsed = time.time() - START
            eta = (elapsed / DONE) * (TOTAL - DONE) if DONE else 0
            print(
                f"[{DONE:4d}/{TOTAL}] {pct:5.1f}%  "
                f"{elapsed / 60:4.1f} min elapsed  ~{eta / 60:4.1f} min left",
                flush=True,
            )
    return entry


def main() -> int:
    global TOTAL, START
    parser = argparse.ArgumentParser(description="Download the official PLEDIS SEVENTEEN image archive.")
    parser.add_argument("--limit", type=int, default=0, help="only the newest N gallery images (testing)")
    parser.add_argument("--workers", type=int, default=6, help="parallel downloads (default 6)")
    parser.add_argument("--quality", type=int, default=78, help="gallery WebP quality (default 78)")
    args = parser.parse_args()

    OUT.mkdir(parents=True, exist_ok=True)
    tasks = build_tasks(args.limit or None)
    TOTAL = len(tasks)
    START = time.time()

    print(f"PLEDIS image archive -> {OUT}")
    print(f"{TOTAL} images queued (profiles, gallery, discography)\n")

    entries: list[dict] = []
    with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futures = {pool.submit(run_task, task): task for task in tasks}
        for future in as_completed(futures):
            entries.append(future.result())

    order = {"profile": 0, "gallery": 1, "discography": 2}
    entries.sort(key=lambda e: (order.get(e["collection"], 9), e.get("date") or "", e["id"]))

    counts: dict[str, int] = {}
    total_bytes = 0
    by_year: dict[str, int] = {}
    for entry in entries:
        if entry.get("error"):
            continue
        counts[entry["collection"]] = counts.get(entry["collection"], 0) + 1
        total_bytes += entry.get("bytes", 0)
        if entry["collection"] == "gallery":
            year = (entry.get("date") or "")[:4] or "archive"
            by_year[year] = by_year.get(year, 0) + 1

    manifest = {
        "source": SOURCE_PAGE,
        "api": JSON_BASE,
        "fetchedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "counts": counts,
        "galleryByYear": dict(sorted(by_year.items())),
        "totalBytes": total_bytes,
        "images": [e for e in entries if not e.get("error")],
        "errors": [e for e in entries if e.get("error")],
    }
    manifest_path = OUT / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    # A compact index consumed by the /gallery page. Keep only gallery files
    # (not profile portraits or album covers) and strip build-only metadata.
    gallery_images = [
        {
            "id": e["id"],
            "date": e.get("date"),
            "year": (e.get("date") or "")[:4] or "archive",
            "path": e["path"],
            "width": e.get("width"),
            "height": e.get("height"),
            "title": e.get("title") or "SEVENTEEN",
            "sourceUrl": e.get("sourceUrl"),
        }
        for e in manifest["images"]
        if e["collection"] == "gallery"
    ]
    gallery_images.sort(key=lambda e: (e["date"] or "", e["id"]), reverse=True)
    ordered_years = {
        y: n
        for y, n in sorted(
            ((y, n) for y, n in manifest["galleryByYear"].items() if y != "archive"),
            reverse=True,
        )
    }
    if "archive" in manifest["galleryByYear"]:
        ordered_years["archive"] = manifest["galleryByYear"]["archive"]
    gallery_index = {
        "source": "https://www.pledis.co.kr/en/artist/detail/seventeen/gallery/",
        "count": len(gallery_images),
        "byYear": ordered_years,
        "images": gallery_images,
    }
    gallery_index_path = ROOT / "src" / "data" / "gallery.json"
    if args.limit:
        # A --limit run only has a slice of the gallery; never overwrite the
        # full page index with a partial set.
        print("[gallery index] skipped (using --limit)")
    else:
        gallery_index_path.write_text(
            json.dumps(gallery_index, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        print(f"[gallery index] {gallery_index_path} · {len(gallery_images)} frames")

    print(f"\n[done] {sum(counts.values())}/{TOTAL} images · {total_bytes / 1e6:.1f} MB WebP")
    for key in ("profile", "gallery", "discography"):
        print(f"       {key:12s} {counts.get(key, 0)}")
    if by_year:
        print("       gallery years " + ", ".join(f"{y}:{n}" for y, n in manifest["galleryByYear"].items()))
    print(f"[manifest] {manifest_path}")
    if FAILED:
        print(f"[warn] {len(FAILED)} failed — rerun the script to retry them", file=sys.stderr)
        for item in FAILED[:10]:
            print(f"       {item['id']} {item.get('error')}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
