"use client";
import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";

type Mode = "voltage" | "continuity" | "diode" | "resistance";

type TestPoint = {
  id: string;
  label: string;
  expectedVoltage: string;
  continuity: boolean;
  diodeDrop: string;
  resistance: string;
  tip: string;
};

const testPoints: TestPoint[] = [
  { id: "vbus", label: "VBUS 5V", expectedVoltage: "5.02V", continuity: false, diodeDrop: "0.45V", resistance: "OL", tip: "Charging port से आने वाला 5V input है।" },
  { id: "vbat", label: "Battery VBAT", expectedVoltage: "3.85V", continuity: false, diodeDrop: "0.38V", resistance: "OL", tip: "Battery का main voltage। 3.5V से कम हो तो battery weak।" },
  { id: "vph", label: "VPH_PWR", expectedVoltage: "3.80V", continuity: false, diodeDrop: "0.42V", resistance: "OL", tip: "PMIC से आने वाला main power rail।" },
  { id: "gnd", label: "Ground (GND)", expectedVoltage: "0.00V", continuity: true, diodeDrop: "0.00V", resistance: "0.1Ω", tip: "Black probe हमेशा GND पर रखें।" },
  { id: "short", label: "Short Test Point", expectedVoltage: "0.00V", continuity: true, diodeDrop: "0.00V", resistance: "0.2Ω", tip: "⚠️ Short to ground! Trace करें।" },
  { id: "fuse", label: "Fuse", expectedVoltage: "5.00V", continuity: true, diodeDrop: "OL", resistance: "0.3Ω", tip: "Fuse में continuity होना चाहिए।" },
  { id: "diode", label: "Diode TP", expectedVoltage: "0.60V", continuity: false, diodeDrop: "0.62V", resistance: "OL", tip: "Diode forward drop ~0.6V।" },
  { id: "coil", label: "Coil / Inductor", expectedVoltage: "0.01V", continuity: true, diodeDrop: "0.05V", resistance: "0.4Ω", tip: "Coil की continuity होनी चाहिए।" },
];

const modes: { id: Mode; label: string; icon: string; desc: string }[] = [
  { id: "voltage", label: "DC Voltage", icon: "⚡", desc: "Voltage mode: Black probe GND पर, Red probe test point पर।" },
  { id: "continuity", label: "Continuity", icon: "🔔", desc: "Continuity mode: beep आने पर short/connection पता चलता है।" },
  { id: "diode", label: "Diode Mode", icon: "➡️", desc: "Diode mode: forward voltage drop measure करें।" },
  { id: "resistance", label: "Resistance", icon: "📏", desc: "Resistance mode: power off में resistance measure करें।" },
];

function MultimeterInner() {
  const [mode, setMode] = useState<Mode>("voltage");
  const [probe, setProbe] = useState<string>("vbus");
  const [blackOnGround, setBlackOnGround] = useState(true);

  const tp = testPoints.find((t) => t.id === probe)!;

  function getReading(): string {
    if (!blackOnGround && mode === "voltage") return "--- (Black probe GND पर नहीं है)";
    switch (mode) {
      case "voltage":
        return tp.expectedVoltage;
      case "continuity":
        return tp.continuity ? "Beep 🔔 (Continuity)" : "No beep";
      case "diode":
        return tp.diodeDrop;
      case "resistance":
        return tp.resistance;
    }
  }

  const reading = getReading();
  const isBeep = mode === "continuity" && reading.includes("Beep");

  return (
    <div>
      <section className="hero">
        <span className="tag">Multimeter Lab</span>
        <h1>Multimeter Simulator</h1>
        <p className="muted">
          Mode चुनें, probe placement set करें, test point चुनें — reading और diagnostic tip देखें।
        </p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>1. Mode चुनें</h3>
        <div className="row">
          {modes.map((m) => (
            <button
              key={m.id}
              className={mode === m.id ? "btn primary" : "btn"}
              onClick={() => setMode(m.id)}
            >
              {m.icon} {m.label}
            </button>
          ))}
        </div>
        <p className="small" style={{ marginTop: 8 }}>{modes.find((m) => m.id === mode)?.desc}</p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>2. Probe Placement</h3>
        <div className="row">
          <button
            className={blackOnGround ? "btn primary" : "btn"}
            onClick={() => setBlackOnGround(true)}
          >
            ⚫ Black probe → GND ✅
          </button>
          <button
            className={!blackOnGround ? "btn primary" : "btn"}
            onClick={() => setBlackOnGround(false)}
          >
            ⚫ Black probe → हटाया गया ❌
          </button>
        </div>
        <p className="small" style={{ marginTop: 8 }}>
          Black probe हमेशा GND पर रखना चाहिए (Voltage mode के लिए ज़रूरी)।
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>3. Red Probe Test Point चुनें</h3>
        <div className="row">
          {testPoints.map((t) => (
            <button
              key={t.id}
              className={probe === t.id ? "btn primary" : "btn"}
              onClick={() => setProbe(t.id)}
            >
              🔴 {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="card">
          <span className="tag">Multimeter Display</span>
          <h2
            style={{
              fontSize: 38,
              color: isBeep ? "var(--pink)" : "var(--cyan)",
              margin: "10px 0",
            }}
          >
            {reading}
          </h2>
          <p className="small">Mode: {modes.find((m) => m.id === mode)?.label}</p>
          <p className="small">Red probe: {tp.label}</p>
          <p className="small">Black probe: {blackOnGround ? "GND" : "Not connected"}</p>
        </div>

        <div className="card">
          <span className="tag">Diagnostic Tip</span>
          <div className="answer" style={{ marginTop: 10 }}>
            {tp.tip}
            {"\n\n"}
            {isBeep
              ? "⚠️ Continuity beep = connection/short। Power off में trace करें।"
              : mode === "voltage"
              ? "✅ Voltage reading: expected value से compare करें।"
              : "✅ Reading record करें और datasheet से match करें।"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MultimeterPage() {
  return <AuthGuard><MultimeterInner /></AuthGuard>;
}
