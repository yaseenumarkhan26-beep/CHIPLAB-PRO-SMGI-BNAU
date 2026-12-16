"use client";
import { useState } from "react";
import { chapters } from "@/data/chapters";
import AuthGuard from "@/components/AuthGuard";

export default function TeacherPage() {
  const [sel, setSel] = useState<number | null>(null);
  const ch = chapters.find((c) => c.id === sel);

  function shareOnWhatsApp() {
    if (!ch) return;
    const groupLink = "https://chat.whatsapp.com/I3QNErr16eOCcZSN5VKiPx";
    const text =
      `📚 ChipLab Pro — Chapter ${ch.id}: ${ch.title}\n\n` +
      `📖 Theory: ${ch.theory}\n\n` +
      `🔑 Key Points:\n${ch.keyPoints.map((k) => "• " + k).join("\n")}\n\n` +
      `⚠️ Fault Symptoms:\n${ch.faultSymptoms.map((f, i) => `${i + 1}. ${f}`).join("\n")}\n\n` +
      `👥 Join our WhatsApp Group:\n${groupLink}\n\n` +
      `— ChipLab Pro`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <AuthGuard>
      <div>
        <section className="hero">
          <span className="tag">AI Personal Teacher</span>
          <h1>Complete Syllabus — 20 Chapters</h1>
          <p className="muted">Beginner → Advanced · Hindi theory + English terms</p>
        </section>

        <div className="card" style={{ marginBottom: 14 }}>
          <h3>All Chapters</h3>
          <div className="row">
            {chapters.map((c) => (
              <button key={c.id} className={sel === c.id ? "btn primary" : "btn"} onClick={() => setSel(c.id)}>
                {c.id}. {c.title}
              </button>
            ))}
          </div>
        </div>

        {ch && (
          <div className="card">
            <span className="tag">Chapter {ch.id} · {ch.level}</span>
            <h2>{ch.title}</h2>
            <p className="muted"><strong>Theory:</strong> {ch.theory}</p>

            <h3>Key Points</h3>
            <ul className="muted">
              {ch.keyPoints.map((k) => <li key={k}>{k}</li>)}
            </ul>

            <h3>Fault Symptoms</h3>
            <div className="answer">
              {ch.faultSymptoms.map((f, i) => <div key={f}>{i + 1}. {f}</div>)}
            </div>

            <div className="row" style={{ marginTop: 14 }}>
              <button className="btn primary" onClick={shareOnWhatsApp}>
                📲 WhatsApp पर Share करें
              </button>
            </div>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}
