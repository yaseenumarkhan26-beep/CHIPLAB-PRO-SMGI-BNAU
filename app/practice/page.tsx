"use client";
import { playSound } from "@/lib/sound";
import { useState } from "react";
import { practiceCases } from "@/data/practiceCases";

type Mode = "voltage" | "continuity" | "diode";

export default function PracticePage() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [mode, setMode] = useState<Mode>("voltage");
  const [selectedTp, setSelectedTp] = useState<string | null>(null);
  const [visited, setVisited] = useState<string[]>([]);
  const [guess, setGuess] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const c = practiceCases[caseIdx];
  const tp = c.testPoints.find((t) => t.id === selectedTp);

  function selectTp(id: string) {
    setSelectedTp(id);
    if (!visited.includes(id)) setVisited([...visited, id]);
  }

  function resetCase() {
    setSelectedTp(null);
    setVisited([]);
    setGuess(null);
    setChecked(false);
  }

  function nextCase() {
    const next = (caseIdx + 1) % practiceCases.length;
    setCaseIdx(next);
    resetCase();
  }

  function submitGuess() { if (guess) { setChecked(true); playSound(guess === c.faultAnswer ? "success" : "error"); }
  }

  const reading = tp ? tp[mode] : "";

  return (
    <div>
      <section className="hero">
        <span className="tag">Practice Lab · Fault Finding Game</span>
        <h1>🎮 Fault Hunter</h1>
        <p className="muted">
          Multimeter readings लेकर faulty component पहचानें। जितना कम test points use करेंगे, score उतना बेहतर!
        </p>
      </section>

      <div className="nav" style={{ marginBottom: 14 }}>
        {practiceCases.map((p, i) => (
          <button
            key={p.id}
            className={caseIdx === i ? "active" : ""}
            onClick={() => { setCaseIdx(i); resetCase(); }}
          >
            Case {i + 1}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <span className="tag">{c.title}</span>
        <p className="muted" style={{ marginTop: 8 }}>💬 Symptom: {c.symptom}</p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>1. Multimeter Mode चुनें</h3>
        <div className="row">
          {(["voltage", "continuity", "diode"] as Mode[]).map((m) => (
            <button key={m} className={mode === m ? "btn primary" : "btn"} onClick={() => setMode(m)}>
              {m === "voltage" ? "⚡ Voltage" : m === "continuity" ? "🔔 Continuity" : "➡️ Diode"}
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>2. Test Point पर Probe लगाएँ (Black probe GND पर)</h3>
        <div className="row">
          {c.testPoints.map((t) => (
            <button
              key={t.id}
              className={selectedTp === t.id ? "btn primary" : "btn"}
              onClick={() => selectTp(t.id)}
            >
              🔴 {t.name} {visited.includes(t.id) ? "✓" : ""}
            </button>
          ))}
        </div>

        {tp && (
          <div className="grid" style={{ marginTop: 12 }}>
            <div className="answer">
              <span className="tag">Reading ({mode})</span>
              <h2 style={{ color: reading.includes("Beep") ? "var(--pink)" : "var(--cyan)" }}>
                {reading}
              </h2>
              <p className="small">Point: {tp.name}</p>
            </div>
            <div className="answer">
              <span className="tag">Tip</span>
              <p className="muted">
                {mode === "voltage" && "Expected voltage से compare करें। 0V का मतलब missing rail या short।"}
                {mode === "continuity" && "Beep = short/connection। No beep = open।"}
                {mode === "diode" && "Forward drop ~0.3–0.6V normal। 0V = short, OL = open।"}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h3>3. Faulty Component पहचानें (Used test points: {visited.length})</h3>
        <div className="row">
          {c.options.map((o) => (
            <button
              key={o}
              className={guess === o ? "btn primary" : "btn"}
              onClick={() => { setGuess(o); setChecked(false); }}
            >
              {o}
            </button>
          ))}
        </div>

        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn primary" onClick={submitGuess} disabled={!guess}>
            ✅ Check Answer
          </button>
          <button className="btn" onClick={resetCase}>🔄 Reset Case</button>
          <button className="btn" onClick={nextCase}>अगला Case →</button>
        </div>

        {checked && guess && (
          <div className="answer" style={{ marginTop: 14, borderColor: guess === c.faultAnswer ? "var(--green)" : "var(--pink)" }}>
            {guess === c.faultAnswer ? "🎉 सही जवाब! " : "❌ गलत जवाब। "}
            <strong>सही उत्तर: {c.faultAnswer}</strong>
            <p className="muted" style={{ marginTop: 8 }}>{c.explanation}</p>
            <p className="small" style={{ marginTop: 8 }}>
              Score: {Math.max(10, 100 - visited.length * 10)} / 100 (कम probes = ज़्यादा score)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
