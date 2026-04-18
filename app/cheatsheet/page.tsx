"use client";

export default function CheatSheetPage() {
  return (
    <div style={{ background: "white", minHeight: "100vh" }}>
      {/* Print button */}
      <div className="no-print" style={{ padding: "16px 24px", background: "#f4f5f7", borderBottom: "1px solid #dfe1e6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 14, color: "#6b778c" }}>AI Platform Technical PM — Jira Story Quick Reference</span>
        <button
          onClick={() => window.print()}
          style={{ background: "#0052cc", color: "white", border: "none", padding: "8px 16px", borderRadius: 3, fontSize: 14, fontWeight: 600, cursor: "pointer" }}
        >
          🖨️ Print / Save as PDF
        </button>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0052cc", marginBottom: 4 }}>AI Platform PM — Jira Story Cheat Sheet</h1>
          <p style={{ fontSize: 13, color: "#6b778c" }}>Technical Jira Stories for AI Platform Work | AI Story Trainer</p>
        </div>

        {/* Story template */}
        <div style={{ border: "2px solid #0052cc", borderRadius: 4, marginBottom: 24, overflow: "hidden" }}>
          <div style={{ background: "#0052cc", padding: "10px 16px" }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: "white", margin: 0 }}>THE STORY TEMPLATE</h2>
          </div>
          <div style={{ padding: "16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              {
                field: "TITLE (10 pts)", color: "#6554c0",
                template: "[Action verb] + [specific component] + [purpose/outcome]",
                example: "Implement Redis-backed feature serving layer with <10ms p95 latency for credit scoring models"
              },
              {
                field: "USER STORY (15 pts)", color: "#00875a",
                template: "As a [specific persona with context], I want [specific capability], so that [measurable outcome]",
                example: "As a credit risk analyst reviewing auto loan applications, I want model features served in <10ms, so that instant approval decisions are possible without degrading model accuracy"
              },
              {
                field: "ACCEPTANCE CRITERIA ★ (30 pts)", color: "#de350b",
                template: "Given [state], When [action], Then [measurable result with threshold]",
                example: "Given 1,000 concurrent feature requests, When served from Redis online store, Then p95 latency ≤10ms and error rate ≤0.01%"
              },
              {
                field: "DEFINITION OF DONE (20 pts)", color: "#0052cc",
                template: "Tests → Docs → Monitoring → Security → Deployment",
                example: "Unit tests >90% coverage; integration test validates Kafka→Redis pipeline; Datadog dashboard live; runbook in Confluence; security review signed off; canary deployed at 5% traffic"
              },
              {
                field: "TECHNICAL CONSTRAINTS (15 pts)", color: "#ff8b00",
                template: "Specific services + APIs + data formats + latency budgets + compliance",
                example: "Feast 0.32 with Redis 7.x online store; must not break existing 14 model integrations; backfill via Snowflake; feature versioning via Feast namespaces; compliant with Model Risk Policy MRP-2024"
              },
              {
                field: "PERSONAS (10 pts)", color: "#36b37e",
                template: "Name + Role + Technical level + How they interact",
                example: "Data Scientist (reads features via Python SDK, needs versioning); Credit Risk (audits feature staleness for regulatory review); SRE (monitors latency SLOs, needs alerting)"
              },
            ].map(item => (
              <div key={item.field} style={{ border: `1px solid ${item.color}`, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ background: item.color, padding: "4px 10px" }}>
                  <span style={{ fontSize: 10, fontWeight: 800, color: "white", letterSpacing: "0.06em" }}>{item.field}</span>
                </div>
                <div style={{ padding: "8px 10px" }}>
                  <div style={{ fontSize: 10, color: "#6b778c", marginBottom: 4, fontStyle: "italic" }}>{item.template}</div>
                  <div style={{ fontSize: 11, color: "#172b4d", lineHeight: 1.5 }}>{item.example}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AC checklist */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          <div style={{ border: "1px solid #dfe1e6", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ background: "#de350b", padding: "8px 14px" }}>
              <h3 style={{ fontSize: 12, fontWeight: 800, color: "white", margin: 0 }}>AC MUST-HAVE CHECKLIST</h3>
            </div>
            <div style={{ padding: "12px 14px" }}>
              {[
                "✓ Specific latency SLO (p50/p95/p99 in ms)",
                "✓ Throughput or volume threshold",
                "✓ Error handling with specific error codes",
                "✓ What happens to failed requests (DLQ/retry)",
                "✓ Edge case: empty input / malformed data",
                "✓ Access control / security behavior",
                "✓ Alerting trigger and notification channel",
                "✓ Rollback condition if metrics degrade",
              ].map((item, i) => (
                <div key={i} style={{ fontSize: 12, color: "#172b4d", padding: "3px 0", borderBottom: i < 7 ? "1px solid #f4f5f7" : "none", lineHeight: 1.5 }}>{item}</div>
              ))}
            </div>
          </div>

          <div style={{ border: "1px solid #dfe1e6", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ background: "#de350b", padding: "8px 14px" }}>
              <h3 style={{ fontSize: 12, fontWeight: 800, color: "white", margin: 0 }}>AC VAGUE LANGUAGE — NEVER USE</h3>
            </div>
            <div style={{ padding: "12px 14px" }}>
              {[
                ["✗ \"should work correctly\"", "→ Define what correct means with a metric"],
                ["✗ \"handle errors gracefully\"", "→ Name the error, the action, the notification"],
                ["✗ \"fast enough\"", "→ Specify p95 latency in milliseconds"],
                ["✗ \"high accuracy\"", "→ State the minimum threshold (e.g., F1 ≥0.92)"],
                ["✗ \"scalable\"", "→ State the target RPS/throughput"],
                ["✗ \"appropriate logging\"", "→ List specific fields that must be logged"],
                ["✗ \"secure\"", "→ Name the specific controls (encryption, RBAC, audit)"],
                ["✗ \"user-friendly\"", "→ Specify UX metrics or remove from AC entirely"],
              ].map(([bad, fix], i) => (
                <div key={i} style={{ fontSize: 11, color: "#172b4d", padding: "3px 0", borderBottom: i < 7 ? "1px solid #f4f5f7" : "none", lineHeight: 1.5 }}>
                  <span style={{ color: "#de350b", fontWeight: 700 }}>{bad}</span>
                  <span style={{ color: "#6b778c" }}> {fix}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Domain cheat sheet */}
        <div style={{ border: "1px solid #dfe1e6", borderRadius: 4, overflow: "hidden", marginBottom: 24 }}>
          <div style={{ background: "#172b4d", padding: "8px 14px" }}>
            <h3 style={{ fontSize: 12, fontWeight: 800, color: "white", margin: 0 }}>AI DOMAIN QUICK REFERENCE — KEY METRICS & TERMS</h3>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f4f5f7" }}>
                <th style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", color: "#6b778c", padding: "8px 12px", textAlign: "left", borderBottom: "1px solid #dfe1e6", width: "18%" }}>Domain</th>
                <th style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", color: "#6b778c", padding: "8px 12px", textAlign: "left", borderBottom: "1px solid #dfe1e6", width: "32%" }}>Key Technical Terms</th>
                <th style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", color: "#6b778c", padding: "8px 12px", textAlign: "left", borderBottom: "1px solid #dfe1e6", width: "25%" }}>Must Measure</th>
                <th style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", color: "#6b778c", padding: "8px 12px", textAlign: "left", borderBottom: "1px solid #dfe1e6", width: "25%" }}>Compliance Angle</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  domain: "🔍 RAG",
                  terms: "chunk size (tokens), overlap, embedding model, cosine similarity, precision@k, hybrid search, namespace",
                  measure: "Retrieval precision, embedding latency, doc ingestion SLO, DLQ rate",
                  compliance: "PII redaction before indexing, access control metadata, audit log of queries"
                },
                {
                  domain: "🧠 Gen AI / LLMs",
                  terms: "token budget, context window, temperature, top-p, guardrails, model version, hallucination rate",
                  measure: "p95 latency, cost/1M tokens, refusal rate, context overflow rate",
                  compliance: "Content filtering, output logging, model version pinning for reproducibility"
                },
                {
                  domain: "🤖 Agentic AI",
                  terms: "agent loop, tool definitions, max iterations, human-in-the-loop, orchestrator, audit trail",
                  measure: "Task completion rate, false positive rate, human escalation rate, agent runtime",
                  compliance: "Human approval gates, immutable audit trail, decision explainability"
                },
                {
                  domain: "⚙️ MLOps",
                  terms: "PSI (drift), KL-divergence, model registry, experiment tracking, canary, blue/green, AUC/F1",
                  measure: "Drift threshold, validation gate metrics, deployment success rate, rollback frequency",
                  compliance: "Model card, validation sign-off, change management log, SR 11-7 compliance"
                },
                {
                  domain: "🚀 Model Serving",
                  terms: "RPS, vLLM, quantization (INT8/FP16), batching, GPU utilization, cold start, KEDA",
                  measure: "p50/p95/p99 latency, GPU util%, error rate, auto-scale trigger thresholds",
                  compliance: "SLA documentation, incident response plan, capacity planning review"
                },
                {
                  domain: "📊 Data Pipelines",
                  terms: "feature freshness, staleness SLO, backfill, CDC, schema evolution, DLQ, poison pill",
                  measure: "Feature staleness (max age), pipeline throughput, data quality check pass rate",
                  compliance: "Data lineage tracking, PII handling, retention policy, GDPR/CCPA compliance"
                },
              ].map((row, i) => (
                <tr key={row.domain} style={{ background: i % 2 === 0 ? "white" : "#f9fafb" }}>
                  <td style={{ fontSize: 12, fontWeight: 700, color: "#172b4d", padding: "8px 12px", borderBottom: "1px solid #f4f5f7", verticalAlign: "top" }}>{row.domain}</td>
                  <td style={{ fontSize: 11, color: "#42526e", padding: "8px 12px", borderBottom: "1px solid #f4f5f7", verticalAlign: "top", lineHeight: 1.5 }}>{row.terms}</td>
                  <td style={{ fontSize: 11, color: "#42526e", padding: "8px 12px", borderBottom: "1px solid #f4f5f7", verticalAlign: "top", lineHeight: 1.5 }}>{row.measure}</td>
                  <td style={{ fontSize: 11, color: "#42526e", padding: "8px 12px", borderBottom: "1px solid #f4f5f7", verticalAlign: "top", lineHeight: 1.5 }}>{row.compliance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Scoring */}
        <div style={{ border: "1px solid #dfe1e6", borderRadius: 4, overflow: "hidden" }}>
          <div style={{ background: "#172b4d", padding: "8px 14px" }}>
            <h3 style={{ fontSize: 12, fontWeight: 800, color: "white", margin: 0 }}>SCORING RUBRIC</h3>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderBottom: "1px solid #dfe1e6" }}>
            {[
              { range: "90–100", label: "Production Ready", color: "#00875a", desc: "Could go straight to engineering. Specific, measurable, technically sound." },
              { range: "75–89", label: "Strong", color: "#ff8b00", desc: "Solid foundation, minor gaps. A few ACs need more specific thresholds." },
              { range: "60–74", label: "Developing", color: "#0052cc", desc: "Understands the structure but missing critical technical detail." },
              { range: "<60", label: "Needs Work", color: "#de350b", desc: "Too vague for engineering to implement. Major revision required." },
            ].map(item => (
              <div key={item.range} style={{ padding: "12px 14px", borderRight: "1px solid #f4f5f7" }}>
                <div style={{ background: item.color, color: "white", padding: "2px 8px", borderRadius: 3, fontSize: 11, fontWeight: 700, display: "inline-block", marginBottom: 6 }}>{item.range}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#172b4d", marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: "#6b778c", lineHeight: 1.4 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 20, textAlign: "center", fontSize: 11, color: "#6b778c" }}>
          AI Story Trainer — Technical PM Practice Platform | Practice at aistrorytrainer.vercel.app
        </div>
      </div>
    </div>
  );
}
