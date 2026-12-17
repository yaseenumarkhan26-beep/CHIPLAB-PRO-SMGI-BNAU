"use client";
import { useEffect, useMemo, useState } from "react";
import { chapters } from "@/data/chapters";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";

function TeacherInner() {
  const [sel, setSel] = useState<number | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [speaking, setSpeaking] = useState(false);

  async function load() {
    const { data } = await supabase.from("lesson_progress").select("lesson_id");
    setCompleted((data ?? []).map((x: any) => String(x.lesson_id)));
  }

  useEffect(() => { load(); }, []);

  const ch = useMemo(() => chapters.find((c) => c.id === sel), [sel]);

  async function markComplete(id: number) {
    await supabase.from("lesson_progress").upsert({ lesson_id: String(id) });
    load();
  }

  function speak(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "hi-IN";
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  }

  function joinGroup() {
    window.open("https://chat.whatsapp.com/I3QNErr16eOCcZSN5VKiPx", "_blank");
  }

  const progress = Math.round((completed.length / chapters.length) * 100);

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 1 · Deep Learning</span>
        <h1>20 Chapters Syllabus</h1>
        <p className="muted">Chapter पढ़ें, बोलकर सुनें (🔊) और Complete Mark करें।</p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <span className="tag">Progress</span>
        <h2>{progress}%</h2>
        <div className="meter" style={{ margin: "10px 0" }}>
          <i style={{ width: `${progress}%` }} />
        </div>
        <p className="small">Completed: {completed.length} / {chapters.length}</p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>All Chapters</h3>
        <div className="row">
          {chapters.map((c) => {
            const done = completed.includes(String(c.id));
            return (
              <button
                key={c.id}
                className={sel === c.id ? "btn primary" : "btn"}
                style={done ? { borderColor: "var(--green)", color: "var(--green)" } : undefined}
                onClick={() => setSel(c.id)}
              >
                {done ? "✅ " : ""}{c.id}. {c.title}
              </button>
            );
          })}
        </div>
      </div>

      {ch && (
        <div className="card">
          <span className="tag">Chapter {ch.id} · {ch.level}</span>
          <h2>{ch.title}</h2>
          <p className="muted"><strong>Theory:</strong> {ch.theory}</p>

          <h3>Key Points</h3>
          <ul className="muted">{ch.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>

          <h3>Fault Symptoms</h3>
          <div className="answer">
            {ch.faultSymptoms.map((f, i) => <div key={f}>{i + 1}. {f}</div>)}
          </div>

          <div className="row" style={{ marginTop: 14 }}>
            <button
              className="btn primary"
              onClick={() => speak(`${ch.title}. ${ch.theory}. Key points: ${ch.keyPoints.join(". ")}. Fault symptoms: ${ch.faultSymptoms.join(". ")}`)}
            >
              {speaking ? "⏹️ रोकें" : "🔊 सुनें (Audio)"}
            </button>
            <button className="btn" onClick={() => markComplete(ch.id)}>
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
  return <AuthGuard><TeacherInner /></AuthGuard>;
}
