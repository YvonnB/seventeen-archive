# -*- coding: utf-8 -*-
"""
把演唱会海报原图打包成一个小文件夹，方便上传给 Muse 加入网站。

- 输入：assets\\pledis-originals\\concert\\（以这里的文件清单为准）
        如果 assets\\pledis-archive-webp\\concert\\ 里已有同名 WebP 存档，
        优先读那份（更小、更快），没有的才读原图。
- 输出：项目根目录下新建 concert-upload\\ 文件夹，里面有：
        webp\\            每张图转好的 WebP（最长边 1200、质量 82、不裁切）
        manifest.csv     清单：原文件名、原尺寸、输出文件名、大小、是否已在网站使用
        contact-sheet*.jpg  带文件名的缩略图对照表，方便逐张认是哪一巡
- 原图只读，不改动、不删除。

用法（把本脚本放在项目根目录 D:\\Desktop\\SVT\\SVTWEB 下，和 assets 同一层）：
    py concert_posters_pack.py
跑完后把 concert-upload 文件夹压缩为 ZIP，拖到对话框里发给 Muse 即可，
不用再传原图文件夹。
"""

import csv
import os
import sys

try:
    from PIL import Image, ImageDraw, ImageFont, ImageOps
except ImportError:
    print("缺少 Pillow 库，请先运行：py -m pip install Pillow")
    sys.exit(1)

# 有一张原图约 1.09 亿像素，会触发 Pillow 的防爆警告；这里是自己找的图，放行。
Image.MAX_IMAGE_PIXELS = None

BASE = os.path.dirname(os.path.abspath(__file__))
ORIG_DIR = os.path.join(BASE, "assets", "pledis-originals", "concert")
ARCHIVE_DIR = os.path.join(BASE, "assets", "pledis-archive-webp", "concert")
OUT_DIR = os.path.join(BASE, "concert-upload")
WEBP_DIR = os.path.join(OUT_DIR, "webp")

MAX_EDGE = 1200
QUALITY = 82
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tif", ".tiff", ".gif"}

# 已经在网站演唱会页用上的图（文件名按原图文件夹里的写法），清单里会标出来，
# 这样剩下的就是待补海报的候选，不会重复对号。
ALREADY_USED = {
    "diamond edge.jpg",
    "ode to you.jpg",
    "image.webp",
    "bethesun1.jpg",
    "bethesun.jpg",
    "follow.jpg",
    "follow again.jpg",
    "new.jpg",
    "new_encore.gif",
}


def human(n):
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024:
            return "%.1f %s" % (n, unit)
        n /= 1024.0
    return "%.1f TB" % n


def load_font(size):
    candidates = [
        r"C:\Windows\Fonts\msyh.ttc",
        r"C:\Windows\Fonts\arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                pass
    return ImageFont.load_default()


def convert_one(src, dst):
    """转一张图为 WebP，返回 (原宽, 原高, 输出宽, 输出高, 备注)。"""
    note = ""
    with Image.open(src) as im:
        orig_w, orig_h = im.size
        if getattr(im, "is_animated", False):
            note = "动图，只取第一帧"
            im.seek(0)
        # JPEG 大图先按草稿模式解码，省内存（32 位 Python 尤其重要）
        try:
            im.draft("RGB", (MAX_EDGE, MAX_EDGE))
        except Exception:
            pass
        im = ImageOps.exif_transpose(im)
        if max(im.size) > MAX_EDGE:
            im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
        else:
            im = im.convert("RGB")
        out_w, out_h = im.size
        im.save(dst, "WEBP", quality=QUALITY, method=6)
    return orig_w, orig_h, out_w, out_h, note


def make_contact_sheets(rows):
    """rows: [(原文件名, webp 路径)]，生成带文件名的缩略图对照表。"""
    cols, per_sheet = 4, 24
    thumb_w, thumb_h, label_h, pad = 320, 320, 44, 10
    font = load_font(19)
    sheets = []
    for start in range(0, len(rows), per_sheet):
        batch = rows[start:start + per_sheet]
        n_rows = (len(batch) + cols - 1) // cols
        sheet_w = cols * (thumb_w + pad) + pad
        sheet_h = n_rows * (thumb_h + label_h + pad) + pad
        sheet = Image.new("RGB", (sheet_w, sheet_h), (247, 243, 238))
        draw = ImageDraw.Draw(sheet)
        for i, (name, path) in enumerate(batch):
            x = pad + (i % cols) * (thumb_w + pad)
            y = pad + (i // cols) * (thumb_h + label_h + pad)
            try:
                with Image.open(path) as im:
                    im = im.convert("RGB")
                    im.thumbnail((thumb_w, thumb_h), Image.LANCZOS)
                    sheet.paste(im, (x + (thumb_w - im.width) // 2, y))
            except Exception:
                draw.rectangle([x, y, x + thumb_w, y + thumb_h],
                               outline=(200, 120, 120), width=2)
                draw.text((x + 8, y + 8), "FAILED", fill=(180, 60, 60), font=font)
            label = name if len(name) <= 34 else name[:31] + "..."
            draw.text((x + 2, y + thumb_h + 8), label, fill=(40, 40, 40), font=font)
        out_name = "contact-sheet.jpg" if len(rows) <= per_sheet \
            else "contact-sheet-%d.jpg" % (start // per_sheet + 1)
        out_path = os.path.join(OUT_DIR, out_name)
        sheet.save(out_path, "JPEG", quality=85)
        sheets.append(out_name)
    return sheets


def main():
    if not os.path.isdir(ORIG_DIR):
        print("找不到原图文件夹：%s" % ORIG_DIR)
        print("请把本脚本放在项目根目录（和 assets 文件夹同一层）再运行。")
        sys.exit(1)

    names = sorted(
        n for n in os.listdir(ORIG_DIR)
        if os.path.splitext(n)[1].lower() in IMAGE_EXTS
        and os.path.isfile(os.path.join(ORIG_DIR, n))
    )
    if not names:
        print("concert 文件夹里没有找到图片：%s" % ORIG_DIR)
        sys.exit(1)

    os.makedirs(WEBP_DIR, exist_ok=True)
    print("concert 文件夹共 %d 张图，开始转换（最长边 %d、WebP 质量 %d）..."
          % (len(names), MAX_EDGE, QUALITY))

    used_out_names = set()
    manifest = []
    contact_rows = []
    failed = []
    total_bytes = 0

    for name in names:
        stem, ext = os.path.splitext(name)
        # 优先读已转好的 WebP 存档（同名），没有才读原图
        archive_src = os.path.join(ARCHIVE_DIR, stem + ".webp")
        if os.path.exists(archive_src) and os.path.getsize(archive_src) > 0:
            src, src_kind = archive_src, "webp存档"
        else:
            src, src_kind = os.path.join(ORIG_DIR, name), "原图"

        out_name = stem + ".webp"
        if out_name.lower() in used_out_names:  # 同名不同后缀，如 NEW.jpg 与 NEW.webp
            out_name = "%s__%s.webp" % (stem, ext.lstrip(".").lower())
        used_out_names.add(out_name.lower())
        dst = os.path.join(WEBP_DIR, out_name)

        try:
            orig_w, orig_h, out_w, out_h, note = convert_one(src, dst)
            size = os.path.getsize(dst)
            total_bytes += size
            status = "已在网站使用" if name.lower() in ALREADY_USED else "待对号"
            manifest.append([name, src_kind, "%dx%d" % (orig_w, orig_h),
                             out_name, "%dx%d" % (out_w, out_h),
                             "%.0f" % (size / 1024.0), status, note])
            contact_rows.append((name, dst))
            print("  OK   %s -> webp\\%s（%s）" % (name, out_name, human(size)))
        except Exception as e:
            failed.append((name, str(e)))
            manifest.append([name, src_kind, "", "", "", "", "转换失败", str(e)])
            print("  失败 %s：%s" % (name, e))

    manifest_path = os.path.join(OUT_DIR, "manifest.csv")
    with open(manifest_path, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.writer(f)
        writer.writerow(["原文件名", "读取来源", "原尺寸", "输出文件名",
                         "输出尺寸", "大小KB", "状态", "备注"])
        writer.writerows(manifest)

    sheets = make_contact_sheets(contact_rows) if contact_rows else []

    print("")
    print("完成：成功 %d 张，失败 %d 张，WebP 合计 %s"
          % (len(contact_rows), len(failed), human(total_bytes)))
    print("输出文件夹：%s" % OUT_DIR)
    print("  - webp\\ 里是转好的图")
    print("  - manifest.csv 是清单（哪张已在网站用、哪张待对号）")
    if sheets:
        print("  - %s 是带文件名的对照表" % "、".join(sheets))
    if failed:
        print("失败的图原图未动，把上面失败那几行发给 Muse 看即可。")
    print("")
    print("下一步：右键 concert-upload 文件夹 -> 压缩为 ZIP 文件，")
    print("把 zip 拖到对话框里发给 Muse。不用再传原图文件夹。")


if __name__ == "__main__":
    main()
