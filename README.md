# SEVENTEEN ARCHIVE

SEVENTEEN 全生态档案库。一个纯静态、无后端、由本地 JSON 驱动的 Next.js 网站：从 2015 年的 *17 CARAT* 到 2026 年的 *DREAMSCAPE*，把专辑、歌曲、舞台、团综、小分队、13 位成员、MINITEEN 与周边收进同一套可筛选的档案系统。

- **框架**：Next.js 15 App Router + TypeScript + Tailwind CSS + `lucide-react`
- **导出**：`output: 'export'`，构建产物为 `out/`，可直接部署 GitHub Pages
- **数据**：`src/data/*.json` 单一数据源，`memberIds` / `unitIds` 自动聚合到成员页与小分队页
- **视觉**：纸感浅色、编辑式排版、玫瑰石英粉 `#F7CAC9` × 静谧蓝 `#92A8D1`，平台按钮使用各自品牌色
- **特别收录**：DINO 的「铁人大叔 / Pi Cheolin（피철인）」人格作为独立筛选维度，包含 *吉BOARD* 与《Billiard》特别舞台档案

> 非官方粉丝项目。所有成员照片、专辑封面与名称版权归 PLEDIS Entertainment / SEVENTEEN 所有。站内流媒体与视频链接优先使用官方频道；无法确认官方条目的早期物料使用平台搜索链接，不伪造视频 ID。

---

## 快速开始

```bash
# Node 20+（本项目在 Node 24 下构建）
npm install
npm run dev            # http://localhost:3000
npm run typecheck      # TypeScript 检查
npm run build          # 静态导出到 out/
```

Windows PowerShell 如果 npm 默认缓存在受保护目录，可先设置项目内缓存：

```powershell
$env:npm_config_cache = "$PWD\.npm-cache"
npm install
```

### 本地预览静态产物

```bash
npx serve out
# 或
py -m http.server 4173 --directory out
```

---

## 目录结构

```text
seventeen-archive/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                 # 字体、Header、Footer、全局 metadata
│  │  ├─ page.tsx                   # 首页：13 人肖像扇、Era 时间轴、Pi Cheolin
│  │  ├─ globals.css                # 设计令牌、纸感纹理、动效
│  │  ├─ members/page.tsx           # 成员索引 + 多维筛选
│  │  ├─ members/[id]/page.tsx      # 13 个静态成员页
│  │  ├─ units/page.tsx             # 小分队索引
│  │  ├─ units/[id]/page.tsx        # 11 个静态分队页
│  │  ├─ music/page.tsx             # 歌曲 + 专辑架
│  │  ├─ videos/page.tsx            # MV / 练习室 / 打歌 / 演唱会
│  │  ├─ gallery/page.tsx           # 1,446 张官方图库：年份筛选 + 灯箱
│  │  ├─ variety/page.tsx           # GOING SEVENTEEN 与团综宇宙
│  │  ├─ miniteen/page.tsx          # 13 只 MINITEEN
│  │  ├─ merch/page.tsx             # 周边图鉴
│  │  ├─ about/page.tsx             # 资料源与制作说明
│  │  └─ not-found.tsx
│  ├─ components/                   # Header / Footer / 卡片 / 筛选器 / 平台按钮
│  ├─ data/                         # 网站唯一数据源（8 个 JSON + gallery.json）
│  └─ lib/
│     ├─ types.ts                   # 全部 TypeScript Interfaces
│     ├─ data.ts                    # getter、聚合、Era、搜索索引
│     ├─ gallery.ts                 # 官方图库索引读取与年份选项
│     └─ utils.ts                   # basePath、日期、搜索 URL 等
├─ scripts/
│  ├─ excel_to_json.py              # Excel → 校验 → JSON
│  ├─ fetch_pledis_images.py        # 官方图库全量下载 + WebP 压缩 + 生成 gallery.json
│  ├─ fetch_pledis_originals.py     # 另存 5.9 GB 原始分辨率母版（不进 public/）
│  ├─ export_live_cover_map.py      # 生成演唱会 / 克拉岛封面地图与联系表
│  └─ build-data.mjs                # 初次建站用的数据生成脚本（可保留）
├─ data/archive.xlsx                # 日常维护用工作簿
├─ public/images/                   # 官方成员肖像 / 专辑封面 / 分队概念图
│  └─ pledis/                       # PLEDIS 官方图库归档（profiles/gallery/discography）
├─ assets/pledis-originals/         # 本地母版：1,521 张图（1,494 PLEDIS + 21 live + 6 singles），约 5.9 GB（不部署）
│  ├─ concert/                      # 9 张演唱会封面 / 现场图（本地）
│  ├─ carat land/                   # 12 张克拉岛封面 2017–2026（本地）
│  └─ singles-2026/                 # 6 张 2026 单曲 / side release 封面 1200×1200（本地）
├─ LIVE_COVER_MAP.md                # 演唱会 / 克拉岛封面 Muse 对照表
├─ SINGLES_2026_COVER_MAP.md        # 2026 单曲 / side release 封面 Muse 对照表
├─ live-cover-previews/             # 两张封面视觉总览
├─ next.config.mjs
├─ tailwind.config.ts
└─ .github/workflows/deploy.yml
```

---

## 数据模型：一次录入，多处聚合

所有页面读取同一份 JSON。一条作品只录入一次，靠关系字段被自动归类：

| 文件 | 内容 | 关键关系 |
| --- | --- | --- |
| `members.json` | 13 位成员 + DINO 的 `persona` | `unitIds` → 分队 |
| `units.json` | 三大固定队 + 8 个特别/项目队 | `memberIds` → 成员 |
| `music.json` | `{ albums, songs }` | `albumId`、`memberIds`、`unitIds`、`persona` |
| `videos.json` | MV / 练习室 / 打歌 / 演唱会 / Behind | `memberIds`、`unitIds`、`albumId` |
| `variety.json` | 团综、旅行、成员自制、外部综艺 | `memberIds`、`unitIds` |
| `miniteen.json` | 13 只官方角色 | `memberId` ↔ 成员页双向 |
| `merch.json` | 应援棒、生日礼、年历、巡演周边 | 独立图鉴 |
| `site.json` | 站点文案与官方频道链接 | `links.*` |

`src/lib/data.ts` 是唯一的读取层。派生关系（某成员的 solo / unit / OT13 歌曲、某分队的专辑与舞台、Era 时间轴、全站搜索索引）都在这里计算，页面不重复写筛选逻辑。

### 容错

`PlatformButton` / `AudioLinks` / `VideoLinks` / `ShopLinks` 在 `href` 为空时直接不渲染。早期 Mixtape、未上架流媒体的曲目、Pi Cheolin 的特别舞台都不会出现空按钮或坏链接占位。

### Pi Cheolin（铁人大叔 / 피철인）

- 身份记录在 `members.json` 中 `dino.persona`
- 音乐库中所有 Pi Cheolin 曲目 `persona: "Pi Cheolin"`，并强制 `unitIds: []`，因此不会误入 Performance Team
- 音乐页与成员页提供独立 persona 筛选/区块
- 《Billiard (당구)》在数据中保留为空流媒体链接，用来演示“按钮自动隐藏”；它是特别舞台档案，不冒充已发行单曲

---

## 用 Excel 维护链接（推荐日常工作流）

`scripts/excel_to_json.py` 把 `data/archive.xlsx` 校验后导出全部 8 个 JSON。它适合维护链接、日期、标签、阵容，而不必手改 JSON。

### 1. 安装依赖

```bash
py -m pip install openpyxl
```

### 2. 生成/刷新工作簿

```bash
# 从当前 JSON 生成模板（已存在时加 --force）
py scripts/excel_to_json.py --template

# 覆盖现有模板
py scripts/excel_to_json.py --template --force
```

工作簿包含：`README`、`members`、`units`、`albums`、`songs`、`videos`、`variety`、`miniteen`、`merch`、`site`。

### 3. 编辑后校验

```bash
py scripts/excel_to_json.py --check        # 只校验，不写文件
py scripts/excel_to_json.py --strict       # 把 warning 也视为失败
```

校验会检查：

- `id` 缺失/重复
- 歌曲引用的 `albumId`、成员/分队引用的 ID 是否存在
- `persona` 歌曲是否误挂分队
- 日期是否为 `YYYY-MM-DD`、年份是否为整数
- URL 字段是否以 `http(s)://` 或 `/` 开头
- 13 位成员、合法的分队类型

空 URL 只会产生 warning，因为这是合法的“该平台暂无条目”。

### 4. 导出

```bash
py scripts/excel_to_json.py
```

脚本会：

1. 读取工作簿并做类型归一化（列表、布尔、数字、日期）
2. 从 `albumId` 自动补齐歌曲的 `albumTitle` / `year` / `cover`
3. 从 `memberId` 自动补齐 MINITEEN 的 `memberName`
4. 保留 `member.persona` 这类嵌套对象（工作簿不展开，但不会丢）
5. 把旧 JSON 备份到 `src/data/.backup/<timestamp>/`
6. 原子写入 8 个文件

### 单元格格式

| 类型 | 写法 |
| --- | --- |
| 列表 | `scoups, wonwoo, mingyu`；`signatureTracks` 有逗号歌名时用竖线分隔 |
| 布尔 | `yes` / `no`、`true` / `false`、`1` / `0` |
| 日期 | `2026-10-19` |
| 空链接 | 留空；前端自动隐藏按钮 |

> ID 是稳定关联键，不要删改。新增条目可以自定义新的 kebab-case ID。

---

## GitHub Pages 部署

仓库已带 `.github/workflows/deploy.yml`。把项目推到 GitHub，仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，然后 push 到 `main`。

工作流会：

1. 自动识别仓库名；项目页使用 `/<repo-name>` 作为 basePath，`<user>.github.io` 用户页自动使用空 basePath
2. `npm ci` → `npm run typecheck` → `npm run build`
3. 上传 `out/` 并发布 Pages

### 本地模拟子路径构建

```bash
# Windows PowerShell
$env:NEXT_PUBLIC_BASE_PATH = "/seventeen-archive"
npm run build
```

`next.config.mjs` 会把 `NEXT_PUBLIC_BASE_PATH` 同时用于 `basePath` 与 `assetPrefix`。站内所有本地图片都通过 `asset()` 加上前缀；Next `<Link>` 会自动处理前缀。

若使用自定义域名（`CNAME`），把 `basePath` 置空，并在 Pages 设置中绑定域名。

---

## 设计说明

- **首页**：13 张官方肖像组成“人形档案扇”，不是偶像团体常见的满屏大合照；标题 `SEVENTEEN / Archive` 用 Instrument Serif 形成杂志封面感。
- **Era 时间轴**：2015–2026 的 12 个章节，每个 Era 对应一张官方专辑封面与代表作品。
- **成员页**：以官方最新概念照为主视觉，向下依次是分队、个人/分队/OT13 作品、舞台、综艺、MINITEEN、饭颂与资料源；DINO 额外有独立的 Pi Cheolin 深色档案段。
- **分队页**：JxJ 使用 DREAMSCAPE 官方概念图；其余分队使用成员肖像网格，避免编造官方合照。
- **筛选**：成员页按位置/分队/特别身份，音乐按 scale（OT13/分队/Solo/Persona）+ 年份 + 专辑 + 成员，舞台与综艺同理。
- **无障碍**：跳转链接、键盘可用的搜索（⌘K / Ctrl K）、`aria-pressed` 筛选按钮、`prefers-reduced-motion` 降级。

---

## 日本发行封面（独立素材）

SEVENTEEN 日本专辑 / 单曲 / EP 的封面已整理为 11 张 640×640 WebP：

```text
public/images/albums/jp-*.webp          # 页面素材
album-covers-named/JP-*.webp            # 按标题命名的副本
album-covers-named/JP-COVERS-CONTACT-SHEET.jpg
```

完整发行信息、日文标题与 Apple Music 链接见 `JP_ALBUM_COVER_MAP.md`，机器可读版本为 `data/jp_album_cover_map.csv`。

这 11 张目前尚未写入 `src/data/music.json`，所以不会出现在站点现有的 36 张专辑架中；它们是可直接用于后续日专页/专辑扩展的独立素材。

---

## 2026 单曲 / Side Release 封面（补充素材）

`assets/pledis-originals/singles-2026/` 收录 6 张 1200×1200 封面，对应 Spotify Discography 中的六行发行：

- **新找到**：`One - Spotify Singles`（DxS，Spotify 独家，无 Apple Music）、`Feel Me`（DxS）。
- **已有封面，本次仅补 1200 源图**：`吉BOARD`（PI CHEOLIN）、`Tiny Light`（SEVENTEEN）、`Serenade`（DxS）、`Where love passed`（SEVENTEEN）。

站内可直接使用的新增 1000×1000 WebP 只有两张：

```text
album-covers-named/DxS-One-Spotify-Singles.webp
album-covers-named/DxS-Feel-Me.webp
```

完整逐张说明、既有文件对应关系、Muse 使用建议与版权备注见 `SINGLES_2026_COVER_MAP.md`；机器可读版本为 `data/singles_2026_cover_map.csv`。

六张 1200 JPG 也已复制到 `album-covers-named/`，按 `SINGLES-2026-01…06` 前缀与之前的专辑封面放在同一目录；原文件仍保留在 `assets/pledis-originals/singles-2026/`。

---

## 演唱会 / 克拉岛封面（本地素材）

用户补充的演唱会与 CARAT LAND 封面原图放在：

```text
assets/pledis-originals/
├─ concert/        # 9 张：巡演海报、key visual、1 张现场图
└─ carat land/     # 12 张：2017–2026 克拉岛封面（2020 方形/宽幅、2026 高/低两版）
```

这两组文件目前是**本地原图**，没有写入 `public/`、`music.json` 或任何前端路由。Muse 可直接读取：

- `LIVE_COVER_MAP.md`：逐张说明事件、年份、场馆、尺寸、建议文件名与模糊点
- `data/live_cover_map.csv`：同一映射的机器可读版本
- `live-cover-previews/concert-contact.jpg`、`live-cover-previews/caratland-contact.jpg`：两张视觉总览

重新生成（新增或改名后）：

```bash
py scripts/export_live_cover_map.py
```

注意实际文件夹名是 `carat land`（小写 + 空格），不是 `catat land`。

---

## 官方图库归档（PLEDIS）

官网 profile / gallery 接口里的图片已经完整归档到：

```text
public/images/pledis/
├─ profiles/        # 13 位成员官方肖像
├─ gallery/         # 官方 gallery 全量（按年份分文件夹）
├─ discography/     # 35 张专辑封面
└─ manifest.json    # 原图 URL、日期、尺寸、压缩后体积
```

官网原图单张约 4–15 MB，gallery 共 1,446 张（原始总量约 5.9 GB），加上 13 张成员肖像与 35 张专辑封面合计 1,494 张；再算上用户补充的 21 张演唱会 / 克拉岛封面与 6 张 2026 单曲封面，`assets/pledis-originals/` 现在共 **1,521 张图片 + manifest**。下载脚本在下载过程中直接缩放到最长边 1200px 并转成 WebP，最终约 **120 MB**；`manifest.json` 保留了每张图的官方原图地址、日期、尺寸和体积。能解析出上传时间的图片按 `gallery/<年份>/` 归档，早期无时间戳的 767 张统一放在 `gallery/archive/`。

站内页面 `/gallery/` 直接读取 `src/data/gallery.json`（由下载脚本自动生成）：按 2024 / 2025 / 2026 / Archive 筛选，瀑布流每批 36 张，点击进入全屏灯箱，支持 ← → 翻页、Esc 关闭、查看官方原图。`gallery.json` 只索引 gallery 分类，不含成员肖像与专辑封面。

另有一份**原始分辨率母版**保存在项目内、但不进入发布目录：

```text
assets/pledis-originals/            # 1,521 张图 + manifest · 约 5.9 GB
├─ gallery/<年份>/                  # 官方 gallery 原图
├─ profiles/                        # 13 张成员原图
├─ discography/                     # 35 张专辑封面原图
├─ concert/                          # 9 张演唱会封面 / 现场图（用户补充）
├─ carat land/                       # 12 张克拉岛封面（用户补充）
└─ manifest.json                    # 原始字节数、来源 URL、本地路径
```

`assets/` 不在 `public/` 下，所以 `npm run build` 不会把 5.9 GB 母版复制进 GitHub Pages 产物。母版目录同时被 `.gitignore` 排除，适合留在本机或单独备份盘。

重新抓取 / 增量补齐：

```powershell
# 发布用 WebP（已存在的文件自动跳过，可断点续跑）
py scripts/fetch_pledis_images.py

# 先抓最新 20 张测试
py scripts/fetch_pledis_images.py --limit 20

# 本地母版（原始分辨率，约 5.9 GB，同样支持断点续跑）
py scripts/fetch_pledis_originals.py
py scripts/fetch_pledis_originals.py --limit 20
```

`npm run build` 会把 WebP 版本一并复制到 `out/images/pledis/`。图片版权归 PLEDIS Entertainment 所有，仅作为非商业粉丝档案的视觉素材使用。

---

## 资料源

- PLEDIS 官方 SEVENTEEN 档案与图库：<https://www.pledis.co.kr/en/artist/detail/seventeen/gallery/>
- SEVENTEEN 官方 YouTube：<https://www.youtube.com/channel/UCfkXDY7vwkcJ8ddFGz8KusA>
- SEVENTEEN 官方 Bilibili：<https://space.bilibili.com/692206640>
- 中字/搬运参考：<https://space.bilibili.com/218438615>
- Weverse / Weverse Shop：以 `site.json` 中链接为准

站内文字为编辑整理，不替代官方公告。专辑曲目、发行日期与链接会随官方更新而变化；发现错漏时优先修改 `data/archive.xlsx` 后重新导出。

---

## 脚本

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 开发服务器 |
| `npm run build` | 静态导出到 `out/` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run data:export` | 用 Excel 导出 JSON |
| `npm run data:template` | 重新生成 `data/archive.xlsx`（覆盖前请备份） |
| `py scripts/fetch_pledis_images.py` | 增量下载 PLEDIS 官方图库、压缩到 `public/images/pledis/`，并生成 `src/data/gallery.json` |
| `py scripts/fetch_pledis_originals.py` | 把 1,494 张原始分辨率母版另存到 `assets/pledis-originals/`（约 5.9 GB） |
| `py scripts/export_live_cover_map.py` | 扫描 concert / carat land 两个文件夹，生成 `LIVE_COVER_MAP.md`、CSV 和两张联系表 |
| `node scripts/build-data.mjs` | 重新运行建站种子生成器（初次建站用，谨慎） |

`build-data.mjs` 只是建站时的种子生成器；日常维护请走 Excel → `excel_to_json.py`，不要同时手改 JSON 和 Excel，以免覆盖。

---

## 已知边界

- 早期 Mixtape / SoundCloud 时期曲目不一定有 Apple Music / Spotify 条目，按钮会隐藏。
- 打歌舞台与部分团综没有可稳定引用的官方单条视频 ID 时，使用“歌名 + 舞台”的平台搜索链接，避免死链。
- JxJ 之外的特别小分队官方合照较少，分队页使用成员官方肖像组合，不生成伪造合照。
- 站内英文编辑文案为主，成员/分队/曲名保留韩文原名与正确拼写。
