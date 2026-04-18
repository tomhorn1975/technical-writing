export default function ReferencePage() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: "#172b4d", marginBottom: 8 }}>Reference Guide</h1>
      <p style={{ color: "#6b778c", fontSize: 14, marginBottom: 40 }}>How to write technical Jira stories for AI platform work — with examples from each domain.</p>

      {/* Story anatomy */}
      <Section title="Story Anatomy: The 6 Fields">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            {
              field: "Title",
              points: "10 pts",
              color: "#6554c0",
              desc: "Action-oriented, specific, and complete. Should communicate WHAT is being built without ambiguity.",
              weak: "Update the document system",
              strong: "Implement PDF chunking microservice with 512-token segments and 50-token overlap for RAG document ingestion"
            },
            {
              field: "User Story",
              points: "15 pts",
              color: "#00875a",
              desc: "As a [specific persona], I want [specific capability], so that [measurable business outcome]. The persona must be real and specific.",
              weak: "As a user, I want to search documents so that I can find information faster.",
              strong: "As a compliance officer reviewing loan applications, I want to query our 40,000-document policy library with natural language, so that I can retrieve relevant OCC guidance in under 30 seconds instead of 2–4 hours."
            },
            {
              field: "Acceptance Criteria",
              points: "30 pts ★",
              color: "#de350b",
              desc: "The most critical field. Must be testable, measurable, and technically specific. Include success thresholds, error handling, and edge cases. No vague language.",
              weak: "The system should process documents correctly and handle errors gracefully.",
              strong: "Given a valid PDF ≤50MB is uploaded, when processed, then it is chunked, embedded, and indexed in Pinecone within 45s. Given OCR fails on ≥3 pages, when the error occurs, then the document is quarantined with error code DOC_OCR_FAIL and alert sent to #ai-ops within 60s."
            },
            {
              field: "Definition of Done",
              points: "20 pts",
              color: "#0052cc",
              desc: "What must be true before this story is shippable. Covers testing, documentation, monitoring, security, and deployment.",
              weak: "Code reviewed and tested.",
              strong: "Unit tests ≥90% coverage; integration test validates full Blob→Pinecone path; Datadog dashboard shows ingestion throughput/error rate/p95 latency; runbook in Confluence; security review sign-off for PII handling; deployed to staging and load tested at 5,000 docs/day."
            },
            {
              field: "Technical Constraints",
              points: "15 pts",
              color: "#ff8b00",
              desc: "Real architecture decisions, not preferences. Include specific services, APIs, data formats, latency budgets, compliance requirements.",
              weak: "Use cloud services and follow security best practices.",
              strong: "Must use Azure OpenAI text-embedding-ada-002 (not open-source). Pinecone: dimension=1536, cosine metric, existing namespaces. Max chunk size: 512 tokens. Service must be stateless (Azure Container App). PII redacted per DG-2024-11 before embedding."
            },
            {
              field: "Personas",
              points: "10 pts",
              color: "#36b37e",
              desc: "Specific stakeholders with their context, not generic roles. Include their technical level and how they interact with the feature.",
              weak: "Users, admins, engineers.",
              strong: "Compliance Officer (primary): queries daily, non-technical, needs precision >95%. AI Platform Eng (builder): maintains pipeline, needs clear error codes and DLQ access. Legal Team (auditor): requires immutable log of all document versions processed for regulatory review."
            },
          ].map(item => (
            <div key={item.field} style={{ border: "1px solid #dfe1e6", borderRadius: 4, overflow: "hidden", background: "white" }}>
              <div style={{ padding: "10px 14px", borderBottom: "1px solid #dfe1e6", background: "#f4f5f7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: "#172b4d" }}>{item.field}</span>
                <span style={{ background: item.color, color: "white", padding: "2px 8px", borderRadius: 3, fontSize: 11, fontWeight: 700 }}>{item.points}</span>
              </div>
              <div style={{ padding: "12px 14px" }}>
                <p style={{ fontSize: 13, color: "#42526e", marginBottom: 12, lineHeight: 1.5 }}>{item.desc}</p>
                <div style={{ fontSize: 12, marginBottom: 6 }}>
                  <span style={{ color: "#de350b", fontWeight: 700 }}>✗ Weak: </span>
                  <span style={{ color: "#6b778c", fontStyle: "italic" }}>{item.weak}</span>
                </div>
                <div style={{ fontSize: 12 }}>
                  <span style={{ color: "#00875a", fontWeight: 700 }}>✓ Strong: </span>
                  <span style={{ color: "#172b4d" }}>{item.strong}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* AI Domain specifics */}
      <Section title="Writing for AI Domains: What Makes Them Technical">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            {
              domain: "🔍 RAG Pipelines",
              keyTerms: "Chunking strategy (size, overlap), embedding model/dimension, vector similarity metric (cosine, dot product), retrieval precision@k, hybrid search, metadata filtering, namespace isolation, re-ranking",
              acMustHave: "Chunk size in tokens, embedding latency SLO, retrieval precision threshold, handling of corrupt/unreadable documents, access control metadata preservation"
            },
            {
              domain: "🧠 Gen AI / LLMs",
              keyTerms: "Token budget, context window, prompt templates, temperature, top-p sampling, guardrails/content filtering, token cost per request, latency p50/p95/p99, model version pinning",
              acMustHave: "Latency SLOs, content filtering thresholds, cost per 1M tokens, what happens when context window is exceeded, model version and rollback strategy"
            },
            {
              domain: "🤖 Agentic AI",
              keyTerms: "Tool definitions, agent loop, orchestrator vs subagent, human-in-the-loop, audit trail, tool call rate limiting, agent memory/state, retry logic, max iterations",
              acMustHave: "Human approval gates for high-stakes actions, audit log requirements, max agent runtime, error handling when tools fail, accuracy thresholds for automated decisions"
            },
            {
              domain: "⚙️ MLOps",
              keyTerms: "Model registry, experiment tracking, data drift (PSI, KL-divergence), model validation gates (AUC, F1, precision, recall), blue/green deployment, canary rollout, rollback criteria",
              acMustHave: "Drift threshold that triggers retraining, validation metrics that must pass before promotion, rollback criteria, zero-downtime definition, monitoring alerts"
            },
            {
              domain: "🚀 Model Serving",
              keyTerms: "Inference throughput (RPS), GPU utilization, vLLM/TRT-LLM, quantization (INT8, FP16), batching strategy, auto-scaling triggers (KEDA), cold start latency, SLO (p50/p95/p99)",
              acMustHave: "Latency SLOs at target load, auto-scaling triggers, graceful degradation behavior, GPU utilization targets, load test criteria before go-live"
            },
            {
              domain: "📊 Data Pipelines",
              keyTerms: "Feature freshness (staleness SLO), backfill strategy, schema evolution, data quality checks, streaming vs batch, CDC (change data capture), feature versioning, poison pill handling",
              acMustHave: "Staleness thresholds per feature group, data quality check pass/fail criteria, backfill completion SLO, handling of schema changes, DLQ behavior"
            },
          ].map(item => (
            <div key={item.domain} style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, padding: "16px 20px" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#172b4d", marginBottom: 10 }}>{item.domain}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>Key Technical Terms to Use</div>
                  <p style={{ fontSize: 13, color: "#42526e", lineHeight: 1.6 }}>{item.keyTerms}</p>
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#de350b", marginBottom: 6 }}>AC Must Include</div>
                  <p style={{ fontSize: 13, color: "#42526e", lineHeight: 1.6 }}>{item.acMustHave}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* AC patterns */}
      <Section title="Acceptance Criteria Patterns">
        <div style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, padding: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#172b4d", marginBottom: 12 }}>Given/When/Then Format</h3>
              <div style={{ background: "#f4f5f7", borderRadius: 3, padding: "12px 16px", fontSize: 13, color: "#172b4d", lineHeight: 1.8, fontFamily: "monospace" }}>
                <div><strong>Given</strong> a valid PDF ≤50MB is submitted</div>
                <div><strong>When</strong> the ingestion service processes it</div>
                <div><strong>Then</strong> it is chunked into 512-token segments</div>
                <div style={{ paddingLeft: 16 }}>with 50-token overlap and indexed</div>
                <div style={{ paddingLeft: 16 }}>in Pinecone within 45 seconds</div>
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#172b4d", marginBottom: 12 }}>Numbered List Format</h3>
              <div style={{ background: "#f4f5f7", borderRadius: 3, padding: "12px 16px", fontSize: 13, color: "#172b4d", lineHeight: 1.8, fontFamily: "monospace" }}>
                <div>1. Processing SLO: p95 ≤ 45s for docs ≤50MB</div>
                <div>2. Error rate: ≤0.5% of submitted docs</div>
                <div>3. Failed docs quarantined with error code</div>
                <div>4. Alert sent to #ai-ops within 60s of failure</div>
                <div>5. Access control metadata preserved in tags</div>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 16, padding: "12px 16px", background: "#fffae6", border: "1px solid #ffe380", borderRadius: 3, fontSize: 13, color: "#42526e" }}>
            <strong style={{ color: "#ff8b00" }}>Rule of thumb:</strong> If a QA engineer can&apos;t write an automated test from your AC, it&apos;s too vague. Every criterion should have a clear pass/fail condition.
          </div>
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#172b4d", marginBottom: 20, paddingBottom: 12, borderBottom: "2px solid #dfe1e6" }}>{title}</h2>
      {children}
    </div>
  );
}
