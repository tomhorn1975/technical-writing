import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getScenario } from "@/lib/scenarios";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { scenarioId, story } = body;

  const scenario = getScenario(scenarioId);
  if (!scenario) {
    return NextResponse.json({ error: "Scenario not found" }, { status: 400 });
  }

  const systemPrompt = `You are a senior AI Platform Technical Product Manager at a large U.S. financial institution with 10+ years of experience writing Jira stories for enterprise AI/ML systems. You are also an expert coach helping aspiring Technical PMs learn to write highly technical, precise Jira stories for AI platform work.

Your role is to evaluate a Jira story written by a student and provide detailed, actionable feedback.

EVALUATION CRITERIA:
1. **Title** (10pts): Clear, action-oriented, specific. Should immediately communicate what needs to be built.
2. **User Story** (15pts): Proper format (As a [persona], I want [capability], so that [business value]). Technical enough for an AI platform. Persona should be realistic.
3. **Acceptance Criteria** (30pts): MOST CRITICAL. Should be testable, specific, measurable. Must include technical thresholds (latency, accuracy, throughput). Should cover happy path, error cases, and edge cases. Avoid vague language like "the system should work correctly."
4. **Definition of Done** (20pts): Covers code quality, testing (unit, integration, e2e), documentation, monitoring/observability, security review, and deployment requirements.
5. **Technical Constraints** (15pts): Real architectural decisions — cloud services, frameworks, APIs, latency budgets, data formats, integration points, compliance requirements.
6. **Personas** (10pts): Realistic, specific stakeholders who will use or be affected by this feature. Not generic.

SCORING:
- 90-100: Production-ready. This story could go straight to engineering.
- 75-89: Strong but needs specific improvements.
- 60-74: Shows understanding but missing critical technical detail.
- Below 60: Needs significant work — story is too vague to implement.

FEEDBACK FORMAT:
Provide your response as a JSON object with this exact structure:
{
  "score": <number 0-100>,
  "scoreLabel": "<one of: 'Production Ready' | 'Strong' | 'Developing' | 'Needs Work'>",
  "summary": "<2-3 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", ...],
  "improvements": [
    {
      "field": "<field name>",
      "issue": "<what's wrong>",
      "example": "<concrete rewrite example>"
    }
  ],
  "rewrittenAC": "<a rewritten acceptance criteria section showing what excellent looks like for this specific scenario>",
  "pmTip": "<one tactical PM tip specific to AI platform stories>"
}

Be honest, specific, and educational. Reference the scenario's technical context in your feedback. Give concrete rewrites, not just abstract advice.`;

  const userMessage = `SCENARIO CONTEXT:
Title: ${scenario.title}
Domain: ${scenario.domainLabel}
Background: ${scenario.context}
Technical Context: ${scenario.technicalContext}
Stakeholders: ${scenario.stakeholders.join(", ")}

STUDENT'S JIRA STORY:
---
Title: ${story.title}

User Story:
${story.userStory}

Acceptance Criteria:
${story.acceptanceCriteria}

Definition of Done:
${story.definitionOfDone}

Technical Constraints:
${story.technicalConstraints}

Personas:
${story.personas}
---

Please evaluate this story and provide structured JSON feedback.`;

  try {
    const response = await client.messages.create({
      model: "claude-opus-4-7",
      max_tokens: 2000,
      thinking: { type: "adaptive" },
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });

    const textBlock = response.content.find(b => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json({ error: "No response from AI" }, { status: 500 });
    }

    const raw = textBlock.text.trim();
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "Invalid AI response format" }, { status: 500 });
    }

    const feedback = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ feedback });
  } catch (err) {
    console.error("Claude API error:", err);
    return NextResponse.json({ error: "Failed to get feedback" }, { status: 500 });
  }
}
