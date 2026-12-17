# SEVENTEEN ARCHIVE — 专辑封面文件对照表

> 生成日期：2026-12-08  
> 用途：给 Muse 读取专辑封面与专辑名的对应关系。  
> 数据源：`src/data/music.json`（36 张专辑）

## 先看这里

`public/images/albums/` 现有 **35 个韩语/特别专辑封面文件**（对应 `music.json` 的 **36 张专辑条目**），统一为 **640 × 640**，共 **2.06 MB**；另新增 **11 张日本发行封面** `jp-*.webp`，同样 640 × 640，约 **0.48 MB**。合计 **46 个 WebP**。

当前站点实际引用的是 PLEDIS 原始数字文件名（如 `1943.webp`），**没有物理改名**。原因是同一张封面会被专辑、歌曲、视频、成员页多处引用；直接改文件名需要同步 100 多处 JSON 与 Excel，而且 `18369.webp` 同时被两张专辑共用。

因此本表提供 **当前文件名 → 建议语义文件名** 的完整映射。Muse 用第 7 列「当前文件」识别现有素材，用第 8 列「建议文件名」作为之后统一重命名时的目标名。

机器可读版本：`data/album_cover_map.csv`（UTF-8 BOM，可直接用 Excel 打开）。

## 日本发行封面（新增 11 张）

日本专辑、单曲、EP 的封面已单独整理到 **`JP_ALBUM_COVER_MAP.md`**，页面文件位于 `public/images/albums/jp-*.webp`，命名副本位于 `album-covers-named/JP-*.webp`，封面总览为 `album-covers-named/JP-COVERS-CONTACT-SHEET.jpg`。

这 11 张目前属于**独立素材**，尚未写入 `src/data/music.json`，因此不改变现有 36 张专辑的站点专辑架、歌曲统计和 Excel 工作簿；如果要把日专并入站点，需要另外补 `albums` 与 `songs` 记录。

演唱会与 CARAT LAND 的封面不在本表范围内，见 **`LIVE_COVER_MAP.md`**（9 张演唱会 + 12 张克拉岛，含本地原图路径与场次说明）。

## 使用建议

- **只想识别图片**：看「当前文件」列，路径统一为 `/images/albums/<文件名>`。
- **想让文件名可读**：以「建议文件名」列为准；全部为 ASCII、无空格、可直接用于 URL。
- **如果实际重命名**：必须同时更新 `src/data/*.json`、`data/archive.xlsx` 和 `out/` 构建产物。
- **共享封面**：`18369.webp` 同时用于 `吉BOARD (Gilboard)` 与 `PI CHEOLIN · Special Stage Archive`。

## 对照表

| # | 年份 | 专辑名 | 专辑 ID | 艺人 | 类型 | 当前文件 | 建议文件名 | JSON 引用 | 备注 |
| ---: | ---: | --- | --- | --- | --- | --- | --- | ---: | --- |
| 1 | 2015 | 17 CARAT | `a-17carat` | SEVENTEEN | 1st Mini Album | `1943.webp` | `17-CARAT.webp` | 3 |  |
| 2 | 2015 | BOYS BE | `a-boysbe` | SEVENTEEN | 2nd Mini Album | `1944.webp` | `BOYS-BE.webp` | 2 |  |
| 3 | 2015 | Q&A | `a-qa` | SEVENTEEN | Digital Single | `1945.webp` | `QandA.webp` | 1 |  |
| 4 | 2016 | Love & Letter | `a-loveletter` | SEVENTEEN | 1st Album | `1946.webp` | `Love-and-Letter.webp` | 2 |  |
| 5 | 2016 | Love & Letter Repackage | `a-loveletter-re` | SEVENTEEN | Repackage | `1947.webp` | `Love-and-Letter-Repackage.webp` | 3 |  |
| 6 | 2016 | Going Seventeen | `a-going17` | SEVENTEEN | 3rd Mini Album | `1948.webp` | `Going-Seventeen.webp` | 2 |  |
| 7 | 2017 | Al1 | `a-al1` | SEVENTEEN | 4th Mini Album | `1949.webp` | `Al1.webp` | 4 |  |
| 8 | 2017 | TEEN, AGE | `a-teenage` | SEVENTEEN | 2nd Album | `1950.webp` | `TEEN-AGE.webp` | 4 |  |
| 9 | 2018 | Director's Cut | `a-directorscut` | SEVENTEEN | Special Album | `3459.webp` | `Directors-Cut.webp` | 2 |  |
| 10 | 2018 | Just Do It | `a-justdoit` | BSS | BSS Digital Single | `4043.webp` | `Just-Do-It.webp` | 2 |  |
| 11 | 2018 | You Make My Day | `a-youmakemyday` | SEVENTEEN | 5th Mini Album | `7023.webp` | `You-Make-My-Day.webp` | 2 |  |
| 12 | 2019 | You Made My Dawn | `a-youmadedawn` | SEVENTEEN | 6th Mini Album | `7602.webp` | `You-Made-My-Dawn.webp` | 3 |  |
| 13 | 2019 | HIT | `a-hit` | SEVENTEEN | Digital Single | `8039.webp` | `HIT.webp` | 2 |  |
| 14 | 2019 | An Ode | `a-anode` | SEVENTEEN | 3rd Album | `8465.webp` | `An-Ode.webp` | 6 |  |
| 15 | 2020 | Heng:garae | `a-hengarae` | SEVENTEEN | 7th Mini Album | `8901.webp` | `Henggarae.webp` | 5 |  |
| 16 | 2020 | ; [Semicolon] | `a-semicolon` | SEVENTEEN | Special Album | `9040.webp` | `Semicolon.webp` | 3 |  |
| 17 | 2021 | Your Choice | `a-yourchoice` | SEVENTEEN | 8th Mini Album | `9507.webp` | `Your-Choice.webp` | 3 |  |
| 18 | 2021 | Attacca | `a-attacca` | SEVENTEEN | 9th Mini Album | `9827.webp` | `Attacca.webp` | 5 |  |
| 19 | 2022 | Darl+ing | `a-darling` | SEVENTEEN | Digital Single | `10213.webp` | `Darling.webp` | 2 |  |
| 20 | 2022 | Face the Sun | `a-facetsun` | SEVENTEEN | 4th Album | `10522.webp` | `Face-the-Sun.webp` | 6 |  |
| 21 | 2022 | Sector 17 | `a-sector17` | SEVENTEEN | Repackage | `11517.webp` | `Sector-17.webp` | 3 |  |
| 22 | 2023 | SECOND WIND | `a-secondwind` | BSS | BSS 1st Single Album | `11521.webp` | `SECOND-WIND.webp` | 3 |  |
| 23 | 2023 | FML | `a-fml` | SEVENTEEN | 10th Mini Album | `11530.webp` | `FML.webp` | 6 |  |
| 24 | 2023 | SEVENTEENTH HEAVEN | `a-seventeenthheaven` | SEVENTEEN | 11th Mini Album | `12431.webp` | `SEVENTEENTH-HEAVEN.webp` | 4 |  |
| 25 | 2024 | 17 IS RIGHT HERE | `a-17righthere` | SEVENTEEN | Best Album | `13402.webp` | `17-IS-RIGHT-HERE.webp` | 1 |  |
| 26 | 2024 | THIS MAN | `a-this-man` | JEONGHAN X WONWOO | JxW 1st Single Album | `13795.webp` | `THIS-MAN.webp` | 3 |  |
| 27 | 2024 | SPILL THE FEELS | `a-spillthefeels` | SEVENTEEN | 12th Mini Album | `14749.webp` | `SPILL-THE-FEELS.webp` | 5 |  |
| 28 | 2025 | TELEPARTY | `a-teleparty` | BSS | BSS 2nd Single Album | `15217.webp` | `TELEPARTY.webp` | 2 |  |
| 29 | 2025 | BEAM | `a-beam` | HOSHI X WOOZI | HxW 1st Single Album | `15331.webp` | `BEAM.webp` | 3 |  |
| 30 | 2025 | HAPPY BURSTDAY | `a-happyburstday` | SEVENTEEN | 5th Album | `16598.webp` | `HAPPY-BURSTDAY.webp` | 5 |  |
| 31 | 2025 | HYPE VIBES | `a-hypevibes` | S.COUPS X MINGYU | CxM 1st Mini Album | `16798.webp` | `HYPE-VIBES.webp` | 3 |  |
| 32 | 2026 | 소야곡 (Serenade) | `a-dxs-soyagok` | DK X SEUNGKWAN | DxS 1st Mini Album | `17255.webp` | `Soyagok-Serenade.webp` | 5 |  |
| 33 | 2026 | V8 | `a-v8` | THE 8 X VERNON | V8 1st Mini Album | `18327.webp` | `V8.webp` | 5 |  |
| 34 | 2026 | 吉BOARD (Gilboard) | `a-gilboard` | PI CHEOLIN | Pi Cheolin 1st Mini Album | `18369.webp` | `Gilboard.webp` | 11 | 与 PI CHEOLIN · Special Stage Archive 共用同一封面文件 |
| 35 | 2026 | DREAMSCAPE | `a-dreamscape` | JEONGHAN X JOSHUA | JxJ 1st Mini Album | `18952.webp` | `DREAMSCAPE.webp` | 5 |  |
| 36 | 2026 | PI CHEOLIN · Special Stage Archive | `a-picheolin-specials` | SEVENTEEN | Special Archive | `18369.webp` | `PI-CHEOLIN-Special-Stage-Archive.webp` | 11 | 与 吉BOARD (Gilboard) 共用同一封面文件 |

## 共享封面

- `18369.webp` → **吉BOARD (Gilboard)** / **PI CHEOLIN · Special Stage Archive**

## 命名规则

建议文件名遵循以下规则，便于跨平台、URL 与 Git 使用：

1. 保留专辑名的可读性，但只使用 ASCII 字母、数字和连字符。
2. `&` → `and`，`'` 删除，`;`、`[]`、`()` 删除或改为连字符。
3. 非拉丁标题使用官方英文副标题或通用罗马化（如 `소야곡 (Serenade)` → `Soyagok-Serenade`）。
4. 不添加年份前缀，避免与专辑名本身重复；排序由数据中的 `releaseDate` 负责。
5. 扩展名统一为 `.webp`。

## 当前文件索引

```text
public/images/albums/
├─ 10213.webp   → Darl+ing
├─ 10522.webp   → Face the Sun
├─ 11517.webp   → Sector 17
├─ 11521.webp   → SECOND WIND
├─ 11530.webp   → FML
├─ 12431.webp   → SEVENTEENTH HEAVEN
├─ 13402.webp   → 17 IS RIGHT HERE
├─ 13795.webp   → THIS MAN
├─ 14749.webp   → SPILL THE FEELS
├─ 15217.webp   → TELEPARTY
├─ 15331.webp   → BEAM
├─ 16598.webp   → HAPPY BURSTDAY
├─ 16798.webp   → HYPE VIBES
├─ 17255.webp   → 소야곡 (Serenade)
├─ 18327.webp   → V8
├─ 18369.webp   → 吉BOARD (Gilboard)
├─ 18369.webp   → PI CHEOLIN · Special Stage Archive
├─ 18952.webp   → DREAMSCAPE
├─ 1943.webp    → 17 CARAT
├─ 1944.webp    → BOYS BE
├─ 1945.webp    → Q&A
├─ 1946.webp    → Love & Letter
├─ 1947.webp    → Love & Letter Repackage
├─ 1948.webp    → Going Seventeen
├─ 1949.webp    → Al1
├─ 1950.webp    → TEEN, AGE
├─ 3459.webp    → Director's Cut
├─ 4043.webp    → Just Do It
├─ 7023.webp    → You Make My Day
├─ 7602.webp    → You Made My Dawn
├─ 8039.webp    → HIT
├─ 8465.webp    → An Ode
├─ 8901.webp    → Heng:garae
├─ 9040.webp    → ; [Semicolon]
├─ 9507.webp    → Your Choice
├─ 9827.webp    → Attacca
```

---

*本表由 `scripts/export_album_cover_map.py` 生成；新增专辑后重新运行即可更新。*
