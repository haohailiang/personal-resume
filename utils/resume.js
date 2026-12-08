// 简历数据源：所有页面共用，改内容只改这一个文件
// 内容来源：资深前端-拓扑图可视化 / 全栈 AI 版 / 前端工程师-图谱与本体建模 v4
const resume = {
  profile: {
    name: '郝海亮',
    initial: '郝',
    title: '资深前端开发工程师',
    subtitle: '图可视化 · 图谱与本体建模 · 前端架构',
    meta: '15 年研发 · 北京 · 可立即到岗',
    intent: '前端开发 / 全栈工程师',
    city: '北京',
    available: '2026-10 刚结项，可立即到岗'
  },

  stats: [
    { value: '15', unit: '年', label: '研发经验' },
    { value: '2', unit: '项', label: '授权发明专利' },
    { value: '92', unit: '%', label: '拓扑下钻提速' },
    { value: '14', unit: '×', label: '构建启动提速' }
  ],

  tags: ['AntV/G6', 'Vue 3', 'React 18', 'TypeScript', 'Canvas / SVG', '图编辑', 'Nebula Graph', 'Vite'],

  intro:
    '15 年研发，Java 后端起步，2013 年起深耕前端与图可视化；Vue / React + TypeScript 双栈，具备大型工业级 B 端系统架构设计能力。熟练使用 AntV-G6 完成大图拓扑编辑器开发（Twaver 商用组件整体迁移至 G6、G6 4.x→5.x 组件库升级），掌握力导向、层次、环形、矩阵、多段拼接等十余种图谱布局算法；擅长海量图数据多层下钻、分层加载与空闲预取等性能专项优化，完成公司级图谱组件库从 0 到 1 建设，有图数据库（Nebula Graph）对接与图谱相关发明专利；具备拖拽式图编辑、Canvas / SVG 复杂交互组件与配置化属性面板经验，可快速迁移到本体模型 / 知识图谱建模类产品。',

  highlights: [
    {
      value: '40s → 3s',
      title: '拓扑多层下钻加载',
      desc: '2/3/4 层大数据量场景分层加载 + 空闲预取，耗时压到 3 秒以内'
    },
    {
      value: '1/6',
      title: '布局层与图框架解耦',
      desc: '把与底层图组件强绑定的布局 API 抽离为通用算法层，代码量缩减至六分之一'
    },
    {
      value: '4.x → 5.x',
      title: '公司级图谱组件库',
      desc: '从 0 到 1 建设并完成 G6 大版本升级适配，多项目并行升级不阻塞交付'
    },
    {
      value: '100s → 7s',
      title: 'webpack 升级 Vite',
      desc: '开发态启动与热更新从 100 多秒降到 6-10 秒，打包链路保留 webpack'
    }
  ],

  skills: [
    {
      name: '图谱与图可视化',
      en: 'Graph & Visualization',
      level: 95,
      items: [
        'AntV/G6（v4 / v5 深度使用，含源码级扩展补齐）',
        'Cytoscape.js、ECharts、D3、Three.js',
        '力导向 / 层次 / 环形 / 网格 / 矩阵 / 多段拼接等布局算法',
        'Canvas / SVG 节点边自定义绘制',
        '拖拽式图编辑：建点连线、吸附对齐、框选批量、撤销重做、属性面板联动',
        'Nebula Graph 图数据库对接与适配层'
      ]
    },
    {
      name: '大图性能专项',
      en: 'Large Graph Performance',
      level: 93,
      items: [
        '多层下钻分层加载、空闲时段预加载 / 懒加载',
        '可视区域裁剪、批量绘制与增量更新',
        '布局计算与渲染异步化',
        '长列表滚动分页与折叠展开优化',
        '2/3/4 层拓扑 40 秒以上 → 3 秒内'
      ]
    },
    {
      name: '前端框架与组件',
      en: 'Framework & Component',
      level: 92,
      items: [
        'Vue 3 / Vue 2（含自研框架与组件库）',
        'React 18 + TypeScript + Redux（3 年主力）',
        '复杂业务组件：树选择、日历、拖拽、属性 / 配置面板',
        '公司级组件库从 0 到 1 与多版本演进',
        '微信小程序（页面开发与上线流程走过）'
      ]
    },
    {
      name: '工程化与协作',
      en: 'Engineering & Build',
      level: 90,
      items: [
        'Vite / webpack 大型多模块构建与依赖治理',
        'qiankun + 模块联邦微前端',
        '脚手架与 PC / Mobile 模板（JS & TS 双版本）',
        '单元测试：Vitest / Playwright',
        '总体设计、主讲 10-20 人评审、DFX 分析'
      ]
    },
    {
      name: '服务端与数据',
      en: 'Server & Data',
      level: 78,
      items: [
        'Node.js（Express / Koa）',
        'Java（Spring / Spring Boot / MyBatis）',
        'MySQL / Redis / GaussDB',
        'Linux / Nginx 部署与 CI-CD'
      ]
    },
    {
      name: 'AI 应用（附加）',
      en: 'AI Application',
      level: 75,
      items: [
        'Python + FastAPI 服务化',
        'LangChain / LangGraph 状态图编排',
        'RAG：向量检索 + 分数门控拒答',
        'Tool Calling、SSE 流式输出'
      ]
    }
  ],

  radar: {
    labels: ['图可视化', '布局算法', 'Vue 生态', 'React / TS', '工程化', '架构设计'],
    values: [95, 92, 92, 88, 90, 88]
  },

  highlightsList: [
    '2 项已授权发明专利（发明人）：图谱父节点位置确定、换肤方法',
    '华为网络管理产品线项目奖励 3 次、团队协作奖 1 次',
    '公司级图谱组件库从 0 到 1，并完成 G6 4.x → 5.x 升级适配'
  ],

  works: [
    {
      period: '2022.10 — 2026.10',
      company: '北京外企德科（派驻华为）',
      title: '模块设计师（MDE）· 网络管理产品线',
      tags: ['图谱架构', 'G6 迁移', '跨团队评审'],
      points: [
        '网络管理产品线百人级拓扑系统，本人是布局架构重构的主导者：负责需求拆解、总体设计与跨团队技术方案澄清，主讲 10-20 人评审并闭环遗留问题；承担占比较重的核心模块开发（前端为主，兼顾服务端）。',
        '主导技术栈迁移与组件库演进：Twaver 授权到期后整体迁移至 AntV/G6，完成老框架业务适配、G6 基础组件库 V4 开发，牵头 V4 → V5 大版本升级适配，保障多项目并行升级不阻塞交付。',
        '牵头布局层与图框架解耦，通用布局算法沉淀至公司级组件库；多层下钻大数据量场景设计分层加载与空闲预取，2/3/4 层拓扑加载 40 秒以上降至 3 秒内。',
        '入职初期（2022.10 — 2024.05）跨组支撑与平台建设：历史问题单攻坚、安全合规排查、代码规范化专项，参与拓扑组件库前期建设；获项目奖励 3 次、团队协作奖 1 次。'
      ]
    },
    {
      period: '2019.12 — 2022.09',
      company: '北京明略软件系统有限公司',
      title: '前端工程师 · 图谱 / 图可视化',
      tags: ['AntV/G6 v4', 'Cytoscape.js', '标注重构'],
      points: [
        '基于 AntV/G6 v4 承担人脉拓展关系图谱与知识图谱可视化模块：节点 / 边自定义渲染、关系逐层展开下钻、力导向与层次布局切换、框选与右键菜单、节点详情联动；同期用 Cytoscape.js 做大规模关系网络渲染对比，按数据量分流渲染方案（万级节点走 Canvas 批量渲染），沉淀可复用图组件供多条产品线复用。',
        '负责大数据分析产品前端图分析模块：布局切换、图例与属性面板、路径 / 邻居查询结果高亮、导出图片；参与图谱与流程编排编辑器（拖拽建点连线、增删节点与关系、属性表单、批量标注、撤销重做）。',
        '重构实体识别标注方案：选区高亮精确贴合文字、跨行标签滚动与 tooltip、重叠标签分向排布且增删保持其余标签位置稳定。',
        '平台与工程化：AlaaS 一站式 AI 服务平台（PC + 小程序）前端从 0 建起；负责 pageBuilder 微前端移动端方案；主导 webpack 升级 Vite（100 多秒 → 6-10 秒）；建设 create-km-x 脚手架与 km-util 基础库（TypeScript 强类型改造）。'
      ]
    },
    {
      period: '2018.08 — 2019.12',
      company: '绿湾网络科技有限公司',
      title: 'Web 前端开发工程师',
      tags: ['图分析', '大屏可视化'],
      points: ['数据可视化产品（图分析、大屏展示方向）前端开发，负责图表组件封装与图数据渲染，参与大屏页面性能优化。']
    },
    {
      period: '2013.05 — 2018.07',
      company: '合力贷（北京）信息技术有限公司',
      title: '前端开发',
      tags: ['前后端分离', '组件化'],
      points: [
        '推动前后端分离落地：从 0 到 1 搭建前端页面结构与通用组件，页面与后端接口解耦，覆盖账户、支付、风控等核心业务模块。',
        '负责 Discuz 论坛前端定制改造，完成 Android / iOS 双端页面兼容（多机型布局与交互适配）。'
      ]
    },
    {
      period: '2012.11 — 2013.04',
      company: '联动优势北京有限公司',
      title: 'Java 后端工程师',
      tags: ['支付链路'],
      points: ['支付平台支付链路服务端模块开发与维护，配合前端与测试完成联调上线。']
    },
    {
      period: '2011.05 — 2012.09',
      company: '青牛软件（成都）有限公司',
      title: 'Java 后端工程师',
      tags: ['电信行业软件'],
      points: ['电信行业软件业务系统服务端模块开发，覆盖工单流转、数据查询等接口。']
    }
  ],

  projects: [
    {
      id: 'overseas',
      name: '网络服务海外拓展项目（高级包 · 拓扑可视化与图编辑）',
      period: '2026.04 — 2026.08',
      role: 'MDE（侧重前端）',
      category: 'topo',
      tags: ['AntV/G6', '图编辑', 'Nebula Graph', '伪 3D'],
      intro:
        '商用图组件 Twaver 授权到期，整体迁移至 AntV/G6 + GaussDB + Nebula Graph；高级包面向 5 个 9 高可用要求，两位 MDE 分工，本人负责拓扑可视化部分设计与开发，布局算法与工程框架复用专线重构沉淀的通用能力，一期 2 个月内交付。',
      points: [
        '在 G6 上重实现拓扑全量交互（保存、搜索、缩放、刷新、自适应、1:1 还原、图例统计、告警过滤），把与旧图组件强绑定的布局 API 重构为与图框架解耦的通用布局算法，平面拓扑升级为伪 3D 效果。',
        '拖拽式图编辑：把只读拓扑升级为可编辑的拓扑 / 流程图编排画布——节点拖拽实时重算局部布局并重叠避让、拖拽落位持久化；拖拽建点与拖拽连线（连线类型与合法性校验、端口吸附对齐）；框选批量移动删除、撤销 / 重做命令栈；属性面板与画布双向绑定。',
        '布局算法补齐与组件库演进：抽离多段拼接、经典点线、L3VPN、IP 跨域黏连、环形、矩阵等布局；组件库不支持黏连布局时基于源码扩展补齐，完成 G6 4.x → 5.x 升级适配。',
        '大数据量性能攻坚：多层下钻场景的空闲时段预加载，2/3/4 层拓扑加载耗时由 40 秒以上降至 3 秒以内；二期参与后台服务全量迁移，通过适配层保持返回结构与原接口一致。'
      ],
      metrics: ['40s → 3s', '2 个月交付一期']
    },
    {
      id: 'diagnose',
      name: '专线诊断系统拓扑业务重构',
      period: '2025.03 — 2025.08',
      role: 'MDE（主导重构）',
      category: 'topo',
      tags: ['遗留系统重构', '布局算法', '告警统计建模'],
      intro:
        '十余年历史系统，覆盖 PTN / PON / OTN / IP 全域与 8 类跨域场景；服务端代码耦合、布局与图组件强耦合，OTN 多层下钻与多段拼接场景告警加载接近 1 分钟且频繁超时。主导拓扑服务端业务与可视化布局层全面重构。',
      points: [
        '架构解耦：把与底层图组件强绑定的布局 API 抽离为独立通用布局算法层（多段拼接、经典点线、对称、L3VPN、IP 跨域黏连、环形、矩阵），布局代码量缩减至 1/6，输出布局算法规格文档供后续项目复用。',
        '质量保障工程化：建立覆盖细分小场景（PTN 下 SPN、LBS 小颗粒、PTN over OTN；OTN 下 EoO / EoSoO / Client / PWE3 / ODUk 等）的验证用例集，转测前组织评审，防止场景间误改穿透。',
        '数据建模与准确性：网元 / 端口 / 单板 / CTP / 链路 / 域等多类告警的逐层汇总规则结构化建模，修复超时与超最大指令数问题，重构后缺陷引入量明显下降。',
        '历史资产盘点：按业务价值排定重构优先级，输出重构规范与各场景代码架构文档，借助内部 AI 编码助手辅助老代码梳理与规范化。'
      ],
      metrics: ['代码量 1/6', '8 类跨域场景']
    },
    {
      id: 'repair',
      name: '园区网络故障报修系统（移动端 APP + PC）',
      period: '2024.06 — 2024.07',
      role: 'MDE（从 0 到 1）',
      category: 'app',
      tags: ['移动端', 'ECharts', 'DFX'],
      intro:
        '面向园区网络故障快速报修、支撑省 / 园区两级运维的移动端 APP 与 PC 端系统；本人任 MDE 负责整体方案设计并承担核心前端开发，独立完成设计澄清文档与跨团队任务拆解。',
      points: [
        '核心模块：首页故障地图（园区统计 + ECharts 饼图与区域下钻）、业务列表（健康度三色灯、滚动分页与折叠）、业务详情图表与分步式报修表单。',
        '多语言（中英文）与未授权 / 权限回收 / 掉线等异常容错设计；验证阶段主动定位接口异常、网络互通、传参、白屏、真机效果不一致等模块衔接问题，保障流程贯通上线。'
      ],
      metrics: ['2 个月上线', '移动端 + PC']
    },
    {
      id: 'ai',
      name: '全栈 AI 应用平台（自研开源项目）',
      period: '2026.09 — 2026.11',
      role: '个人项目 · github.com/haohailiang/qoder-fullstack',
      category: 'ai',
      tags: ['Spring Cloud', 'qiankun', 'LangGraph', 'RAG', 'SSE'],
      intro:
        'Spring Cloud 微服务 + qiankun 微前端（Vue3 / React18 / 原生 TS）+ Python AI 微服务，Docker Compose 编排 12 个服务，本人独立完成从选型、接口契约到联调验收全流程。',
      points: [
        'LangGraph 状态图 Agent：retrieve → 条件边 → generate / refuse 三节点编排，检索未命中或相似度低于阈值直接走固定拒答、不调用大模型，用可复现的门控替代提示词求稳。',
        'RAG 全链路：MinerU 解析 PDF → 中文分隔符切分（chunk 800 / overlap 120）→ 百炼 Embedding（1024 维）→ Milvus COSINE 检索 + topK + 分数门控，参考片段可展开溯源。',
        '流式输出与前端渲染：FastAPI 输出 SSE 四类事件，前端手写 ReadableStream 增量分帧解析（兼容 \\r\\n 与多行 data），react-markdown 转义防 XSS，逐字打字机不整体重排。',
        '工程与验证：pytest 覆盖切分参数、低分拒答不调 LLM、SSE 帧格式与落库、检查点回溯 409；前端 Vitest + Playwright 三层测试。'
      ],
      metrics: ['12 个服务编排', '已开源']
    },
    {
      id: 'tooling',
      name: '前端基础架构与工程化建设',
      period: '2019.12 — 2022.09（明略）',
      role: '前端基础架构',
      category: 'infra',
      tags: ['脚手架', '组件库', '微前端', 'Vite'],
      intro:
        '面向项目组的前端基础设施：脚手架与模板、公共组件库、微前端方案、请求层规范，目标是让新项目初始化、老项目升级都有统一路径。',
      points: [
        '建设 create-km-x / create-km-templates 脚手架与 PC、Mobile、基础组件模板（JS 与 TS 双版本），以 ckx 命令统一项目初始化规范；抽离 km-util 基础能力并按 TypeScript 强类型改造。',
        '主导 webpack 升级 Vite：启动与热更新 100 多秒降至 6-10 秒，热更新实时；打包链路保留 webpack 以兼容既有产物。',
        '负责 pageBuilder 微前端移动端方案制定与落地；统一请求层规范，做防重复提交、状态码与异常统一处理。'
      ],
      metrics: ['启动 14× 提速', '多项目复用']
    }
  ],

  patents: [
    {
      name: '一种图谱中父节点位置的确定方法、装置、设备及介质',
      no: 'CN112925957B',
      apply: 'CN202110514233.3',
      status: '已授权 · 发明人'
    },
    {
      name: '一种换肤的方法、终端和存储介质',
      no: 'CN111813471B',
      apply: 'CN202010548975.3',
      status: '已授权 · 发明人'
    }
  ],

  education: [
    { school: '电子科技大学', major: '软件工程 · 硕士（同等学力申硕，硕士学位证）', period: '2009.09 — 2012.07' },
    { school: '平顶山学院', major: '本科（毕业证 + 学士学位证）', period: '2005.09 — 2009.07' }
  ],

  // 作品集：按求职侧重点排序（前端主栈 → 图可视化强项 → 全栈附加）
  portfolios: [
    {
      tag: '前端主栈 · 工程化',
      name: 'insurance-frontend-stack',
      desc:
        '保险业务前端能力仓库：pnpm workspace monorepo，Vue3 + Vite、Vue2 + Webpack5、React18 + Webpack5 三套中后台，uni-app / Taro 双小程序，H5 端与 Koa / Egg 双 BFF，共享同一份业务语义（保单、理赔、权限码）逐项对照。',
      url: 'https://github.com/haohailiang/insurance-frontend-stack'
    },
    {
      tag: '图可视化 · 强项',
      name: 'net-topo-lab',
      desc:
        '网络拓扑多层下钻可视化 demo（AntV/G6）：分层懒加载与空闲预取、多种布局算法、串行 / 并行取数耗时对比。',
      url: 'https://haohailiang.github.io/net-topo-lab/'
    },
    {
      tag: '全栈 · AI 应用（附加）',
      name: 'qoder-fullstack',
      desc:
        '全栈 AI 应用平台：Spring Cloud 微服务 + qiankun 微前端（Vue3 / React18 / 原生 TS）+ Python AI 微服务，LangGraph 状态图 Agent、RAG 分数门控拒答、SSE 流式输出，Docker Compose 编排 12 个服务。',
      url: 'https://github.com/haohailiang/qoder-fullstack'
    }
  ]
};

module.exports = resume;