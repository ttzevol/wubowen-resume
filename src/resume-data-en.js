// Based on the confirmed English resume, aligned on 2026-11-03.
// Original Chinese company names are retained where official English names are unconfirmed.
export const profile = {
  name: 'Bowen Wu', title: 'Senior Software Engineer',
  focus: 'SaaS Business Systems · AI Integration', updated: '2026.11.03',
  email: '834872527@qq.com', phone: '+86 18608375837',
  blog: 'https://blog.csdn.net/weixin_43548119',
  summary: 'Software engineer building enterprise applications since 2019, with experience in booking, orders, financial workflows, ERP/CRM, and healthcare systems. Focused on translating complex business rules into extensible domain models and dependable workflows. Hands-on experience integrating AI into existing applications through LangChain, LangGraph, tool calling, and retrieval-augmented generation (RAG).',
}
export const skillGroups = [
  { title: 'Backend & architecture', items: ['Java', 'Spring Boot', 'Spring Cloud Alibaba', 'Dubbo', 'MyBatis', 'Domain modeling', 'Microservices', 'REST APIs'] },
  { title: 'AI applications', items: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'Spring AI', 'Tool calling', 'Multi-agent workflows', 'Persistent conversation state', 'MCP services'] },
  { title: 'Search & knowledge systems', items: ['Milvus', 'Chroma', 'Elasticsearch', 'BM25', 'Hybrid retrieval & reranking', 'Document parsing / OCR', 'Semantic chunking', 'RAGAS'] },
  { title: 'Data & reliability', items: ['MySQL', 'PostgreSQL', 'SQL Server', 'Redis', 'RocketMQ', 'ShardingSphere', 'SQL optimization', 'Distributed / optimistic locks', 'Atomic updates / idempotency'] },
  { title: 'Delivery & integrations', items: ['Docker', 'Vue', 'Flowable', 'Object storage', 'Business messaging', 'Payment integrations', 'Application deployment', 'External APIs'] },
]
export const experiences = [
  {
    dates: 'Dec 2025 — Present', company: 'Crazy Idea', role: 'Senior Software Engineer',
    description: 'Responsible for core modules of Ocean Platform, a sea-fishing booking and operations platform currently in pilot operation.',
    highlights: [
      'Built private-charter and shared-trip order models and independent trip models; connected booking, approvals, payments/refunds, trip fulfillment, and settlement workflows.',
      'Centralized amount, tax, and discount calculations, bookkeeping, billing, and audit records; strengthened transaction consistency with locks, atomic updates, and idempotency.',
      'Added store-level data isolation, role-based access and field masking, UTC time storage, and store-local reporting.',
      'Developed a sea-fishing operations AI assistant for order/trip queries, policy retrieval, pending-task summaries, and follow-up drafting.',
    ],
    tech: ['Domain modeling', 'Transaction consistency', 'Data permissions', 'LangGraph', 'RAG', 'Business APIs'],
  },
  {
    dates: 'Jun 2023 — Oct 2025', company: '成都医云方数字科技有限公司', role: 'Backend Engineer',
    description: 'Designed and developed core modules for ERP/CRM, hospital reimbursement systems, and medical-record quality checks, covering master data, purchasing, approvals, customer management, and rule execution. Developed an ERP AI assistant and healthcare knowledge base using tool calling, multi-agent orchestration, and document retrieval. Used Spring Cloud Alibaba, Dubbo, Redis, and RocketMQ for service coordination, caching, and asynchronous processing across database and hospital deployment requirements.',
    tech: ['Spring Cloud Alibaba', 'Dubbo', 'Redis', 'RocketMQ', 'LangChain', 'LangGraph', 'RAG'],
  },
  {
    dates: 'Jun 2019 — Jun 2023', company: '成都思多科医疗科技有限公司', role: 'Java Developer',
    description: 'Designed and developed online consultation, device analytics, and ultrasound backend services; deployed applications with Docker. Implemented booking/order workflows, concurrent order claiming, WeChat payments, authentication, external APIs, and object storage integrations. Contributed to microservice migration, staged releases, frontend pages, database design, SQL optimization, and reporting.',
    tech: ['Java', 'Spring Cloud', 'MySQL', 'Redis', 'Docker', 'Vue', 'WeChat Pay', 'Object storage'],
  },
]
export const projects = [
  {
    title: 'Ocean Platform', period: 'Dec 2025 — Present',
    description: 'Core Module Owner · Pilot operation. A platform for private-charter and shared-trip bookings, resource scheduling, trip fulfillment, payments/refunds, and reporting across stores and time zones.',
    tech: ['Domain modeling', 'State transitions', 'Resource scheduling', 'Amounts & tax', 'Transaction reliability', 'Multiple stores / time zones'],
    highlights: [
      'Separated commercial orders from trip fulfillment and implemented extensible creation rules and state handlers for different booking types.',
      'Built preliminary-booking confirmation, immutable JSON snapshots, scheduling timelines, resource conflict checks, shared-trip capacity validation, and conversion to confirmed orders.',
      'Centralized inclusive/exclusive tax calculations, extra charges, discount allocation, and billing; reused payment/refund entry points while keeping booking-specific domain rules separate.',
      'Addressed duplicate seat releases, refund version conflicts, repeated operations, and asynchronous reads of uncommitted data.',
      'Developed store-context propagation, database filtering, role-based masking, time-zone-aware reporting, and revenue/booking analytics.',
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
