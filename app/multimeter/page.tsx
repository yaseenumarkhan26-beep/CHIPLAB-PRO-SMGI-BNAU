"use client";
import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";

type Mode = "voltage" | "continuity" | "diode" | "resistance";

const modes: { id: Mode; label: string; icon: string; desc: string }[] = [
  { id: "voltage", label: "DC Voltage", icon: "⚡", desc: "VBUS, battery, rail voltage measure करें।" },
  { id: "continuity", label: "Continuity", icon: "🔔", desc: "Short-to-ground या track continuity check करें।" },
  { id: "diode", label: "Diode Mode", icon: "➡️", desc: "Diode / MOSFET junction check करें।" },
  { id: "resistance", label: "Resistance", icon: "📏", desc: "Resistor value या coil continuity measure करें।" },
];

const probes = [
  { id: "vbus", label: "VBUS 5V", voltage: "5.02V", continuity: "No beep", diode: "0.45V", resistance: "OL" },
  { id: "vbat", label: "Battery (VBAT)", voltage: "3.85V", continuity: "No beep", diode: "0.38V", resistance: "OL" },
  { id: "vph", label: "VPH_PWR", voltage: "3.80V", continuity: "No beep", diode: "0.42V", resistance: "OL" },
  { id: "gnd", label: "Ground (GND)", voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V", resistance: "0.1Ω" },
  { id: "short", label: "Short Test Point", voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V", resistance: "0.2Ω" },
  { id: "fuse", label: "Fuse", voltage: "5.00V", continuity: "Beep 🔔", diode: "OL", resistance: "0.3Ω" },
  { id: "diode_tp", label: "Diode Test Point", voltage: "0.60V", continuity: "No beep", diode: "0.62V", resistance: "OL" },
];

export default function MultimeterPage() {
  const [mode, setMode] = useState<Mode>("voltage");
  const [probe, setProbe] = useState(probes[0].id);

  const p = probes.find((x) => x.id === probe)!;
  const reading = p[mode];

  const warning =
    mode === "continuity" && reading.includes("Beep")
      ? "⚠️ Beep आया = short to ground! Power off में trace करें।"
      : mode === "voltage"
      ? "✅ Voltage mode: Black probe GND पर, Red probe test point पर।"
      : "✅ Safe probing: Power off करके measure करें।";

  return (
    <AuthGuard>
      <div>
        <section className="hero">
          <span className="tag">Multimeter Lab</span>
          <h1>Multimeter Simulator</h1>
          <p className="muted">
            Mode चुनें, test point चुनें — reading देखें और सही diagnostic सीखें।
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
          <p className="small" style={{ marginTop: 8 }}>
            {modes.find((m) => m.id === mode)?.desc}
          </p>
        </div>

        <div className="card" style={{ marginBottom: 14 }}>
          <h3>2. Test Point चुनें</h3>
          <div className="row">
            {probes.map((x) => (
              <button
                key={x.id}
                className={probe === x.id ? "btn primary" : "btn"}
                onClick={() => setProbe(x.id)}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div className="card">
            <span className="tag">Multimeter Display</span>
            <h2 style={{ fontSize: 42, color: "var(--cyan)", margin: "10px 0" }}>
              {reading}
            </h2>
            <p className="small">Mode: {modes.find((m) => m.id === mode)?.label}</p>
            <p className="small">Probe: {p.label}</p>
          </div>

          <div className="card">
            <span className="tag">Diagnostic Tip</span>
            <div className="answer" style={{ marginTop: 10 }}>
              {warning}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
