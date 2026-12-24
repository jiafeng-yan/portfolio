# 个人主页

闫家锋的个人主页。它既是简历的补充材料（论文、仓库、证书都能点开），也是一个独立的空间，而不是一份放大版的简历。

**在线访问**: [https://jiafeng-yan.github.io/portfolio/](https://jiafeng-yan.github.io/portfolio/)

## 技术栈

| 层 | 方案 |
|---|---|
| 站点框架 | Astro 6（`output: 'static'`，子路径 `/portfolio`） |
| 交互组件 | React 18 岛屿（`client:load` / `client:visible` / `client:idle`） |
| 动效 | GSAP + ScrollTrigger（入场、视差） |
| 滚动 | Lenis（平滑滚动） |
| 背景 | Canvas 2D 流体光晕与微粒（无 WebGL、无重型依赖） |
| 样式 | 原生 CSS + 设计 token（无 CSS 框架） |

## 本地开发

需要 Node 20 以上（CI 使用 Node 22）。

```bash
npm install
npm run dev       # http://localhost:4321/portfolio/
npm run build     # 输出到 dist/
npm run preview   # 预览构建结果
```

注意 `astro.config.mjs` 里 `base: '/portfolio'`，本地访问也必须带这个子路径。

## 项目结构

```
.
├── .github/workflows/deploy.yml   # 抓取 → 构建 → 部署 → 回写数据
├── public/                        # favicon、robots.txt、自托管字体、徽章图标、WebP 证书与二维码
├── assets/                        # 未部署的原图（证书 JPG、二维码 PNG）
├── scripts/
│   ├── scrape-github.mjs          # GitHub GraphQL + 成就页 → src/data/github.json
│   ├── scrape-leetcode.mjs        # Puppeteer + LeetCode GraphQL（含勋章）→ src/data/leetcode.json
│   ├── browser.mjs                # 统一启动本机 Chrome / Edge（CI 回退到 Puppeteer 自带）
│   ├── review-shots.mjs           # 桌面 / 移动 / 深色环境三套截图（深色用于确认仍为浅色纸面）
│   ├── debug-calendar-sweep.mjs   # 扫描日历各滚动位置，校验年份与日期对应
│   └── perf-probe.mjs             # FPS / 长任务 / 样式重算采样（可调 DPR 与 CPU 降速）
├── src/
│   ├── components/
│   │   ├── Hero.astro             # 首屏：姓名、学校、两段简介、公开入口与 01—05 空间索引
│   │   ├── Navigation.astro       # 顶栏、锚点高亮、移动端全屏菜单与微信二维码弹窗
│   │   ├── Profile.astro          # 01 关于
│   │   ├── ProjectShowcase.tsx    # 02 项目：桌面科研与工程双栏 / 移动端滑动卡堆
│   │   ├── ProjectCard.tsx        # 项目卡（含 arXiv / GitHub / DOI 入口）
│   │   ├── Skills.astro           # 03 技能（浮层关联项目跳转）
│   │   ├── Experience.astro       # 04 经历 + 获奖「证明」浮层
│   │   ├── StatsWidgets.astro     # 05 记录：GitHub / LeetCode
│   │   ├── FluidBackground.tsx    # Canvas 流体背景
│   │   ├── CustomCursor.tsx       # 自绘光标（宽屏鼠标环境成功初始化后才隐藏系统光标）
│   │   ├── ScrollAnimations.tsx   # GSAP 入场与视差
│   │   ├── SmoothScroll.tsx       # Lenis
│   │   ├── ReadingProgress.tsx    # 顶部阅读进度
│   │   ├── BackToTop.tsx          # 回到顶部
│   │   ├── SoundToggle.tsx        # 音效开关（默认关闭）
│   │   └── Toast.tsx / ToastManager.tsx
│   ├── data/                      # portfolio.ts 单一数据源 + CI 自动回写的抓取快照
│   ├── layouts/Layout.astro       # head、SEO、Schema.org
│   ├── pages/index.astro          # 页面编排、论文成果索引与页脚
│   └── styles/global.css          # 设计 token 与全局样式
├── docs/OPTIMIZATION_SUGGESTIONS.md
├── PREFERENCE.md                  # 设计决策与迭代记录
└── astro.config.mjs
```

`ErrorBoundary.tsx` 仍在仓库里但未挂载，属于保留备用；`KeyboardShortcuts`、`PageTransition`、`ProjectCategory` 已确认无入口/被替代并删除。不要把 `ErrorBoundary` 当作现有能力描述。

## 页面结构

| 区块 | 锚点 | 内容 |
|---|---|---|
| 入口 | — | 姓名、学校届别、两段简介、公开链接（GitHub / Scholar / Email）与 01—05 索引 |
| 01 关于 | `#profile` | 自述、教育、排名与课程，可复制邮箱或打开 GitHub 和 Google Scholar |
| 02 项目 | `#projects` | 论文索引支持预览和展开明细。桌面端分科研与工程双栏，移动端用滑动卡堆，均可直接打开论文和仓库 |
| 03 技能 | `#skills` | 四类工具与研究方向 |
| 04 经历 | `#experience` | 竞赛荣誉（带证书浮层）与学生工作 / 实习 |
| 05 记录 | `#stats` | GitHub 贡献、LeetCode 统计、徽章 |

区块标题统一为「编号 + 中文 kicker、一句标题、一句导语」左对齐；新增区块需要同时更新 `Navigation.astro` 的 `sections` 与 `Hero.astro` 的索引。

## 设计系统

### 颜色

全站**锁定浅色纸面**，不提供深色模式：背景由 Canvas 固定绘制成米白，若文字变量跟随系统切深色会出现浅底浅字。`Layout.astro` 声明 `color-scheme: light`。

| Token | 值 | 用途 | 于 `#f8f6f3` 上的对比度 |
|---|---|---|---|
| `--color-bg` | `#f8f6f3` | 页面底色 | — |
| `--color-text` | `#2c2825` | 标题与正文 | 13.5:1 |
| `--color-text-muted` | `#5a5652` | 次要正文 | 6.7:1 |
| `--color-text-subtle` | `#6f6a65` | 注释、时间、坐标 | 5.0:1 |
| `--color-primary` | `#b8704a` | 装饰线、圆点、浅底 | 3.6:1（仅装饰） |
| `--color-primary-ink` | `#9c5b38` | 可读级棕：kicker、arXiv 标签 | 4.9:1 |
| `--color-accent-cool` | `#7a9bb8` | 冷色装饰 | 2.7:1（仅装饰） |
| `--color-accent-cool-ink` | `#4d708f` | 可读级冷色：Demo 标签 | 4.8:1 |

规则：任何**文字**只能用 `text` / `text-muted` / `text-subtle` / `*-ink`；`primary` 与 `accent-cool` 只用于线、点、底纹。

### 字体与版式

- 正文 `Inter` + 中文回退（`PingFang SC` / `Microsoft YaHei`）；标签 `JetBrains Mono`，等宽栈同样补了中文回退，避免中文落进宋体
- 字体自托管在 `public/fonts/`，不再请求 Google Fonts：避免渲染阻塞，也保证国内网络可达
- 内容栏 `--max-width: 1280px`，左右留白 `--page-gutter`；五个区块与顶栏共用同一条左右边界
- 区块上下留白 `clamp(2.5rem, 5vw, 6rem)`
- 中文标题一律 `letter-spacing: normal`，不使用负字距

## 交互与动效

- **平滑滚动**：Lenis；锚点跳转用 `scroll-margin-top` 避让顶栏
- **入场动画**：GSAP ScrollTrigger，元素默认可见，滚动进入时才播放。不要给 `section` 预设 `opacity: 0`，否则锚点直达或脚本异常时整段内容会消失
- **项目面板**在桌面端（> 900px）固定高度为 `clamp(560px, 70vh, 720px)`，悬停或跳转目标时按 62/38 展开，未激活面板淡化到 0.72。可滚动的列表接管滚轮，到顶或到底后继续滚动才提示「移至外侧滚动」。移动端（≤ 900px）使用循环卡堆，支持拖拽、轻扫、方向键和目录选卡，也可从论文索引和技能浮层直达对应卡片。
- **移动端项目卡**根据当前项目调整高度，默认显示项目简介和外链。点「展开细节」可查看具体工作和技术标签，切换项目时自动收起。
- **日历**将纵向滚轮转为横向滚动，年份标签固定在左缘。GitHub 和 LeetCode 日历到达边界后继续滚动才提示「移至外侧滚动」。宽屏在日历两侧显示提示，窄屏（≤ 900px）在日历下方显示。
- **自定义光标**：仅在 `hover: hover`、`pointer: fine` 且宽度 `> 768px` 的桌面环境成功初始化后挂载 `html.has-custom-cursor` 并隐藏系统光标；窄窗口、触屏、页面隐藏、指针离开或组件卸载时自动恢复系统光标
- **音效**默认关闭。桌面端开关位于右下角，手机端开关移入导航菜单。
- **无键盘快捷键面板**：相关组件已移除

## 性能

首屏不再有任何第三方阻塞请求。2026-11 的优化与基线：

- **移除阻塞脚本**：ClustrMaps 不可达时，同步 `<script>` 会把 DOMContentLoaded 卡住 30 秒以上；现已移除。首屏 DCL 约 0.34s、FCP 约 0.5s
- **首屏传输 2.5MB → 约 183KB，无任何外部请求**：6 张证书图转 WebP（2.3MB → 454KB）并懒加载，字体自托管（140KB），原图移出 public
- **删除 54 个 `backdrop-filter`**：背景 Canvas 在动，每个毛玻璃元素每帧都要重新模糊；改为半透明白底 + 边框
- **Canvas 降本**：光斑预渲染为贴图、30fps、DPR 上限 1.25，底色改 CSS 渐变，不再每帧两次全屏填充 + 全屏噪点
- **动画按需**：首屏离开视口后轨道动画暂停，滚到统计区时样式重算从约 413 次/2.5s 降到约 29 次/2.5s
- **滚动**：4x CPU 降速、DPR 2 下，滚动采样帧率由约 111fps 提升到 125–164fps（首屏 / 统计区）

可以用 `scripts/perf-probe.mjs` 复测，改动后对比同一组参数即可。

## 数据管道

```
GitHub Actions（每日 00:05 / 12:05 北京时间，以及 push）
  ├─ node scripts/scrape-leetcode.mjs   → src/data/leetcode.json
  ├─ node scripts/scrape-github.mjs     → src/data/github.json
  ├─ npm run build
  ├─ git commit "chore: update ... [skip ci]" 并 push
  └─ 部署到 GitHub Pages
```

- **LeetCode**：Puppeteer 打开 leetcode.cn 抓 GraphQL，用户名 `anagke-59`
- **GitHub**：GraphQL 取贡献日历与用户统计，需要 `GH_PAT`（含私有仓库的 `read:user` 权限）；本地没有 token 时不要直接跑，会得到不完整数据
- **失败保护**：抓取失败时**保留上一次成功快照**，只追加 `error` 与 `lastAttemptAt`，`scrapedAt` 不动，页面上的「数据更新于」不会说谎
- **回写仓库**：`contents: write` + `Commit scraped data` 步骤。抓取结果会进仓库，因此本地 `npm run dev` 看到的是同一份快照；每天一次提交同时避免公开仓库 60 天无活动被 GitHub 停用定时任务
- **本地数据**：`src/data/*.json` 只是快照，`git pull` 后才与线上同步

### 徽章与成就

- **GitHub**：成就没有公开 API，抓取公开成就页与详情页，当前为 1 枚 Pull Shark（2 次 PR 被合并）
- **LeetCode**：调用公开 GraphQL `userBadges`，当前 17 枚；按「获得年份」分组展示，而不是勋章设计年份
- 图标压缩为 128px WebP 自托管在 `public/badges/`，17 枚共约 70KB，全部懒加载；新勋章缺少本地图标时回退到官方 CDN
- 抓取失败时保留上一次成功快照，不会把已有徽章清空

## 本地校验脚本

脚本默认访问 `http://127.0.0.1:4322/portfolio/`，先启动预览：

```bash
npm run build
npx astro preview --port 4322

node scripts/review-shots.mjs        # 截图输出到 output/review/
node scripts/debug-calendar-sweep.mjs # 打印各滚动位置的年份 / 日期对应
DPR=2 CPU=4 node scripts/perf-probe.mjs # 首屏与统计区的 FPS / 长任务 / 重算
```

`scripts/browser.mjs` 会优先使用本机 Chrome / Edge；CI 或没有本机浏览器时回退到 Puppeteer 自带 Chromium。
也可以用 `CHROME_PATH` 指定路径。Puppeteer 缓存被清理后，如需重新下载：

```bash
npx puppeteer browsers install chrome
```

`output/` 与 `.workbuddy/` 已在 `.gitignore` 中，本地产物不会进仓库。

## 部署

1. 推送到 `main` 即触发 `.github/workflows/deploy.yml`
2. Pages Source 设为 **GitHub Actions**
3. 定时任务会先抓数据再构建；`workflow_dispatch` 可手动触发

## 维护约定

- 改文案 / 项目 / 论文状态 / 联系入口 → `src/data/portfolio.ts`（单一数据源）与对应区块组件
- 改配色 → 只动 `global.css` 的 token，不要在组件里写死颜色；新颜色必须满足 4.5:1
- 新增区块 → 同步 `Navigation.astro` 与 `Hero.astro` 索引，并检查 `scroll-margin-top`
- 不要引入深色变量，除非同时改 Canvas 背景层
- 不要恢复「所有链接悬停位移 + 阴影」这类全局规则，交给组件自己定义
- **不要给卡片加 `backdrop-filter`**：背景 Canvas 在动，几十个元素逐帧重新模糊会直接掉帧；用半透明白底 + 边框分层
- 背景 Canvas 只画会动的光斑（贴图 + 30fps + DPR 上限 1.25），底色交给 CSS 渐变；首屏离开视口后轨道动画暂停
- 图片优先 WebP 并加 `loading="lazy"`；证书图在 `public/previews/awards/`，原图放 `assets/`，不要放回 public
- 新勋章图标按 slug 命名：`public/badges/leetcode/<slug>.webp`，抓取数据里保留官方 `icon` 作为兜底

更细的设计取舍与历史决策见 [`PREFERENCE.md`](./PREFERENCE.md)，待办清单见 [`docs/OPTIMIZATION_SUGGESTIONS.md`](./docs/OPTIMIZATION_SUGGESTIONS.md)。
