"use client";
import { playSound } from "@/lib/sound";
import { useState } from "react";
import Link from "next/link";
import { finalExamQuestions } from "@/data/finalExam";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";

const PASS_MARK = 24; // 80%

function FinalExamInner() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<{ q: any; chosen: number }[]>([]);

  const q = finalExamQuestions[idx];
  const total = finalExamQuestions.length;

  async function pick(i: number) {
    if (selected !== null) return;
    setSelected(i);
    const ok = i === q.correctIndex; playSound(ok ? "success" : "error");
    if (ok) setScore((s) => s + 1);
    setAnswers((a) => [...a, { q, chosen: i }]);

    try {
      await supabase.from("quiz_attempts").insert({
        question_id: q.id,
        topic: q.topic,
        level: "Final Exam",
        is_correct: ok,
      });
    } catch {}
  }

  function next() {
    if (idx + 1 >= total) setDone(true);
    else {
      setIdx((n) => n + 1);
      setSelected(null);
    }
  }

  function reset() {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setAnswers([]);
  }

  const percent = Math.round((score / total) * 100);
  const passed = score >= PASS_MARK;

  if (!done && q) {
    return (
      <div>
        <section className="hero">
          <span className="tag">Final Exam · All 20 Chapters</span>
          <h1>🏁 ChipLab Final Exam</h1>
          <p className="muted">
            30 deep questions across all 20 chapters. 80% (24/30) pass mark.
          </p>
        </section>

        <div className="card" style={{ marginBottom: 14 }}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <span className="tag">
              Question {idx + 1} / {total}
            </span>
            <span className="tag">Chapter {q.chapter} · {q.topic}</span>
          </div>
          <div className="meter" style={{ margin: "8px 0 14px" }}>
            <i style={{ width: `${((idx) / total) * 100}%` }} />
          </div>

          <h2>{q.question}</h2>

          <div className="row" style={{ marginTop: 14 }}>
            {q.options.map((opt, i) => {
              const isChosen = selected === i;
              const isCorrect = i === q.correctIndex;
              const show = selected !== null;
              return (
                <button
                  key={opt}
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
                  {opt}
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
                  {idx + 1 >= total ? "Result देखें" : "अगला सवाल →"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Final Exam · Result</span>
        <h1>{passed ? "🎉 पास!" : "❌ फिर try करें"}</h1>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <h2>{score} / {total} ({percent}%)</h2>
        <div className="meter" style={{ margin: "10px 0" }}>
          <i
            style={{
              width: `${percent}%`,
              background: passed
                ? "linear-gradient(90deg,var(--green),var(--cyan))"
                : "linear-gradient(90deg,var(--pink),var(--cyan))",
            }}
          />
        </div>
        <p className="muted">
          {passed
            ? "बधाई हो! आपने सभी 20 chapters की deep knowledge prove कर दी।"
            : `Pass mark ${PASS_MARK}/${total} (80%) — chapters दोबारा पढ़कर try करें।`}
        </p>

        <div className="row" style={{ marginTop: 14 }}>
          <button className="btn primary" onClick={reset}>
            🔄 दोबारा try करें
          </button>
          {passed && (
            <Link href="/certificate" className="btn">
              📜 Certificate देखें
            </Link>
          )}
          <Link href="/teacher" className="btn">
            📚 Chapters revise करें
          </Link>
        </div>
      </div>

      <h2>📋 All Answers</h2>
      <div className="grid">
        {answers.map(({ q: aq, chosen }) => {
          const ok = chosen === aq.correctIndex;
          return (
            <div
              key={aq.id}
              className="card"
              style={{ borderColor: ok ? "var(--green)" : "var(--pink)" }}
            >
              <span className="tag">
                Ch {aq.chapter} · {aq.topic}
              </span>
              <h3>
                {ok ? "✅" : "❌"} {aq.question}
              </h3>
              <p className="small">
                <strong>आपका जवाब:</strong> {aq.options[chosen]}
              </p>
              {!ok && (
                <p className="small success">
                  <strong>सही जवाब:</strong> {aq.options[aq.correctIndex]}
                </p>
              )}
              <p className="small muted">{aq.explanation}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function FinalExamPage() {
  return (
    <AuthGuard>
      <FinalExamInner />
    </AuthGuard>
  );
}
