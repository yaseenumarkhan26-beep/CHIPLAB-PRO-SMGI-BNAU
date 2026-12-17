"use client";
import { useState } from "react";

type NetInfo = {
  id: string;
  name: string;
  voltage: string;
  continuity: string;
  path: string;
  tip: string;
  components: string[];
};

const nets: NetInfo[] = [
  {
    id: "vbus",
    name: "VBUS (5V Input)",
    voltage: "5.0V (charging पर)",
    continuity: "No beep",
    path: "Charging Port → Fuse → Charging IC",
    tip: "USB से आने वाला 5V input। Fuse open होने पर आगे voltage नहीं जाएगी।",
    components: ["Charging Port", "Fuse", "Charging IC"],
  },
  {
    id: "vbat",
    name: "VBAT (Battery Rail)",
    voltage: "3.7V–3.85V",
    continuity: "No beep",
    path: "Battery Connector → Charging IC → System",
    tip: "Battery से आने वाली main power। Swollen या 3.3V से कम हो तो battery issue।",
    components: ["Battery Connector", "Charging IC"],
  },
  {
    id: "vph",
    name: "VPH_PWR (System Main)",
    voltage: "~3.8V",
    continuity: "No beep",
    path: "Battery/Charging → PMIC → CPU/RAM",
    tip: "PMIC का main input rail। Short-to-ground होने पर 0V और board गर्म होगा।",
    components: ["PMIC", "CPU", "RAM"],
  },
  {
    id: "pmic18",
    name: "PMIC 1.8V Rail",
    voltage: "1.8V",
    continuity: "No beep (Short पर Beep 🔔)",
    path: "PMIC → Logic IC / CPU / RAM",
    tip: "Logic rail। Short-to-ground = boot fail / dead boot। Continuity में beep आए तो capacitor trace करें।",
    components: ["PMIC", "CPU", "Logic IC"],
  },
  {
    id: "gnd",
    name: "GND (Ground Plane)",
    voltage: "0.0V",
    continuity: "Beep 🔔 (हमेशा)",
    path: "पूरा Board GND Plane",
    tip: "Black probe हमेशा GND पर रखें। Shield / USB shell / screw hole से continuity आना चाहिए।",
    components: ["GND Plane", "Shield", "USB Shell"],
  },
];

export default function BoardviewPage() {
  const [sel, setSel] = useState<string>("vbus");
  const net = nets.find((n) => n.id === sel)!;

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 2 · Interactive Boardview</span>
        <h1>🔍 Virtual Motherboard Tracer</h1>
        <p className="muted">
          SVG PCB पर किसी भी Test Point / Component पर click करें — Net Path, Voltage और Diagnostic Tip देखें।
        </p>
      </section>

      <div className="grid" style={{ gridTemplateColumns: "1.2fr 1fr", gap: 14 }}>
        <div className="card" style={{ background: "#061321", padding: 12 }}>
          <svg viewBox="0 0 500 420" width="100%" style={{ maxHeight: 420 }}>
            {/* PCB Board */}
            <rect x="20" y="20" width="460" height="380" rx="18" fill="#0b2236" stroke="#24415a" strokeWidth="2" />
            <text x="250" y="45" fill="#27d8e8" fontSize="13" textAnchor="middle" fontWeight="bold">
              Virtual Mobile PCB (Click any TP)
            </text>

            {/* GND Plane Indicator */}
            <rect x="35" y="330" width="430" height="55" rx="8" fill="#102a43" stroke="#27d8e8" strokeDasharray="4" />
            <text x="250" y="362" fill="#73e6a5" fontSize="12" textAnchor="middle">
              GND Plane (Black Probe Always Here)
            </text>

            {/* Charging Port */}
            <rect x="35" y="130" width="70" height="60" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2" />
            <text x="70" y="165" fill="#ff5db1" fontSize="11" textAnchor="middle">USB Port</text>

            {/* Fuse */}
            <rect x="135" y="145" width="55" height="30" rx="5" fill="#07111f" stroke="#ffb0c8" strokeWidth="2" />
            <text x="162" y="164" fill="#ffb0c8" fontSize="10" textAnchor="middle">Fuse</text>

            {/* VBUS Line */}
            <line x1="105" y1="160" x2="135" y2="160" stroke={sel === "vbus" ? "#27d8e8" : "#24415a"} strokeWidth={sel === "vbus" ? 4 : 2} />
            <line x1="190" y1="160" x2="225" y2="160" stroke={sel === "vbus" ? "#27d8e8" : "#24415a"} strokeWidth={sel === "vbus" ? 4 : 2} />

            {/* Charging IC */}
            <rect x="225" y="120" width="90" height="75" rx="10" fill="#07111f" stroke="#ff5db1" strokeWidth="2" />
            <text x="270" y="155" fill="#ff5db1" fontSize="11" textAnchor="middle">Charging IC</text>
            <text x="270" y="172" fill="#9bb0c4" fontSize="9" textAnchor="middle">(Tristar/PMIC)</text>

            {/* Battery Connector */}
            <rect x="35" y="230" width="95" height="55" rx="8" fill="#07111f" stroke="#73e6a5" strokeWidth="2" />
            <text x="82" y="255" fill="#73e6a5" fontSize="10" textAnchor="middle">Battery</text>
            <text x="82" y="270" fill="#9bb0c4" fontSize="9" textAnchor="middle">Connector</text>
            <line x1="130" y1="255" x2="180" y2="255" stroke={sel === "vbat" ? "#27d8e8" : "#24415a"} strokeWidth={sel === "vbat" ? 4 : 2} />

            {/* PMIC */}
            <rect x="180" y="225" width="110" height="85" rx="10" fill="#07111f" stroke="#27d8e8" strokeWidth="2" />
            <text x="235" y="260" fill="#27d8e8" fontSize="12" textAnchor="middle">PMIC</text>
            <text x="235" y="278" fill="#9bb0c4" fontSize="9" textAnchor="middle">(Power IC)</text>

            {/* VPH Line */}
            <line x1="270" y1="175" x2="270" y2="225" stroke={sel === "vph" ? "#27d8e8" : "#24415a"} strokeWidth={sel === "vph" ? 4 : 2} />

            {/* CPU + RAM */}
            <rect x="325" y="170" width="115" height="85" rx="10" fill="#07111f" stroke="#ffb0c8" strokeWidth="2" />
            <text x="382" y="205" fill="#ffb0c8" fontSize="12" textAnchor="middle">CPU + RAM</text>
            <text x="382" y="222" fill="#9bb0c4" fontSize="9" textAnchor="middle">(LPDDR)</text>

            {/* PMIC 1.8V Rail Line */}
            <line x1="290" y1="265" x2="360" y2="265" stroke={sel === "pmic18" ? "#27d8e8" : "#24415a"} strokeWidth={sel === "pmic18" ? 4 : 2} />
            <line x1="360" y1="255" x2="360" y2="265" stroke={sel === "pmic18" ? "#27d8e8" : "#24415a"} strokeWidth={sel === "pmic18" ? 4 : 2} />

            {/* Test Points (Clickable) */}
            <circle cx="120" cy="160" r="9" fill={sel === "vbus" ? "#27d8e8" : "#ff5db1"} onClick={() => setSel("vbus")} style={{ cursor: "pointer" }} />
            <text x="120" y="145" fill="#27d8e8" fontSize="10" textAnchor="middle">TP1 (VBUS)</text>

            <circle cx="155" cy="255" r="9" fill={sel === "vbat" ? "#27d8e8" : "#73e6a5"} onClick={() => setSel("vbat")} style={{ cursor: "pointer" }} />
            <text x="155" y="285" fill="#73e6a5" fontSize="10" textAnchor="middle">TP2 (VBAT)</text>

            <circle cx="270" cy="200" r="9" fill={sel === "vph" ? "#27d8e8" : "#27d8e8"} onClick={() => setSel("vph")} style={{ cursor: "pointer" }} />
            <text x="295" y="200" fill="#27d8e8" fontSize="10">TP3 (VPH)</text>

            <circle cx="325" cy="265" r="9" fill={sel === "pmic18" ? "#27d8e8" : "#ffb0c8"} onClick={() => setSel("pmic18")} style={{ cursor: "pointer" }} />
            <text x="345" y="285" fill="#ffb0c8" fontSize="10">TP4 (1.8V)</text>

            <circle cx="250" cy="355" r="11" fill={sel === "gnd" ? "#27d8e8" : "#73e6a5"} onClick={() => setSel("gnd")} style={{ cursor: "pointer" }} />
            <text x="250" y="385" fill="#73e6a5" fontSize="10" textAnchor="middle">TP5 (GND)</text>
          </svg>
        </div>

        <div className="card">
          <span className="tag">Net / Test Point Info</span>
          <h2>{net.name}</h2>
          <p className="muted"><strong>Normal Voltage:</strong> {net.voltage}</p>
          <p className="muted"><strong>Continuity:</strong> {net.continuity}</p>
          <p className="muted"><strong>Path:</strong> {net.path}</p>

          <h3>Connected Components</h3>
          <div className="row">
            {net.components.map((c) => (
              <span key={c} className="btn">{c}</span>
            ))}
          </div>

          <div className="answer" style={{ marginTop: 14 }}>
            <strong>💡 Diagnostic Tip:</strong> {net.tip}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h3>🎯 Quick Net Selector</h3>
        <div className="row">
          {nets.map((n) => (
            <button key={n.id} className={sel === n.id ? "btn primary" : "btn"} onClick={() => setSel(n.id)}>
              {n.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
