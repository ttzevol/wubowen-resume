// Content aligned with the finalized Chinese resume on 2026-12-29.
// Do not restore unverified metrics from the previous website.
export const profile = {
  name: '伍博文 / Wu Bowen',
  title: '高级软件工程师',
  focus: 'SaaS 业务系统 · AI 应用集成',
  updated: '2026.12.29',
  email: '834872527@qq.com',
  phone: '18608375837',
  blog: 'https://blog.csdn.net/weixin_43548119',
  summary: '自 2019 年起从事企业软件开发，具备订单、预订、财务、ERP/CRM 与医疗信息系统的设计、开发及部署经验。擅长将复杂业务规则转化为可扩展的领域模型和工作流，并通过并发控制、消息幂等、数据隔离、字段脱敏与审计机制保障关键流程的一致性。具备 Spring AI、MCP、LangChain、LangGraph 与 RAG 应用开发经验，能够将大模型接入既有业务系统，实现工具调用、多智能体协作与知识库检索。',
}

export const skillGroups = [
  { title: '企业后端与架构', items: ['Java 17', 'Spring Boot 3.x', 'Spring Cloud Alibaba', 'Nacos', 'OpenFeign', 'Dubbo', 'MyBatis', '领域建模', '微服务拆分', '状态流转', 'REST API 集成'] },
  { title: 'AI 应用开发', items: ['Spring AI', 'MCP', 'LangSmith', 'Python', 'FastAPI', 'LangChain', 'LangGraph', '工具调用与 MCP 服务开发', 'Agent 运行时与链路追踪', '多智能体工作流', '会话状态持久化', '敏感操作中断与恢复'] },
  { title: '知识库与检索', items: ['Milvus', 'Chroma', 'Elasticsearch', 'BM25', '混合检索与重排', '文档解析', 'OCR', '语义分块', 'RAGAS 评估'] },
  { title: '数据与可靠性', items: ['MySQL', 'PostgreSQL', 'SQL Server', 'Redis', 'Redisson', 'RocketMQ', 'ShardingSphere', 'Dynamic-Datasource', 'SQL 优化', '分布式锁', '乐观锁', '原子更新', '异步消息幂等'] },
  { title: '交付与集成', items: ['Docker', 'Vue 3', 'TypeScript', 'Vite', 'Flowable', '对象存储', '企业微信与支付接口', '系统部署', '业务审批', '第三方服务接入'] },
]

export const experiences = [
  {
    dates: '2025.12 — 至今', company: '狂想代码（Crazy Idea）', role: '高级软件工程师',
    description: '担任 Ocean Platform 核心模块负责人，围绕海钓运营业务建设订单、行程与财务体系，平台已正式上线；同时参与 CI-UOMP 统一业务配置中心开发。',
    highlights: [
      '建设包船、拼船订单与独立行程模型，通过工厂、策略及状态同步机制组织差异化业务规则，支持一趟行程关联多个订单。',
      '打通预订、审批、定金尾款、出海履约、取消退款、异常返航及结算流程；结合延迟消息与定时任务处理超时和运营提醒。',
      '建设门店工作台与履约承接链路，实现待办卡和预订单承接决策，并通过只读 RPC 并行与跨服务缓存优化查询。',
      '建设统一金额、税务与优惠分摊计算能力，以及收退款、批量记账、账单和审计流水，衔接预订单与正式订单的资金记录；支持多笔优惠、按比例优惠与结单条件配置。',
      '通过分布式锁、乐观锁、座位原子更新、操作及消息幂等加固交易流程；将状态消息改为在事务提交后发送，避免消费者读取未提交状态。',
      '完善多店铺数据隔离与字段脱敏；统一 UTC 时间存储并按店铺时区统计，建设经营概览以及收退款、行程收款分析。',
      '开发事务型 AI 预订智能体，基于 Spring AI 1.1、MCP 工具调用与自研 Agent 运行骨架，以多轮草稿状态机管理预订流程，由 Java 规则完成校验与试算，并接入 LangSmith 链路追踪。',
      '独立开发海钓运营 AI 助手，结合 LangGraph 工具调用与 RAG 规则检索，支持订单、行程查询、运营待办汇总和跟进文案草拟。',
      '为 CI-UOMP 统一业务配置中心引入并裁剪多租户框架基线，以 Java 与 Vue 3／TypeScript 主导全栈交付菜单、能力包和系统岗位的跨环境比对与安全推送子系统。',
    ],
    tech: ['领域建模', '交易一致性', 'Spring AI 1.1', 'MCP', 'LangSmith', 'LangGraph', 'RAG', 'Java', 'Vue 3', 'TypeScript'],
  },
  {
    dates: '2023.06 — 2025.10', company: '成都医云方数字科技有限公司', role: '后端工程师',
    highlights: [
      '负责 ERP/CRM、DRG/DIP 医保支付平台及病案质控引擎的架构与核心功能开发，覆盖主数据、采购、审批、客户管理及规则执行。',
      '开发 ERP AI 助手与医保 RAG 知识库，将业务工具调用、多智能体调度和文档检索接入企业应用。',
      '使用 Spring Cloud Alibaba、Dubbo、Redis 与 RocketMQ 组织服务协作、缓存和异步处理；支持不同数据库及医院侧部署需求。',
    ],
    tech: ['Spring Cloud Alibaba', 'Dubbo', 'Redis', 'RocketMQ', 'LangChain', 'LangGraph', 'RAG'],
  },
  {
    dates: '2019.06 — 2023.06', company: '成都思多科医疗科技有限公司', role: 'Java 开发工程师',
    highlights: [
      '负责线上会诊、设备数据分析及超声后台系统的架构设计、核心模块开发与 Docker 部署。',
      '实现预约订单、抢单并发控制、微信支付、身份认证、第三方接口与对象存储集成。',
      '参与既有系统向微服务改造、灰度发布及前端页面开发，完成数据库设计、SQL 优化和数据统计。',
    ],
    tech: ['Java', 'Spring Cloud', 'MySQL', 'Redis', 'Docker', 'Vue', '微信支付', '对象存储'],
  },
]

export const projects = [
  {
    title: 'Ocean Platform', period: '2025.12 — 至今',
    description: '核心模块负责人 · 海钓预订与运营平台 · 已正式上线。管理包船与拼船预订、资源排期、出海履约、收退款及经营统计，支持多店铺和跨时区运营。',
    tech: ['领域建模', '状态流转', '资源排期', '金额与税务', '交易可靠性', '多店铺 / 跨时区', 'Spring AI 1.1', 'MCP', 'LangSmith'],
    highlights: [
      { lead: '领域建模与流程扩展', text: '拆分订单交易与行程履约模型，用工厂模式区分订单创建规则，通过策略处理器与状态同步服务管理跨领域流转；将跨域直接访问 Mapper 重构为 Service 协作。' },
      { lead: '预订与资源承接', text: '建设预订单确认 Facade、状态转换策略及不可变 JSON 快照，保留客户、套餐、商品和优惠信息；实现排期时间线、资源占用查询、冲突预检、拼船容量校验及正式订单承接。' },
      { lead: '门店工作台与履约承接', text: '建设待办卡、预订单承接决策与排期确认链路，用只读 RPC 并行和跨服务缓存优化查询，配合加锁后快照复核，并将核心处理能力迁至管理后台；完善客户来源记录与船长端行程，统一计划／实际时间规则。' },
      { lead: '金额与财务一致性', text: '建设统一订单金额计算器，通过税务策略处理含税／不含税计价、额外费用与优惠分摊；复用收退款入口，由独立处理器保留预订单与正式订单各自的规则和流水关联。' },
      { lead: '经营概览与复杂优惠账单', text: '将原有经营分析升级为经营概览，覆盖收退款与行程收款统计，支持按支付方式拆分、流水分页及凭证查看，统一净已收／待收口径；扩展一单多笔手工优惠、按比例优惠与店铺结单条件配置。' },
      { lead: '交易可靠性', text: '实现创建锁、版本控制、座位原子增减与取消幂等，理顺事务与异步消息的时序，修复座位重复释放、退款版本冲突等问题。' },
      { lead: '时区与运营基础', text: '建设店铺上下文、过滤器与数据库拦截器，对金额和联系方式进行字段脱敏；统一 UTC 毫秒时间戳，按店铺时区划分营业日和统计区间，提供收入、订单、意向转化与船只预订分析。' },
      { lead: '事务型 AI 预订智能体', text: '基于 Spring AI 1.1、MCP 工具调用与自研 Agent 运行骨架（会话管理、轮次循环、租约与幂等），支持文字与截图输入，以多轮草稿状态机推进预订，由模型决策、Java 规则校验并试算；接入 LangSmith 链路追踪，并完成与预览前端的联调。' },
    ],
  },
  {
    title: 'CI-UOMP 统一业务配置中心 — 跨环境资源同步', period: '2026.06 — 至今',
    description: '狂想代码（Crazy Idea）· 核心模块开发（全栈）。在服务 Ocean 业务系统的统一配置大后台中建设跨环境同步能力，解决菜单、能力包（责任位）与系统岗位在多环境间手工配置易遗漏、难追溯的问题。',
    tech: ['Java 17', 'Spring Boot 3', 'Spring Cloud', 'Nacos', 'OpenFeign', 'MyBatis-Plus', 'Dynamic-Datasource', 'Vue 3', 'TypeScript', 'Vite', 'Element Plus', 'Pinia'],
    highlights: [
      { lead: '框架基线搭建', text: '引入并裁剪多租户框架基线（Spring Boot 3.5 + Java 17），配置主从动态数据源对接 Ocean 业务库，移除冗余的监控与调度组件。' },
      { lead: '跨环境比对与有序推送', text: '设计资源规范化快照与差异比对器，按依赖拓扑生成推送计划，依次推送菜单、能力包和岗位，并校验期望哈希；实现同步批次落库、跨环境 RPC 及配套单元测试。' },
      { lead: '跨环境安全鉴权', text: '实现结合 HMAC-SHA256 签名、时间窗、nonce 防重放与 IP 校验的鉴权过滤器，保护跨环境推送，并确保密钥不写入日志。' },
      { lead: '同步前端交付', text: '主导开发目标环境、接入密钥、同步记录三个管理页签，以及可复用的跨环境比对推送抽屉和前端规则引擎，覆盖差异筛选、依赖补齐、阻断校验与分步推送；将同步入口和权限码搜索嵌入 SaaS 业务列表页。' },
    ],
  },
  {
    title: '海钓运营 AI 助手',
    description: '狂想代码（Crazy Idea）· AI 应用开发。面向海钓运营人员提供对话式业务入口，结合订单、行程与运营规则，支持业务查询、待办汇总和跟进文案草拟。',
    tech: ['LangGraph', 'FastAPI', 'RAG', '业务 API 集成'],
    highlights: [
      '将订单、行程、尾款和待办查询封装为 Agent 可调用的只读工具，通过 LangGraph 组织工具选择和多轮业务查询。',
      '构建运营规则知识库，使用 RAG 检索取消退款、出海准备及异常返航流程，结合业务数据提供运营参考。',
      '结合员工身份与店铺范围控制查询，管理会话上下文；金额、税务及退款计算复用既有业务规则。',
      '实现待审核、待付款和待回港确认事项的汇总，以及付款提醒、出海通知文案草拟，由员工确认后发送。',
    ],
  },
  {
    title: 'ERP AI 智能助手', period: '2025.06 — 2025.10',
    description: '大模型应用开发。将 ERP 中的商务、采购、质管与财务能力接入对话式助手，支持多轮交互及跨模块任务执行。',
    tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'Redis', 'DeepSeek-V3'],
    highlights: [
      '将既有 ERP 功能封装为模型可调用工具，按业务领域和操作风险分类，区分只读查询与敏感操作。',
      '构建主助手与四类业务子智能体，通过条件路由及任务状态栈组织任务分派、返回与上下文衔接。',
      '获取并保存员工身份与用户上下文，在敏感操作前中断工作流；结合 Redis 持久化会话状态，支持按会话标识恢复执行。',
      '管理消息历史、用户信息和任务状态，使多轮对话与工具执行共享工作流上下文。',
    ],
  },
  {
    title: '医保 RAG 知识库', period: '2025.01 — 2025.10',
    description: '大模型应用开发。将医保专业资料接入检索增强问答，补充模型领域知识，并通过检索与回答评估处理不相关结果。',
    tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'Milvus', 'Unstructured', 'PyMuPDF', 'Tesseract', 'RAGAS', 'DeepSeek-V3'],
    highlights: [
      '使用 PyMuPDF 处理 PDF，结合 Unstructured 与 OCR 提取多格式文档中的正文、表格及图像文字，采用章节与语义分块组织检索内容。',
      '基于 Milvus、BGE 嵌入模型与 BM25 构建稠密向量和关键词混合检索，支持私有化部署。',
      '使用 LangGraph 根据查询上下文路由至不同知识库或网络检索；在文档相关性不足时改写查询并重新检索。',
      '引入 Corrective RAG、Adaptive RAG 思路及 RAGAS 评估，组织检索相关性与回答评估流程。',
    ],
  },
]

export const otherProjects = [
  { title: '自研 ERP／CRM', period: '2023.06 — 2025.06', description: '建设商品、供应商、仓储、客户与承运单位主数据；实现 Flowable 审批、采购业务、客户检索、动态分群规则及经营看板，使用 RocketMQ 解耦业务事件。' },
  { title: 'DRG/DIP 与病案质控', period: '2023.12 — 2025.01', description: '建设医保支付平台与 Groovy 动态规则引擎；通过预编译、规则缓存、批量同步与分表支持数据处理，并封装多数据库适配能力。' },
  { title: '线上会诊及设备服务', period: '2019.06 — 2023.06', description: '建设预约、订单、支付、会诊接口与设备数据服务，承担并发控制、第三方集成、部署及维护。' },
]
