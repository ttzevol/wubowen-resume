// Content aligned with the finalized English resume on 2026-12-29.
// Original Chinese company names are retained where official English names are unconfirmed.
export const profile = {
  name: 'Bowen Wu', title: 'Senior Software Engineer',
  focus: 'SaaS Business Systems & AI Integration', updated: '2026.12.29',
  email: '834872527@qq.com', phone: '+86 18608375837',
  blog: 'https://blog.csdn.net/weixin_43548119',
  summary: 'Software engineer since 2019, designing, building, and deploying enterprise systems for orders, bookings, finance, ERP/CRM, and healthcare. Focused on translating complex business rules into extensible domain models and workflows, and keeping critical processes consistent through concurrency control, message idempotency, data isolation, field masking, and auditing. Hands-on experience integrating large language models into existing systems with Spring AI, MCP, LangChain, LangGraph, and retrieval-augmented generation (RAG) for tool calling, multi-agent collaboration, and knowledge retrieval.',
}
export const skillGroups = [
  { title: 'Backend & architecture', items: ['Java 17', 'Spring Boot 3.x', 'Spring Cloud Alibaba', 'Nacos', 'OpenFeign', 'Dubbo', 'MyBatis', 'Domain modeling', 'Microservice decomposition', 'State transitions', 'REST API integration'] },
  { title: 'AI applications', items: ['Spring AI', 'MCP', 'LangSmith', 'Python', 'FastAPI', 'LangChain', 'LangGraph', 'Tool calling and MCP services', 'Agent runtimes and tracing', 'Multi-agent workflows', 'Persistent conversation state', 'Interruption/resumption for sensitive actions'] },
  { title: 'Search & knowledge systems', items: ['Milvus', 'Chroma', 'Elasticsearch', 'BM25', 'Hybrid retrieval', 'Reranking', 'Document parsing', 'OCR', 'Semantic chunking', 'RAGAS evaluation'] },
  { title: 'Data & reliability', items: ['MySQL', 'PostgreSQL', 'SQL Server', 'Redis', 'Redisson', 'RocketMQ', 'ShardingSphere', 'Dynamic-Datasource', 'SQL optimization', 'Distributed locks', 'Optimistic locking', 'Atomic updates', 'Idempotent asynchronous messaging'] },
  { title: 'Delivery & integrations', items: ['Docker', 'Vue 3', 'TypeScript', 'Vite', 'Flowable', 'Object storage', 'WeCom and payment APIs', 'Deployment', 'Approval workflows', 'Third-party service integration'] },
]
export const experiences = [
  {
    dates: 'Dec 2025 — Present', company: 'Crazy Idea', role: 'Senior Software Engineer',
    description: 'Own core modules of Ocean Platform, now in production, building the order, trip, and finance systems for its sea-fishing operations. Also contribute to the CI-UOMP Unified Business Config Center.',
    highlights: [
      'Built separate models for private-charter orders, shared-trip orders, and trips, using factories, strategies, and state synchronization to organize booking-type-specific rules so one trip can link to multiple orders.',
      'Connected the workflow end to end, from booking and approval through deposit and balance payments, trip fulfillment, cancellations and refunds, exceptional returns, and settlement; handled timeouts and operational reminders with delayed messages and scheduled jobs.',
      'Built the store workbench and fulfillment intake flow, including to-do cards and pre-booking acceptance decisions, and optimized queries with parallel read-only RPC calls and cross-service caching.',
      'Built shared calculations for amounts, tax, and discount allocation, plus payment/refund handling, batch bookkeeping, billing, and audit records that link funds across pre-bookings and confirmed orders; added support for multiple and percentage-based discounts and configurable bill-closing conditions.',
      'Hardened transactions with distributed locks, optimistic locking, atomic seat updates, and idempotent operations and messages; deferred state-event publishing until after commit so consumers do not read uncommitted state.',
      'Improved store-level data isolation and field masking; standardized on UTC storage with store-local reporting periods, and built the business overview with payment, refund, and trip-collection analytics.',
      'Developed a transactional AI booking agent on Spring AI 1.1, MCP tool calling, and a custom agent runtime; a multi-turn draft state machine drives the booking flow, Java rules validate and compute a preview, and LangSmith provides tracing.',
      'Independently developed a sea-fishing operations AI assistant that combines LangGraph tool calling with RAG policy retrieval for order and trip queries, pending-task summaries, and follow-up message drafting.',
      'Introduced and trimmed a multi-tenant framework baseline for the CI-UOMP Unified Business Config Center, then led full-stack delivery (Java backend and Vue 3/TypeScript frontend) of a subsystem for cross-environment comparison and secure push of menus, capability packages, and system positions.',
    ],
    tech: ['Domain modeling', 'Transaction consistency', 'Spring AI 1.1', 'MCP', 'LangSmith', 'LangGraph', 'RAG', 'Java', 'Vue 3', 'TypeScript'],
  },
  {
    dates: 'Jun 2023 — Oct 2025', company: '成都医云方数字科技有限公司', role: 'Backend Engineer',
    highlights: [
      'Designed and developed core modules for ERP/CRM, hospital reimbursement systems, and medical-record quality checks, covering master data, purchasing, approvals, customer management, and rule execution.',
      'Developed an ERP AI assistant and a healthcare knowledge base using tool calling, multi-agent orchestration, and document retrieval.',
      'Used Spring Cloud Alibaba, Dubbo, Redis, and RocketMQ for service coordination, caching, and asynchronous processing, with support for different databases and hospital deployment requirements.',
    ],
    tech: ['Spring Cloud Alibaba', 'Dubbo', 'Redis', 'RocketMQ', 'LangChain', 'LangGraph', 'RAG'],
  },
  {
    dates: 'Jun 2019 — Jun 2023', company: '成都思多科医疗科技有限公司', role: 'Java Developer',
    highlights: [
      'Designed and developed online consultation, device analytics, and ultrasound backend services; deployed applications with Docker.',
      'Implemented booking/order workflows, concurrent order claiming, WeChat payments, authentication, external APIs, and object storage integrations.',
      'Contributed to microservice migration, staged releases, frontend pages, database design, SQL optimization, and reporting.',
    ],
    tech: ['Java', 'Spring Cloud', 'MySQL', 'Redis', 'Docker', 'Vue', 'WeChat Pay', 'Object storage'],
  },
]
export const projects = [
  {
    title: 'Ocean Platform', period: 'Dec 2025 — Present',
    description: 'Core Module Owner · Sea-fishing booking and operations platform · In production. A platform managing private-charter and shared-trip bookings, resource scheduling, trip fulfillment, payments and refunds, and business reporting across multiple stores and time zones.',
    tech: ['Domain modeling', 'State transitions', 'Resource scheduling', 'Amounts & tax', 'Transaction reliability', 'Multiple stores / time zones', 'Spring AI 1.1', 'MCP', 'LangSmith'],
    highlights: [
      { lead: 'Domain modeling and extensibility', text: 'Separated order transactions from trip fulfillment, used factories for different order-creation rules, and managed cross-domain transitions with strategy handlers and a state-sync service; replaced direct cross-domain mapper access with service-level collaboration.' },
      { lead: 'Booking and resource allocation', text: 'Built a pre-booking confirmation facade, state-transition strategies, and immutable JSON snapshots that preserve customer, package, product, and discount details; implemented scheduling timelines, resource-occupancy queries, conflict pre-checks, shared-trip capacity validation, and conversion to confirmed orders.' },
      { lead: 'Store workbench and fulfillment intake', text: 'Built the flow for to-do cards, pre-booking acceptance decisions, and schedule confirmation; sped up queries with parallel read-only RPC calls and cross-service caching, added post-lock snapshot rechecks, and moved core handling into the admin console. Improved customer-source tracking and trips in the captain app, and unified planned/actual time rules.' },
      { lead: 'Pricing and financial consistency', text: 'Built a unified order-amount calculator using tax strategies for tax-inclusive and tax-exclusive pricing, extra charges, and discount allocation; reused common payment and refund entry points, with dedicated handlers preserving separate rules and ledger links for pre-bookings and confirmed orders.' },
      { lead: 'Business overview and multi-discount billing', text: 'Evolved the earlier analytics into a business overview covering payment, refund, and trip-collection reporting, including breakdowns by payment method, paginated transaction records and vouchers, and consistent definitions of net collected and outstanding amounts; extended billing to multiple manual discounts per order, percentage discounts, and store-level bill-closing conditions.' },
      { lead: 'Transaction reliability', text: 'Implemented creation locks, version control, atomic seat increments and decrements, and idempotent cancellation; corrected transaction and asynchronous-message ordering and fixed issues such as duplicate seat releases and refund version conflicts.' },
      { lead: 'Time zones and operational foundations', text: "Built store context, filters, and database interceptors, with field masking for amounts and contact details; standardized on UTC millisecond timestamps, defined business days and reporting ranges in each store's time zone, and provided analytics on revenue, orders, lead conversion, and boat bookings." },
      { lead: 'Transactional AI booking agent', text: 'Built the agent on Spring AI 1.1, MCP tool calling, and a custom agent runtime (session management, turn loop, leases, and idempotency). It accepts text and screenshot input and moves bookings through a multi-turn draft state machine, where the model decides and Java rules validate and compute a preview. Added LangSmith tracing and integrated the agent with a preview frontend.' },
    ],
  },
  {
    title: 'CI-UOMP Unified Business Config Center — Cross-Environment Resource Sync', period: 'Jun 2026 — Present',
    description: 'Crazy Idea · Core Module Developer (Full-Stack). Built cross-environment sync into the central configuration back office for Ocean business systems, addressing omissions and poor traceability from manually configuring menus, capability packages (responsibility assignments), and system positions across environments.',
    tech: ['Java 17', 'Spring Boot 3', 'Spring Cloud', 'Nacos', 'OpenFeign', 'MyBatis-Plus', 'Dynamic-Datasource', 'Vue 3', 'TypeScript', 'Vite', 'Element Plus', 'Pinia'],
    highlights: [
      { lead: 'Framework baseline', text: 'Introduced and trimmed a multi-tenant framework baseline (Spring Boot 3.5 + Java 17), configured primary/replica dynamic data sources to reach the Ocean business database, and removed redundant monitoring and scheduling components.' },
      { lead: 'Cross-environment diffing and ordered push', text: 'Designed canonical resource snapshots and a diff engine, generated push plans from the dependency topology (menus, then capability packages, then positions), and verified expected hashes; implemented sync-batch persistence, cross-environment RPC, and supporting unit tests.' },
      { lead: 'Cross-environment authentication', text: 'Implemented an authentication filter combining HMAC-SHA256 signatures, timestamp-window checks, nonce-based replay protection, and IP checks to secure cross-environment pushes, while keeping secrets out of logs.' },
      { lead: 'Sync frontend', text: 'Led development of the three management tabs (target environments, access keys, and sync history), plus a reusable compare-and-push drawer and a frontend rules engine covering diff filtering, dependency completion, blocking validation, and step-by-step pushes; embedded sync entry points and permission-code search into SaaS business list pages.' },
    ],
  },
  {
    title: 'Sea-Fishing Operations AI Assistant',
    description: 'Crazy Idea · AI Application Development. A conversational interface for operations staff, combining booking/trip data and operational policies for business queries, pending-task summaries, and follow-up drafting.',
    tech: ['LangGraph', 'FastAPI', 'RAG', 'Business API integration'],
    highlights: [
      'Wrapped order, trip, outstanding-balance, and pending-task queries as read-only tools, using LangGraph to coordinate tool selection and multi-turn queries.',
      'Built RAG retrieval for cancellation/refund policies, departure preparation, and exceptional-return procedures, combining policy context with business data.',
      'Scoped queries by employee identity and store, managed conversation context, and retained financial calculations in existing business rules.',
      'Implemented pending-task summaries and payment/departure message drafting, with staff review before sending.',
    ],
  },
  {
    title: 'ERP AI Assistant', period: 'Jun 2025 — Oct 2025',
    description: 'AI Application Development. Connected ERP sales, purchasing, quality management, and finance capabilities to a conversational assistant for multi-turn interactions and cross-module tasks.',
    tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'Redis', 'DeepSeek-V3'],
    highlights: [
      'Wrapped existing ERP functionality as model-callable tools grouped by business area and operation risk.',
      'Built a primary assistant coordinating sales, purchasing, quality management, and finance sub-agents through conditional routing and a task-state stack.',
      'Preserved employee context and conversation state; interrupted workflows before sensitive tools and supported resumption using persisted session state.',
      'Shared message history, user context, and task state across multi-turn conversations and tool execution.',
    ],
  },
  {
    title: 'Healthcare RAG Knowledge Base', period: 'Jan 2025 — Oct 2025',
    description: 'AI Application Development. Connected healthcare reference documents to retrieval-augmented question answering, with retrieval and answer assessment to handle irrelevant results.',
    tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'Milvus', 'Unstructured', 'PyMuPDF', 'Tesseract', 'RAGAS', 'DeepSeek-V3'],
    highlights: [
      'Built document ingestion with PDF parsing, OCR, structural extraction, and section/semantic chunking.',
      'Implemented hybrid retrieval using BGE embeddings, BM25, and Milvus, with privately deployed components.',
      'Routed queries across knowledge bases or web retrieval using LangGraph; rewrote queries when retrieved documents were insufficiently relevant.',
      'Incorporated Corrective/Adaptive RAG approaches and RAGAS evaluation into retrieval and answer assessment workflows.',
    ],
  },
]
export const otherProjects = [
  { title: 'ERP / CRM', period: 'Jun 2023 — Jun 2025', description: 'Master data, purchasing, Flowable approvals, customer search, configurable segmentation rules, business dashboards, and asynchronous business events.' },
  { title: 'Hospital Reimbursement & Quality Checks', period: 'Dec 2023 — Jan 2025', description: 'Dynamic Groovy rules, precompilation/caching, batch synchronization, database partitioning, and database compatibility.' },
  { title: 'Consultation & Device Services', period: 'Jun 2019 — Jun 2023', description: 'Booking, payments, external APIs, concurrency controls, deployment, and maintenance.' },
]
