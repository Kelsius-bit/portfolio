# 梁琼方 · 个人作品集网站（v0.13 · 首屏分层动效）

React + Vite 单页站。PC 优先，版心 1700px。

## 运行

```bash
cd portfolio
npm install     # 首次
npm run dev     # http://127.0.0.1:5273
npm run build   # 产出 dist/
```

## 部署（GitHub Pages）

仓库 `portfolio` 推送到 `main` 后，`.github/workflows/deploy.yml` 会自动构建并发布：

1. Pages 已在仓库 Settings → Pages 里开启，source = GitHub Actions（`build_type: workflow`）；
2. CI 里按仓库名算出 `VITE_BASE=/<repo>/`，`npm run build` 产出子路径版本的 `dist/`；
3. `upload-pages-artifact` → `deploy-pages`，产物里带 `public/.nojekyll`（避免下划线文件被 Jekyll 过滤）。

线上地址：**https://kelsius-bit.github.io/portfolio/**（仓库 https://github.com/Kelsius-bit/portfolio，公开）。

**更新内容**：改完文件后

```bash
git add -A && git commit -m "说明这次改了什么" && git push
```

推送即触发部署，约 1 分钟生效（Actions 页面可看进度）。浏览器缓存较顽固的图片，可给文件名加 `?v=2` 或直接改文件名。

**资源路径规则**：`public/` 下的静态资源一律用 `src/lib/base.js` 的 `asset()` 拼路径，不要写 `'/img/...'` 这种根路径，否则子路径部署会 404。

## 部署（Vercel，第二份镜像）

`vercel.json` 已按 Vite 配好：`npm ci` → `npm run build` → `dist`，根域名部署（base = `/`），并给 `assets` 打长缓存、`img/video` 打 7 天缓存。

首次接入（网页操作，之后全自动）：

1. 打开 https://vercel.com/new → 选 **Import Git Repository** → 授权并选中 `Kelsius-bit/portfolio`；
2. Framework Preset 选 **Vite**（会自动填 `npm run build` / `dist`，与 `vercel.json` 一致，无需修改）；
3. 点 **Deploy**。之后每次 push 到 `main`，Vercel 都会自动构建并发布，PR 还会生成预览地址。

说明：Vercel Hobby 的「CLI 上传源码 100MB」上限不影响 Git 部署（Vercel 是拉仓库构建）；Hobby 允许个人作品集这类非商业用途，含每月 100GB 流量。`PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` 已在 `build.env` 里设好，避免 CI 去下载 Chromium。

## 页面结构（单页 4 屏）

| #  | 区块   | 组件              | 作用                                                     |
| -- | ---- | --------------- | ------------------------------------------------------ |
| 00 | Hero | `Hero.jsx`      | 纯色深底（无视频）+ 巨型标题 + 导航 + 联系按钮                          |
| 01 | 经历   | `About.jsx`     | 人物照 + 自我介绍 + 关键词 + 联系方式 + 客户字标轮播 + 工作经历（冒号前关键词加粗） |
| 02 | 精选项目 | `Projects.jsx`  | 17 个项目卡（可筛选）；顶部是放大的 FILTER 标签栏，不再是标题文字               |
| 03 | 联系   | `Contact.jsx`   | 整屏收尾页，复制邮箱 / 简历与作品集下载                                      |

## 素材与数据

```
public/img/
  portrait-2026.jpg     人物照（768×1024 原图，170KB）
  <project-dir>/        每个项目一个目录，文件名保持作品集原始命名
public/video/
  *.mp4                 作品视频（H.264 / faststart，宽 720–1280，约 43MB 总）
  *.jpg                 对应首帧海报
```

- `src/data/gallery.js` —— 图片清单：每个项目一组 `{ f, type, w, h }`，`w/h` 用于按原始比例排版。
- `src/data/projects.js` —— 项目文案与展示方式。两条数据通过 `dir`（或合并项目的 `media`）关联。
  合并项目的写法定量：`media: from('leyou', 'caravan')` 会把两个目录的素材按顺序接起来，每张图的 `src` 自动补成 `/img/<dir>/<f>`。
- 视频项不再走图片清单，直接写 `videos: [{ src, poster, ar, label }]`。

## 六种展示布局

素材形态差太多（1:30 的长图、9:1 的横幅、竖屏短视频），所以由 `projects.js` 里的 `layout` 决定，不是自动猜。

| layout | 表现 | 用在 |
| --- | --- | --- |
| `strip`（默认） | 横向自动轮播（≈38px/s）。**悬停暂停后滚轮 = 左右拖动**：向上画面向左、向下画面向右，双向循环；内容不足一屏自动静止。遇到长图（h/w > 2.4）图上出现「展开长图」按钮，点开在条下方展开整张、框内可滚动看全文；**连续的超宽横幅（w/h ≥ 2.2）按 2～4 张叠成一屏、上下排**，整屏比例取 `1/Σ(h/w)`，正好填满窗口高度，不留底色也不裁图 | Grid Coffee、社媒长图、年度投放、POSM、安利雅姿、乔丹、钱大妈 H5、新世界、文化月、屈臣氏、珠江 |
| `tile` | 平铺网格（`auto-fill` + `minmax(230px, 1fr)` 铺满整行，单元格用图片自身比例 `aspect-ratio: var(--r)`，`object-fit: contain` **完整显示、不做任何裁切**；窄屏自动减列）。素材 ≤4 张时放大成两列 | 绘本、IP 表情包 |
| `longform` | 长图**错落铺排**（4 列，偶数列下移），默认只露顶部；每张图下方「展开长图」按钮，展开后按页面滚动看全文；不自动播放 | （暂无项目使用，保留能力） |
| `duo` | 两个窗口各自循环轮播，复制一份做无缝衔接，末图直接接首图（不会倒滚回第一张）；悬停暂停后可滚轮左右拖动。竖长海报在半栏里收窄成竖幅、只露顶部，图上「展开长图」角标点开后在下方展开整张（框内滚动、可切上一张 / 下一张） | 美赞臣线下路演 |
| `video` / `videos` | 原生播放器，单条居中（竖屏按 9:16 限高，半宽卡里补同宽底板对齐高度）/ 多条平铺；不做图片混排 | 抖音 case、搜狐英语课、搜狐 IP 栏目 |
| `single` | 单张完整图，静态不做轮播 | （暂无项目使用，保留能力） |

两种局部版式（不新增 layout，只加数据开关）：

- `stack: true` —— 文案从小字右侧移到下方**通栏**（Case 17 搜狐 IP 栏目）；
- `side: true` —— 媒体在左、整组文案在右，整体水平居中、顶部对齐；窄屏自动改上下（暂无项目使用，保留能力）；
- `pair: true` —— 两条单视频案例改半宽卡，两张左右并排成一对（像是 Case 12/13 那样），其余项目继续通栏。

排版细节：

1. 每张图取 `r = w/h`，先夹在 `0.62 ~ 3.2`，再取 `min(r, ar)` 限制单张不超过一屏；`strip` 的窗口比例 `ar = Σ夹后r`（夹 `1.3 ~ 2.0`，重点案例 2.35），保证同高排列刚好铺满；
2. 被切开的长图（`_s1/_s2…`）自动合并成一张，页面上算一项，大图查看时也是连续一张；
3. 超过 15000px 高的图片在素材阶段就切段，浏览器无法解码过高的位图；
4. 平铺、双窗、视频类项目占整行，重点案例（01/02）也占整行；其余轮播卡两列并排；
5. `pair` 卡的第一张带 `.is-pair-lead`（`grid-column-start: 1`），保证两张一定相邻成行，不被上一张半宽卡挤到错位。

案例文案统一版式（全站一致，不再按卡片类型分栏）：

- 三级层级纵向排列、左对齐：**标题**（`clamp(23px, 2.1vw, 34px)`，700，`-0.03em` 字距）→ **元信息小字**（12.5px，标签浅灰 `--muted`、值用正文黑，`·` 分隔）→ **正文**（`clamp(15px, 1.25vw, 18px)`，1.75 行高，宽卡限 `37em`）；
- 正文与标题的间距比小字更大（`clamp(18px, 1.9vw, 28px)`），让「标题 / 小字 / 正文」三段节奏分明；
- 正文里的 `60+`、`140+` 这类数字自动包进 `.proj__num`（斜体 + 600 字重）做强调，规则见 `Projects.jsx` 的 `withNum()`；
- 元信息标签加 `white-space: nowrap`，窄屏换行时「产出」这类两字标签不会被拆成两行。

## 视频转码

源片体积大（最大 216MB / 18 分钟），统一压成网页可播：

```bash
ffmpeg -i 源.mp4 -vf "scale=1120:-2" -c:v libx264 -preset slow -crf 30 \
  -pix_fmt yuv420p -profile:v main -movflags +faststart -c:a aac -b:a 80k out.mp4
ffmpeg -ss 1.5 -i out.mp4 -frames:v 1 -q:v 4 out.jpg   # 首帧海报
```

英语课原片 18 分钟，页面上取前 90 秒做节选（卡片角标已标注）。

## 客户字标

`src/data/content.js` 的 `profile.clients` 是 `{ name, en, logo }`：

- `logo: null` → 用 `name` + `en` 排字标（当前状态）；
- 把 PNG 放到 `public/img/clients/`，再把对应条目的 `logo` 填成 `/img/clients/xxx.png`，即自动换成真实 logo（高度 20–28px，自动灰度）。

## 视觉规范

全部 tokens 在 `src/styles/tokens.css`：

- 纯白底 `#FFFFFF` / 近黑 `#0D0809` / 品牌红 `#D00934`（只作切片：按钮、hover、圆点、数字）
- 直角、无阴影、1px 细线分割；唯一圆角是胶囊按钮和分类圆点
- 标题与正文同族，靠字号差建立层级（1:11），字距 −0.035 ~ −0.045em
- 等宽字体只用于编号、标签、元信息
- 动效只有两种：换色（红）与位移，缓动 `cubic-bezier(.14,1,.34,1)`

## 交互

- 顶部 2px 阅读进度条；右侧章节点（进入深色收尾页自动隐藏）
- 导航过首屏转白底；进入深色收尾页转深色
- 项目筛选（全部 / 物料设计 / 线下活动 / 视频制作），标签放大加粗后点击即筛选
- 作品条与双窗口：自动轮播 + 悬停暂停 + 滚轮左右拖动（向上画面向左、向下画面向右，双向循环）+ 点击看大图
- 长图：轮播条 / 双窗口上的「展开长图」，面板在下方展开（宽 680 居中），框内向下滚动看全文；可切换上一张 / 下一张，随时收起；展开时自动轮播暂停，收起后恢复
- 卡片 hover：图片压暗、标题转红
- 元素进入视口做位移 + 淡入（IntersectionObserver，`prefers-reduced-motion` 自动关闭）
- 首屏分层动效（v0.13）：`PORTFOLIO` 逐字升起（每个字母 `--i` 递增 48ms，淡入 + 上浮，不做裁切以免切掉字脚）；滚动时标题上移 7vh 并缩到 0.955、舞台背景反向放大到 1.07，指针再叠 ±7～9px 的视差（仅 `pointer: fine`）；长图面板与灯箱大图各有 0.5s 上浮/微缩入场。全部走独立 `translate` / `scale` 属性，与既有 `heroIn` transform 动画互不覆盖
- 复制邮箱 → 红色 toast

## 还差什么

- [x] 简历 / 作品集 PDF：已放 `public/resume.pdf`（356KB）与 `public/portfolio.pdf`（14.7MB），联系区两个按钮直接下载，按钮文案不再显示「（待上传）」（`Contact.jsx` 仍用 HEAD 校验文件类型，文件缺失时自动回退为禁用态）
- [ ] 人物照现在是从 PDF 里裁的，有原图更好（3:4，建议 1200×1600）
- [ ] 文化月现场照里的人脸已做模糊遮罩（`P30_01.jpg`），如换新图记得同样处理
- [ ] 素材总量约 96MB（图 40MB + 视频 42MB + 作品集 PDF 14.7MB），仍在 GitHub Pages 单站 1GB 限额内；后续可压一轮转 WebP、视频降到 720p 以省流量

### 横幅叠屏（v0.10）

作品条里 w/h ≥ 2.2 的连续图片视为「横幅」，不再一屏一张、用底色补空：

1. 先按窗口比例算出每屏预算 `budget = 1.7 / ar`，贪心把相邻横幅分组（2～4 张一屏，Case 04 最多 4 张）；
2. 整屏比例 `r = 1 / Σ(h/w)`，于是 `宽 = r × 窗口高`、每张图高按 `h/w` 比例分配（`flex-grow` 归一化到 100），**叠起来正好等于窗口高度**，既不裁图也不留底色；
3. 单张横幅落单时（例如 Case 03 第 9 张）按 `object-fit: contain` 居中显示，上下留白对称、底色为页面白；
4. 窗口底色由 `#e8e5e0` 改为 `var(--bg)`，`.is-wide` 的米色底也改成透明，彻底没有灰底；
5. 点击叠屏打开大图仍从该屏第一张开始，左右键逐张翻；`aria-label` 标注「查看第 N–M 张」。

### 「展开长图」稳定可点（v0.12）

作品条与双窗口都渲染了**两份**内容做无缝循环（`scrollLeft` 到 `scrollWidth/2` 时回卷）。此前第二份带 `inert`，本意是避免读屏 / Tab 重复，但窗口跨过接缝时会露出副本——副本上的按钮点不动，于是「一会儿能点、一会儿不能点」（约 18% 的时间落在这一区段）。

1. 副本改为 `aria-hidden`（仍对读屏隐藏、`tabIndex=-1` 不进 Tab 序列），但**保留可点击**；副本上的 handler 用同一份索引，点谁都是打开同一张；
2. 自动轮播的暂停状态在 effect 重建后会丢失（`pointerenter` 不会补发），初始化时改为 `el.matches(':hover')` 直接读悬停态，收起长图后指针仍在条上也不会继续滑动；
3. 回归：作品条全滚动区间 108 个采样点 `elementFromPoint` 全部命中自身按钮；连续 8 次自动轮播中的点击 8/8 成功；390 / 768 触摸点击正常，无控制台报错。
