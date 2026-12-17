#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
excel_to_json.py — maintain SEVENTEEN ARCHIVE links in Excel.

Usage
-----
  python scripts/excel_to_json.py --template
  python scripts/excel_to_json.py
  python scripts/excel_to_json.py --check
  python scripts/excel_to_json.py --input data/archive.xlsx --out-dir src/data

The workbook is the editing surface. The JSON files under src/data are the
build artifact. Run this script after every edit and commit both.

Requires: Python 3.8+, openpyxl
  pip install openpyxl
"""

import argparse
import json
import re
import shutil
import sys
from collections import OrderedDict
from datetime import datetime
from pathlib import Path

try:
    from openpyxl import Workbook, load_workbook
    from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
    from openpyxl.utils import get_column_letter
except ImportError:
    sys.stderr.write(
        "\n[error] openpyxl is required.\n"
        "  pip install openpyxl\n"
        "  # or, in this workspace:\n"
        "  py -m pip install openpyxl\n\n"
    )
    raise SystemExit(2)


ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "src" / "data"
DEFAULT_INPUT = ROOT / "data" / "archive.xlsx"

INK = "1A191D"
PAPER = "FCFAF6"
LINE = "D9D3C8"
ROSE = "F7CAC9"
SERENITY = "92A8D1"
GOLD = "C7A15B"

# Column order doubles as the JSON key order.
FIELDS = OrderedDict(
    [
        (
            "members",
            [
                "id", "stageName", "koreanName", "realName", "englishName",
                "birthday", "unitIds", "position", "color", "portrait",
                "tagline", "bio", "traits", "tags", "instagram",
            ],
        ),
        (
            "units",
            [
                "id", "name", "koreanName", "type", "memberIds", "debut",
                "accent", "secondary", "tagline", "description",
                "signatureTracks", "latestAlbumId", "image", "kindLabel",
            ],
        ),
        (
            "albums",
            [
                "id", "title", "artist", "type", "releaseDate", "year",
                "cover", "accent", "description", "appleMusicUrl",
                "spotifyUrl", "weverseUrl",
            ],
        ),
        (
            "songs",
            [
                "id", "title", "albumId", "albumTitle", "releaseDate", "year",
                "unitIds", "memberIds", "persona", "tags", "isTitle",
                "featured", "cover", "duration", "appleMusicUrl",
                "spotifyUrl", "note",
            ],
        ),
        (
            "videos",
            [
                "id", "title", "subtitle", "type", "year", "date", "albumId",
                "memberIds", "unitIds", "description", "tags", "duration",
                "youtubeUrl", "bilibiliUrl", "featured", "cover", "accent",
            ],
        ),
        (
            "variety",
            [
                "id", "title", "category", "year", "season", "episode",
                "description", "tags", "memberIds", "unitIds",
                "youtubeUrl", "bilibiliUrl", "thumbnail", "accent", "featured",
            ],
        ),
        (
            "miniteen",
            [
                "id", "name", "memberId", "animal", "motif", "color", "blush",
                "bg", "description", "personality", "weverseUrl", "memberName",
            ],
        ),
        (
            "merch",
            [
                "id", "title", "category", "year", "edition", "description",
                "tags", "accent", "shopUrl", "noticeUrl", "featured",
            ],
        ),
    ]
)

LIST_FIELDS = {
    "unitIds", "memberIds", "traits", "tags", "signatureTracks", "personality",
}
BOOL_FIELDS = {"isTitle", "featured"}
INT_FIELDS = {"year", "memberCount"}
URL_FIELDS = {
    "appleMusicUrl", "spotifyUrl", "weverseUrl", "youtubeUrl",
    "bilibiliUrl", "shopUrl", "noticeUrl", "instagram", "image",
    "portrait", "cover", "thumbnail",
}
PLATFORM_KEYS = {
    "youtube", "bilibiliOfficial", "bilibiliSubs", "weverse",
    "weverseShop", "pledisGallery", "instagram", "x",
}

GUIDE = [
    ("SEVENTEEN ARCHIVE — Excel maintenance", ""),
    ("", ""),
    ("How it works", ""),
    ("1", "Edit one row per entity. Do not rename the header row."),
    ("2", "Lists (memberIds, unitIds, tags, traits, signatureTracks) use commas: scoups, wonwoo."),
    ("3", "Booleans accept yes/no, true/false, 1/0. Empty means no."),
    ("4", "An empty platform URL is valid: the front end hides that button."),
    ("5", "Run: py scripts/excel_to_json.py"),
    ("6", "Validate only: py scripts/excel_to_json.py --check"),
    ("7", "Regenerate this workbook from current JSON: py scripts/excel_to_json.py --template --force"),
    ("", ""),
    ("Rules", ""),
    ("", "Every memberId, unitId and albumId must exist. Missing references are errors."),
    ("", "Pi Cheolin songs are solo persona records: keep unitIds empty."),
    ("", "Dates use YYYY-MM-DD. Years are integers."),
    ("", "Do not delete the id column. IDs are the stable join key used by the site."),
    ("", ""),
    ("Sheets", ""),
    ("members", "13 people. unitIds drives every profile's unit pills."),
    ("units", "Fixed, special and project formations, including JxJ / DxS."),
    ("albums", "One row per release. cover is a local /images path or URL."),
    ("songs", "albumTitle/year are auto-filled from albumId when blank."),
    ("videos", "MV, Practice, Stage, Concert, Behind. Both platform links optional."),
    ("variety", "GOING SEVENTEEN seasons, travel shows, member shows."),
    ("miniteen", "13 official characters. memberName is auto-filled."),
    ("merch", "Lightsticks, Season's Greetings, birthday, tour, Caratland."),
    ("site", "Flat key/value sheet. Dot keys build nested objects (links.youtube)."),
]


# --------------------------------------------------------------------------
# helpers
# --------------------------------------------------------------------------

def load_json(name):
    path = DATA_DIR / f"{name}.json"
    if not path.exists():
        return [] if name != "site" else {}
    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh, object_pairs_hook=OrderedDict)


def load_collection(name):
    """albums/songs live inside music.json; everything else is a top-level file."""
    if name in ("albums", "songs"):
        music = load_json("music")
        return music.get(name, []) if isinstance(music, dict) else []
    return load_json(name)


def as_text(value):
    if value is None:
        return ""
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).strip()


def as_list(value, key=""):
    if isinstance(value, list):
        return [as_text(item) for item in value if as_text(item)]
    text = as_text(value)
    if not text:
        return []
    # A pipe is the safe delimiter for song titles that themselves contain commas
    # ("5, 4, 3 (Pretty woman)"). Commas remain the default for everything else.
    if "|" in text:
        parts = text.split("|")
    else:
        parts = re.split(r"[,，;；\n]", text)
    return [part.strip() for part in parts if part.strip()]


def as_bool(value):
    if isinstance(value, bool):
        return value
    return as_text(value).lower() in {"1", "true", "yes", "y", "是", "✓"}


def as_int(value, default=0):
    text = as_text(value)
    if not text:
        return default
    try:
        return int(float(text))
    except (TypeError, ValueError):
        return default


def is_url_or_path(value):
    text = as_text(value)
    if not text:
        return True
    return text.startswith("http://") or text.startswith("https://") or text.startswith("/")


def cell_value(value, key=""):
    if isinstance(value, list):
        if key == "signatureTracks":
            text = " | ".join(as_text(item) for item in value)
            # keep a single comma-containing title intact: the trailing pipe
            # tells the reader to split on pipes even when there is one entry
            if len(value) == 1 and "," in text:
                text += " |"
            return text
        return ", ".join(as_text(item) for item in value)
    if isinstance(value, bool):
        return "yes" if value else "no"
    return value


def site_rows(site):
    rows = []
    for key, value in site.items():
        if key == "links" and isinstance(value, dict):
            for sub_key, sub_value in value.items():
                rows.append(("links." + sub_key, sub_value))
        elif isinstance(value, (str, int, float)):
            rows.append((key, value))
    return rows


def site_from_rows(rows):
    site = OrderedDict()
    for row in rows:
        key = as_text(row.get("key"))
        if not key:
            continue
        value = row.get("value")
        if key.startswith("links."):
            site.setdefault("links", OrderedDict())[key.split(".", 1)[1]] = as_text(value)
        elif key == "memberCount":
            site[key] = as_int(value, 13)
        else:
            site[key] = as_text(value)
    return site


# --------------------------------------------------------------------------
# template writer
# --------------------------------------------------------------------------

def style_header(ws, columns):
    header_fill = PatternFill("solid", fgColor=INK)
    header_font = Font(name="Arial", bold=True, color=PAPER, size=10)
    thin = Side(style="thin", color=LINE)
    for c_index, name in enumerate(columns, start=1):
        cell = ws.cell(row=1, column=c_index, value=name)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(vertical="center", horizontal="left")
        cell.border = Border(bottom=thin)
        width = max(12, min(44, len(name) + 4))
        if name in {"description", "bio", "note", "tagline"}:
            width = 42
        if name in {"youtubeUrl", "bilibiliUrl", "appleMusicUrl", "spotifyUrl", "shopUrl", "noticeUrl", "weverseUrl", "portrait", "cover", "image", "thumbnail"}:
            width = 30
        ws.column_dimensions[get_column_letter(c_index)].width = width
    ws.freeze_panes = "A2"
    ws.row_dimensions[1].height = 24
    ws.sheet_view.showGridLines = False


def build_template(path):
    wb = Workbook()
    wb.remove(wb.active)

    ws = wb.create_sheet("README")
    ws.sheet_properties.tabColor = SERENITY
    ws.column_dimensions["A"].width = 24
    ws.column_dimensions["B"].width = 110
    ws.sheet_view.showGridLines = False
    for r_index, (left, right) in enumerate(GUIDE, start=1):
        ws.cell(row=r_index, column=1, value=left)
        ws.cell(row=r_index, column=2, value=right)
        ws.cell(row=r_index, column=2).alignment = Alignment(wrap_text=True, vertical="top")
    ws["A1"].font = Font(name="Arial", bold=True, size=16, color=INK)
    for r_index in (3, 10, 16):
        ws.cell(row=r_index, column=1).font = Font(name="Arial", bold=True, size=11, color=GOLD)

    for sheet_name, columns in FIELDS.items():
        data = load_collection(sheet_name)
        ws = wb.create_sheet(sheet_name)
        ws.sheet_properties.tabColor = ROSE if sheet_name in {"members", "units"} else SERENITY
        style_header(ws, columns)
        for r_index, item in enumerate(data, start=2):
            for c_index, key in enumerate(columns, start=1):
                value = item.get(key, "")
                cell = ws.cell(row=r_index, column=c_index, value=cell_value(value, key))
                cell.alignment = Alignment(vertical="top", wrap_text=key in {"description", "bio", "note", "tagline"})
            if r_index % 2 == 0:
                for c_index in range(1, len(columns) + 1):
                    ws.cell(row=r_index, column=c_index).fill = PatternFill("solid", fgColor="F7F4EE")

    ws = wb.create_sheet("site")
    ws.sheet_properties.tabColor = GOLD
    style_header(ws, ["key", "value"])
    for r_index, (key, value) in enumerate(site_rows(load_json("site")), start=2):
        ws.cell(row=r_index, column=1, value=key)
        ws.cell(row=r_index, column=2, value=value)

    path.parent.mkdir(parents=True, exist_ok=True)
    wb.save(path)
    return path


# --------------------------------------------------------------------------
# reader
# --------------------------------------------------------------------------

def read_sheet(wb, sheet_name):
    if sheet_name not in wb.sheetnames:
        raise ValueError("Workbook is missing required sheet: %s" % sheet_name)
    ws = wb[sheet_name]
    rows = list(ws.iter_rows(values_only=True))
    if not rows:
        return []
    headers = [as_text(value) for value in rows[0]]
    while headers and not headers[-1]:
        headers.pop()
    result = []
    for raw in rows[1:]:
        if raw is None or all(value is None or as_text(value) == "" for value in raw):
            continue
        item = OrderedDict()
        for index, header in enumerate(headers):
            if not header:
                continue
            item[header] = raw[index] if index < len(raw) else None
        result.append(item)
    return result


def merge_preserved(rows, original_rows):
    """Keep object-valued fields that cannot live in a flat spreadsheet cell
    (for example member.persona) by carrying them over from the current JSON."""
    by_id = {item.get("id"): item for item in original_rows if item.get("id")}
    for row in rows:
        source = by_id.get(row.get("id"))
        if not source:
            continue
        for key, value in source.items():
            if key not in row:
                row[key] = value
    return rows


def normalize(sheet_name, raw_rows, albums_by_id, members_by_id):
    output = []
    for raw in raw_rows:
        row = OrderedDict()
        for key in FIELDS[sheet_name]:
            value = raw.get(key)
            if key in LIST_FIELDS:
                row[key] = as_list(value, key)
            elif key in BOOL_FIELDS:
                row[key] = as_bool(value)
            elif key in INT_FIELDS:
                row[key] = as_int(value, 0)
            else:
                row[key] = as_text(value)

        if sheet_name == "songs":
            album = albums_by_id.get(row["albumId"])
            if album:
                if not row["albumTitle"]:
                    row["albumTitle"] = album.get("title", "")
                if not row["releaseDate"]:
                    row["releaseDate"] = album.get("releaseDate", "")
                if not row["year"]:
                    row["year"] = as_int(album.get("year"), 0)
                if not row["cover"]:
                    row["cover"] = album.get("cover", "")
            if row["persona"]:
                row["unitIds"] = []
        if sheet_name == "videos" and not row["year"] and row["date"]:
            row["year"] = as_int(row["date"][:4], 0)
        if sheet_name == "miniteen":
            member = members_by_id.get(row["memberId"])
            row["memberName"] = member.get("stageName", "") if member else ""
        output.append(row)
    return output


# --------------------------------------------------------------------------
# validation
# --------------------------------------------------------------------------

def validate(dataset):
    errors = []
    warnings = []

    def ids(name):
        return {item.get("id") for item in dataset[name] if item.get("id")}

    for sheet_name, columns in FIELDS.items():
        items = dataset[sheet_name]
        seen = set()
        for item in items:
            item_id = item.get("id", "")
            if not item_id:
                errors.append("%s: row without id (%s)" % (sheet_name, item.get("title") or item.get("name") or "?"))
                continue
            if item_id in seen:
                errors.append("%s: duplicate id '%s'" % (sheet_name, item_id))
            seen.add(item_id)
            if "title" in item and not item.get("title") and sheet_name != "members":
                warnings.append("%s/%s: empty title" % (sheet_name, item_id))
            for key in columns:
                value = item.get(key)
                if key in URL_FIELDS and value and not is_url_or_path(value):
                    warnings.append("%s/%s: %s does not look like a URL or /path (%s)" % (sheet_name, item_id, key, value))
                if key in {"appleMusicUrl", "spotifyUrl", "youtubeUrl", "bilibiliUrl", "shopUrl", "noticeUrl"} and not value:
                    warnings.append("%s/%s: %s is empty — the button will be hidden" % (sheet_name, item_id, key))

    member_ids = ids("members")
    unit_ids = ids("units")
    album_ids = ids("albums")

    if len(dataset["members"]) != 13:
        warnings.append("members: expected 13 rows, found %d" % len(dataset["members"]))
    if not dataset["units"]:
        errors.append("units: no rows")
    if not dataset["songs"]:
        errors.append("songs: no rows")

    for member in dataset["members"]:
        for uid in member["unitIds"]:
            if uid not in unit_ids:
                errors.append("members/%s: unknown unitId '%s'" % (member["id"], uid))
        if member["birthday"] and not re.match(r"^\d{4}-\d{2}-\d{2}$", member["birthday"]):
            warnings.append("members/%s: birthday should be YYYY-MM-DD" % member["id"])

    for unit in dataset["units"]:
        if unit["type"] not in {"fixed", "special", "project"}:
            errors.append("units/%s: type must be fixed/special/project, got '%s'" % (unit["id"], unit["type"]))
        for mid in unit["memberIds"]:
            if mid not in member_ids:
                errors.append("units/%s: unknown memberId '%s'" % (unit["id"], mid))

    for album in dataset["albums"]:
        if album["year"] < 2010 or album["year"] > 2035:
            warnings.append("albums/%s: suspicious year %s" % (album["id"], album["year"]))
        if album["releaseDate"] and not re.match(r"^\d{4}-\d{2}-\d{2}$", album["releaseDate"]):
            warnings.append("albums/%s: releaseDate should be YYYY-MM-DD" % album["id"])

    for song in dataset["songs"]:
        if song["albumId"] and song["albumId"] not in album_ids:
            errors.append("songs/%s: unknown albumId '%s'" % (song["id"], song["albumId"]))
        if not song["albumId"] and not song["albumTitle"]:
            warnings.append("songs/%s: no albumId and no albumTitle (non-album single?)" % song["id"])
        for mid in song["memberIds"]:
            if mid not in member_ids:
                errors.append("songs/%s: unknown memberId '%s'" % (song["id"], mid))
        for uid in song["unitIds"]:
            if uid not in unit_ids:
                errors.append("songs/%s: unknown unitId '%s'" % (song["id"], uid))
        if song["persona"] and song["unitIds"]:
            errors.append("songs/%s: persona records must not belong to a unit" % song["id"])
        if len(song["memberIds"]) == 1 and song["unitIds"]:
            warnings.append("songs/%s: solo record also filed under a unit" % song["id"])

    for video in dataset["videos"]:
        for mid in video["memberIds"]:
            if mid not in member_ids:
                errors.append("videos/%s: unknown memberId '%s'" % (video["id"], mid))
        for uid in video["unitIds"]:
            if uid not in unit_ids:
                errors.append("videos/%s: unknown unitId '%s'" % (video["id"], uid))
        if video["type"] not in {"MV", "Practice", "Stage", "Concert", "Behind"}:
            warnings.append("videos/%s: unexpected type '%s'" % (video["id"], video["type"]))

    for item in dataset["variety"]:
        for mid in item["memberIds"]:
            if mid not in member_ids:
                errors.append("variety/%s: unknown memberId '%s'" % (item["id"], mid))
        for uid in item["unitIds"]:
            if uid not in unit_ids:
                errors.append("variety/%s: unknown unitId '%s'" % (item["id"], uid))

    for character in dataset["miniteen"]:
        if character["memberId"] not in member_ids:
            errors.append("miniteen/%s: unknown memberId '%s'" % (character["id"], character["memberId"]))

    links = dataset["site"].get("links", {})
    for key, value in links.items():
        if value and not is_url_or_path(value):
            errors.append("site: links.%s is not a URL" % key)
    if dataset["site"].get("memberCount") not in (13, None):
        warnings.append("site: memberCount should be 13")

    return errors, warnings


# --------------------------------------------------------------------------
# write
# --------------------------------------------------------------------------

def write_json(path, payload):
    tmp = path.with_suffix(path.suffix + ".tmp")
    with tmp.open("w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    tmp.replace(path)


def main():
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            try:
                stream.reconfigure(encoding="utf-8")
            except Exception:
                pass
    parser = argparse.ArgumentParser(description="Validate an Excel workbook and export the archive JSON files.")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="xlsx workbook (default: data/archive.xlsx)")
    parser.add_argument("--out-dir", default=str(DATA_DIR), help="JSON output directory (default: src/data)")
    parser.add_argument("--template", action="store_true", help="write a workbook seeded from current JSON")
    parser.add_argument("--force", action="store_true", help="overwrite an existing template/output file")
    parser.add_argument("--check", action="store_true", help="validate only, do not write JSON")
    parser.add_argument("--strict", action="store_true", help="treat warnings as errors")
    args = parser.parse_args()

    if args.template:
        target = Path(args.input)
        if target.exists() and not args.force:
            sys.stderr.write("[error] %s exists. Re-run with --force to overwrite.\n" % target)
            return 2
        build_template(target)
        print("[ok] template written: %s" % target)
        print("     edit the sheets, then run: py scripts/excel_to_json.py")
        return 0

    source = Path(args.input)
    if not source.exists():
        sys.stderr.write(
            "[error] workbook not found: %s\n"
            "        create one first: py scripts/excel_to_json.py --template\n" % source
        )
        return 2

    try:
        wb = load_workbook(source, data_only=True)
    except Exception as exc:  # noqa: BLE001
        sys.stderr.write("[error] cannot open workbook: %s\n" % exc)
        return 2

    albums = normalize("albums", read_sheet(wb, "albums"), {}, {})
    albums_by_id = {item["id"]: item for item in albums if item.get("id")}
    members = normalize("members", read_sheet(wb, "members"), albums_by_id, {})
    members_by_id = {item["id"]: item for item in members if item.get("id")}

    dataset = {
        "members": merge_preserved(members, load_collection("members")),
        "units": merge_preserved(normalize("units", read_sheet(wb, "units"), albums_by_id, members_by_id), load_collection("units")),
        "albums": merge_preserved(albums, load_collection("albums")),
        "songs": merge_preserved(normalize("songs", read_sheet(wb, "songs"), albums_by_id, members_by_id), load_collection("songs")),
        "videos": merge_preserved(normalize("videos", read_sheet(wb, "videos"), albums_by_id, members_by_id), load_collection("videos")),
        "variety": merge_preserved(normalize("variety", read_sheet(wb, "variety"), albums_by_id, members_by_id), load_collection("variety")),
        "miniteen": merge_preserved(normalize("miniteen", read_sheet(wb, "miniteen"), albums_by_id, members_by_id), load_collection("miniteen")),
        "merch": merge_preserved(normalize("merch", read_sheet(wb, "merch"), albums_by_id, members_by_id), load_collection("merch")),
        "site": site_from_rows(read_sheet(wb, "site")),
    }

    errors, warnings = validate(dataset)
    for warning in warnings:
        print("[warn] %s" % warning)
    for error in errors:
        print("[error] %s" % error)

    if errors or (args.strict and warnings):
        print("\n[failed] %d error(s), %d warning(s). Nothing written." % (len(errors), len(warnings)))
        return 1

    print(
        "\n[valid] members %d · units %d · albums %d · songs %d · videos %d · variety %d · miniteen %d · merch %d"
        % tuple(len(dataset[key]) for key in ("members", "units", "albums", "songs", "videos", "variety", "miniteen", "merch"))
    )
    if args.check:
        print("[check] no files written (--check)")
        return 0

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    # one timestamped snapshot of the previous JSON, once per run
    backup = out_dir / ".backup" / datetime.now().strftime("%Y%m%d-%H%M%S")
    existing = list(out_dir.glob("*.json"))
    if existing:
        backup.mkdir(parents=True, exist_ok=True)
        for path in existing:
            shutil.copy2(path, backup / path.name)

    music = OrderedDict()
    music["albums"] = dataset["albums"]
    music["songs"] = dataset["songs"]

    write_json(out_dir / "members.json", dataset["members"])
    write_json(out_dir / "units.json", dataset["units"])
    write_json(out_dir / "music.json", music)
    write_json(out_dir / "videos.json", dataset["videos"])
    write_json(out_dir / "variety.json", dataset["variety"])
    write_json(out_dir / "miniteen.json", dataset["miniteen"])
    write_json(out_dir / "merch.json", dataset["merch"])
    write_json(out_dir / "site.json", dataset["site"])

    print("[ok] wrote 8 JSON files to %s" % out_dir)
    if existing:
        print("[backup] previous JSON: %s" % backup)
    print("       next: npm run typecheck && npm run build")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
