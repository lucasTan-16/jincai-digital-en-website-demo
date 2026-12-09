# 阶段三交付物（一）：英文官网 V1 Demo 交付与运行说明

> **项目名称**：金财数科英文官网建设项目（V1 Demo）  
> **技术方案**：方案 A — 原生静态多页站（HTML5 + 模块化 CSS3 + 非 Module 兼容型 Vanilla JS）  
> **交付日期**：2026-12-09

---

## 一、已实现内容清单（Implemented Deliverables）

### 1.1 页面与资源目录（`site/`）
| 路径 | 页面/模块 | 已实现核心内容与交互 |
| :--- | :--- | :--- |
| `site/index.html` | **Home 首页** | 现代化 B2B 国际化首屏、`1+2+N` 全球票税中枢视觉架构图（纯代码绘制）、OpenPeppol AP/SMP & ISO/CMMI-5 信任背书条、6 大核心能力卡片、国际电子发票标准矩阵（PEPPOL BIS / UBL / Factur-X / XRechnung / ZUGFeRD）、解决方案与脱敏场景预览、全局 Footer 与免责声明 |
| `site/products.html` | **Products 产品中心** | 遵循无障碍规范的 **6 大产品域交互式 Tab 浏览器**（支持 URL 锚点直达与键盘方向键切换：1. 全球电票 / 2. 全球间接税 / 3. 直接税与 BEPS 2.0 / 4. 全球 AI 财税知识库 / 5. 大企业中国税务共享 / 6. 税企直连与数据 API）+ 4 层技术架构概览 |
| `site/solutions.html` | **Solutions 解决方案** | `1+2+N` & `G-A-I-L` 跨国管控方案、跨境数据合规三级归集架构（国家本地库→区域中心库→总部全球库）、海外税务五步建设路径、**支持类别筛选的 6 个行业解决方案与匿名脱敏案例** |
| `site/about.html` | **About Us 关于我们** | 2021 年北京成立背景与定位、核心事实与待核验口径透明清单、OpenPeppol AP/SMP、CMMI-5、等保三级、11 项 ISO 国际认证展示（已主动剔除过期证书及涉敏认证）、合作生态合规说明 |
| `site/contact.html` | **Contact Us 联系我们** | 官方联系渠道卡片（已知国内热线 `400-678-3980` 与占位项分离）、**纯前端咨询表单原型**（交互后即时校验、焦点管理、一键生成标准 `mailto:` 邮件草稿与复制摘要）、五步合作交付流程、`#tbd-summary` 待确认清单直达区 |
| `site/assets/css/` | `tokens.css` / `base.css` / `pages.css` | 全局设计变量、响应式栅格、Sticky 响应式导航栏（`popover="auto"` + 无依赖兼容回退）、显式 `[Placeholder / TBD]` 标记样式、高对比度 `:focus-visible` 及 `prefers-reduced-motion` 支持 |
| `site/assets/js/main.js` | 交互逻辑 | 兼容 `file://` 协议的零外部依赖脚本：动态导航宽度测算、ARIA Tabs 切换、方案筛选、表单校验与 `mailto:` 生成 |
| `site/assets/images/` | `favicon.svg` / `logo-placeholder.svg` | 基于新版圆形 `JC` 特征绘制的高清晰度矢量占位徽标（彻底弃用旧版双菱形 Logo） |

### 1.2 项目文档清单（`docs/`）
- `docs/01-asset-inventory.md`：全量 17 份本地文件 + 官网核查与内容缺口报告
- `docs/02-sitemap-and-ia.md`：站点信息架构与页面优先级规划
- `docs/03-commercial-project-plan.md`：商业项目方案（范围、选型、风险登记册、待确认清单与验收标准）
- `docs/04-demo-delivery-notes.md`：本文档（工程交付与运行说明）
- `docs/05-executive-review-brief.md`：甲方老板审阅与决策简报（Markdown 版）
- `docs/executive-brief.html`：甲方老板汇报单页 HTML（支持浏览器直接阅读与 `Ctrl+P` 导出 PDF）

---

## 二、本地运行说明（Local Setup & Preview）

### 方式一：直接双击运行（推荐用于快速演示）
1. 打开文件夹 `E:\Antigravity\Project_金财数科英文官网\site\`。
2. 双击 **`index.html`**，系统默认浏览器（Chrome / Edge / Safari / Firefox）将直接打开官网首页。
3. **无任何构建依赖、无 CORS 报错**：所有页面跳转、产品 Tab 切换、方案分类筛选、表单校验与 `mailto:` 预览均在 `file://` 协议下直接可用。

### 方式二：通过本地轻量 HTTP 服务运行（可选）
```powershell
cd E:\Antigravity\Project_金财数科英文官网\site
python -m http.server 8080
```
浏览器访问 `http://localhost:8080/index.html` 即可（支持完整的 URL `#hash` 锚点定位及静态服务器部署模拟）。

---

## 三、未实现内容与页内显式占位（Not Implemented / Placeholders）

1. **后端能力（按方案明确 Out of Scope）**：不连接 CRM/数据库入库接口，不设登录注册入口，无在线支付、无多语言切换器、无独立案例详情二级页与 PDF 白皮书下载中心。
2. **页面内显式标注 `[Placeholder / TBD]` 的未确认事实**：
   - 对外英文品牌简称 `Jincai Digital` 及主体版权归属范围；
   - 新版矢量 Logo 官方源文件（当前使用基于圆形 `JC` 重绘的矢量占位标）；
   - 官方英文商务邮箱（当前表单 `mailto:` 暂指占位邮箱 `global-tbd@jcsk100.com`）与国际直拨电话；
   - 北京总部精确门牌号（`1202-1203` vs `1203`）及标准英文地址译法；
   - 跨文档冲突口径数值（覆盖国家数、团队人数 230/246、子公司城市清单、专利软著数量）；
   - 客户与国际伙伴公开商标授权（当前全部案例已作匿名化处理，未放第三方 Logo）。

---

## 四、后续推进建议（Next Steps）

1. **内部/老板审阅**：结合 `docs/executive-brief.html` 向决策层演示 V1 Demo，重点对 **5 项高管决策题**（品牌英文名、受众边界、客户授权、联系方式、上线域名）完成批复。
2. **V1.5 确权补齐**：收集品牌部新版 SVG Logo 与法务审定免责条款，批量替换代码内所有 `data-status="tbd"` 标记区块。
3. **V2.0 生产上线**：接入后端表单线索接口或第三方 CRM Webhook、部署海外 CDN 节点、按业务节奏扩展多语种版本。
