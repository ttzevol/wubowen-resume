// Content aligned with the confirmed Chinese resume on 2026-11-03.
// Do not restore unverified metrics from the previous website.
export const profile = {
  name: '伍博文 / Wu Bowen',
  title: '高级软件工程师',
  focus: 'SaaS 业务系统 · AI 应用集成',
  updated: '2026.11.03',
  email: '834872527@qq.com',
  phone: '18608375837',
  blog: 'https://blog.csdn.net/weixin_43548119',
  summary: '自 2019 年起从事企业软件开发，具备订单、预订、财务、ERP/CRM 与医疗信息系统的设计、开发及部署经验。擅长将复杂业务规则转化为领域模型和工作流，通过并发控制、消息幂等、数据权限与审计机制保障关键流程的一致性；将大模型接入既有业务系统，实现工具调用、多智能体协作与知识库检索。',
}

export const skillGroups = [
  { title: '企业后端与架构', items: ['Java', 'Spring Boot', 'Spring Cloud Alibaba', 'Dubbo', 'MyBatis', '领域建模', '微服务', 'REST API'] },
  { title: 'AI 应用开发', items: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'Spring AI', '工具调用', '多智能体工作流', '会话持久化', 'MCP 服务开发'] },
  { title: '知识库与检索', items: ['Milvus', 'Chroma', 'Elasticsearch', 'BM25', '混合检索与重排', '文档解析 / OCR', '语义分块', 'RAGAS'] },
  { title: '数据与可靠性', items: ['MySQL', 'PostgreSQL', 'SQL Server', 'Redis', 'RocketMQ', 'ShardingSphere', 'SQL 优化', '分布式锁 / 乐观锁', '原子更新 / 消息幂等'] },
  { title: '交付与集成', items: ['Docker', 'Vue', 'Flowable', '对象存储', '企业微信', '支付接口', '系统部署', '第三方服务集成'] },
]

export const experiences = [
  {
    dates: '2025.12 — 至今', company: '狂想代码（Crazy Idea）', role: '高级软件工程师',
    description: '担任 Ocean Platform 核心模块负责人，围绕海钓运营业务建设订单、行程与财务体系。项目目前处于试运营阶段。',
    highlights: [
      '建设包船、拼船订单与独立行程模型，打通预订、审批、收退款、出海履约与结算流程。',
      '统一金额、税务与优惠分摊计算，建设批量记账、账单及审计流水；通过锁、原子更新和幂等机制加固交易一致性。',
      '完善多店铺数据隔离、角色权限、字段脱敏，以及 UTC 时间存储和店铺时区统计。',
      '开发海钓运营 AI 助手，支持订单与行程查询、运营规则检索、待办汇总和跟进文案草拟。',
    ],
    tech: ['领域建模', '交易一致性', '数据权限', 'LangGraph', 'RAG', '业务 API'],
  },
  {
    dates: '2023.06 — 2025.10', company: '成都医云方数字科技有限公司', role: '后端工程师',
    description: '负责 ERP/CRM、DRG/DIP 医保支付平台及病案质控引擎的架构与核心功能开发，覆盖主数据、采购、审批、客户管理及规则执行。开发 ERP AI 助手与医保 RAG 知识库，将业务工具调用、多智能体调度和文档检索接入企业应用；支持不同数据库及医院侧部署需求。',
    tech: ['Spring Cloud Alibaba', 'Dubbo', 'Redis', 'RocketMQ', 'LangChain', 'LangGraph', 'RAG'],
  },
  {
    dates: '2019.06 — 2023.06', company: '成都思多科医疗科技有限公司', role: 'Java 开发工程师',
    description: '负责线上会诊、设备数据分析及超声后台系统的架构设计、核心模块开发与 Docker 部署。实现预约订单、抢单并发控制、微信支付、身份认证、第三方接口与对象存储集成；参与既有系统向微服务改造、灰度发布及前端页面开发，完成数据库设计、SQL 优化和数据统计。',
    tech: ['Java', 'Spring Cloud', 'MySQL', 'Redis', 'Docker', 'Vue', '微信支付', '对象存储'],
  },
]

export const projects = [
  {
    title: 'Ocean Platform', period: '2025.12 — 至今',
    description: '核心模块负责人 · 海钓预订与运营平台 · 试运营。管理包船与拼船预订、资源排期、出海履约、收退款及经营统计，支持多店铺和跨时区运营。',
    tech: ['领域建模', '状态流转', '资源排期', '金额与税务', '交易可靠性', '多店铺 / 跨时区'],
    highlights: [
      '拆分订单交易与行程履约模型，以工厂、策略处理器及状态同步服务管理差异化规则；将跨域 Mapper 访问重构为 Service 协作。',
      '建设预订单确认 Facade、状态转换策略及不可变 JSON 快照，实现排期时间线、资源冲突预检、拼船容量校验及正式订单承接。',
      '统一订单金额计算，通过税务策略处理含税／不含税计价、额外费用与优惠分摊；衔接预订单与正式订单的收退款和流水。',
      '实现创建锁、版本控制、座位原子增减与取消幂等；将状态消息调整为事务提交后发送，处理重复释放座位及退款版本冲突。',
      '通过店铺上下文、过滤器和数据库拦截器落实数据隔离；结合角色权限保护金额与联系方式，按店铺时区组织营业日和经营统计。',
    ],
  },
  {
    title: '海钓运营 AI 助手',
    description: '狂想代码（Crazy Idea）· AI 应用开发。面向海钓运营人员提供对话式业务入口，结合订单、行程与运营规则，支持业务查询、待办汇总和跟进文案草拟。',
    tech: ['LangGraph', 'FastAPI', 'RAG', '业务 API 集成'],
    highlights: [
      '将订单、行程、尾款和待办查询封装为只读工具，通过 LangGraph 组织工具选择与多轮业务查询。',
      '构建运营规则知识库，检索取消退款、出海准备及异常返航流程，结合业务数据提供运营参考。',
      '按员工身份与店铺范围控制查询并管理会话上下文；金额、税务及退款计算复用既有业务规则。',
      '汇总待审核、待付款和待回港确认事项，草拟付款提醒与出海通知，由员工确认后发送。',
    ],
  },
  {
    title: 'ERP AI 智能助手', period: '2025.06 — 2025.10',
    description: '大模型应用开发。将 ERP 中的商务、采购、质管与财务能力接入对话式助手，支持多轮交互及跨模块任务执行。',
    tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'Redis', 'DeepSeek-V3'],
    highlights: [
      '将既有 ERP 功能封装为模型可调用工具，按业务领域和操作风险分类，区分只读查询与敏感操作。',
      '构建主助手与四类业务子智能体，通过条件路由及任务状态栈组织分派、返回与上下文衔接。',
      '获取并保存员工身份与用户上下文，在敏感操作前中断工作流；结合 Redis 持久化会话状态，支持按会话标识恢复执行。',
      '统一管理消息历史、用户信息与任务状态，供多轮对话及工具执行共享工作流上下文。',
    ],
  },
  {
    title: '医保 RAG 知识库', period: '2025.01 — 2025.10',
    description: '大模型应用开发。将医保专业资料接入检索增强问答，补充模型领域知识，并通过检索与回答评估处理不相关结果。',
    tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'Milvus', 'Unstructured', 'PyMuPDF', 'Tesseract', 'RAGAS', 'DeepSeek-V3'],
    highlights: [
      '使用 PyMuPDF、Unstructured 与 OCR 提取正文、表格及图像文字，以章节与语义分块组织检索内容。',
      '基于 Milvus、BGE 嵌入模型和 BM25 构建稠密向量与关键词混合检索，支持私有化部署。',
      '使用 LangGraph 根据查询上下文路由至不同知识库或网络检索；在文档相关性不足时改写查询并重新检索。',
      '引入 Corrective RAG、Adaptive RAG 思路与 RAGAS，组织检索相关性及回答评估流程。',
    ],
  },
]

export const otherProjects = [
  { title: '自研 ERP／CRM', period: '2023.06 — 2025.06', description: '建设商品、供应商、仓储、客户与承运单位主数据；实现 Flowable 审批、采购业务、客户检索、动态分群规则及经营看板，使用 RocketMQ 解耦业务事件。' },
  { title: 'DRG/DIP 与病案质控', period: '2023.12 — 2025.01', description: '建设医保支付平台与 Groovy 动态规则引擎；通过预编译、规则缓存、批量同步与分表支持数据处理，并封装多数据库适配能力。' },
  { title: '线上会诊及设备服务', period: '2019.06 — 2023.06', description: '建设预约、订单、支付、会诊接口与设备数据服务，承担并发控制、第三方集成、部署及维护。' },
]
