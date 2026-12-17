# SEVENTEEN ARCHIVE — 当前网站说明与细化 Brief

> 版本：2026-12-08 静态版（Site edition: Vol. 11 · December 2026）  
> 用途：给 Muse 作为完整上下文读取，用于信息架构、视觉、内容与交互的进一步细化。  
> 项目根目录：`D:\Desktop\SVT\SVTWEB`

---

## 0. 一句话概括

**SEVENTEEN ARCHIVE（SEVENTEEN 全生态档案库）** 是一个纯静态、无后端、由本地 JSON 驱动的粉丝档案网站。它把 SEVENTEEN 的专辑、歌曲、舞台、团综、小分队、13 位成员、MINITEEN、周边和 1,446 张官方图库收进同一套可筛选、可交叉跳转的编辑式档案系统。

- 不是 wiki 式流水账，而是有观点、有版式、有“档案感”的独立出版物。
- 不做视频站内嵌入，所有视频/音乐/商店入口跳到官方平台或平台搜索。
- 不做数据库，不依赖运行时 API；所有内容在构建时从 `src/data/*.json` 读取。
- 目标部署环境是 GitHub Pages，构建产物为 `out/`。

---

## 1. 当前完成状态

| 项目 | 状态 |
| --- | --- |
| 静态页面 | 37 个（含 13 个成员页、11 个分队页） |
| TypeScript 检查 | `npm run typecheck` 通过 |
| 静态构建 | `npm run build` 通过，输出 `out/` |
| 构建体积 | 约 134.8 MB，1,652 个文件 |
| 数据规模 | 13 成员 / 11 分队 / 36 专辑 / 68 歌曲 / 37 视频 / 25 综艺 / 13 MINITEEN / 18 周边 |
| 官方图库 | 1,446 张，按 2024 / 2025 / 2026 / Archive 分类 |
| 图库优化版 | 1,494 个 WebP，约 120.6 MB，位于 `public/images/pledis/` |
| 原始母版 | 1,521 张图片 + manifest，约 5.9 GB，位于 `assets/pledis-originals/`（不部署） |
| GitHub Pages | 工作流已准备，尚未确认正式上线 |
| 本地预览 | `py -m http.server 3000 --directory out` 后访问 `http://127.0.0.1:3000/` |

> 注意：`out/` 是生成产物，不应手工修改；所有改动应回到 `src/`、`src/data/` 或 `scripts/`。

---

## 2. 技术栈与架构

### 2.1 技术栈

- **框架**：Next.js 15.5，App Router
- **语言**：TypeScript
- **样式**：Tailwind CSS 3.4 + `src/app/globals.css` 自定义设计令牌
- **图标**：`lucide-react`
- **字体**：`next/font/local` 本地字体（衬线展示体 + 无衬线正文体），避免构建时访问 Google Fonts
- **数据**：`src/data/*.json`，构建时静态导入
- **部署**：`output: 'export'`，`images.unoptimized: true`，`trailingSlash: true`
- **自动化**：Python 3.8+ / openpyxl / Pillow

### 2.2 数据流

```text
data/archive.xlsx
      │  scripts/excel_to_json.py（校验、合并、写回）
      ▼
src/data/*.json
      │  src/lib/data.ts（getter / 聚合 / 搜索索引 / Era）
      ▼
src/app/**/page.tsx + src/components/*
      │  npm run build
      ▼
out/（纯静态，可部署 GitHub Pages）
```

官方图库是独立支线：

```text
PLEDIS gallery JSON
      │  scripts/fetch_pledis_images.py
      ├── public/images/pledis/**（1200px WebP，发布用）
      └── src/data/gallery.json（1,446 条图库索引）
      │
      └── scripts/fetch_pledis_originals.py
              └── assets/pledis-originals/**（原始分辨率，本地母版，不发布）
```

### 2.3 关键架构决策

1. **单一数据源**：同一首歌/舞台/综艺只录入一次，通过 `memberIds`、`unitIds` 自动聚合到成员页和分队页。
2. **构建时静态生成**：成员页与分队页用 `generateStaticParams()` + `dynamicParams = false`，不存在运行时数据库查询。
3. **basePath 安全**：`next.config.mjs` 读取 `NEXT_PUBLIC_BASE_PATH`；本地图片通过 `asset()` 自动加前缀，适配 GitHub Pages 子路径。
4. **容错优先**：平台链接为空时，按钮组件直接不渲染，不显示禁用态、不占位、不报错。
5. **数据与界面分离**：页面不写死内容；新增成员、歌曲、视频、综艺、周边主要通过 JSON/Excel 完成。

### 2.4 Server / Client 组件分工

- **Server Components**：所有页面、数据读取、`generateStaticParams`、`generateMetadata`。
- **Client Components**：
  - `SiteHeader` / `SearchDialog`：导航、⌘K 搜索
  - `MemberDirectory` / `UnitDirectory`：成员与分队筛选
  - `MusicExplorer` / `VideoExplorer` / `VarietyExplorer` / `MerchGallery`：多维筛选、排序、分页
  - `OfficialGallery`：年份筛选、瀑布流、灯箱、键盘浏览
  - `FilterBar` / `SongRow` 等交互组件

---

## 3. 信息架构与路由

### 3.1 全局结构

- **顶部固定导航**：Archive / Members / Units / Music / Stages / Gallery / Variety / MINITEEN / Shop
- **全局搜索**：⌘K / Ctrl+K 打开，静态索引覆盖成员、分队、专辑、歌曲、视频、综艺、MINITEEN、周边、图库
- **页脚**：品牌宣言、Explore 导航、Official Sources、Archive Info、巨型 SEVENTEEN 字标、Back to top
- **全局元信息**：站点标题、描述、OG/Twitter、`themeColor: #F7F4EE`、`lang="en"`

### 3.2 路由表

| 路由 | 类型 | 主要内容 |
| --- | --- | --- |
| `/` | 静态 | 首页：肖像扇、Era 时间轴、最新发行、分队、舞台、Pi Cheolin、综艺、MINITEEN、周边 |
| `/members/` | 静态 | 13 人索引 + 多维筛选 + Pi Cheolin 特别人格入口 |
| `/members/[id]/` | 动态静态 | 13 个成员详情页：档案、分队、音乐、舞台、综艺、MINITEEN、生日周边 |
| `/units/` | 静态 | 11 个分队索引：固定 / 特别 / 企划 |
| `/units/[id]/` | 动态静态 | 11 个分队详情页：阵容、专辑、曲目、舞台、综艺、关联分队 |
| `/music/` | 静态 | 歌曲筛选 + 36 张专辑架 + Pi Cheolin 专区 |
| `/videos/` | 静态 | MV / 练习室 / 打歌 / 演唱会 / Behind 筛选 |
| `/gallery/` | 静态 | 1,446 张官方图库：年份筛选 + 瀑布流 + 灯箱 |
| `/variety/` | 静态 | GOING SEVENTEEN 2017–2026 + 综艺宇宙 |
| `/miniteen/` | 静态 | 13 只 MINITEEN + 成员双向跳转 |
| `/merch/` | 静态 | 周边图鉴：应援棒、生日礼、年历、演唱会周边 |
| `/about/` | 静态 | 数据架构、官方来源、非官方声明 |
| `/not-found` | 静态 | 404 |

### 3.3 导航文案

- `Archive` → `/`
- `Members` → `/members/`
- `Units` → `/units/`
- `Music` → `/music/`
- `Stages` → `/videos/`
- `Gallery` → `/gallery/`
- `Variety` → `/variety/`
- `MINITEEN` → `/miniteen/`
- `Shop` → `/merch/`

---

## 4. 视觉设计系统

### 4.1 气质关键词

纸感、奶油色、编辑式排版、时装目录、档案馆、舞台侧幕、玫瑰石英粉 × 静谧蓝、超大衬线标题、极细字距、低饱和渐变、轻微颗粒。

### 4.2 色彩令牌

| Token | 色值 | 用途 |
| --- | --- | --- |
| `paper` | `#F7F4EE` | 页面底色 |
| `cream` | `#FCFAF6` | 卡片、浅色区块 |
| `ink` | `#1A191D` | 主文字、深色区块 |
| `muted` | `#716E73` | 辅助文字 |
| `line` | `#DED8CE` | 分割线、边框 |
| `rose-200` | `#F7CAC9` | 应援色玫瑰石英粉 |
| `rose-500` | `#CE6E6C` | 强调粉 |
| `serenity-400` | `#92A8D1` | 应援色静谧蓝 |
| `serenity-500` | `#718BB9` | 强调蓝 |
| `butter` | `#F2D8A3` | 暖色点缀 |
| `lilac` | `#D9CBE4` | 冷色点缀 |
| `sage` | `#B9C9BA` | 自然色点缀 |
| `cocoa` | `#5E4638` | 深棕文字/标签 |

### 4.3 平台品牌色

| 平台 | 色值 | 说明 |
| --- | --- | --- |
| Apple Music | `#E23A57` | 玫红 |
| Spotify | `#1DB954` | 翠绿 |
| YouTube | `#FF0033` | 正红 |
| Bilibili | `#FB7299` | 樱花粉 |
| Weverse | `#00A88F` | 薄荷青 |

### 4.4 字体与排版

- **展示体**：高对比衬线，超大字号，常用于页面标题、数字、Era 年份。
- **正文体**：几何/人文无衬线，字重 200–800，正文偏小、行高偏大。
- **等宽体**：用于 eyebrow、编号、日期、元数据、按钮小字。
- **特征**：
  - eyebrow 常用 `mono` + `uppercase` + `tracking-[0.14em]` 左右
  - 标题常混用正体与斜体，斜体用于情绪重音
  - 大量使用 `01`、`02` 章节编号与细线
  - 正文中英混排：英文为主叙事，中文用于文化语境与分类标签

### 4.5 版式与组件语言

- `page-shell`：内容最大宽度约 1440px，左右留白随视口变化
- 大区块之间用细线、编号、eyebrow 分段，而不是重色块
- 卡片以浅色渐变、细边框、低饱和阴影为主
- 图片常用 4:5 肖像、1:1 专辑、16:9 舞台
- 深色区块只用于“放映室”“Pi Cheolin”“GOING SEVENTEEN”等高对比章节
- 全局轻颗粒纹理（`grain`）和微弱径向渐变
- 动效：marquee、hover lift、链接下划线、滚动 reveal；支持 `prefers-reduced-motion`

### 4.6 图像策略

- 成员头像：PLEDIS 官方单人照，760×950 WebP，4:5 裁切
- 专辑封面：PLEDIS 官方封面，640×640 WebP
- 日本发行封面：11 张（日专 / 单曲 / EP / 数字单曲），640×640 WebP，独立素材，尚未并入 `music.json`
- 2026 单曲 / side release 封面：6 张 1200×1200 JPG，独立素材；其中 `One - Spotify Singles`、`Feel Me` 为新增，`Serenade`、`吉BOARD`、`Tiny Light`、`Where love passed` 原本已有封面
- 分队概念图：JxJ 官方 DREAMSCAPE 图，WebP
- 图库：长边 1200px WebP，保留原始比例
- 无图时用 `MediaArtwork` 生成渐变/字体 fallback，不出现破图
- 所有本地图片通过 `asset()` 处理 basePath

---

## 5. 数据模型与内容规模

### 5.1 数据文件

| 文件 | 内容 |
| --- | --- |
| `src/data/members.json` | 13 位成员 |
| `src/data/units.json` | 11 个分队 |
| `src/data/music.json` | `{ albums, songs }` |
| `src/data/videos.json` | MV、练习室、打歌、演唱会、Behind |
| `src/data/variety.json` | 团综、早期节目、成员自制/外部综艺 |
| `src/data/miniteen.json` | 13 只官方角色 |
| `src/data/merch.json` | 周边、应援棒、生日礼、年历 |
| `src/data/site.json` | 站点信息与官方链接 |
| `src/data/gallery.json` | 1,446 条官方图库索引 |
| `data/archive.xlsx` | 日常维护用 Excel 工作簿 |

### 5.2 核心关系字段

- `Member.unitIds`：成员属于哪些分队
- `Unit.memberIds`：分队包含哪些成员
- `Song.memberIds` / `Song.unitIds`：歌曲自动聚合到成员页/分队页
- `Video.memberIds` / `Video.unitIds`：舞台自动聚合
- `Variety.memberIds` / `Variety.unitIds`：综艺自动聚合
- `Song.albumId`：歌曲归属专辑
- `Song.persona`：特别人格标签，目前用于 `Pi Cheolin`
- `Merch.memberIds`：生日礼/成员周边反向聚合到成员页

### 5.3 当前内容规模

| 类型 | 数量 |
| --- | ---: |
| 成员 | 13 |
| 分队 | 11 |
| 专辑 | 36 |
| 歌曲 | 68 |
| 视频 | 37 |
| 综艺 | 25 |
| MINITEEN | 13 |
| 周边 | 18 |
| 官方图库 | 1,446 |
| 日本发行封面（独立素材） | 11 |

### 5.4 分队清单

**固定分队**

- Hip-Hop Team：S.COUPS、WONWOO、MINGYU、VERNON
- Vocal Team：WOOZI、JEONGHAN、JOSHUA、DK、SEUNGKWAN
- Performance Team：HOSHI、JUN、THE 8、DINO

**特别 / 企划分队**

- SVT Leaders：S.COUPS、HOSHI、WOOZI
- BSS（夫硕顺）：HOSHI、DK、SEUNGKWAN
- JxJ（Jeonghan X Joshua）：JEONGHAN、JOSHUA
- JxW（Jeonghan X Wonwoo）：JEONGHAN、WONWOO
- HxW（HOSHI X WOOZI）：HOSHI、WOOZI
- CxM（S.COUPS X MINGYU）：S.COUPS、MINGYU
- DxS（DK X SEUNGKWAN）：DK、SEUNGKWAN
- V8（THE 8 X VERNON）：THE 8、VERNON

### 5.5 Pi Cheolin / 铁人大叔特别收录

- DINO 的 producer alter ego，韩文名 `피철인`，中文语境称“铁人大叔 / 费南度”。
- 作为独立 `persona` 维度，而不是第 14 位成员。
- 收录 2026 年专辑 **《吉BOARD (Gilboard)》** 及其曲目，如《놀아보세 (Party Rock Rock)》《짠 (Toast, DINO)》《미쳐 미쳐》《LIKE IT》等。
- 《Billiard (당구)》作为“特别舞台档案”收录，明确标注没有官方流媒体链接；Apple Music / Spotify 按钮自动隐藏。
- DINO 成员页有独立 `#pi-cheolin` 深色专区；音乐页有 Pi Cheolin spotlight；首页有专属金色章节。
- 相关舞台、综艺、周边（如 Pi Cheolin Board Merch）都带 `pi-cheolin` 标签或 `persona` 字段，可被筛选。

### 5.6 MINITEEN 映射

| 角色 | 成员 |
| --- | --- |
| CHOITCHERRY | S.COUPS |
| JJONGTORAM | JEONGHAN |
| SHUASUMI | JOSHUA |
| O.C.L | JUN |
| TAMTAM | HOSHI |
| FOXDUNGEE | WONWOO |
| PPYOPULI | WOOZI |
| DOA | DK |
| KIMJA | MINGYU |
| THEpalee | THE 8 |
| BBOOGYULI | SEUNGKWAN |
| NONVER | VERNON |
| CHANDALEE | DINO |

> 站内 MINITEEN 形象是原创 SVG 风格化插画，不是官方角色图的复制件；卡片同时提供 Weverse 周边/官方链接。

---

## 6. 页面逐页拆解

### 6.1 首页 `/`

1. **Hero**
   - `SEVENTEEN` 超大衬线字 + 斜体 `Archive`
   - 左侧英文宣言 + 中文短句
   - `ENTER THE ARCHIVE` 主按钮 + `SCROLL TO ERAS` 次按钮
   - 右侧版本信息 `VOL. 11 · DEC 2026`

2. **13 人肖像扇**
   - 13 张官方肖像横向排列，拱形裁切
   - 桌面端整排可见；移动端横向滚动
   - 每张有编号 01–13

3. **数据条**
   - 13 Members / 11 Units / 68 Songs Indexed / 62 Stages & Shows

4. **Unit marquee**
   - 固定分队与特别分队名称横向滚动

5. **The Premise**
   - “Not a wiki. An archive with a point of view.”
   - 说明“录入一次，归档到所有相关主页”的数据逻辑
   - 17 = 13 members + 3 fixed teams + 1 persona 的数字趣味

6. **Era Timeline**
   - 12 个章节：2015–2026
   - 每章含年份、标题、副标题、代表专辑、短描述
   - 2018 章节为 `Side A, Side B`（Director’s Cut / You Make My Day）

7. **Latest in the Library**
   - 最新 4 张专辑：DREAMSCAPE、吉BOARD、V8、HAPPY BURSTDAY
   - 下方精选曲目列表（SongRow）

8. **Unit Constellation**
   - “Three teams. Eight side quests.”
   - 3 个固定分队 + 8 个特别/企划分队卡片
   - 卡片使用成员肖像条 + 浅色渐变

9. **Screening Room**
   - 深色舞台区，精选 MV/舞台
   - 卡片带 YouTube + Bilibili 双链接

10. **Pi Cheolin 专区**
    - 金色/深棕配色，DINO 肖像
    - “Pi Cheolin has entered the chat.”
    - 精选曲目 + 进入 DINO 档案的按钮

11. **Variety Universe**
    - GOING SEVENTEEN 2026/2024、NANA TOUR、In the SOOP 1、十三少年漂流记等
    - 6 张精选卡

12. **MINITEEN**
    - 13 只角色小卡横向展示
    - 进入 MINITEEN 页

13. **Merch**
    - 4 张周边卡
    - 进入周边图鉴

14. **Closing CTA**
    - 品牌宣言 + 返回顶部
    - 官方图库入口

### 6.2 成员索引 `/members/`

- Hero：`The Thirteen.` + 13 / 2015.05.26 / CARAT / PLEDIS
- `MemberDirectory`：
  - 搜索姓名、艺名、出生名、昵称
  - 分队筛选（Hip-Hop / Vocal / Performance / SVT Leaders / BSS / JxJ / JxW / HxW / CxM / DxS / V8）
  - 位置筛选（Hip-Hop / Vocal / Performance）
  - 特别筛选（Pi Cheolin / Leaders / Maknae line）
  - 排序：出道顺序 / 名字 / 生日
- 13 张 4:5 肖像卡，底部大字姓名 + 韩文名 + 分队/位置
- DINO 卡片带 `PI CHEOLIN` 徽章
- 页尾 Pi Cheolin 特别人格深色面板

### 6.3 成员详情 `/members/[id]/`

以 DINO 页为最完整示例：

1. **Hero**
   - 大幅官方肖像
   - 艺名、韩文名、本名
   - 一句人物定位 + 简介
   - 分队/位置标签、生日、MBTI、档案编号
   - `OPEN THE RECORD` / Instagram / `ALL MUSIC` 按钮

2. **数据条**
   - Songs / Stages / Shows / Units

3. **The Units**
   - 所属分队卡片 + 分队链接

4. **The Record**
   - Solo / Unit cuts / OT13 分组
   - 歌曲行含封面、曲名、专辑、年份、标签、Apple Music / Spotify
   - DINO 页在此插入 Pi Cheolin 曲目区
   - OT13 全团曲目可折叠

5. **On Camera**
   - 个人直拍、特别舞台、MV
   - ResourceCard + YouTube / Bilibili

6. **The Variety Cuts**
   - 个人综艺、成员自制、外部固定综艺

7. **Sidebar**
   - MINITEEN 角色卡 + 双向跳转
   - 粉丝应援/人物小档案
   - 资料源
   - `BIRTHDAY & OBJECTS`：生日礼、Artist-Made、MINITEEN 周边

8. **Pi Cheolin 深色专区（仅 DINO）**
   - `#pi-cheolin` 锚点
   - 人格说明 + 吉BOARD 曲目 + 特别舞台
   - Billiard 无流媒体按钮的说明

9. **Prev / Next**
   - 按出道顺序切换成员

### 6.4 分队索引 `/units/`

- Hero：`Small rooms, big sound.`
- 三个固定分队定义 + 三张代表肖像
- 筛选：All / Fixed units / Special / Project pairs
- 11 张分队卡
- 页尾“Unit system notes”：固定队、特别队、企划队的区别

### 6.5 分队详情 `/units/[id]/`

- Hero：分队名、韩文名、类型、成立年份、tagline
- 若有官方概念图（如 JxJ）作为右侧大图；否则用成员肖像拼贴
- 数据条：成员数 / Releases / Tracks / 年份
- The Line-up：成员卡
- The Unit Record：分队专辑
- Tracks to Start With：代表曲
- On Stage：分队舞台
- Variety Appearances：分队综艺；没有时显示空状态文案
- Shared Rooms：关联分队
- Prev / Next

### 6.6 音乐 `/music/`

- Hero：`Every era, every cut.`
- 最新发行卡：DREAMSCAPE
- `MusicExplorer`：
  - 规模筛选：Everything / OT13 / Unit / Solo / Pi Cheolin
  - 年份、分队、成员、专辑
  - 搜索、排序（最新/最旧/曲名）
  - 每次加载 16 条
  - 每行：封面、曲名、专辑、年份、标签、平台按钮
  - 空链接自动隐藏
- `AlbumShelf`：36 张专辑封面，按发行日期倒序
- Pi Cheolin 专区：吉BOARD + Billiard 特别说明

### 6.7 舞台 `/videos/`

- Hero：`The screening room.`
- 精选 12 o’clock 舞台大卡
- `VideoExplorer`：
  - 类型：MV / Practice / Stage / Concert / Behind
  - 年份、分队、成员
  - 搜索、排序、每页 12 条
  - Pi Cheolin 相关视频带 persona 标记
- 每张卡：类型、标题、艺人/分队、日期、标签、YouTube + Bilibili
- 页尾官方来源说明：YouTube 官方频道、Bilibili 官方账号、中字搬运参考

### 6.8 官方图库 `/gallery/`

- Hero：`The official gallery.`
- 数据条：1,446 Frames / 3 Dated Years / 767 Archive / 120.6 MB
- 年份筛选：All 1,446 / 2024 241 / 2025 292 / 2026 146 / Archive 767
- 2/3/4 列瀑布流，按日期倒序
- 每次加载 36 张
- 点击进入全屏灯箱：
  - 计数器、日期、尺寸、年份
  - `Official original` 外链
  - 左右箭头 / 键盘 ← → 切换
  - Esc 关闭
  - 打开时锁定页面滚动
- 页尾深色 Master Files 区：
  - 发布版 120.6 MB WebP
  - 本地母版 1,521 张图片 + manifest / 约 5.9 GB / 12,500px 扫描
  - 明确不进入 GitHub Pages 构建

### 6.9 综艺 `/variety/`

- Hero：`The variety universe.`
- GOING SEVENTEEN 2017–2026 十季深色网格
- 主题标签：TTT / Logic Night / Don’t Lie / Travel / External / Early years
- `VarietyExplorer`：
  - 分类、年份、主题、成员、搜索
  - 卡片含节目名、年份、集数/主题、成员、平台链接
- 分类栏：Originals / Travel / Member Shows
- 官方 Bilibili 中字来源说明

### 6.10 MINITEEN `/miniteen/`

- Hero：`Thirteen tiny roommates.`
- 13 只角色集体亮相
- 每张卡：原创 SVG 形象、名字、动物、对应成员、性格、Weverse 周边/官方链接
- 固定分队分组行
- IP 说明：MINITEEN 是 SEVENTEEN 的官方角色宇宙，本站为粉丝档案

### 6.11 周边 `/merch/`

- Hero：`Objects of attachment.`
- Carat Bong 1–3 代展示
- `MerchGallery`：
  - 分类：All / Lightstick / Season’s Greetings / Birthday / Tour / Caratland / Collaboration / Anniversary
  - Featured 筛选、排序
  - 每张卡：品类、名称、年份、描述、Weverse Shop / 官方公告
- Annual Rituals：Season’s Greetings、Birthday Box、Caratland & Tour
- 免责声明：不是商店，只是索引

### 6.12 关于 `/about/`

- 站点数据规模
- 架构说明：JSON → getter → `generateStaticParams`
- 官方来源：PLEDIS、YouTube、Bilibili、Weverse
- 非官方、非商业声明
- Excel 维护说明

### 6.13 404

- 唱片/档案语气的 404 文案
- 返回首页 / 浏览音乐 / 成员入口

---

## 7. 关键交互与容错

### 7.1 筛选器

- 统一使用 `FilterBar` / `useMultiFilter`
- 支持多选、搜索、排序、移动端折叠、清空
- 结果计数实时更新
- 选中项以 chip 形式展示
- 无结果时显示 `EmptyState`，不出现空白网格

### 7.2 平台按钮

- `PlatformButton` 接收 `platform` + `href`
- `href` 为空 → 整个按钮不渲染
- 品牌色、图标、外链 `target="_blank"` + `rel="noreferrer noopener"`
- `AudioLinks` / `VideoLinks` / `ShopLinks` 组合使用
- 不会出现“灰色不可点”占位

### 7.3 搜索

- Header 搜索按钮 / ⌘K / Ctrl+K
- 静态 `searchIndex` 聚合所有实体
- 支持方向键、Enter、Esc
- 结果按类型分组
- 跳转使用 `router.push()`，兼容 basePath

### 7.4 灯箱

- 仅渲染当前图片，减少 DOM
- 打开时 `document.body.style.overflow = 'hidden'`
- 关闭时恢复
- 键盘：← → 切换，Esc 关闭
- 焦点管理目前为“打开后聚焦 close 按钮”，没有完整 focus trap；这是可细化点

### 7.5 响应式

- 主要断点：`sm` 640 / `md` 768 / `lg` 1024 / `xl` 1280
- 成员网格：4 / 3 / 2 列
- 图库：4 / 3 / 2 列
- 音乐/视频筛选在移动端折叠
- 图库年份标签移动端换行
- 首页肖像扇移动端横向滚动
- 已验证 390px 下 `scrollWidth === innerWidth`，无整页横向溢出

---

## 8. 资源、脚本与目录

### 8.1 关键目录

```text
SVTWEB/
├─ src/
│  ├─ app/
│  │  ├─ page.tsx                 首页
│  │  ├─ layout.tsx               字体、Header、Footer、metadata
│  │  ├─ globals.css              设计令牌、纸感、动效
│  │  ├─ members/                 成员索引 + 动态详情
│  │  ├─ units/                   分队索引 + 动态详情
│  │  ├─ music/                   音乐
│  │  ├─ videos/                  舞台
│  │  ├─ gallery/                 官方图库
│  │  ├─ variety/                 综艺
│  │  ├─ miniteen/                MINITEEN
│  │  ├─ merch/                   周边
│  │  ├─ about/                   关于
│  │  └─ not-found.tsx            404
│  ├─ components/                 18 个 UI 组件
│  ├─ data/                       9 个 JSON 数据文件
│  └─ lib/
│     ├─ types.ts                 全部接口
│     ├─ data.ts                  getter / 聚合 / Era / 搜索索引
│     ├─ gallery.ts               图库索引
│     └─ utils.ts                 basePath / 日期 / 搜索 URL
├─ scripts/
│  ├─ excel_to_json.py            Excel → 校验 → JSON
│  ├─ fetch_pledis_images.py      官方图库下载 + WebP + gallery.json
│  ├─ fetch_pledis_originals.py   原始分辨率母版
│  ├─ export_album_cover_map.py   生成专辑封面文件名对照表
│  ├─ export_live_cover_map.py    生成演唱会 / 克拉岛封面地图与联系表
│  └─ build-data.mjs              初次建站数据生成（历史脚本）
├─ data/archive.xlsx              日常维护工作簿
├─ data/album_cover_map.csv       专辑封面文件名映射（机器可读）
├─ data/jp_album_cover_map.csv    日本发行封面映射（机器可读）
├─ data/live_cover_map.csv        演唱会 / 克拉岛封面映射（机器可读）
├─ public/
│  ├─ icon.svg
│  ├─ .nojekyll
│  └─ images/
│     ├─ members/                 13 张成员肖像 WebP
│     ├─ albums/                  35 个韩语/特别封面 + 11 张日本发行封面
│     ├─ units/                   JxJ 概念图
│     └─ pledis/                  1,494 个官方图库 WebP + manifest
├─ assets/pledis-originals/       1,521 张图 + manifest / 约 5.9 GB（不部署、gitignore）
│  ├─ concert/                    9 张演唱会封面 / 现场图（本地原图）
│  ├─ carat land/                 12 张克拉岛封面 2017–2026（本地原图）
│  └─ singles-2026/               6 张 2026 单曲 / side release 封面（1200×1200）
├─ album-covers-named/            49 个封面设计（36 韩语/特别 + 11 日本 + 2 新增）+ 6 张 2026 1200 JPG 副本，共 55 个封面文件；供 Muse 读取，不部署
├─ live-cover-previews/           演唱会 / 克拉岛封面的两张总览联系表
├─ out/                           构建产物（不手工修改）
├─ next.config.mjs
├─ tailwind.config.ts
├─ package.json
├─ README.md
├─ ALBUM_COVER_MAP.md             专辑封面文件名对照表
├─ JP_ALBUM_COVER_MAP.md          日本发行封面与发行信息对照表
├─ LIVE_COVER_MAP.md              演唱会 / 克拉岛封面文件名对照表
└─ SITE_BRIEF.md                  本文件
```

### 8.2 脚本职责

| 脚本 | 作用 |
| --- | --- |
| `scripts/excel_to_json.py` | 从 `data/archive.xlsx` 读取，校验 ID/引用/URL/日期，备份旧 JSON，原子写入全部数据文件 |
| `scripts/fetch_pledis_images.py` | 拉取 PLEDIS gallery/profile/discography，压缩为 1200px WebP，生成 `gallery.json` |
| `scripts/fetch_pledis_originals.py` | 拉取原始文件到 `assets/pledis-originals/`，生成 manifest |
| `scripts/export_album_cover_map.py` | 从 `music.json` 生成专辑封面 Markdown/CSV 对照表 |
| `scripts/export_live_cover_map.py` | 扫描 `assets/pledis-originals/concert` 与 `carat land`，生成 `LIVE_COVER_MAP.md`、CSV 和两张联系表 |
| `scripts/build-data.mjs` | 初次建站的数据生成辅助，保留但非日常入口 |

### 8.3 Excel 字段约定

- 列表字段用逗号分隔；含逗号的单值用 `|` 分隔
- 布尔字段用 `yes/no`、`true/false`、`1/0`
- 歌曲的 `albumTitle` / `year` / `cover` 可由 `albumId` 自动派生
- MINITEEN 的 `memberName` 可由 `memberId` 派生
- 视频年份可由 `date` 派生
- Pi Cheolin 歌曲会强制清空 `unitIds`，避免被 Performance Team 吸收
- 导出前自动备份到 `src/data/.backup/<timestamp>/`

---

## 9. 构建与部署

### 9.1 本地命令

```bash
npm install
npm run dev
npm run typecheck
npm run build
py -m http.server 3000 --directory out
```

构建产物在 `out/`。不要直接双击 `out/index.html`，因为绝对路径 `/_next/...` 在 `file://` 下会失效。

### 9.2 GitHub Pages

- `next.config.mjs` 已配置 `output: 'export'`、`images.unoptimized: true`、`trailingSlash: true`
- `NEXT_PUBLIC_BASE_PATH` 控制子路径；项目页设为 `/<repo-name>`
- `.github/workflows/deploy.yml`：
  - Node 22
  - `npm ci`
  - `npm run typecheck`
  - `npm run build`，自动计算 basePath
  - `touch out/.nojekyll`
  - `upload-pages-artifact` + `deploy-pages`
- `public/.nojekyll` 已存在
- 原始母版 `assets/pledis-originals/` 不进构建、不进 Git

---

## 10. 已知边界与可细化方向

这部分是给 Muse 的重点：哪些是当前有意为之，哪些是下一步可以提升的。

### 10.1 内容层

1. **综艺是“代表性条目”，不是逐集全量目录**  
   目前 25 条综艺覆盖 GOING SEVENTEEN 2017–2026、早期节目、旅行系列、成员自制/外部综艺，但没有每一集的独立条目。若目标是“综艺全集”，需要按季/集扩展数据模型。

2. **歌曲库是策展式，不是完整 B-side 数据库**  
   36 专辑 / 68 歌曲覆盖主要发行与代表曲，但不是每个版本、每首收录曲的完整清单。可细化方向：完整 discography、版本区分、日文/韩文发行拆分。日本 9 张 CD 发行 + 2 张数字单曲的封面素材已经补齐（`JP_ALBUM_COVER_MAP.md`），但尚未并入 `music.json` 的专辑/歌曲数据。

3. **外链以“可用”为优先，部分不是精确视频 ID**  
   无法确认官方条目时使用平台搜索链接，避免伪造视频 ID；这符合当前原则，但会影响“点进去就是那一条”的体验。可细化方向：逐条人工校验精确链接。

4. **MINITEEN 是原创风格化 SVG**  
   不是官方角色图复制件，视觉上接近但不等同官方 IP 设计。若需要更还原，需要获得官方素材授权或改用官方图。

5. **图库年份来自文件名时间戳**  
   767 张无法可靠解析日期的图进入 `Archive`，其中包含早期与活动图。可细化方向：人工补日期、按成员/主题/活动打标签。

### 10.2 交互层

1. **灯箱没有完整 focus trap / 移动端滑动手势**  
   已有键盘、Esc、遮罩关闭、滚动锁定；但没有 Tab 循环、没有 swipe。可作为可访问性与移动体验的下一轮优化。

2. **搜索是静态子串匹配**  
   没有拼音、韩文初声、模糊纠错、同义词。可细化方向：增加 alias 字段、分词、拼音搜索。

3. **没有真正的分页路由**  
   音乐/视频/图库用“加载更多”，刷新后不保留筛选状态。可细化方向：URL query 同步筛选。

4. **没有 i18n 切换**  
   界面以英文编辑式文案为主，夹中文标签；没有中/英/韩切换。可细化方向：locale 路由或文案字典。

5. **没有对比/收藏/分享功能**  
   当前是纯浏览档案，没有用户系统（也符合无后端原则）。可细化方向：localStorage 收藏、分享卡、复制链接。

### 10.3 视觉层

1. 首页信息密度很高，首屏之后的节奏偏“杂志长文”；可进一步做章节导航/进度指示。
2. 分队卡在无官方概念图时依赖成员肖像条，视觉强度不如 JxJ 卡；可统一摄影指导。
3. 图库瀑布流在超长页面下没有虚拟化；1,446 张分批加载，但 DOM 会持续增长。
4. 深色区块（Screening Room / Pi Cheolin / GOING）风格强，但全站深色章节比例可再平衡。
5. 移动端图库年份标签已换行，但筛选区仍占用较多首屏高度。

### 10.4 工程层

1. **GitHub Pages 尚未确认上线**  
   工作流已准备，仓库/Pages 设置需要实际配置。

2. **原始母版没有异地备份**  
   `assets/pledis-originals/` 5.89 GB 只在本机，且被 gitignore；需要外部硬盘/NAS/对象存储备份。

3. **`out/` 是生成物**  
   所有修改必须回到 `src/` 和数据文件；不要直接改 `out/`。

4. **没有自动化视觉回归**  
   当前 QA 依赖本地 headless Chrome 截图与人工审阅；可加入 Playwright 截图对比。

5. **没有内容校验 CI**  
   `excel_to_json.py --check` 可本地跑；可加入 GitHub Actions，在 PR 时校验 JSON 引用完整性。

---

## 11. 给 Muse 的修改约束

如果 Muse 要基于本文件继续细化，请保持以下不变量：

1. **不引入后端/数据库/运行时 API**：仍然是 `output: 'export'` 的纯静态站。
2. **不破坏 JSON 数据契约**：保留现有字段、ID、`memberIds` / `unitIds` 聚合逻辑；如需扩展，做向后兼容。
3. **不伪造外链**：没有官方链接就隐藏按钮，或使用平台搜索；不要编造视频 ID、商品链接。
4. **不改变页面路由**：`/members/[id]/`、`/units/[id]/` 等已有 SEO 路径保持稳定。
5. **保持 basePath 安全**：新增本地图片必须走 `asset()`；内部链接用 Next `Link`。
6. **保持版权语气**：非官方、非商业、PLEDIS 版权归属说明不能删除。
7. **不把原始母版放进 `public/` 或 Git**：5.89 GB 只作为本地 master。
8. **不直接编辑 `out/`**：改源码后重新 build。
9. **保持“缺失即隐藏”的容错原则**：空平台链接不渲染禁用按钮、不留空白占位。
10. **保持编辑式视觉**：纸感浅色、衬线大标题、玫瑰石英粉 × 静谧蓝、平台品牌色，不要改成通用后台模板。

---

## 12. 建议 Muse 的下一步输出格式

可以把下面这段直接作为 Muse 的指令：

```text
请阅读 SITE_BRIEF.md，把当前网站当作一个已经上线的编辑式粉丝档案产品来评审。
先不要改代码，输出一份细化提案，包含：
1. 信息架构与导航：哪些入口过多/过少，移动端如何收敛；
2. 首页节奏：首屏、Era、Latest、Units、Screening Room、Pi Cheolin 的优先级；
3. 内容完整度：综艺逐集、完整 discography、图库标签体系；
4. 视觉系统：字体层级、留白、深色区块比例、卡片一致性；
5. 交互与可访问性：筛选状态、灯箱 focus trap、搜索、移动端；
6. 工程约束：必须保持纯静态、JSON 数据契约、basePath、官方外链原则。
每个建议请标注：影响页面、预期收益、实现成本（低/中/高）、是否破坏现有数据契约。
```

---

## 13. 相关文档

- `README.md`：安装、目录、Excel 工作流、GitHub Pages 部署、脚本说明
- `SITE_BRIEF.md`：本文件，面向 Muse 的产品/设计/内容全量说明
- `ALBUM_COVER_MAP.md`：36 张专辑封面与当前/建议文件名的完整对照
- `JP_ALBUM_COVER_MAP.md`：11 张日本发行封面、日文标题与 Apple Music 链接
- `LIVE_COVER_MAP.md`：9 张演唱会封面 / 现场图 + 12 张克拉岛封面的完整对照（含模糊点说明）
- `SINGLES_2026_COVER_MAP.md`：2026 单曲 / side release 六张封面的完整对照（2 张新增、4 张既有）
- `data/album_cover_map.csv`：同一映射的机器可读版本
- `data/jp_album_cover_map.csv`：日本发行封面映射的机器可读版本
- `data/live_cover_map.csv`：演唱会 / 克拉岛封面映射的机器可读版本
- `data/singles_2026_cover_map.csv`：2026 单曲封面映射的机器可读版本
- `live-cover-previews/concert-contact.jpg`：9 张演唱会封面的视觉总览
- `live-cover-previews/caratland-contact.jpg`：12 张克拉岛封面的视觉总览
- `assets/pledis-originals/singles-2026/SINGLES-2026-CONTACT-SHEET.jpg`：2026 单曲封面视觉总览
- `album-covers-named/`：49 个封面设计（36 韩语/特别 + 11 日本 + 2 新增）+ 6 张 2026 1200 JPG 副本；共 55 个封面文件，供 Muse 直接读取
- `album-covers-named/JP-COVERS-CONTACT-SHEET.jpg`：11 张日本发行封面总览
- `src/lib/types.ts`：所有数据接口
- `src/lib/data.ts`：聚合逻辑与搜索索引
- `src/app/globals.css`：设计令牌与全局样式
- `tailwind.config.ts`：颜色、字体、阴影、动画

---

*本文档描述的是 2026-12-09 的当前静态版本。后续若新增页面、数据或交互，请同步更新本文件，避免 Muse 读取到过期上下文。*
