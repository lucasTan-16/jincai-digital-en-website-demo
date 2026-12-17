# Jincai Digital — English Official Website (`feat/edicom-sovos-editorial`)

> **分支定位**：面向国际 B2B 财税科技（TaxTech / Global E-Invoicing）客户的英文官网首页重构分支（`v2.1`）。  
> **交付边界**：100% 纯前端静态架构（HTML5 + CSS3 + 原生 Vanilla JS，零外部 CDN 运行时依赖，不涉及后端接口接入），支持本地双击 `file://` 打开及腾讯云 EdgeOne Pages 免费托管直连。

---

## 一、 设计思考：基于什么？

本分支并非凭空画稿，而是建立在三层客观依据之上：

1. **公司事实基线（零虚构红线）**
   * 所有业务能力、架构与资质均严格提炼自金财数科现有中文官网（`www.jcsk100.com`）与内部解决方案文档：包括 `OpenPeppol Certified AP & SMP`、`11 ISO` 国际标准、`CMMI Level 5`、`MLPS Level 3`、`1+2+N` 全球税务中枢、`36` 省市直连申报、`43` 项乐企数电能力、`38` 项出口退税自动化流程及三级主权数据隔离架构。
   * 凡未获书面确认的口径（英文简称、覆盖国家总数、大客户英文站授权、海外邮箱与电话等），均严禁编造，统一保留克制的 `TBD` 标注。
2. **国际同业头部标杆实时拆解（EDICOM × Sovos）**
   * 我们对全球电子发票与税务合规领域的两大绝对标杆 **EDICOM (`edicomgroup.com`)** 与 **Sovos (`sovos.com`)** 官网进行了实时结构与样式拆解：
     * **EDICOM 基因**：两段式炭黑顶部工具栏 + 全幅建筑摄影首屏 + 锚点子导航条 + 纯白极简规格表切换器 + 克制的建筑灰/青蓝配色；
     * **Sovos 基因**：严格 `0px` 锐利直角 CTA 按钮 + 紧缩字距几何无衬线大标题（`Outfit` + `Inter`）+ 内嵌深色宏容器与高对比交互链接行 + 杂志级纪实摄影与大字号轻量级指标分栏。
3. **前期 Demo 的红蓝队痛点复盘**
   * 针对前期版本在评审中暴露出的四个核心问题进行根治：
     * **边框过多**（卡片套标签框，产生传统后台软件感）；
     * **深蓝底色沉重且不匹配**（`#00295E` 偏老气，缺乏国际时尚感）；
     * **AI 模板味偏浓**（脉冲小圆点胶囊、渐变标题字、圆角胶囊按钮、拟真黑底三点终端框）；
     * **微交互回流瑕疵**（`Compliance Suites` 色温混杂，且早期版本悬停收缩 `padding` 导致次级标题换行跳变）。

---

## 二、 改进了什么？核心改造思路与实拍展示

| 迭代维度 | 前期版本痛点 | 本分支（`v2.1`）改造思路与工程落地 |
| :--- | :--- | :--- |
| **去 AI 模板化** | 脉冲胶囊徽章 + 渐变标题字 + 999px 胶囊按钮 + 黑底拟真终端框 | 全面清除 AI 模板套路：采用 **EDICOM 式全幅建筑摄影首屏** + **Sovos 式 `0px` 锐利直角 CTA** + 纯白紧缩字距 `Outfit` 标题。 |
| **无边框瑞士网格** | 卡片外框叠加内嵌 Tag 边框，视觉零碎 | `Platform` 区彻底取消封闭卡片框，改用 **3×2 瑞士编辑部网格**（仅靠 `1px` 顶部结构细线与大留白建立秩序）。 |
| **配色方案 A 统一** | `Compliance Suites` 混用偏蓝炭底 + 亮青标签 + 薄荷绿行，色温割裂 | 统一收敛为 **曜石炭 `#141618` + 暖银灰 `#9FA6AD` + 深石板绿 `#1A684E` + 极淡鼠尾草灰绿行 `#F1F5F3`**，彻底去除杂蓝。 |
| **悬停零跳变修复** | 悬停改变 `padding-right` 引发次级文字折行跳变 | 行内改为**固定双行结构**（主标题在上、次级说明在下），锁定内边距，仅对右箭头做 GPU 位移 `translateX(5px)`，实测偏移 `0px`。 |
| **动效与交互升级** | 页面静态偏平，缺乏节奏变化 | 引入 **4 组原生滚动主题编排 + 3 组悬停背景扫色/快门动画 + 子导航 ScrollSpy 联动**，全部使用 `cubic-bezier(0.22, 1, 0.36, 1)` 电影级阻尼缓动。 |

---

### 1. 全幅建筑摄影首屏 & 两段式国际导航（EDICOM × Sovos 融合）
* 去除所有浮夸渐变字与悬浮卡片，采用定制极简现代建筑实拍感大图（左暗右明构图保障高对比可读性），配两段式炭黑工具栏（真实 `English / 中文主站 ↗` 切换，无虚假登录死链）与全宽锚点子导航条。

![Hero Section — Full-Bleed Architectural Editorial](docs/screenshots/editorial-v2.1/01-hero.png)

---

### 2. 无边框瑞士 3×2 能力网格（滚动细线延展 + 悬停暖灰浮现）
* 彻底去除卡片四面实线边框；滚动进入视口时顶部 `1px` 细线从左向右拉出并阶梯淡入，鼠标悬停单项时顶部划过主色高光线并柔和浮现浅暖灰底色。

![Platform Architecture — Borderless 3x2 Swiss Grid](docs/screenshots/editorial-v2.1/02-swiss-grid.png)

---

### 3. Compliance Suites · 配色方案 A（曜石炭 + 鼠尾草绿）与零跳变悬停扫色
* 外层宏容器切换为纯正中性曜石炭 `#141618` 与暖银灰同心圆弧（随页面滚动产生 `0°→18°` 极缓视差旋转）；右侧列表固定双行排布，悬停时背景层从左至右丝滑铺色并亮起左侧石板绿边界线，主次文字 `0px` 跳变。

![Compliance Suites — Palette A Obsidian and Sage-Mint Hover](docs/screenshots/editorial-v2.1/03-compliance-suites.png)

---

### 4. 国际协议与互操作规格切换器（EDICOM 极简白底规格表）
* 用干净的建筑级白底规格参数表替代 AI 拟真终端框；左侧 Tab 悬停时纵向中轴指示条由中心展开，点击 4 个监管/架构领域平滑切换对应合规标准。

![Standards and Interoperability — Clean Spec Switcher](docs/screenshots/editorial-v2.1/04-interoperability.png)

---

### 5. 杂志级纪实摄影与审计治理指标（Sovos 叙事节奏）
* 引入自然光欧洲高管协同实拍感纪实图（配合滚动遮罩揭幕动画），并列呈现可核实国际资质（`OpenPeppol AP/SMP`、`11 ISO`、`CMMI Level 5`、`MLPS Level 3`）及匿名化跨国部署指标。

![Governance and Rollout Metrics — Editorial Documentary Split](docs/screenshots/editorial-v2.1/05-governance.png)

---

### 6. 移动端自适应验收（`390×844` 零横向溢出）
* 移动端实测全页 `0px` 横向溢出，双行合规选项与下拉导航菜单排版清晰无裁切。

<p align="center">
  <img src="docs/screenshots/editorial-v2.1/06-mobile-suite.png" alt="Mobile 390x844 Responsive Suite View" width="320">
</p>

---

## 三、 工程架构与零外链保障

* **本地自托管西文字体**：已将开源可变字体打包至 `site/assets/fonts/`（`outfit-latin-var.woff2` 32 KB + `inter-latin-var.woff2` 48 KB），中国大陆评审访问 **0 外部 CDN 请求**，无字体闪烁或超时风险。
* **纯原生动效零依赖**：滚动入场、子导航 ScrollSpy 与同心圆弧视差均由轻量原生 `IntersectionObserver` + `requestAnimationFrame` 实现，并自动遵循系统 `prefers-reduced-motion` 无障碍降级。
* **防搜索引擎收录**：全站保持 `<meta name="robots" content="noindex, nofollow">`。

### 核心目录结构
```text
.
├── README.md                              # 本说明文档（GitHub 分支主页直接展示）
├── docs/
│   ├── 01-asset-inventory.md              # 阶段一：17 份本地素材与中文官网盘点
│   ├── 02-sitemap-and-ia.md               # 阶段一：英文官网信息架构
│   ├── 03-commercial-project-plan.md      # 阶段二：商业项目方案、风险与待确认清单
│   ├── 04-demo-delivery-notes.md          # 阶段三：工程交付说明
│   ├── 05-executive-review-brief.md       # 高管汇报版摘要（STAR 技术选型）
│   └── screenshots/editorial-v2.1/        # 本分支 v2.1 桌面与移动端实拍验收图
└── site/                                  # EdgeOne Pages 输出目录（纯静态）
    ├── index.html                         # EDICOM × Sovos 建筑编辑风首页（v2.1）
    ├── products.html / solutions.html / about.html / contact.html
    └── assets/
        ├── css/editorial.css              # 独立建筑排版与动效样式表
        ├── fonts/                         # 本地内嵌 Outfit & Inter (.woff2)
        ├── images/                        # 建筑首屏图、纪实办公图与占位图标
        └── js/main.js                     # 原生 Tab 切换、表单校验与导航交互
```

---

## 四、 预览方式与版本回退指引

* **在线预览**：在腾讯云 **EdgeOne Pages** 控制台进入部署列表，选择 `feat/edicom-sovos-editorial` 分支最新部署即可直接预览（输出目录配置为 `site`）。
* **本地预览**：克隆仓库后直接用浏览器打开 `site/index.html`，或在项目根目录运行 `python -m http.server 8080 --directory site`。
* **分支版本记录（随时回退）**：
  * `59f141e` — `v2.1`：配色方案 A（曜石炭 + 鼠尾草绿）、零跳变双行修复、4 组滚动主题动效 + 3 组悬停背景动画。
  * `94b5eb1` — `v2.0`：EDICOM × Sovos 建筑编辑风初版重构基准。
  * 如需回退至初版基准：`git checkout 94b5eb1 -- site/`（`main` 分支保留了早期的多风格对比版，互不干扰）。
