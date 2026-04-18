"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SCENARIOS, DOMAINS, type Scenario, type Domain } from "@/lib/scenarios";

interface StoryForm {
  title: string;
  userStory: string;
  acceptanceCriteria: string;
  definitionOfDone: string;
  technicalConstraints: string;
  personas: string;
}

interface FeedbackImprovement {
  field: string;
  issue: string;
  example: string;
}

interface Feedback {
  score: number;
  scoreLabel: string;
  summary: string;
  strengths: string[];
  improvements: FeedbackImprovement[];
  rewrittenAC: string;
  pmTip: string;
}

const EMPTY_FORM: StoryForm = {
  title: "",
  userStory: "",
  acceptanceCriteria: "",
  definitionOfDone: "",
  technicalConstraints: "",
  personas: "",
};

function ScoreRing({ score }: { score: number }) {
  const color = score >= 90 ? "#00875a" : score >= 75 ? "#ff8b00" : score >= 60 ? "#0052cc" : "#de350b";
  const label = score >= 90 ? "Production Ready" : score >= 75 ? "Strong" : score >= 60 ? "Developing" : "Needs Work";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <span style={{ color: "white", fontSize: 22, fontWeight: 800 }}>{score}</span>
      </div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#172b4d" }}>{label}</div>
        <div style={{ fontSize: 13, color: "#6b778c" }}>out of 100 points</div>
      </div>
    </div>
  );
}

function PracticeContent() {
  const searchParams = useSearchParams();
  const domainFilter = searchParams.get("domain") as Domain | null;

  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(domainFilter);
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [form, setForm] = useState<StoryForm>(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filteredScenarios = selectedDomain
    ? SCENARIOS.filter(s => s.domain === selectedDomain)
    : SCENARIOS;

  function updateField(field: keyof StoryForm, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  function selectScenario(scenario: Scenario) {
    setSelectedScenario(scenario);
    setForm(EMPTY_FORM);
    setFeedback(null);
    setError(null);
  }

  async function handleSubmit() {
    if (!selectedScenario) return;
    setLoading(true);
    setError(null);
    setFeedback(null);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenarioId: selectedScenario.id, story: form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to get feedback");
      setFeedback(data.feedback);
      setTimeout(() => document.getElementById("feedback-section")?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const isFormEmpty = !form.title && !form.userStory && !form.acceptanceCriteria;

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "#172b4d", marginBottom: 8 }}>Practice Mode</h1>
        <p style={{ color: "#6b778c", fontSize: 14 }}>Select a scenario, write your Jira story, and get AI feedback.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 24, alignItems: "start" }}>
        {/* Sidebar: scenario picker */}
        <div style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #dfe1e6", background: "#f4f5f7" }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 8 }}>Filter by Domain</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              <button
                onClick={() => setSelectedDomain(null)}
                style={{ padding: "3px 8px", borderRadius: 3, fontSize: 11, fontWeight: 600, border: "1px solid", cursor: "pointer", background: !selectedDomain ? "#0052cc" : "white", color: !selectedDomain ? "white" : "#42526e", borderColor: !selectedDomain ? "#0052cc" : "#dfe1e6" }}
              >
                All
              </button>
              {DOMAINS.map(d => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDomain(d.id)}
                  style={{ padding: "3px 8px", borderRadius: 3, fontSize: 11, fontWeight: 600, border: "1px solid", cursor: "pointer", background: selectedDomain === d.id ? "#0052cc" : "white", color: selectedDomain === d.id ? "white" : "#42526e", borderColor: selectedDomain === d.id ? "#0052cc" : "#dfe1e6" }}
                >
                  {d.icon} {d.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            {filteredScenarios.map(scenario => {
              const domain = DOMAINS.find(d => d.id === scenario.domain);
              const isSelected = selectedScenario?.id === scenario.id;
              return (
                <button
                  key={scenario.id}
                  onClick={() => selectScenario(scenario)}
                  style={{ width: "100%", textAlign: "left", padding: "14px 16px", borderBottom: "1px solid #f4f5f7", background: isSelected ? "#deebff" : "white", borderLeft: isSelected ? "3px solid #0052cc" : "3px solid transparent", cursor: "pointer", transition: "background 0.1s" }}
                >
                  <div style={{ fontSize: 11, color: "#6b778c", marginBottom: 4 }}>
                    {domain?.icon} {scenario.domainLabel}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: isSelected ? "#0052cc" : "#172b4d", lineHeight: 1.4 }}>
                    {scenario.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <div>
          {!selectedScenario ? (
            <div style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, padding: "48px 32px", textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>📋</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "#172b4d", marginBottom: 8 }}>Select a scenario to begin</div>
              <div style={{ fontSize: 14, color: "#6b778c" }}>Choose from {SCENARIOS.length} practice scenarios across 6 AI domains</div>
            </div>
          ) : (
            <div>
              {/* Scenario context card */}
              <div style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, marginBottom: 16, overflow: "hidden" }}>
                <div style={{ padding: "12px 20px", background: "#f4f5f7", borderBottom: "1px solid #dfe1e6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ background: "#6554c0", color: "white", padding: "2px 8px", borderRadius: 3, fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>EPIC</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#172b4d" }}>{selectedScenario.domainLabel}</span>
                  </div>
                  <span style={{ fontSize: 12, color: "#6b778c" }}>Scenario Context</span>
                </div>
                <div style={{ padding: "20px" }}>
                  <h2 style={{ fontSize: 17, fontWeight: 700, color: "#172b4d", marginBottom: 12 }}>{selectedScenario.title}</h2>
                  <p style={{ fontSize: 13, color: "#42526e", lineHeight: 1.6, marginBottom: 16 }}>{selectedScenario.context}</p>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>Technical Context</div>
                      <p style={{ fontSize: 12, color: "#42526e", lineHeight: 1.5 }}>{selectedScenario.technicalContext}</p>
                    </div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>Stakeholders</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {selectedScenario.stakeholders.map(s => (
                          <span key={s} style={{ background: "#deebff", color: "#0052cc", padding: "2px 8px", borderRadius: 3, fontSize: 11, fontWeight: 600 }}>{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: 16, padding: "12px 16px", background: "#fffae6", border: "1px solid #ffe380", borderRadius: 3 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#ff8b00", marginBottom: 8 }}>💡 Acceptance Criteria Hints</div>
                    <ul style={{ margin: 0, padding: "0 0 0 16px" }}>
                      {selectedScenario.acceptanceCriteriaHints.map((h, i) => (
                        <li key={i} style={{ fontSize: 12, color: "#42526e", marginBottom: 4, lineHeight: 1.5 }}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Story form */}
              <div style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ padding: "12px 20px", background: "#f4f5f7", borderBottom: "1px solid #dfe1e6", display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ background: "#00875a", color: "white", padding: "2px 8px", borderRadius: 3, fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>STORY</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#172b4d" }}>Write Your Jira Story</span>
                </div>

                <div style={{ padding: "24px 20px" }}>
                  {/* Title */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>Story Title *</div>
                    <input
                      className="jira-input"
                      placeholder="e.g., Implement document chunking service with configurable overlap for RAG pipeline"
                      value={form.title}
                      onChange={e => updateField("title", e.target.value)}
                    />
                  </div>

                  {/* User Story */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>User Story *</div>
                    <div style={{ fontSize: 11, color: "#6b778c", marginBottom: 4, fontStyle: "italic" }}>Format: As a [persona], I want [capability], so that [business value]</div>
                    <textarea
                      className="jira-textarea"
                      rows={3}
                      placeholder="As a compliance officer, I want to search the internal policy knowledge base using natural language queries, so that I can find relevant regulatory guidance in minutes instead of hours..."
                      value={form.userStory}
                      onChange={e => updateField("userStory", e.target.value)}
                    />
                  </div>

                  {/* Acceptance Criteria */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>
                      Acceptance Criteria *
                      <span style={{ color: "#de350b", marginLeft: 4 }}>← Most Important</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#6b778c", marginBottom: 4, fontStyle: "italic" }}>Be specific and measurable. Include technical thresholds, error handling, and edge cases.</div>
                    <textarea
                      className="jira-textarea"
                      rows={8}
                      placeholder="Given/When/Then format or numbered list:&#10;1. Given a PDF document is uploaded, when the ingestion service processes it, then it is chunked into segments of 512 tokens with 50-token overlap within 30 seconds&#10;2. Given a document fails OCR processing, when the error occurs, then it is moved to the DLQ with an error code and alert is sent to #ai-platform-alerts Slack channel&#10;3. Given access control metadata exists on the source document, when stored in Pinecone, then namespace and user-group tags are preserved and queryable..."
                      value={form.acceptanceCriteria}
                      onChange={e => updateField("acceptanceCriteria", e.target.value)}
                    />
                  </div>

                  {/* DoD */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>Definition of Done</div>
                    <textarea
                      className="jira-textarea"
                      rows={5}
                      placeholder="- Unit tests cover chunking logic with >90% coverage&#10;- Integration tests verify end-to-end ingestion from Blob Storage to Pinecone&#10;- API documented with OpenAPI 3.0 spec&#10;- Datadog dashboard created for ingestion throughput, error rate, and p95 latency&#10;- Security review completed for PII handling&#10;- Deployed to staging and load tested at 2x expected volume"
                      value={form.definitionOfDone}
                      onChange={e => updateField("definitionOfDone", e.target.value)}
                    />
                  </div>

                  {/* Technical Constraints */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>Technical Constraints</div>
                    <textarea
                      className="jira-textarea"
                      rows={4}
                      placeholder="- Must use Azure OpenAI text-embedding-ada-002 (company standard, not open-source alternatives)&#10;- Pinecone index: dimension=1536, metric=cosine, existing namespace structure must be maintained&#10;- Max chunk size: 512 tokens (Pinecone metadata limit)&#10;- Service must be stateless and deployable as Azure Container App&#10;- All PII must be identified and redacted before embedding (per Data Governance Policy DG-2024-11)"
                      value={form.technicalConstraints}
                      onChange={e => updateField("technicalConstraints", e.target.value)}
                    />
                  </div>

                  {/* Personas */}
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#6b778c", marginBottom: 6 }}>Personas / Stakeholders</div>
                    <textarea
                      className="jira-textarea"
                      rows={3}
                      placeholder="- Compliance Officer (primary user): searches policy docs daily, non-technical, needs high precision results&#10;- AI Platform Engineer (developer): builds and maintains the pipeline, needs clear APIs and error logging&#10;- Legal Team: audits AI system behavior, requires immutable logging of all document versions processed"
                      value={form.personas}
                      onChange={e => updateField("personas", e.target.value)}
                    />
                  </div>

                  {error && (
                    <div style={{ padding: "10px 14px", background: "#ffebe6", border: "1px solid #ff5630", borderRadius: 3, marginBottom: 16, fontSize: 13, color: "#bf2600" }}>
                      {error}
                    </div>
                  )}

                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <button
                      className="jira-btn-primary"
                      onClick={handleSubmit}
                      disabled={loading || isFormEmpty}
                      style={{ padding: "10px 24px", fontSize: 15 }}
                    >
                      {loading ? "Getting Feedback..." : "Submit for Feedback →"}
                    </button>
                    {loading && <span style={{ fontSize: 13, color: "#6b778c" }}>Claude is evaluating your story...</span>}
                  </div>
                </div>
              </div>

              {/* Feedback section */}
              {feedback && (
                <div id="feedback-section" style={{ marginTop: 24 }}>
                  <div style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ padding: "16px 20px", background: "#f4f5f7", borderBottom: "1px solid #dfe1e6" }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#172b4d" }}>AI Feedback — Senior Technical PM Review</div>
                    </div>

                    <div style={{ padding: "24px 20px" }}>
                      {/* Score */}
                      <div style={{ marginBottom: 24 }}>
                        <ScoreRing score={feedback.score} />
                        <p style={{ marginTop: 12, fontSize: 14, color: "#42526e", lineHeight: 1.6 }}>{feedback.summary}</p>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
                        {/* Strengths */}
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#00875a", marginBottom: 10 }}>✓ Strengths</div>
                          <ul style={{ margin: 0, padding: "0 0 0 16px" }}>
                            {feedback.strengths.map((s, i) => (
                              <li key={i} style={{ fontSize: 13, color: "#42526e", marginBottom: 6, lineHeight: 1.5 }}>{s}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Improvements */}
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#de350b", marginBottom: 10 }}>→ Improvements Needed</div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {feedback.improvements.map((imp, i) => (
                              <div key={i} style={{ padding: "10px 12px", background: "#fff3f0", border: "1px solid #ffbdad", borderRadius: 3 }}>
                                <div style={{ fontSize: 11, fontWeight: 700, color: "#de350b", marginBottom: 4, textTransform: "uppercase" }}>{imp.field}</div>
                                <div style={{ fontSize: 12, color: "#42526e", marginBottom: 6 }}>{imp.issue}</div>
                                <div style={{ fontSize: 12, color: "#172b4d", fontStyle: "italic", borderLeft: "2px solid #0052cc", paddingLeft: 8 }}>
                                  <span style={{ color: "#0052cc", fontWeight: 600, fontStyle: "normal" }}>Better: </span>{imp.example}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Rewritten AC */}
                      <div style={{ marginBottom: 20, padding: "16px", background: "#e3fcef", border: "1px solid #abf5d1", borderRadius: 3 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#00875a", marginBottom: 10 }}>
                          ★ Example: Strong Acceptance Criteria for This Scenario
                        </div>
                        <pre style={{ fontSize: 12, color: "#172b4d", whiteSpace: "pre-wrap", fontFamily: "inherit", lineHeight: 1.6, margin: 0 }}>
                          {feedback.rewrittenAC}
                        </pre>
                      </div>

                      {/* PM Tip */}
                      <div style={{ padding: "12px 16px", background: "#deebff", border: "1px solid #b3d4ff", borderRadius: 3 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#0052cc", marginBottom: 6 }}>💡 Senior PM Tip</div>
                        <div style={{ fontSize: 13, color: "#172b4d", lineHeight: 1.6 }}>{feedback.pmTip}</div>
                      </div>

                      {/* Try again */}
                      <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
                        <button
                          className="jira-btn-primary"
                          onClick={() => { setForm(EMPTY_FORM); setFeedback(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        >
                          Try Again
                        </button>
                        <button
                          className="jira-btn-secondary"
                          onClick={() => { setSelectedScenario(null); setFeedback(null); setForm(EMPTY_FORM); }}
                        >
                          New Scenario
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div style={{ padding: 48, textAlign: "center", color: "#6b778c" }}>Loading...</div>}>
      <PracticeContent />
    </Suspense>
  );
}
