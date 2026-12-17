#!/usr/bin/env python3
"""Generate a human/Muse-readable index of album cover files.

The site currently stores covers under their original PLEDIS numeric
filenames (e.g. 1943.webp). This script maps every album to:

  * its current file
  * a readable, filesystem-safe name derived from the album title
  * how many JSON records reference that file

Outputs:
  ALBUM_COVER_MAP.md
  data/album_cover_map.csv

It does not rename or move any image, and it does not modify site data.
Run from the project root:

    py scripts/export_album_cover_map.py
"""

from __future__ import annotations

import csv
import json
import re
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Dict, Iterable, List

ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "src" / "data"
ALBUM_DIR = ROOT / "public" / "images" / "albums"
MD_PATH = ROOT / "ALBUM_COVER_MAP.md"
CSV_PATH = ROOT / "data" / "album_cover_map.csv"

# Album titles that cannot be recovered cleanly with ASCII slugification.
SLUG_OVERRIDES = {
    "a-17carat": "17-CARAT",
    "a-boysbe": "BOYS-BE",
    "a-loveletter": "Love-and-Letter",
    "a-loveletter-re": "Love-and-Letter-Repackage",
    "a-going17": "Going-Seventeen",
    "a-al1": "Al1",
    "a-teenage": "TEEN-AGE",
    "a-directorscut": "Directors-Cut",
    "a-youmakemyday": "You-Make-My-Day",
    "a-youmadedawn": "You-Made-My-Dawn",
    "a-anode": "An-Ode",
    "a-hengarae": "Henggarae",
    "a-semicolon": "Semicolon",
    "a-yourchoice": "Your-Choice",
    "a-attacca": "Attacca",
    "a-facetsun": "Face-the-Sun",
    "a-sector17": "Sector-17",
    "a-fml": "FML",
    "a-seventeenthheaven": "SEVENTEENTH-HEAVEN",
    "a-17righthere": "17-IS-RIGHT-HERE",
    "a-this-man": "THIS-MAN",
    "a-spillthefeels": "SPILL-THE-FEELS",
    "a-teleparty": "TELEPARTY",
    "a-beam": "BEAM",
    "a-happyburstday": "HAPPY-BURSTDAY",
    "a-hypevibes": "HYPE-VIBES",
    "a-dxs-soyagok": "Soyagok-Serenade",
    "a-v8": "V8",
    "a-gilboard": "Gilboard",
    "a-dreamscape": "DREAMSCAPE",
    "a-secondwind": "SECOND-WIND",
    "a-justdoit": "Just-Do-It",
    "a-hit": "HIT",
    "a-darling": "Darling",
    "a-qa": "QandA",
    "a-picheolin-specials": "PI-CHEOLIN-Special-Stage-Archive",
}


def slugify(title: str) -> str:
    ascii_title = unicodedata.normalize("NFKD", title).encode("ascii", "ignore").decode()
    slug = re.sub(r"[^A-Za-z0-9]+", "-", ascii_title).strip("-")
    return slug or "album"


def load_json(name: str) -> Any:
    with (DATA_DIR / name).open(encoding="utf-8") as handle:
        return json.load(handle)


def iter_strings(value: Any) -> Iterable[str]:
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for child in value.values():
            yield from iter_strings(child)
    elif isinstance(value, list):
        for child in value:
            yield from iter_strings(child)


def main() -> int:
    music = load_json("music.json")
    albums: List[Dict[str, Any]] = music["albums"]

    # Count every occurrence of a cover path across all site JSON records.
    all_strings: List[str] = []
    for path in sorted(DATA_DIR.glob("*.json")):
        if path.name == "gallery.json":
            continue
        with path.open(encoding="utf-8") as handle:
            all_strings.extend(iter_strings(json.load(handle)))
    reference_counts = Counter(all_strings)

    rows: List[Dict[str, Any]] = []
    used_slugs: Dict[str, str] = {}
    file_to_albums: Dict[str, List[str]] = defaultdict(list)

    for index, album in enumerate(albums, start=1):
        current_path = album.get("cover", "")
        current_file = Path(current_path).name if current_path else ""
        if current_file:
            file_to_albums[current_file].append(album["title"])

        slug = SLUG_OVERRIDES.get(album["id"]) or slugify(album["title"])
        if slug in used_slugs:
            slug = f"{slug}-{album['id']}"
        used_slugs[slug] = album["id"]
        suggested_file = f"{slug}.webp"

        exists = bool(current_file) and (ALBUM_DIR / current_file).exists()
        rows.append(
            {
                "index": index,
                "album_id": album["id"],
                "title": album["title"],
                "artist": album.get("artist", "SEVENTEEN"),
                "type": album.get("type", ""),
                "release_date": album.get("releaseDate", ""),
                "year": album.get("year", ""),
                "current_file": current_file,
                "current_path": current_path,
                "suggested_file": suggested_file,
                "suggested_path": f"/images/albums/{suggested_file}",
                "references": reference_counts.get(current_path, 0),
                "exists": "yes" if exists else "no",
            }
        )

    shared_files = {name: titles for name, titles in file_to_albums.items() if len(titles) > 1}

    for row in rows:
        if row["current_file"] in shared_files:
            others = [title for title in shared_files[row["current_file"]] if title != row["title"]]
            row["note"] = f"与 {', '.join(others)} 共用同一封面文件"
        elif row["album_id"] == "a-picheolin-specials":
            row["note"] = "Pi Cheolin 特别舞台档案，沿用吉BOARD 视觉"
        else:
            row["note"] = ""

    rows.sort(key=lambda item: (item["release_date"] or "9999-99-99", item["index"]))
    for index, row in enumerate(rows, start=1):
        row["index"] = index
    total_bytes = sum(path.stat().st_size for path in ALBUM_DIR.glob("*.webp"))
    unique_files = len(list(ALBUM_DIR.glob("*.webp")))

    CSV_PATH.parent.mkdir(parents=True, exist_ok=True)
    with CSV_PATH.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=[
                "index",
                "album_id",
                "title",
                "artist",
                "type",
                "release_date",
                "year",
                "current_file",
                "current_path",
                "suggested_file",
                "suggested_path",
                "references",
                "exists",
                "note",
            ],
        )
        writer.writeheader()
        writer.writerows(rows)

    lines: List[str] = []
    lines.append("# SEVENTEEN ARCHIVE — 专辑封面文件对照表")
    lines.append("")
    lines.append("> 生成日期：2026-12-08  ")
    lines.append("> 用途：给 Muse 读取专辑封面与专辑名的对应关系。  ")
    lines.append(f"> 数据源：`src/data/music.json`（{len(rows)} 张专辑）")
    lines.append("")
    lines.append("## 先看这里")
    lines.append("")
    lines.append(
        f"`public/images/albums/` 现有 **{unique_files} 个 WebP 文件**，对应 **{len(rows)} 张专辑条目**，"
        f"统一为 **640 × 640**，共 **{total_bytes / (1024 * 1024):.2f} MB**。"
    )
    lines.append("")
    lines.append(
        "当前站点实际引用的是 PLEDIS 原始数字文件名（如 `1943.webp`），**没有物理改名**。"
        "原因是同一张封面会被专辑、歌曲、视频、成员页多处引用；直接改文件名需要同步 100 多处 JSON 与 Excel，"
        "而且 `18369.webp` 同时被两张专辑共用。"
    )
    lines.append("")
    lines.append(
        "因此本表提供 **当前文件名 → 建议语义文件名** 的完整映射。Muse 用第 6 列识别当前文件，"
        "用第 7 列作为之后统一重命名时的目标名。"
    )
    lines.append("")
    lines.append("机器可读版本：`data/album_cover_map.csv`（UTF-8 BOM，可直接用 Excel 打开）。")
    lines.append("")
    lines.append("## 使用建议")
    lines.append("")
    lines.append("- **只想识别图片**：看「当前文件」列，路径统一为 `/images/albums/<文件名>`。")
    lines.append("- **想让文件名可读**：以「建议文件名」列为准；全部为 ASCII、无空格、可直接用于 URL。")
    lines.append("- **如果实际重命名**：必须同时更新 `src/data/*.json`、`data/archive.xlsx` 和 `out/` 构建产物。")
    lines.append("- **共享封面**：`18369.webp` 同时用于 `吉BOARD (Gilboard)` 与 `PI CHEOLIN · Special Stage Archive`。")
    lines.append("")
    lines.append("## 对照表")
    lines.append("")
    lines.append("| # | 年份 | 专辑名 | 专辑 ID | 艺人 | 类型 | 当前文件 | 建议文件名 | JSON 引用 | 备注 |")
    lines.append("| ---: | ---: | --- | --- | --- | --- | --- | --- | ---: | --- |")
    for row in rows:
        lines.append(
            "| {index} | {year} | {title} | `{album_id}` | {artist} | {type} | `{current_file}` | `{suggested_file}` | {references} | {note} |".format(
                **row
            )
        )
    lines.append("")
    lines.append("## 共享封面")
    lines.append("")
    if shared_files:
        for current_file, titles in sorted(shared_files.items()):
            lines.append(f"- `{current_file}` → " + " / ".join(f"**{title}**" for title in titles))
    else:
        lines.append("- 无。")
    lines.append("")
    lines.append("## 命名规则")
    lines.append("")
    lines.append("建议文件名遵循以下规则，便于跨平台、URL 与 Git 使用：")
    lines.append("")
    lines.append("1. 保留专辑名的可读性，但只使用 ASCII 字母、数字和连字符。")
    lines.append("2. `&` → `and`，`'` 删除，`;`、`[]`、`()` 删除或改为连字符。")
    lines.append("3. 非拉丁标题使用官方英文副标题或通用罗马化（如 `소야곡 (Serenade)` → `Soyagok-Serenade`）。")
    lines.append("4. 不添加年份前缀，避免与专辑名本身重复；排序由数据中的 `releaseDate` 负责。")
    lines.append("5. 扩展名统一为 `.webp`。")
    lines.append("")
    lines.append("## 当前文件索引")
    lines.append("")
    lines.append("```text")
    lines.append("public/images/albums/")
    for row in sorted(rows, key=lambda item: item["current_file"]):
        lines.append(f"├─ {row['current_file']:<12} → {row['title']}")
    lines.append("```")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append(
        "*本表由 `scripts/export_album_cover_map.py` 生成；新增专辑后重新运行即可更新。*"
    )
    lines.append("")

    MD_PATH.write_text("\n".join(lines), encoding="utf-8")

    print(f"Wrote {MD_PATH.relative_to(ROOT)}")
    print(f"Wrote {CSV_PATH.relative_to(ROOT)}")
    print(f"{len(rows)} albums / {unique_files} files / {total_bytes / (1024 * 1024):.2f} MB")
    print(f"Shared cover files: {len(shared_files)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
