# 版本说明（CHANGELOG）

本项目遵循语义化版本规范（Semantic Versioning）与 Keep a Changelog 格式记录版本变更。

## [v1.0.0-demo.1] - 2026-12-09（初稿可演示版本）

### 新增（Added）
- **英文官网静态站点（`site/`，共 5 个核心页面）**：
  - `site/index.html`：国际化 B2B 首页（Hero、`1+2+N` 全球票税中枢架构示意图、OpenPeppol AP/SMP & ISO/CMMI-5 信任条、6 大核心能力卡片、国际电票标准矩阵、脱敏场景预览及页脚免责声明）。
  - `site/products.html`：产品中心（6 大产品域无障碍 Tab 切换浏览器 + 4 层技术架构概览）。
  - `site/solutions.html`：解决方案（`1+2+N` & `G-A-I-L` 管控蓝图、跨境三级数据合规库、海外五步实施路径、支持类别筛选的行业方案与 4 个匿名行业落地场景）。
  - `site/about.html`：关于我们（2021 年北京成立背景、OpenPeppol AP/SMP、11 项 ISO 国际认证、CMMI-5、等保三级与增值电信许可证展示）。
  - `site/contact.html`：联系我们（联系渠道占位与已核实国内热线、前端校验咨询表单原型及 `mailto:` 草稿生成、五步合作交付流程、`#tbd-summary` 待确认清单）。
- **样式、交互脚本与占位图形资源（`site/assets/`）**：
  - `assets/css/tokens.css`、`base.css`、`pages.css`：现代化 B2B 科技视觉变量、响应式栅格、Sticky 导航与表单状态样式。
  - `assets/js/main.js`：零外部依赖原生 JS（兼容 `file://` 双击运行与 HTTP 服务），覆盖响应式导航、ARIA Tabs、方案筛选与表单校验。
  - `assets/images/favicon.svg`、`logo-placeholder.svg`：基于新版圆形 `JC` 特征重绘的矢量占位徽标。
- **全套项目与交付文档（`docs/`）**：
  - `01-asset-inventory.md`、`02-sitemap-and-ia.md`、`03-commercial-project-plan.md`、`04-demo-delivery-notes.md`、`05-executive-review-brief.md`、`executive-brief.html`（含 STAR 法则技术选型与可打印导出 PDF 排版）、`06-v1-delivery-acceptance.md`（初稿交付验收单）。

### 依赖与运行环境（Dependencies）
- **第三方运行时依赖**：**无（0 外部 npm / CDN 依赖）**。字体采用系统无衬线字体栈，全部图标与架构图采用内联 HTML/SVG 或本地矢量文件，确保离线及 `file://` 协议下 100% 完整运行。

### 已知限制与待确认（Known Limitations & TBD）
- **无后端服务**：V1 初稿为纯静态演示版，表单不连接数据库或发信后端（仅生成本地邮件草稿）。
- **待甲方裁决占位项（页面内以 `Placeholder / TBD` 显式标注）**：对外英文品牌简称、新版官方矢量 Logo 源文件、官方英文商务邮箱与国际热线、北京办公地址门牌号与英文译法、跨文档差异统计口径（国家数/人数/城市/软著数）、量化宣传语与客户/伙伴公开授权白名单、正式上线域名与部署节点。
