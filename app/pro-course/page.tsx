/"use client";
import { useState } from "react";
import { proModules, ProModule } from "@/data/proCourses";
import { ComponentSymbolsSVG, LdoCircuitSVG, BuckConverterSVG, BoardSectionsSVG } from "@/components/CourseDiagrams";
import AuthGuard from "@/components/AuthGuard";

function Diagram({ type }: { type?: ProModule["diagram"] }) {
  if (type === "symbols") return <ComponentSymbolsSVG />;
  if (type === "ldo") return <LdoCircuitSVG />;
  if (type === "buck") return <BuckConverterSVG />;
  if (type === "board") return <BoardSectionsSVG />;
  return null;
}

function ProCourseInner() {
  const [track, setTrack] = useState<"all" | "android" | "iphone" | "core">("all");
  const [selectedId, setSelectedId] = useState<string>(proModules[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const list = proModules.filter((m) => track === "all" || m.track === track);
  const mod = proModules.find((m) => m.id === selectedId) || list[0];

  function shareWhatsApp(m: ProModule) {
    const text = `🎓 ChipLab Pro Course — ${m.title}\nLevel: ${m.level}\n\n📖 ${m.theory.join("\n\n")}\n\n${m.formula ? "🧮 Formula: " + m.formula + "\n\n" : ""}🛠 Checks:\n${m.checks.map((c, i) => `${i + 1}. ${c}`).join("\n")}\n\n— ChipLab Pro`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Pro Course · Deep Study</span>
        <h1>Android & iPhone Pro Course</h1>
        <p className="muted">Diagrams, formulas, board checks और quizzes के साथ deep study।</p>
      </section>

      <div className="nav" style={{ marginBottom: 14 }}>
        {[
          { id: "all", label: "All" },
          { id: "core", label: "Core" },
          { id: "android", label: "Android" },
          { id: "iphone", label: "iPhone" },
        ].map((t) => (
          <button key={t.id} className={track === t.id ? "active" : ""} onClick={() => setTrack(t.id as any)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>Modules ({list.length})</h3>
        <div className="row">
          {list.map((m) => (
            <button key={m.id} className={selectedId === m.id ? "btn primary" : "btn"} onClick={() => setSelectedId(m.id)}>
              {m.title}
            </button>
          ))}
        </div>
      </div>

      {mod && (
        <div className="card">
          <span className="tag">{mod.track.toUpperCase()} · {mod.level}</span>
          <h2>{mod.title}</h2>

          <Diagram type={mod.diagram} />

          <h3 style={{ marginTop: 14 }}>Deep Theory</h3>
          {mod.theory.map((p, i) => <p key={i} className="muted">• {p}</p>)}

          {mod.formula && (
            <>
              <h3>Formula / Calculation</h3>
              <div className="answer" style={{ color: "var(--cyan)", fontWeight: 700 }}>{mod.formula}</div>
            </>
          )}

          {mod.terms && (
            <>
              <h3>Technical Terms</h3>
              <div className="grid">
                {mod.terms.map((t) => (
                  <div className="card" key={t.term} style={{ padding: 12 }}>
                    <strong style={{ color: "var(--cyan)" }}>{t.term}</strong>
                    <p className="small">{t.meaning}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          <h3>Board-Level Diagnostic Checks</h3>
          <div className="answer">
            {mod.checks.map((c, i) => <div key={i}>{i + 1}. {c}</div>)}
          </div>

          <h3>Concept Check (Mini Test)</h3>
          <div className="card" style={{ background: "#081827" }}>
            <p><strong>{mod.quiz.q}</strong></p>
            <div className="row" style={{ marginTop: 8 }}>
              {mod.quiz.options.map((o, idx) => (
                <button key={o} className={answers[mod.id] === idx ? "btn primary" : "btn"} onClick={() => setAnswers({ ...answers, [mod.id]: idx })}>
                  {o}
                </button>
              ))}
            </div>
            {answers[mod.id] !== undefined && (
              <div className="answer" style={{ marginTop: 10 }}>
                {answers[mod.id] === mod.quiz.answer ? "✅ सही! " : "❌ गलत। "}
                {mod.quiz.explain}
              </div>
            )}
          </div>

 function shareWhatsApp(m: ProModule) {
  const groupLink = "https://chat.whatsapp.com/I3QNErr16eOCcZSN5VKiPx";
  const text =
    `🎓 ChipLab Pro Course — ${m.title}\n` +
    `Level: ${m.level}\n\n` +
    `📖 ${m.theory.join("\n\n")}\n\n` +
    (m.formula ? `🧮 Formula: ${m.formula}\n\n` : "") +
    `🛠 Checks:\n${m.checks.map((c, i) => `${i + 1}. ${c}`).join("\n")}\n\n` +
    `👥 Join our WhatsApp Group:\n${groupLink}\n\n` +
    `— ChipLab Pro`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
}         <div className="row" style={{ marginTop: 16 }}>
            <button className="btn primary" onClick={() => shareWhatsApp(mod)}>
              📲 WhatsApp पर Share करें
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProCoursePage() {
  return <AuthGuard><ProCourseInner /></AuthGuard>;
}
