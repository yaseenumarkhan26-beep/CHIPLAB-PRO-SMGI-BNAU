"use client";
import { useState } from "react";
import { components } from "@/data/components";
const sections = [
  { id: "pmic", label: "PMIC", area: "Power Section" },
  { id: "charging-ic", label: "Charging IC", area: "Charging Section" },
  { id: "crystal", label: "Crystal", area: "Clock Section" },
  { id: "mosfet", label: "MOSFET", area: "Switching Section" },
  { id: "diode", label: "Diode", area: "Protection Section" },
  { id: "capacitor", label: "Capacitor", area: "Filter Section" },
  { id: "display-ic", label: "Display IC", area: "Display Section" },
  { id: "rf-ic", label: "RF IC", area: "Network Section" },
];
export default function VirtualBoardPage() {
  const [selected, setSelected] = useState<string>("pmic");
  const info = components.find((c) => c.id === selected);
  return (<div>
    <section className="hero"><span className="tag">Virtual Motherboard</span>
      <h1>Components की Working सीखें</h1>
      <p className="muted">किसी भी section पर click करें — function, input, output और working principle देखें।</p>
    </section>
    <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
      <div className="card"><h3>Motherboard Sections</h3>
        <div className="grid" style={{ gridTemplateColumns: "repeat(2,1fr)", marginTop: 12 }}>
          {sections.map((s) => (
            <button key={s.id} className="lesson card" onClick={() => setSelected(s.id)}
              style={{ borderColor: selected === s.id ? "var(--cyan)" : undefined, cursor: "pointer" }}>
              <span className="tag">{s.area}</span><h3>{s.label}</h3>
            </button>))}
        </div>
      </div>
      <div className="card">{info ? (<>
        <span className="tag">{info.category}</span><h2>{info.name}</h2>
        <p className="muted"><strong>Function:</strong> {info.function}</p>
        <p className="muted"><strong>Input:</strong> {info.input}</p>
        <p className="muted"><strong>Output:</strong> {info.output}</p>
        <p className="muted"><strong>Working:</strong> {info.working}</p>
        <div className="answer" style={{ marginTop: 12 }}><strong>Test Tip:</strong> {info.testTip}</div>
      </>) : <p className="muted">Section चुनें।</p>}</div>
    </div>
  </div>);
}
