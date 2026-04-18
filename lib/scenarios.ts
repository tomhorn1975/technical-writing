export type Domain =
  | "agentic-ai"
  | "gen-ai"
  | "mlops"
  | "model-serving"
  | "rag"
  | "data-pipelines";

export interface Scenario {
  id: string;
  domain: Domain;
  domainLabel: string;
  title: string;
  context: string;
  stakeholders: string[];
  technicalContext: string;
  acceptanceCriteriaHints: string[];
}

export const DOMAINS: { id: Domain; label: string; color: string; icon: string }[] = [
  { id: "agentic-ai", label: "Agentic AI", color: "bg-purple-100 text-purple-800 border-purple-200", icon: "🤖" },
  { id: "gen-ai", label: "Gen AI / LLMs", color: "bg-blue-100 text-blue-800 border-blue-200", icon: "🧠" },
  { id: "mlops", label: "MLOps", color: "bg-green-100 text-green-800 border-green-200", icon: "⚙️" },
  { id: "model-serving", label: "Model Serving", color: "bg-orange-100 text-orange-800 border-orange-200", icon: "🚀" },
  { id: "rag", label: "RAG Pipelines", color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: "🔍" },
  { id: "data-pipelines", label: "Data Pipelines", color: "bg-red-100 text-red-800 border-red-200", icon: "📊" },
];

export const SCENARIOS: Scenario[] = [
  {
    id: "rag-doc-ingestion",
    domain: "rag",
    domainLabel: "RAG Pipelines",
    title: "Document Ingestion for Enterprise Knowledge Base",
    context: `First National Financial Corp is building an internal AI knowledge base to help relationship managers and compliance officers find answers across 40,000+ internal policy documents, regulatory filings, and product guides. Currently, employees spend 2–4 hours per query manually searching SharePoint.

The AI Platform team needs a scalable document ingestion pipeline that can process PDFs, Word docs, and HTML pages, chunk them intelligently, generate embeddings, and store them in a vector database — all with metadata tagging for access control and auditability.`,
    stakeholders: ["AI Platform Engineering", "Compliance", "Legal", "Relationship Managers"],
    technicalContext: "Stack: Azure OpenAI for embeddings (text-embedding-ada-002), Pinecone for vector storage, Azure Blob Storage for raw docs, Python 3.11 microservice. Existing pipeline handles ~500 docs/day but needs to scale to 5,000/day within Q3.",
    acceptanceCriteriaHints: [
      "Define what 'successfully processed' means with measurable thresholds",
      "Consider chunking strategy (size, overlap) and what constitutes a valid chunk",
      "Think about access control metadata that must be preserved",
      "Include error handling and retry behavior",
      "Consider what monitoring/observability is needed"
    ]
  },
  {
    id: "llm-prompt-gateway",
    domain: "gen-ai",
    domainLabel: "Gen AI / LLMs",
    title: "Centralized LLM Gateway with Cost Controls",
    context: `Midwest Capital Partners has 12 engineering teams all making direct OpenAI and Anthropic API calls with individual API keys, resulting in unpredictable monthly spend (last month: $47K, budget: $30K), zero visibility into usage by team, and no prompt/response logging for compliance.

The AI Platform team must build a centralized LLM gateway service that proxies all LLM calls, enforces per-team token budgets, logs all interactions, and provides a unified API that abstracts the underlying model provider.`,
    stakeholders: ["AI Platform Team", "Finance", "Engineering Leads", "Compliance/Risk"],
    technicalContext: "Architecture: Node.js/TypeScript gateway deployed on Kubernetes. Integrates with existing SSO (Okta). Budget enforcement via Redis for real-time token counting. Target: <50ms added latency at p95.",
    acceptanceCriteriaHints: [
      "Define specific latency SLOs (p50, p95, p99)",
      "Specify what happens when a team hits their budget — hard block or alert?",
      "What metadata must be logged for compliance?",
      "How are budget resets handled (daily? monthly?)",
      "Define the API contract for downstream teams"
    ]
  },
  {
    id: "agentic-document-processor",
    domain: "agentic-ai",
    domainLabel: "Agentic AI",
    title: "Agentic Loan Document Review Assistant",
    context: `Heritage Community Bank's loan operations team reviews an average of 200 loan applications per day, each requiring manual review of 15–25 supporting documents (pay stubs, tax returns, bank statements). Each review takes 45–90 minutes per analyst.

The AI Platform team will build an agentic AI system that autonomously reads uploaded loan documents, extracts key financial data, cross-references against lending criteria, flags discrepancies, and produces a structured review summary — reducing analyst review time by 60%.`,
    stakeholders: ["Loan Operations", "Risk Management", "Compliance", "AI Platform"],
    technicalContext: "Claude claude-opus-4-7 as orchestrator agent. Tools: PDF parser, OCR service, internal lending criteria API, compliance rules engine. Output format: JSON summary + human-readable report. Deployed as Azure Container App.",
    acceptanceCriteriaHints: [
      "Define accuracy thresholds for data extraction (what % error rate is acceptable?)",
      "Specify how the agent should handle ambiguous or missing data",
      "Define what 'discrepancy' means with examples",
      "Include human-in-the-loop requirements for edge cases",
      "Consider audit trail requirements for regulatory compliance"
    ]
  },
  {
    id: "ml-model-retraining",
    domain: "mlops",
    domainLabel: "MLOps",
    title: "Automated Model Retraining Pipeline with Drift Detection",
    context: `Pinnacle Insurance Group's fraud detection model (XGBoost) was trained 14 months ago on pre-pandemic transaction data. Data science has observed a 23% increase in false positive rates over the past 6 weeks, suggesting significant data drift. Claims adjusters are spending an additional 3 hours/week investigating false positives.

The AI Platform team must implement an automated pipeline that continuously monitors model performance, detects data drift, triggers retraining when thresholds are breached, validates the new model against holdout data, and promotes it to production with zero downtime.`,
    stakeholders: ["Data Science", "Claims Operations", "Risk", "AI Platform Engineering"],
    technicalContext: "MLflow for experiment tracking, Evidently AI for drift detection, Azure ML for training compute, existing model registry in MLflow. Current model serves ~50K predictions/day via REST API. Blue/green deployment target.",
    acceptanceCriteriaHints: [
      "Define specific drift thresholds that trigger retraining (statistical tests? KPIs?)",
      "Specify validation gates before promotion (accuracy, F1, AUC minimums)",
      "Define 'zero downtime' — what is the maximum acceptable service interruption?",
      "Include rollback criteria and process",
      "What notifications/approvals are needed before production promotion?"
    ]
  },
  {
    id: "llm-inference-scaling",
    domain: "model-serving",
    domainLabel: "Model Serving",
    title: "High-Throughput LLM Inference Service with Auto-Scaling",
    context: `Summit Digital Bank is launching 'AskSummit', a customer-facing AI assistant that will handle balance inquiries, transaction questions, and basic account support. Market analysis projects 15,000 concurrent users at peak (9am–11am EST) with average response time SLO of <3 seconds.

The AI Platform team must deploy and optimize an LLM inference service (fine-tuned Llama 3.1 70B) capable of handling peak load, auto-scaling during off-peak hours to reduce compute costs, and maintaining response quality within financial services guardrails.`,
    stakeholders: ["Customer Experience", "AI Platform Engineering", "SRE/Infrastructure", "Compliance"],
    technicalContext: "vLLM inference server on Kubernetes (GPU nodes: A100 80GB). Model fine-tuned on 50K banking conversation pairs. Target: <3s p95 latency, 99.9% availability. Auto-scaling via KEDA. Budget: $45K/month GPU compute.",
    acceptanceCriteriaHints: [
      "Define the load testing criteria that must pass before launch",
      "Specify auto-scaling triggers (queue depth? latency? GPU utilization?)",
      "Define content filtering requirements for financial services",
      "Include fallback behavior when inference service is degraded",
      "Specify monitoring/alerting requirements with specific thresholds"
    ]
  },
  {
    id: "feature-store-integration",
    domain: "data-pipelines",
    domainLabel: "Data Pipelines",
    title: "Real-Time Feature Store for Credit Scoring ML Models",
    context: `Keystone Lending uses 14 ML models for real-time credit decisions (auto loans, personal loans, credit cards). Each model requires 200–400 features computed from transaction history, credit bureau data, and behavioral signals. Currently, features are computed at request time, adding 800ms–2.4s of latency to every credit decision — unacceptable for instant approval products.

The AI Platform team must build a feature store that pre-computes and caches features, serves them with <10ms p95 latency, handles feature versioning for model reproducibility, and backfills historical features for model retraining.`,
    stakeholders: ["Data Science", "Credit Risk", "Engineering", "AI Platform", "Compliance/Audit"],
    technicalContext: "Feast as feature store framework. Redis for online store (low-latency serving), Snowflake as offline store. Kafka for real-time feature computation. 14 ML models consuming features via Python SDK. Feature refresh frequency varies: some real-time, some hourly, some daily.",
    acceptanceCriteriaHints: [
      "Define p50, p95, p99 latency SLOs for feature serving",
      "Specify staleness SLOs per feature group (how old can a feature be?)",
      "Define feature versioning — how are breaking changes managed?",
      "Include data quality checks before features are served",
      "Specify backfill requirements for model retraining scenarios"
    ]
  },
  {
    id: "ai-governance-platform",
    domain: "agentic-ai",
    domainLabel: "Agentic AI",
    title: "AI Model Governance and Audit Trail Platform",
    context: `Consolidated Financial Group is facing increasing regulatory scrutiny around AI-driven decisions. The OCC has issued guidance requiring financial institutions to maintain comprehensive audit trails for any AI system influencing credit, fraud, or compliance decisions. Currently, no centralized system tracks which model version made which decision, with what inputs, at what time.

The AI Platform team must build a governance platform that captures model decision metadata, maintains immutable audit logs, enables model version lineage tracking, and provides regulators with human-readable decision explanations.`,
    stakeholders: ["Compliance/Risk", "Legal", "Regulators (OCC/CFPB)", "AI Platform", "Data Science"],
    technicalContext: "Event-driven architecture: decisions emitted as Kafka events, stored in immutable Azure Cosmos DB. Model cards stored in MLflow. SHAP values for explainability. REST API for compliance dashboard. Retention requirement: 7 years per OCC guidance.",
    acceptanceCriteriaHints: [
      "Define what constitutes a complete audit record (minimum required fields)",
      "Specify immutability guarantees — what prevents tampering?",
      "Define the SLO for audit record availability (can queries go back 7 years in <X seconds?)",
      "Specify what 'human-readable explanation' must include for regulatory review",
      "Include access control — who can query audit logs and with what granularity?"
    ]
  },
  {
    id: "embedding-pipeline",
    domain: "rag",
    domainLabel: "RAG Pipelines",
    title: "Multi-Modal Embedding Pipeline for Investment Research",
    context: `Premier Asset Management's research team produces 50+ analyst reports per week, each containing financial tables, charts, and narrative text. Analysts spend 3–5 hours/week searching for comparable analysis across their 8-year archive (12,000+ reports). A new AI-powered research assistant needs to search across all content types.

The AI Platform team must build a multi-modal embedding pipeline that processes financial PDFs (extracting both text and chart/table images), generates embeddings for each modality, stores them with rich metadata (ticker, sector, date, analyst), and enables hybrid search across modalities.`,
    stakeholders: ["Research Team", "Portfolio Managers", "AI Platform Engineering", "IT/Compliance"],
    technicalContext: "OpenAI text-embedding-3-large for text, CLIP for image embeddings. Weaviate as multi-modal vector store. Azure Document Intelligence for table/chart extraction from PDFs. Target: process 12,000 historical reports within 2-week backfill window.",
    acceptanceCriteriaHints: [
      "Define search quality metrics (precision@k, recall@k) and minimum thresholds",
      "Specify extraction quality requirements for tables and charts",
      "Define the backfill SLO — what throughput is required to finish within 2 weeks?",
      "Include metadata schema requirements for filtering",
      "Specify how failed documents are handled and retried"
    ]
  },
];

export function getScenario(id: string): Scenario | undefined {
  return SCENARIOS.find(s => s.id === id);
}

export function getScenariosByDomain(domain: Domain): Scenario[] {
  return SCENARIOS.filter(s => s.domain === domain);
}
