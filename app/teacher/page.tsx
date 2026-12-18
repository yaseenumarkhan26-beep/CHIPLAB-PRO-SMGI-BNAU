"use client";
import { playSound } from "@/lib/sound";

import { useEffect, useMemo, useState } from "react";
import { chapters } from "@/data/chapters";
import { detailedLessons } from "@/data/lessonContent";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";
import ChapterDiagram from "@/components/ChapterDiagram";

function TeacherInner() {
  const [sel, setSel] = useState<number | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  async function load() {
    const { data } = await supabase
      .from("lesson_progress")
      .select("lesson_id");

    setCompleted(
      Array.from(new Set((data ?? []).map((x: any) => String(x.lesson_id))))
    );
  }

  useEffect(() => {
    load();
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const ch = useMemo(
    () => chapters.find((c) => c.id === sel),
    [sel]
  );

  const lesson = useMemo(
    () => detailedLessons.find((item) => item.chapterId === sel),
    [sel]
  );

  async function markComplete(id: number) {
    playSound("complete");
    const { error } = await supabase
      .from("lesson_progress")
      .upsert({ lesson_id: String(id) });

    if (error) {
      alert("Progress save nahi hua. Please dobara try karein.");
      return;
    }

    await load();
  }

  function speak(text: string) {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  }

  function joinGroup() {
    window.open(
      "https://chat.whatsapp.com/I3QNErr16eOCcZSN5VKiPx",
      "_blank"
    );
  }

  const progress = Math.round(
    (completed.length / chapters.length) * 100
  );

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 1 · Deep Learning</span>
        <h1>20 Chapters Syllabus</h1>
        <p className="muted">
          Step-by-step padhein, audio sunein aur apni learning check karein.
        </p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <span className="tag">Learning Progress</span>
        <h2>{progress}%</h2>
        <div className="meter" style={{ margin: "10px 0" }}>
          <i style={{ width: `${progress}%` }} />
        </div>
        <p className="small">
          Completed: {completed.length} / {chapters.length}
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>All Chapters</h3>
        <div className="row">
          {chapters.map((chapter) => {
            const done = completed.includes(String(chapter.id));

            return (
              <button
                key={chapter.id}
                className={sel === chapter.id ? "btn primary" : "btn"}
                style={
                  done
                    ? { borderColor: "var(--green)", color: "var(--green)" }
                    : undefined
                }
                onClick={() => {
                  setSel(chapter.id);
                  setAnswers({});
                  setSpeaking(false);
                  if ("speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                  }
                }}
              >
                {done ? "✅ " : ""}
                {chapter.id}. {chapter.title}
              </button>
            );
          })}
        </div>
      </div>

      {ch && (
        <div className="card">
          <span className="tag">
            Chapter {ch.id} · {ch.level}
          </span>
          <h2>{ch.title}</h2>
          <ChapterDiagram chapterId={ch.id} />

          <h3>Chapter Introduction</h3>
          <p className="muted">{lesson?.introduction ?? ch.theory}</p>

          {lesson && (
            <>
              <h3>Is lesson mein kya seekhenge?</h3>
              <ul className="muted">
                {lesson.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>

              <h3>Step-by-Step Teaching</h3>
              {lesson.sections.map((section, index) => (
                <div
                  className="answer"
                  key={section.heading}
                  style={{ marginBottom: 12, padding: 14 }}
                >
                  <h3>{section.heading}</h3>
                  <p className="muted">{section.explanation}</p>
                  <p>
                    <strong>Simple Example:</strong> {section.example}
                  </p>
                </div>
              ))}
            </>
          )}

          {!lesson && (
            <>
              <h3>Basic Theory</h3>
              <p className="muted">{ch.theory}</p>
            </>
          )}

          <h3>Key Points</h3>
          <ul className="muted">
            {ch.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <h3>Fault Symptoms</h3>
          <div className="answer">
            {ch.faultSymptoms.map((fault, index) => (
              <div key={fault}>
                {index + 1}. {fault}
              </div>
            ))}
          </div>

          {lesson && (
            <>
              <h3>Quick Revision</h3>
              <div className="answer">
                {lesson.recap.map((point) => (
                  <p key={point}>• {point}</p>
                ))}
              </div>

              <h3>Knowledge Check</h3>
              <p className="muted small">
                Har question ka ek answer select karein. Answer ke baad explanation dikhega.
              </p>

              {lesson.questions.map((question, index) => {
                const answerKey = `${ch.id}-${index}`;
                const selected = answers[answerKey];
                const answered = selected !== undefined;
                const isCorrect = selected === question.correctIndex;

                return (
                  <div
                    className="answer"
                    key={answerKey}
                    style={{ marginBottom: 12, padding: 14 }}
                  >
                    <strong>
                      Q{index + 1}. {question.question}
                    </strong>

                    <div
                      style={{
                        display: "grid",
                        gap: 8,
                        marginTop: 12
                      }}
                    >
                      {question.options.map((option, optionIndex) => {
                        const isSelected = selected === optionIndex;
                        const isRight = question.correctIndex === optionIndex;

                        return (
                          <button
                            type="button"
                            key={option}
                            className="btn"
                            disabled={answered}
                            onClick={() =>
                              setAnswers((previous) => ({
                                ...previous,
                                [answerKey]: optionIndex
                              }))
                            }
                            style={
                              answered && isRight
                                ? {
                                    borderColor: "var(--green)",
                                    color: "var(--green)"
                                  }
                                : isSelected
                                  ? { borderColor: "var(--red)" }
                                  : undefined
                            }
                          >
                            {String.fromCharCode(65 + optionIndex)}. {option}
                            {answered && isRight ? " ✓" : ""}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <p
                        style={{
                          marginTop: 10,
                          color: isCorrect ? "var(--green)" : "var(--red)"
                        }}
                      >
                        {isCorrect ? "Correct!" : "Not quite. Correct answer: " + question.options[question.correctIndex]}
                        <br />
                        <span className="muted">{question.explanation}</span>
                      </p>
                    )}
                  </div>
                );
              })}

              <p className="small">
                Quiz score:{" "}
                {
                  lesson.questions.filter(
                    (question, index) =>
                      answers[`${ch.id}-${index}`] === question.correctIndex
                  ).length
                } / {lesson.questions.length}
              </p>
            </>
          )}

          <div className="row" style={{ marginTop: 14 }}>
            <button
              className="btn primary"
              onClick={() => {
                const audioText = [
                  ch.title,
                  lesson?.introduction ?? ch.theory,
                  ...(lesson?.sections.map(
                    (section) =>
                      `${section.heading}. ${section.explanation}. Example: ${section.example}`
                  ) ?? []),
                  "Revision points.",
                  ...(lesson?.recap ?? ch.keyPoints)
                ].join(". ");

                speak(audioText);
              }}
            >
              {speaking ? "⏹️ रोकें" : "🔊 सुनें (Audio)"}
            </button>

            <button
              className="btn"
              onClick={() => markComplete(ch.id)}
            >
              ✅ Mark Complete
            </button>

            <button className="btn" onClick={joinGroup}>
              👥 WhatsApp Group
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TeacherPage() {
  return (
    <AuthGuard>
      <TeacherInner />
    </AuthGuard>
  );
}
