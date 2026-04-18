import Link from "next/link";
import { DOMAINS } from "@/lib/scenarios";

export default function Home() {
  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "48px 24px" }}>
      {/* Hero */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <span style={{ background: "#0052cc", color: "white", padding: "4px 10px", borderRadius: 3, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Beta</span>
          <span style={{ color: "#6b778c", fontSize: 13 }}>AI Platform Technical PM Training</span>
        </div>
        <h1 style={{ fontSize: 36, fontWeight: 700, color: "#172b4d", marginBottom: 16, letterSpacing: "-0.02em" }}>
          Write Technical Jira Stories<br />for AI Platform Work
        </h1>
        <p style={{ fontSize: 17, color: "#42526e", maxWidth: 560, lineHeight: 1.6, marginBottom: 32 }}>
          Practice writing production-quality technical stories and epics across AI domains.
          Get instant AI feedback tailored to enterprise AI platform PM roles.
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/practice" style={{ background: "#0052cc", color: "white", padding: "10px 20px", borderRadius: 3, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
            Start Practicing →
          </Link>
          <Link href="/reference" style={{ background: "white", color: "#0052cc", border: "2px solid #0052cc", padding: "10px 20px", borderRadius: 3, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
            Reference Guide
          </Link>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 48 }}>
        {[
          { num: "8", label: "Practice Scenarios" },
          { num: "6", label: "AI Domains Covered" },
          { num: "AI", label: "Powered Feedback" },
          { num: "∞", label: "Practice Sessions" },
        ].map((s) => (
          <div key={s.label} style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, padding: "20px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#0052cc", marginBottom: 4 }}>{s.num}</div>
            <div style={{ fontSize: 12, color: "#6b778c", textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Domain grid */}
      <div style={{ marginBottom: 48 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#172b4d", marginBottom: 20 }}>AI Domains Covered</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {DOMAINS.map((d) => (
            <Link key={d.id} href={`/practice?domain=${d.id}`} style={{ textDecoration: "none" }}>
              <div style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, padding: "16px 20px", cursor: "pointer" }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{d.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#172b4d", marginBottom: 4 }}>{d.label}</div>
                <div style={{ fontSize: 12, color: "#6b778c" }}>Practice scenarios →</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div style={{ background: "white", border: "1px solid #dfe1e6", borderRadius: 4, padding: "32px" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#172b4d", marginBottom: 24 }}>How It Works</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {[
            { step: "1", title: "Pick a Scenario", desc: "Choose from realistic enterprise AI platform scenarios across 6 domains — all inspired by actual financial services AI work." },
            { step: "2", title: "Write Your Story", desc: "Fill out a full Jira story: title, user story, acceptance criteria, definition of done, technical constraints, and personas." },
            { step: "3", title: "Get AI Feedback", desc: "Claude evaluates your story like a senior Technical PM. Get a score, specific strengths, improvement examples, and a rewritten AC section." },
          ].map((s) => (
            <div key={s.step}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#0052cc", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, marginBottom: 12 }}>{s.step}</div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#172b4d", marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: "#6b778c", lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
