# 郝海亮・个人简历小程序

原生微信小程序（无 UI 框架、无图表库），内容取自三份简历：资深前端 - 拓扑图可视化、全栈 AI 版、前端工程师 - 图谱与本体建模 v4，整体侧重前端方向表达。

## 怎么跑起来



1. 打开微信开发者工具，选择「导入项目」，目录选到本文件夹 `personal-resume`。

2. AppID 填自己的个人小程序 AppID；没有的话选「测试号」也能完整预览。

3. 直接编译即可，无需 npm install、无需构建。首页默认暗色主题，右上角可切亮色。

## 目录结构



```
personal-resume/
├── app.js / app.json / app.wxss     全局配置、主题状态、设计变量
├── project.config.json              开发者工具配置（appid 需替换）
├── sitemap.json
├── utils/resume.js                  ★ 唯一内容源，改简历只改这里
├── custom-tab-bar/                  自定义 tabBar（文字 + 指示点）
└── pages/
    ├── index/      首页：Canvas 拓扑粒子背景、核心数据、代表成果
    ├── experience/ 工作经历时间轴，可展开/收起
    ├── projects/   项目列表 + 可下钻拓扑交互演示 + 分类筛选
    ├── skills/     能力雷达（Canvas 手绘）+ 技能分组进度条
    └── contact/    求职意向、作品集、专利、教育、转发
```

## 前端上花的心思（面试可讲）



* **零依赖渲染**：三处 Canvas 2D 都是手写 —— 首页拓扑粒子网络、项目页可点击下钻的拓扑图、技能页六维雷达图；含帧动画、缓动、命中检测、增量节点动画。

* **主题系统**：`app.wxss` 里用 CSS 变量做明暗两套语义色（bg /card/text /sub/accent），主题状态放 `globalData` + Storage，页面 `onShow` 同步，Canvas 会按主题重绘配色。

* **自定义 tabBar**：`custom-tab-bar/` 自绘，选中态用发光指示点，每个页面 `onShow` 回写 `selected`，避免切页后高亮错位。

* **交互细节**：项目分类筛选、卡片展开动画、时间轴折叠、复制作品链接、`share` 转发、轻震动反馈（`vibrateShort`）。

* **可维护性**：内容与视图分离，`utils/resume.js` 单文件承载全部文案与结构，页面只做渲染。

## 内容口径



* 工作经历 6 段（2011 至今），默认展开最近两段。

* 项目 5 个：海外拓展高级包（含拖拽式图编辑）、专线诊断拓扑重构、园区报修 APP、全栈 AI 平台、前端工程化。

* 技能 6 组，雷达图取 6 个维度：图可视化 / 布局算法 / Vue 生态 / React・TS / 工程化 / 架构设计。

* 专利 2 项沿用简历原文标题与授权号，未扩写。
* 作品集 3 项，按侧重点排序：insurance-frontend-stack（前端主栈 / 工程化）→ net-topo-lab（图可视化强项）→ qoder-fullstack（全栈 AI 附加）。
* 求职意向不写期望薪资，薪资区间留到沟通环节。

## 需要你补的两处



1. `project.config.json` 里的 `appid` 换成你自己的。

2. 联系方式（手机 / 邮箱 / 微信）在简历 PDF 里没有，`pages/contact` 目前没放，需要的话在 `utils/resume.js` 加 `contact` 字段并在 `contact.wxml` 里加一行即可。