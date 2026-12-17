# SEVENTEEN 2026 单曲 / Side Release 封面

> 整理日期：2026-12-10  
> 用途：给 Muse 读取这 6 张封面的文件位置、发行信息与“哪些是新找到的”。  
> 来源上下文：Spotify 艺人 Discography 列表截图（`One - Spotify Singles` / `吉BOARD` / `Feel Me` / `Tiny Light` / `Serenade` / `Where love passed`）。

## 先看这里

- 6 张封面已统一放进 **`assets/pledis-originals/singles-2026/`**，全部为 **1200 × 1200**，共 6 张，另有 1 张视觉总览。
- **真正新找到的是 2 张**：`One - Spotify Singles`、`Feel Me`。  
  另外 4 张此前已有封面：`吉BOARD`、`Tiny Light`、`Serenade`、`Where love passed`。
- `Serenade` 这次补了一张 1200 的高清源图；站点原本已有 640 的 `17255.webp`，内容相同。
- 站内可直接使用的新增 WebP 副本只有 2 张：
  - `album-covers-named/DxS-One-Spotify-Singles.webp`
  - `album-covers-named/DxS-Feel-Me.webp`

![2026 单曲封面总览](assets/pledis-originals/singles-2026/SINGLES-2026-CONTACT-SHEET.jpg)

## 总览

| # | 发行 | 艺人 | 发行日 | 类型 | 状态 | 1200 源文件 | 站点 / 既有文件 |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 01 | One - Spotify Singles | DxS (DK × SEUNGKWAN) | 2026-08-10 | Spotify Single | **新找到** | `assets/pledis-originals/singles-2026/01-One-Spotify-Singles-DxS-2026.jpg` | 尚未进入站点数据 |
| 02 | 吉BOARD (Gilboard) | PI CHEOLIN | 2026-08-03 | 1st Mini Album | 已有 | `assets/pledis-originals/singles-2026/02-Gilboard-PiCheolin-2026.jpg` | `public/images/albums/18369.webp`；`album-covers-named/Gilboard.webp` |
| 03 | Feel Me | DxS (DK × SEUNGKWAN) | 2026-04-13 | Single | **新找到** | `assets/pledis-originals/singles-2026/03-Feel-Me-DxS-2026.jpg` | 尚未进入站点数据 |
| 04 | Tiny Light | SEVENTEEN | 2026-02-27 | Digital Single | 已有 | `assets/pledis-originals/singles-2026/04-Tiny-Light-Seventeen-2026.jpg` | `public/images/albums/jp-tiny-light.webp`；`album-covers-named/JP-TINY-LIGHT.webp` |
| 05 | Serenade | DxS (DK × SEUNGKWAN) | 2026-01-12 | 1st Mini Album | 已有（补高清） | `assets/pledis-originals/singles-2026/05-Serenade-DxS-2026.jpg` | `public/images/albums/17255.webp`；`album-covers-named/Soyagok-Serenade.webp` |
| 06 | Where love passed | SEVENTEEN | 2025-07-14 | Digital Single | 已有 | `assets/pledis-originals/singles-2026/06-Where-love-passed-Seventeen-2025.jpg` | `public/images/albums/jp-where-love-passed.webp`；`album-covers-named/JP-WHERE-LOVE-PASSED.webp` |

## 逐张说明

### 01. One - Spotify Singles — DxS

- 发行：2026-08-10；1 首；Spotify Singles 企划，同时是 T1 官方应援曲。
- 这是 Spotify 独家发行，**Apple Music 没有对应条目**。如果 Muse 把它加进 `music.json`，建议把 `appleMusicUrl` 留空；现有 `PlatformButton` 会自动隐藏 Apple Music 按钮。
- 封面来自 Spotify 提供给媒体的官方 1200 × 1200 artwork（Sports Khan 报道图）。
- 链接：
  - Spotify：<https://open.spotify.com/track/6xOoHI8ap5SFkDiBLb3ucf>
  - 报道图源：<https://sports.khan.co.kr/article/202608111915003>

### 02. 吉BOARD (Gilboard) — PI CHEOLIN

- 发行：2026-08-03；PI CHEOLIN（DINO 的 alter ego）1st Mini Album。
- 站点已有 `a-gilboard`，封面文件为 `18369.webp`；这张 1200 图是同一封面的高清源，不是新发行。
- 不要把 `PI CHEOLIN` 当作第 14 名成员：站点用 `persona: "PI CHEOLIN"` 标签聚合，成员仍是 DINO。
- 链接：<https://music.apple.com/us/album/6791119478>

### 03. Feel Me — DxS

- 发行：2026-04-13；Single；2 轨（原曲 + Inst.）。
- 封面是 Apple Music 该单曲的 `essential;` 系列视觉，不是成员写真；这是官方单曲封面。
- 站点目前没有 `Feel Me`，可作为 DxS 单曲补入。
- 链接：<https://music.apple.com/us/album/1888098539>

### 04. Tiny Light — SEVENTEEN

- 发行：2026-02-27；日本数字单曲；1 首。
- 已有 640 WebP；本次补 1200 JPG 源图。
- 链接：<https://music.apple.com/jp/album/1877599751>

### 05. Serenade — DxS

- 发行：2026-01-12；DxS 1st Mini Album；6 首。
- 站点已有 `a-dxs-soyagok`，封面为 `17255.webp`；`Soyagok-Serenade.webp` 与本次 1200 图内容一致，仅分辨率不同。
- 这不是新封面，只是补了高清源图；若只做网页展示，继续用 640 WebP 即可。
- 链接：<https://music.apple.com/us/album/1860810936>

### 06. Where love passed — SEVENTEEN

- 发行：2025-07-14；日本数字单曲；1 首。
- 已有 `jp-where-love-passed.webp`；本次补 1200 JPG 源图。
- 链接：<https://music.apple.com/jp/album/1824608406>

## 给 Muse 的使用建议

1. **只补 2 条新数据**：`One - Spotify Singles` 与 `Feel Me`；其余 4 张只需在视觉素材库中引用。
2. 如果新增 DxS 单曲，建议 ID：
   - `a-dxs-one`（One - Spotify Singles）
   - `a-dxs-feel-me`（Feel Me）
   - 已存在的 `a-dxs-soyagok` 不要重复创建。
3. `One` 是 Spotify 独家：不要为它编造 Apple Music 链接；这正好是现有“链接为空自动隐藏”的适用场景。
4. `吉BOARD` 继续归在 PI CHEOLIN / DINO 的 persona 线，不要归到 OT13 专辑架。
5. 若只是“给 Muse 看封面”，直接读本文件 + `assets/pledis-originals/singles-2026/` 即可，不必改 `src/data/music.json`。

## 文件清单

```text
assets/pledis-originals/singles-2026/
├─ 01-One-Spotify-Singles-DxS-2026.jpg          # 1200 × 1200
├─ 02-Gilboard-PiCheolin-2026.jpg               # 1200 × 1200
├─ 03-Feel-Me-DxS-2026.jpg                      # 1200 × 1200
├─ 04-Tiny-Light-Seventeen-2026.jpg             # 1200 × 1200
├─ 05-Serenade-DxS-2026.jpg                     # 1200 × 1200
├─ 06-Where-love-passed-Seventeen-2025.jpg      # 1200 × 1200
└─ SINGLES-2026-CONTACT-SHEET.jpg               # 1800 × 1580
```

站内 WebP 副本：

```text
album-covers-named/DxS-One-Spotify-Singles.webp   # 1000 × 1000
album-covers-named/DxS-Feel-Me.webp               # 1000 × 1000
```

## 已并入原专辑封面文件夹

六张 1200 高清图已经复制到 `album-covers-named/`，与之前的专辑封面放在一起；原文件仍保留在 `assets/pledis-originals/singles-2026/`：

```text
album-covers-named/
├─ SINGLES-2026-01-One-Spotify-Singles.jpg
├─ SINGLES-2026-02-Gilboard.jpg
├─ SINGLES-2026-03-Feel-Me.jpg
├─ SINGLES-2026-04-Tiny-Light.jpg
├─ SINGLES-2026-05-Serenade.jpg
├─ SINGLES-2026-06-Where-Love-Passed.jpg
└─ SINGLES-2026-CONTACT-SHEET.jpg
```

其中 02、04、05、06 与既有 WebP 是同一封面；加 `SINGLES-2026-` 前缀是为了让 Muse 按批次识别，不代表四张新发行。

机器可读映射：`data/singles_2026_cover_map.csv`。

## 来源与版权

- 封面版权归 **PLEDIS Entertainment / HYBE / Spotify** 各自权利人所有；本目录仅用于非商业粉丝档案与 Muse 的视觉参考。
- `One` 的 1200 图为 Spotify 官方新闻物料（Sports Khan 发布）；`Feel Me`、`Serenade`、`Tiny Light`、`Where love passed`、`吉BOARD` 为 Apple Music 官方封面。
- 发行信息以 Apple Music / Spotify / PLEDIS 官方为准；`One` 的 Spotify 独家属性已在上面单独标注。
