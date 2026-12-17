# -*- coding: utf-8 -*-
"""
把官方图库原图批量转存为高质量 WebP 存档。

- 输入：assets\\pledis-originals\\（原图，不改动、不删除）
- 输出：assets\\pledis-archive-webp\\（同名 .webp，保留子文件夹结构）
- 参数：WebP 质量 90，最长边不超过 2560 像素（只缩小、不放大）
- GIF 动图原样复制，不转格式（避免丢动画）
- 已转好的文件自动跳过，中途关掉再跑会接着转

用法（在项目根目录 D:\\Desktop\\SVT\\SVTWEB 下）：
    py archive_to_webp.py
"""

import os
import shutil
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    print("缺少 Pillow 库，请先运行：py -m pip install Pillow")
    sys.exit(1)

# 脚本放在项目根目录时，按相对路径找；也可以改成绝对路径
BASE = os.path.dirname(os.path.abspath(__file__))
SRC_DIR = os.path.join(BASE, "assets", "pledis-originals")
DST_DIR = os.path.join(BASE, "assets", "pledis-archive-webp")

QUALITY = 90
MAX_EDGE = 2560
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tif", ".tiff"}


def human(n):
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024:
            return "%.1f %s" % (n, unit)
        n /= 1024.0
    return "%.1f TB" % n


def convert_one(src, dst):
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)  # 按 EXIF 方向摆正，避免照片躺倒
        if max(im.size) > MAX_EDGE:
            im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")  # 保留透明
        else:
            im = im.convert("RGB")
        im.save(dst, "WEBP", quality=QUALITY, method=6)


def main():
    if not os.path.isdir(SRC_DIR):
        print("找不到原图文件夹：%s" % SRC_DIR)
        print("请把本脚本放在项目根目录（和 assets 文件夹同一层）再运行。")
        sys.exit(1)

    todo = []
    for root, _dirs, files in os.walk(SRC_DIR):
        for name in files:
            src = os.path.join(root, name)
            rel = os.path.relpath(src, SRC_DIR)
            ext = os.path.splitext(name)[1].lower()
            if ext == ".gif":
                dst = os.path.join(DST_DIR, rel)  # GIF 原样复制
            elif ext in IMAGE_EXTS:
                dst = os.path.join(DST_DIR, os.path.splitext(rel)[0] + ".webp")
            else:
                continue  # 其他文件（如 .json、.txt）跳过
            todo.append((src, dst, ext))

    total = len(todo)
    print("共找到 %d 张图，开始转换（已转好的会自动跳过）..." % total)

    done = skipped = copied = 0
    failed = []
    src_bytes = dst_bytes = 0

    for i, (src, dst, ext) in enumerate(todo, 1):
        src_bytes += os.path.getsize(src)
        if os.path.exists(dst) and os.path.getsize(dst) > 0:
            skipped += 1
            dst_bytes += os.path.getsize(dst)
            continue
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        try:
            if ext == ".gif":
                shutil.copy2(src, dst)
                copied += 1
            else:
                convert_one(src, dst)
                done += 1
            dst_bytes += os.path.getsize(dst)
        except Exception as e:
            failed.append((src, str(e)))
            if os.path.exists(dst):
                os.remove(dst)  # 删掉半成品，下次重跑会重试
        if i % 100 == 0 or i == total:
            print("  进度 %d/%d" % (i, total))

    print("")
    print("完成：新转 %d 张，GIF 原样复制 %d 张，跳过已转 %d 张，失败 %d 张"
          % (done, copied, skipped, len(failed)))
    print("原图总大小：%s" % human(src_bytes))
    print("存档总大小：%s（%s）" % (human(dst_bytes), DST_DIR))
    if failed:
        print("")
        print("以下文件转换失败，原图未动，可重跑本脚本重试：")
        for src, err in failed:
            print("  %s（%s）" % (src, err))
    print("")
    print("请先抽查几张存档图确认清晰度没问题，再决定删原图或挪到网盘备份。")


if __name__ == "__main__":
    main()
