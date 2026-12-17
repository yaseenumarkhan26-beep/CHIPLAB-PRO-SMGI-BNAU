"use client";
import { useState } from "react";

type Mode = "voltage" | "continuity" | "diode";

type Fault = {
  name: string;
  symptom: string;
  readings: Record<string, Record<Mode, string>>;
  answer: string;
  explanation: string;
};

const faults: Fault[] = [
  {
    name: "Fuse Blown",
    symptom: "Phone charging नहीं हो रही। VBUS port पर 5V है।",
    answer: "Fuse Open",
    explanation: "VBUS पर 5V है पर Fuse output 0V — Fuse blown है।",
    readings: {
      "VBUS TP": { voltage: "5.00V", continuity: "No beep", diode: "0.45V" },
      "Fuse Out": { voltage: "0.00V", continuity: "No beep", diode: "OL" },
      "VBAT": { voltage: "3.75V", continuity: "No beep", diode: "0.38V" },
      "GND": { voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
    },
  },
  {
    name: "PMIC 1.8V Short",
    symptom: "Dead Boot — power on नहीं हो रहा, board गर्म है।",
    answer: "PMIC 1.8V Short",
    explanation: "1.8V rail पर continuity beep = short to ground। Boot fail।",
    readings: {
      "VBAT": { voltage: "3.80V", continuity: "No beep", diode: "0.38V" },
      "VPH_PWR": { voltage: "3.78V", continuity: "No beep", diode: "0.42V" },
      "PMIC 1.8V": { voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
      "GND": { voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
    },
  },
  {
    name: "Charging IC Fault",
    symptom: "Slow charging — current नहीं आ रहा।",
    answer: "Charging IC Fault",
    explanation: "VBUS और Battery OK हैं पर Charging IC output 0V।",
    readings: {
      "VBUS": { voltage: "5.00V", continuity: "No beep", diode: "0.45V" },
      "VBAT": { voltage: "3.70V", continuity: "No beep", diode: "0.38V" },
      "Chg Out": { voltage: "0.00V", continuity: "No beep", diode: "0.20V" },
      "GND": { voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
    },
  },
];

export default function MultimeterPage() {
  const [fault, setFault] = useState<Fault>(faults[0]);
  const [mode, setMode] = useState<Mode>("voltage");
  const [tp, setTp] = useState<string>("VBUS TP");
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState("");

  const points = Object.keys(fault.readings);
  const currentTp = points.includes(tp) ? tp : points[0];
  const reading = fault.readings[currentTp]?.[mode] || "OL";

  function newFault() {
    const random = faults[Math.floor(Math.random() * faults.length)];
    setFault(random);
    setTp(Object.keys(random.readings)[0]);
    setGuess("");
    setResult("");
  }

  function checkAnswer() {
    if (!guess) return;
    setResult(
      guess === fault.answer
        ? `✅ सही! ${fault.explanation}`
        : `❌ गलत। Hint: ${fault.symptom} — Readings ध्यान से देखें।`
    );
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 2 · Multimeter Lab 2.0</span>
        <h1>📟 Random Fault Challenge</h1>
        <p className="muted">Random fault generate होगा — readings लेकर सही fault पहचानें।</p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <span className="tag">Challenge Symptom</span>
        <h2>{fault.symptom}</h2>
        <button className="btn primary" onClick={newFault} style={{ marginTop: 10 }}>
          🎲 नया Random Fault
        </button>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>1. Mode चुनें</h3>
        <div className="row">
          {(["voltage", "continuity", "diode"] as Mode[]).map((m) => (
            <button key={m} className={mode === m ? "btn primary" : "btn"} onClick={() => setMode(m)}>
              {m === "voltage" ? "⚡ Voltage" : m === "continuity" ? "🔔 Continuity" : "➡️ Diode"}
            </button>
          ))}
        </div>

        <h3 style={{ marginTop: 12 }}>2. Test Point चुनें</h3>
        <div className="row">
          {points.map((p) => (
            <button key={p} className={currentTp === p ? "btn primary" : "btn"} onClick={() => setTp(p)}>
              🔴 {p}
            </button>
          ))}
        </div>

        <div className="answer" style={{ marginTop: 12 }}>
          <span className="tag">Reading ({mode})</span>
          <h2 style={{ color: reading.includes("Beep") ? "var(--pink)" : "var(--cyan)" }}>{reading}</h2>
          <p className="small">Point: {currentTp}</p>
        </div>
      </div>

      <div className="card">
        <h3>3. Fault पहचानें</h3>
        <div className="row">
          {faults.map((f) => (
            <button key={f.answer} className={guess === f.answer ? "btn primary" : "btn"} onClick={() => setGuess(f.answer)}>
              {f.answer}
            </button>
          ))}
        </div>
        <button className="btn primary" style={{ marginTop: 12 }} onClick={checkAnswer}>
          ✅ Check Answer
        </button>
        {result && <div className="answer" style={{ marginTop: 12 }}>{result}</div>}
      </div>
    </div>
  );
}
