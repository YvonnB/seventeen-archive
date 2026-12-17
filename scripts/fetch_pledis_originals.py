#!/usr/bin/env python3
"""Keep a second, local-only copy of the PLEDIS images at original resolution.

The web build uses 1200px WebP files under public/images/pledis (about 120 MB).
This script downloads the untouched source files (about 5.8 GB) into
assets/pledis-originals, preserving the official filename and folder year.

It is intentionally outside public/ so `npm run build` never copies 5.8 GB
into the GitHub Pages artifact. The folder is git-ignored.

Usage
-----
    py scripts/fetch_pledis_originals.py
    py scripts/fetch_pledis_originals.py --limit 20
    py scripts/fetch_pledis_originals.py --dir "D:/SVT-originals"
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))

from fetch_pledis_images import (  # noqa: E402
    OUT,
    build_tasks,
    fetch_bytes,
)

LOCK = threading.Lock()
DONE = 0
FAILED: list[dict] = []
TOTAL = 0
START = 0.0
TOTAL_BYTES = 0


def run_task(task: dict, originals: Path) -> dict:
    global DONE, TOTAL_BYTES
    rel = task["target"].relative_to(OUT)
    # Drop the .webp suffix; keep the official extension and filename.
    original = originals / rel.parent / task["bbs_file"]
    entry = {
        "id": task["id"],
        "collection": task["collection"],
        "title": task["title"],
        "date": task["date"],
        "sourceUrl": task["url"],
        "path": original.relative_to(ROOT).as_posix(),
    }

    try:
        if original.exists():
            size = original.stat().st_size
            entry.update(bytes=size, cached=True)
        else:
            raw = fetch_bytes(task["url"])
            original.parent.mkdir(parents=True, exist_ok=True)
            tmp = original.with_suffix(original.suffix + ".tmp")
            tmp.write_bytes(raw)
            os.replace(tmp, original)
            size = len(raw)
            entry.update(bytes=size, cached=False)
    except Exception as exc:
        entry.update(error=str(exc))
        with LOCK:
            FAILED.append(entry)
        return entry

    with LOCK:
        DONE += 1
        TOTAL_BYTES += size
        if DONE % 25 == 0 or DONE == TOTAL:
            pct = DONE / TOTAL * 100
            elapsed = time.time() - START
            eta = (elapsed / DONE) * (TOTAL - DONE) if DONE else 0
            print(
                f"[{DONE:4d}/{TOTAL}] {pct:5.1f}%  "
                f"{TOTAL_BYTES / 1e9:5.2f} GB  "
                f"{elapsed / 60:4.1f} min  ~{eta / 60:4.1f} min left",
                flush=True,
            )
    return entry


def main() -> int:
    global TOTAL, START
    parser = argparse.ArgumentParser(description="Download original-resolution PLEDIS images.")
    parser.add_argument("--limit", type=int, default=0, help="only the newest N gallery images")
    parser.add_argument("--workers", type=int, default=6, help="parallel downloads (default 6)")
    parser.add_argument(
        "--dir",
        type=Path,
        default=ROOT / "assets" / "pledis-originals",
        help="destination folder (default assets/pledis-originals)",
    )
    args = parser.parse_args()

    originals: Path = args.dir.expanduser().resolve()
    originals.mkdir(parents=True, exist_ok=True)

    tasks = build_tasks(args.limit or None)
    TOTAL = len(tasks)
    START = time.time()

    print(f"PLEDIS originals -> {originals}")
    print(f"{TOTAL} untouched files queued (about 5.8 GB)\n")

    entries: list[dict] = []
    with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futures = {pool.submit(run_task, task, originals): task for task in tasks}
        for future in as_completed(futures):
            entries.append(future.result())

    entries.sort(key=lambda e: e["id"])
    manifest = {
        "source": "https://www.pledis.co.kr/en/artist/detail/seventeen/profile/",
        "fetchedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "count": len([e for e in entries if not e.get("error")]),
        "totalBytes": sum(e.get("bytes", 0) for e in entries if not e.get("error")),
        "files": [e for e in entries if not e.get("error")],
        "errors": [e for e in entries if e.get("error")],
    }
    manifest_path = originals / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    print(
        f"\n[done] {manifest['count']}/{TOTAL} originals · "
        f"{manifest['totalBytes'] / 1e9:.2f} GB"
    )
    print(f"[manifest] {manifest_path}")
    if FAILED:
        print(f"[warn] {len(FAILED)} failed — rerun to retry", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
