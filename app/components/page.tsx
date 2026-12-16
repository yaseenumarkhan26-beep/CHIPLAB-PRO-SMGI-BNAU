"use client";
import { useMemo, useState } from "react";
import { components } from "@/data/components";
export default function ComponentsPage() {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All");
  const filtered = useMemo(() => components.filter((c) =>
    (cat === "All" || c.category === cat) && c.name.toLowerCase().includes(q.toLowerCase())), [q, cat]);
  return (<div>
    <section className="hero"><span className="tag">Component Master</span><h1>हर Component की जानकारी</h1></section>
    <div className="row" style={{ marginBottom: 16 }}>
      <input className="field" style={{ maxWidth: 280 }} placeholder="Search component..." value={q} onChange={(e) => setQ(e.target.value)} />
      <select className="field" style={{ maxWidth: 180 }} value={cat} onChange={(e) => setCat(e.target.value)}>
        {["All", "Passive", "Active", "IC", "Electromechanical"].map((c) => <option key={c}>{c}</option>)}
      </select>
    </div>
    <div className="grid">{filtered.map((c) => (
      <div className="card" key={c.id}><span className="tag">{c.category}</span><h3>{c.name}</h3>
        <p className="muted">{c.function}</p>
        <p className="small"><strong>Input:</strong> {c.input}</p>
        <p className="small"><strong>Output:</strong> {c.output}</p>
        <p className="small"><strong>Working:</strong> {c.working}</p>
        <p className="small success"><strong>Test:</strong> {c.testTip}</p>
      </div>))}</div>
  </div>);
}
