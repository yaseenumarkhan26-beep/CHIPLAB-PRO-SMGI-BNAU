"use client";
import { useEffect, useMemo, useState } from "react";
import { chapters } from "@/data/chapters";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";

type Attempt = { topic: string | null; is_correct: boolean };

const topicToChapter: Record<string, number[]> = {
  Resistor: [2, 3],
  Capacitor: [3],
  Fuse: [3, 7],
  Diode: [3],
  Multimeter: [5],
  PMIC: [8],
  "Short Circuit": [16],
  Battery: [7, 9],
  Charging: [9],
  "Charging IC": [9],
  Crystal: [11],
  LDO: [8],
  "Buck Converter": [8],
  "UART / Boot": [11, 12, 19],
  Qualcomm: [11, 19],
  MediaTek: [11, 19],
  "Power Rails": [7, 8],
  "RAM Rails": [10],
  "Boot Sequence": [11],
  Storage: [10],
  SPMI: [12],
  "Dead Boot": [15],
  Samsung: [19],
  ISP: [10, 14],
  "Power Nets": [7],
  "DFU Mode": [19],
  "Error Code": [19, 20],
  Boardview: [14],
  FaceID: [18],
  Baseband: [18],
  "Panic Log": [19],
  PMU: [8],
};

function TeacherInner() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const [a, p] = await Promise.all([
      supabase.from("quiz_attempts").select("topic,is_correct"),
      supabase.from("lesson_progress").select("lesson_id"),
    ]);
    setAttempts(a.data ?? []);
    setCompleted((p.data ?? []).map((x: any) => String(x.lesson_id)));
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const weakTopics = useMemo(() => {
    const map: Record<string, { right: number; wrong: number }> = {};
    attempts.forEach((a) => {
      if (!a.topic) return;
      map[a.topic] ??= { right: 0, wrong: 0 };
      if (a.is_correct) map[a.topic].right++;
      else map[a.topic].wrong++;
    });
    return Object.entries(map)
      .filter(([, v]) => v.wrong > v.right)
      .map(([k]) => k);
  }, [attempts]);

  const recommendedId = useMemo(() => {
    for (const t of weakTopics) {
      const ids = topicToChapter[t] || [];
      for (const id of ids) {
        if (!completed.includes(String(id))) return id;
      }
    }
    const next = chapters.find((c) => !completed.includes(String(c.id)));
    return next ? next.id : 1;
  }, [weakTopics, completed]);

  const recommended = chapters.find((c) => c.id === recommendedId);
  const ch = chapters.find((c) => c.id === sel);

  async function markComplete(id: number) {
    const { error } = await supabase
      .from("lesson_progress")
      .upsert({ lesson_id: String(id) });
    if (!error) load();
  }

  function joinGroup() {
    window.open("https://chat.whatsapp.com/I3QNErr16eOCcZSN5VKiPx", "_blank");
  }

  const progress = Math.round((completed.length / chapters.length) * 100);

  return (
    <div>
      <section className="hero">
        <span className="tag">AI Personal Teacher · Adaptive</span>
        <h1>आपके गलत जवाबों के हिसाब से Next Lesson</h1>
        <p className="muted">
          IQ Quiz के weak topics और progress के आधार पर अगला chapter suggest होता है।
        </p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <span className="tag">Course Progress</span>
        <h2>{progress}%</h2>
        <div className="meter" style={{ margin: "10px 0" }}>
          <i style={{ width: `${progress}%` }} />
        </div>
        <p className="small">
          Completed: {completed.length} / {chapters.length} chapters
        </p>
      </div>

      {weakTopics.length > 0 && (
        <div className="card" style={{ marginBottom: 14 }}>
          <span className="tag">Weak Topics (Revision Needed)</span>
          <div className="row" style={{ marginTop: 8 }}>
            {weakTopics.map((t) => (
              <span key={t} className="danger">
                {t}
              </span>
            ))}
          </div>
          <p className="small" style={{ marginTop: 8 }}>
            इन topics पर IQ Quiz में गलत जवाब हैं — पहले इन्हें revise करें।
          </p>
        </div>
      )}

      {recommended && (
        <div className="card" style={{ marginBottom: 14 }}>
          <span className="tag">🤖 AI Recommended Next Lesson</span>
          <h2>
            Chapter {recommended.id}: {recommended.title}
          </h2>
          <p className="muted">{recommended.theory}</p>
          <div className="row" style={{ marginTop: 10 }}>
            <button
              className="btn primary"
              onClick={() => setSel(recommended.id)}
            >
              इस Chapter को पढ़ें
            </button>
          </div>
        </div>
      )}

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>All 20 Chapters</h3>
        <div className="row">
          {chapters.map((c) => {
            const done = completed.includes(String(c.id));
            return (
              <button
                key={c.id}
                className={sel === c.id ? "btn primary" : "btn"}
                style={
                  done
                    ? { borderColor: "var(--green)", color: "var(--green)" }
                    : undefined
                }
                onClick={() => setSel(c.id)}
              >
                {done ? "✅ " : ""}
                {c.id}. {c.title}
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
          <p className="muted">
            <strong>Theory:</strong> {ch.theory}
          </p>

          <h3>Key Points</h3>
          <ul className="muted">
            {ch.keyPoints.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>

          <h3>Fault Symptoms</h3>
          <div className="answer">
            {ch.faultSymptoms.map((f, i) => (
              <div key={f}>
                {i + 1}. {f}
              </div>
            ))}
          </div>

          <div className="row" style={{ marginTop: 14 }}>
            <button
              className="btn primary"
              onClick={() => markComplete(ch.id)}
            >
              ✅ Mark Chapter Complete
            </button>
            <button className="btn" onClick={joinGroup}>
              👥 WhatsApp Group Join करें
            </button>
          </div>
        </div>
      )}

      {loading && <p className="muted">Loading progress...</p>}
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
