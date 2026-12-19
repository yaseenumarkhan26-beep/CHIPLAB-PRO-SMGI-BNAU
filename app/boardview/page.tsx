"use client";

import { useState } from "react";

import dynamic from "next/dynamic";

const BoardScene = dynamic(() => import("@/components/boardview/BoardScene"), { ssr: false });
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
    voltage: "Example: 5.0V",
    continuity: "Model-dependent",
    path: "Charging Port → Fuse → Charging IC",
    tip: "VBUS charging input ka educational example hai. Actual values device model ke hisaab se badalti hain.",
    components: ["Charging Port", "Fuse", "Charging IC"],
  },
  {
    id: "vbat",
    name: "VBAT (Battery Rail)",
    voltage: "Example: 3.7V–3.85V",
    continuity: "Model-dependent",
    path: "Battery Connector → Power Management",
    tip: "VBAT battery supply ko represent karta hai. Ye fixed specification nahi hai.",
    components: ["Battery Connector", "Charging IC"],
  },
  {
    id: "vph",
    name: "VPH_PWR (System Main)",
    voltage: "Illustrative value",
    continuity: "Model-dependent",
    path: "Battery System → PMIC → Main System",
    tip: "VPH_PWR ek conceptual main power rail hai. Is diagram ko actual board diagnosis ke liye use na karein.",
    components: ["PMIC", "CPU", "RAM"],
  },
  {
    id: "pmic18",
    name: "PMIC 1.8V Rail",
    voltage: "Example: 1.8V",
    continuity: "Model-dependent",
    path: "PMIC → Logic Circuits",
    tip: "1.8V logic supply ka common educational example hai. Actual rail configuration alag ho sakti hai.",
    components: ["PMIC", "CPU", "Logic IC"],
  },
  {
    id: "gnd",
    name: "GND (Ground Plane)",
    voltage: "Reference: 0V",
    continuity: "Circuit-dependent",
    path: "Common Ground Reference",
    tip: "GND circuit ka common reference point hai. Diagram conceptual hai.",
    components: ["GND Plane", "Shield", "USB Shell"],
  },
];

const componentInfo: Record<string, { function: string; flow: string; symptoms: string }> = {
  "USB Port": { function: "Charging cable aur data connection ka interface.", flow: "USB Port → Input Protection → Charging Circuit", symptoms: "Charging ya USB connection detect na hona." },
  "Fuse": { function: "Circuit protection ka conceptual component.", flow: "Input Supply → Fuse → Charging Circuit", symptoms: "Input path interrupted ho sakta hai." },
  "Charging IC": { function: "Charging management ko control karta hai.", flow: "USB Input → Charging Management → Battery System", symptoms: "Charging management se judi problems." },
  "Battery Connector": { function: "Battery aur board ke beech interface.", flow: "Battery → Connector → Power Management", symptoms: "Battery connection detect na hona." },
  "PMIC": { function: "Power management aur supply regulation.", flow: "Battery Supply → PMIC → System Power Domains", symptoms: "Power management se judi startup problems." },
  "Display IC": { function: "Display signals ko manage karne wala circuit.", flow: "Processor → Display Interface → Display", symptoms: "Display output ya image-related problems." },
  "Backlight Driver": { function: "Display backlight system ko manage karta hai.", flow: "Power Management → Backlight Driver → Display Backlight", symptoms: "Image ho sakti hai lekin screen illumination na ho." },
  "Backlight Coil": { function: "Backlight circuit ka energy-storage component.", flow: "Backlight Driver → Coil → Backlight Circuit", symptoms: "Backlight performance se judi problems." },
  "Audio IC": { function: "Audio input aur output signals manage karta hai.", flow: "Processor → Audio Circuit → Speaker / Microphone", symptoms: "Audio output ya input problems." },
  "RF Section": { function: "Wireless communication signals ka section.", flow: "RF Circuit → Antenna Interface", symptoms: "Network ya wireless connectivity problems." },
  "CPU": { function: "Device ka main processing unit.", flow: "CPU ↔ Memory ↔ System Peripherals", symptoms: "System processing ya startup instability." },
  "RAM": { function: "Temporary working memory.", flow: "CPU ↔ RAM", symptoms: "Application ya system stability problems." },
};

const sections = [
  "All",
  "Charging",
  "Power",
  "Display",
  "Backlight",
  "Audio",
  "Network / RF",
  "CPU",
  "Memory",
];

const parts = [
  { name: "USB Port", section: "Charging", x: 8, y: 35 },
  { name: "Fuse", section: "Charging", x: 27, y: 35 },
  { name: "Charging IC", section: "Charging", x: 45, y: 35 },
  { name: "Battery Connector", section: "Power", x: 8, y: 68 },
  { name: "PMIC", section: "Power", x: 35, y: 68 },
  { name: "Backlight Driver", section: "Backlight", x: 65, y: 25 },
  { name: "Backlight Coil", section: "Backlight", x: 65, y: 40 },
  { name: "Display IC", section: "Display", x: 70, y: 18 },
  { name: "Audio IC", section: "Audio", x: 75, y: 42 },
  { name: "RF Section", section: "Network / RF", x: 73, y: 68 },
  { name: "CPU", section: "CPU", x: 48, y: 68 },
  { name: "RAM", section: "Memory", x: 53, y: 84 },
];

export default function BoardviewPage() {
  const [sel, setSel] = useState("vbus");
  const [mode, setMode] = useState<"2D" | "3D">("2D");
  const [section, setSection] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedPart, setSelectedPart] = useState("Charging IC");
  const [exploded, setExploded] = useState(false);

  const net = nets.find((n) => n.id === sel) ?? nets[0];

  const filteredParts = parts.filter((part) => {
    const matchesSection = section === "All" || part.section === section;
    const matchesSearch = part.name.toLowerCase().includes(search.toLowerCase());
    return matchesSection && matchesSearch;
  });

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 2 · Interactive Boardview</span>
        <h1>🔍 Virtual Motherboard Tracer</h1>
        <p className="muted">
          Interactive 2D and 3D-style educational motherboard simulator.
        </p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <strong>Board View Mode</strong>
        <div className="row" style={{ marginTop: 10 }}>
          <button
            className={mode === "2D" ? "btn primary" : "btn"}
            onClick={() => setMode("2D")}
          >
            ◫ 2D View
          </button>
          <button
            className={mode === "3D" ? "btn primary" : "btn"}
            onClick={() => setMode("3D")}
          >
            ◈ 3D View
          </button>
        </div>
        <p className="muted" style={{ fontSize: 12, marginTop: 10 }}>
          Educational illustration only — not a real device-specific motherboard layout.
        </p>
      </div>

      <div
        className="grid"
        style={{
          gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
          gap: 14,
        }}
      >
        <div className="card" style={{ background: "#061321", padding: 12, overflow: "hidden" }}>
          {mode === "3D" ? (
            <div style={{ position: "relative", height: 440, width: "100%" }}>
              <BoardScene selected={selectedPart} onSelect={setSelectedPart} exploded={exploded} section={section} />
              <button
                className="btn"
                onClick={() => setExploded(v => !v)}
                style={{ position: "absolute", top: 8, right: 8, zIndex: 5 }}
              >
                {exploded ? "Normal View" : "Exploded View"}
              </button>
            </div>
          ) : (
          <div
            style={{
              perspective: 1000,
              width: "100%",
              padding: "12px 4px 22px",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "1.15 / 1",
                background: "linear-gradient(145deg,#123c42,#09202c 65%,#071522)",
                border: "2px solid #27d8e8",
                borderRadius: 18,
                boxShadow: false
                  ? "12px 20px 25px #0009, inset 0 0 25px #27d8e822"
                  : "inset 0 0 20px #27d8e822",
                transform: false
                  ? "rotateX(48deg) rotateZ(-12deg) scale(.88)"
                  : "none",
                transformStyle: "preserve-3d",
                transition: "transform .5s ease, box-shadow .5s ease",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: "5%",
                  border: "1px dashed #3c8290",
                  borderRadius: 12,
                  pointerEvents: "none",
                }}
              />

              {parts.filter(part => section === "All" || part.section === section).map((part) => {
                const active = selectedPart === part.name;
                return (
                  <button
                    key={part.name}
                    onClick={() => setSelectedPart(part.name)}
                    title={part.section}
                    style={{
                      position: "absolute",
                      left: `${part.x}%`,
                      top: `${part.y}%`,
                      transform: "translate(-50%,-50%)",
                      width: part.name === "CPU" ? "24%" : "19%",
                      minHeight: 34,
                      padding: "5px 3px",
                      borderRadius: 7,
                      border: active ? "2px solid #27d8e8" : "1px solid #7695a5",
                      background: active ? "#15516a" : "#102638",
                      color: active ? "#fff" : "#c6d8e4",
                      fontSize: "clamp(8px, 2vw, 11px)",
                      fontWeight: 700,
                      boxShadow: active ? "0 0 14px #27d8e899" : "0 3px 7px #0008",
                      cursor: "pointer",
                      zIndex: active ? 2 : 1,
                    }}
                  >
                    {part.name}
                  </button>
                );
              })}

              <span
                style={{
                  position: "absolute",
                  bottom: 5,
                  left: 0,
                  right: 0,
                  textAlign: "center",
                  color: "#73e6a5",
                  fontSize: 10,
                }}
              >
                VIRTUAL PCB · {mode}
              </span>
            </div>
          </div>
          )}
          <p className="muted" style={{ textAlign: "center", fontSize: 12 }}>
            Component select karne ke liye board par tap karein.
          </p>
        </div>

        <div className="card">
          <span className="tag">Selected Component</span>
          <h2 style={{ overflowWrap: "anywhere" }}>{selectedPart}</h2>
          <p className="muted">
            Section: {parts.find((p) => p.name === selectedPart)?.section}
          </p>
          <div className="answer" style={{ marginTop: 12 }}>
            <strong>Function:</strong> {componentInfo[selectedPart]?.function ?? "Educational component overview."}<br /><br />
            <strong>Conceptual Flow:</strong> {componentInfo[selectedPart]?.flow ?? "Model-dependent connection flow."}<br /><br />
            <strong>Common Symptoms:</strong> {componentInfo[selectedPart]?.symptoms ?? "Symptoms device aur fault ke hisaab se vary karte hain."}<br /><br />
            <small>Educational information only. Actual circuits vary by device model.</small>
          </div>
          </div>

          <h3 style={{ marginTop: 18 }}>Component Search</h3>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search component..."
            style={{ width: "100%", minWidth: 0 }}
          />

          <h3 style={{ marginTop: 14 }}>Sections</h3>
          <div className="row">
            {sections.map((item) => (
              <button
                key={item}
                className={section === item ? "btn primary" : "btn"}
                onClick={() => { setSection(item); setSearch(""); setSelectedPart(parts.find(p => item === "All" || p.section === item)?.name ?? ""); }}
                style={{ fontSize: 11 }}
              >
                {item}
              </button>
            ))}
          </div>

          <h3 style={{ marginTop: 14 }}>Components</h3>
          <div className="row">
            {filteredParts.map((part) => (
              <button
                key={part.name}
                className={selectedPart === part.name ? "btn primary" : "btn"}
                onClick={() => setSelectedPart(part.name)}
              >
                {part.name}
              </button>
            ))}
            {filteredParts.length === 0 && (
              <p className="muted">No matching component found.</p>
            )}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <span className="tag">Net / Test Point Learning</span>
        <h2>{net.name}</h2>
        <p className="muted"><strong>Example voltage:</strong> {net.voltage}</p>
        <p className="muted"><strong>Continuity:</strong> {net.continuity}</p>
        <p className="muted"><strong>Conceptual path:</strong> {net.path}</p>

        <h3>Connected Components</h3>
        <div className="row">
          {net.components.map((c) => (
            <span key={c} className="btn">{c}</span>
          ))}
        </div>

        <div className="answer" style={{ marginTop: 14 }}>
          <strong>💡 Learning Note:</strong> {net.tip}
        </div>

        <h3 style={{ marginTop: 18 }}>Quick Net Selector</h3>
        <div className="row">
          {nets.map((n) => (
            <button
              key={n.id}
              className={sel === n.id ? "btn primary" : "btn"}
              onClick={() => setSel(n.id)}
            >
              {n.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
