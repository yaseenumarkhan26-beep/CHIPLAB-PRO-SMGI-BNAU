"use client";
import { playSound } from "@/lib/sound";
import { useMemo, useState } from "react";
import { quizQuestions } from "@/data/quiz";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";

type Section = "All" | "Easy & Attention" | "Android Deep" | "iPhone Deep";

function AssessmentInner() {
  const [section, setSection] = useState<Section>("All");
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [weak, setWeak] = useState<string[]>([]);

  const questions = useMemo(
    () => (section === "All" ? quizQuestions : quizQuestions.filter((q) => q.section === section)),
    [section]
  );
  const q = questions[idx];

  function reset(s: Section = section) {
    setSection(s);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setWeak([]);
  }

  async function pick(i: number) {
    if (selected !== null || !q) return;
    setSelected(i);
    const ok = i === q.correctIndex; playSound(ok ? "success" : "error");
    if (ok) setScore((s) => s + 1);
    else setWeak((w) => [...w, q.topic]);

    try {
      await supabase.from("quiz_attempts").insert({
        question_id: q.id,
        topic: q.topic,
        level: q.section,
        is_correct: ok,
      });
    } catch {}
  }

  function next() {
    if (idx + 1 >= questions.length) setDone(true);
    else {
      setIdx((n) => n + 1);
      setSelected(null);
    }
  }

  const percent = questions.length ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div>
      <section className="hero">
        <span className="tag">IQ Check for Technician · 50 Questions</span>
        <h1>Technician IQ Test</h1>
        <p className="muted">20 Easy/Attention + 15 Android Deep + 15 iPhone Deep — explanation और score के साथ।</p>
      </section>

      <div className="nav" style={{ marginBottom: 14 }}>
        {(["All", "Easy & Attention", "Android Deep", "iPhone Deep"] as Section[]).map((s) => (
          <button key={s} className={section === s && !done ? "active" : ""} onClick={() => reset(s)}>
            {s}
          </button>
        ))}
      </div>

      {!done && q ? (
        <div className="card">
          <span className="tag">
            {q.section} · {q.topic} · Q {idx + 1}/{questions.length}
          </span>
          <h2>{q.question}</h2>

          <div className="row" style={{ marginTop: 12 }}>
            {q.options.map((o, i) => {
              const isChosen = selected === i;
              const isCorrect = i === q.correctIndex;
              const show = selected !== null;
              return (
                <button
                  key={o}
                  className={isChosen ? "btn primary" : "btn"}
                  style={
                    show && isCorrect
                      ? { borderColor: "var(--green)", color: "var(--green)" }
                      : show && isChosen && !isCorrect
                      ? { borderColor: "var(--pink)", color: "var(--pink)" }
                      : undefined
                  }
                  onClick={() => pick(i)}
                >
                  {o}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <>
              <div className="answer" style={{ marginTop: 12 }}>
                {selected === q.correctIndex ? "✅ सही जवाब! " : "❌ गलत जवाब। "}
                {q.explanation}
              </div>
              <div className="row" style={{ marginTop: 12 }}>
                <button className="btn primary" onClick={next}>
                  {idx + 1 >= questions.length ? "Result देखें" : "अगला सवाल →"}
                </button>
              </div>
            </>
          )}

          <p className="small" style={{ marginTop: 12 }}>
            Score: {score}/{questions.length}
          </p>
        </div>
      ) : (
        <div className="card">
          <span className="tag">Result · {section}</span>
          <h2>{percent}%</h2>
          <div className="meter" style={{ margin: "12px 0" }}>
            <i style={{ width: `${percent}%` }} />
          </div>
          <p className="muted">
            सही जवाब: <strong>{score}</strong> / {questions.length}
          </p>

          {weak.length > 0 && (
            <>
              <h3>Revision Needed (Weak Topics)</h3>
              <div className="row">
                {Array.from(new Set(weak)).map((t) => (
                  <span key={t} className="danger">{t}</span>
                ))}
              </div>
            </>
          )}

          <div className="row" style={{ marginTop: 16 }}>
            <button className="btn primary" onClick={() => reset(section)}>
              🔄 Retry ({section})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AssessmentPage() {
  return (
    <AuthGuard>
      <AssessmentInner />
    </AuthGuard>
  );
}
