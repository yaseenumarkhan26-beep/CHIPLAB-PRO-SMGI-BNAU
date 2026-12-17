"use client";
import { useState } from "react";

type Mode = "voltage" | "resistance" | "continuity" | "diode" | "temperature";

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
      "VBUS TP": { voltage: "5.00V", resistance: "OL", continuity: "No beep", diode: "0.45V", temperature: "28°C" },
      "Fuse Out": { voltage: "0.00V", resistance: "OL (Open)", continuity: "No beep", diode: "OL", temperature: "28°C" },
      "VBAT": { voltage: "3.75V", resistance: "OL", continuity: "No beep", diode: "0.38V", temperature: "29°C" },
      "GND": { voltage: "0.00V", resistance: "0.1Ω", continuity: "Beep 🔔", diode: "0.00V", temperature: "28°C" },
    },
  },
  {
    name: "PMIC 1.8V Short",
    symptom: "Dead Boot — power on नहीं हो रहा, board गर्म है।",
    answer: "PMIC 1.8V Short",
    explanation: "1.8V rail पर continuity beep = short to ground। Boot fail।",
    readings: {
      "VBAT": { voltage: "3.80V", resistance: "OL", continuity: "No beep", diode: "0.38V", temperature: "33°C" },
      "VPH_PWR": { voltage: "3.78V", resistance: "OL", continuity: "No beep", diode: "0.42V", temperature: "34°C" },
      "PMIC 1.8V": { voltage: "0.00V", resistance: "0.2Ω", continuity: "Beep 🔔", diode: "0.00V", temperature: "58°C" },
      "GND": { voltage: "0.00V", resistance: "0.1Ω", continuity: "Beep 🔔", diode: "0.00V", temperature: "28°C" },
    },
  },
  {
    name: "Charging IC Fault",
    symptom: "Slow charging — current नहीं आ रहा।",
    answer: "Charging IC Fault",
    explanation: "VBUS और Battery OK हैं पर Charging IC output 0V।",
    readings: {
      "VBUS": { voltage: "5.00V", resistance: "OL", continuity: "No beep", diode: "0.45V", temperature: "30°C" },
      "VBAT": { voltage: "3.70V", resistance: "OL", continuity: "No beep", diode: "0.38V", temperature: "30°C" },
      "Chg Out": { voltage: "0.00V", resistance: "OL", continuity: "No beep", diode: "0.20V", temperature: "32°C" },
      "GND": { voltage: "0.00V", resistance: "0.1Ω", continuity: "Beep 🔔", diode: "0.00V", temperature: "28°C" },
    },
  },
];

const modeLabels: Record<Mode, { label: string; icon: string; help: string }> = {
  voltage: { label: "DC Voltage", icon: "⚡", help: "Black probe GND पर, Red probe test point पर।" },
  resistance: { label: "Resistance", icon: "📏", help: "Power off में resistance measure करें। Short पर ~0Ω, open पर OL।" },
  continuity: { label: "Continuity", icon: "🔔", help: "Beep = short/connection। No beep = open।" },
  diode: { label: "Diode", icon: "➡️", help: "Forward drop ~0.3–0.6V normal। 0V = short, OL = open।" },
  temperature: { label: "Temperature", icon: "🌡️", help: "NTC/board temperature। 50°C+ = short/heat issue।" },
};

export default function MultimeterPage() {
  const [fault, setFault] = useState<Fault>(faults[0]);
  const [mode, setMode] = useState<Mode>("voltage");
  const [tp, setTp] = useState<string>("VBUS TP");
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState("");
  const [hold, setHold] = useState<string | null>(null);
  const [buzzer, setBuzzer] = useState(true);
  const [backlight, setBacklight] = useState(true);
  const [maxVal, setMaxVal] = useState<string | null>(null);
  const [minVal, setMinVal] = useState<string | null>(null);

  const points = Object.keys(fault.readings);
  const currentTp = points.includes(tp) ? tp : points[0];
  const reading = hold || fault.readings[currentTp]?.[mode] || "OL";
  const isBeep = reading.includes("Beep");

  function newFault() {
    const random = faults[Math.floor(Math.random() * faults.length)];
    setFault(random);
    setTp(Object.keys(random.readings)[0]);
    setGuess("");
    setResult("");
    setHold(null);
    setMaxVal(null);
    setMinVal(null);
  }

  function captureReading() {
    const r = fault.readings[currentTp]?.[mode] || "OL";
    setHold(null);
    if (r.includes("Beep")) {
      if (buzzer && typeof window !== "undefined") {
        // छोटा beep (Web Audio)
        try {
          const ctx = new (window as any).AudioContext();
          const osc = ctx.createOscillator();
          osc.frequency.value = 2400;
          osc.connect(ctx.destination);
          osc.start();
          setTimeout(() => { osc.stop(); ctx.close(); }, 120);
        } catch {}
      }
    }
    // max/min update
    const num = parseFloat(r);
    if (!isNaN(num)) {
      const maxNum = maxVal !== null ? parseFloat(maxVal) : -Infinity;
      const minNum = minVal !== null ? parseFloat(minVal) : Infinity;
      if (num > maxNum) setMaxVal(r);
      if (num < minNum) setMinVal(r);
    }
  }

  function checkAnswer() {
    if (!guess) return;
    setResult(
      guess === fault.answer
        ? `✅ सही! ${fault.explanation}`
        : `❌ गलत। Hint: symptom ध्यान से पढ़ें और readings compare करें।`
    );
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 2 · Multimeter Lab 2.0</span>
        <h1>📟 Digital Multimeter Simulator</h1>
        <p className="muted">5 Modes, HOLD, MAX/MIN, Buzzer, Backlight — real multimeter जैसा अनुभव।</p>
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
          {(Object.keys(modeLabels) as Mode[]).map((m) => (
            <button key={m} className={mode === m ? "btn primary" : "btn"} onClick={() => { setMode(m); setHold(null); }}>
              {modeLabels[m].icon} {modeLabels[m].label}
            </button>
          ))}
        </div>
        <p className="small" style={{ marginTop: 8 }}>{modeLabels[mode].help}</p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>2. Test Point चुनें</h3>
        <div className="row">
          {points.map((p) => (
            <button key={p} className={currentTp === p ? "btn primary" : "btn"} onClick={() => { setTp(p); setHold(null); }}>
              🔴 {p}
            </button>
          ))}
        </div>
        <button className="btn" style={{ marginTop: 10 }} onClick={captureReading}>
          📸 Capture / Beep Test
        </button>
      </div>

      {/* Multimeter Display */}
      <div
        className="card"
        style={{
          marginBottom: 14,
          background: backlight ? "linear-gradient(145deg,#0d2a3a,#071a26)" : "#04101a",
          borderColor: "var(--cyan)",
          textAlign: "center",
        }}
      >
        <span className="tag">LCD Display · {modeLabels[mode].label}</span>
        <h2 style={{ fontSize: 46, margin: "8px 0", color: isBeep ? "var(--pink)" : "var(--cyan)" }}>
          {reading}
        </h2>
        <p className="small">Point: {currentTp} · Mode: {modeLabels[mode].label}</p>

        <div className="row" style={{ justifyContent: "center", marginTop: 10 }}>
          <button className={hold ? "btn primary" : "btn"} onClick={() => setHold(hold ? null : reading)}>
            ⏸️ HOLD {hold ? "ON" : "OFF"}
          </button>
          <button className={buzzer ? "btn primary" : "btn"} onClick={() => setBuzzer(!buzzer)}>
            🔊 Buzzer {buzzer ? "ON" : "OFF"}
          </button>
          <button className={backlight ? "btn primary" : "btn"} onClick={() => setBacklight(!backlight)}>
            💡 Backlight {backlight ? "ON" : "OFF"}
          </button>
        </div>

        {(maxVal || minVal) && (
          <div className="row" style={{ justifyContent: "center", marginTop: 8 }}>
            {maxVal && <span className="small">Max: {maxVal}</span>}
            {minVal && <span className="small">Min: {minVal}</span>}
          </div>
        )}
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
