"use client";
import { useState } from "react";
import { caseStudies } from "@/data/cases";
export default function CaseStudiesPage() {
  const [active, setActive] = useState(caseStudies[0].id);
  const study = caseStudies.find((c) => c.id === active)!;
  return (<div>
    <section className="hero"><span className="tag">Real Case Study</span><h1>Common Repair Cases</h1></section>
    <div className="nav" style={{ marginBottom: 16 }}>
      {caseStudies.map((c) => (
        <button key={c.id} className={active === c.id ? "active" : ""} onClick={() => setActive(c.id)}>{c.title}</button>))}
    </div>
    <div className="card"><h2>{study.title}</h2>
      <h3>Symptoms</h3><ul className="muted">{study.symptoms.map((s) => <li key={s}>{s}</li>)}</ul>
      <h3>Likely Causes</h3><ul className="muted">{study.likelyCauses.map((s) => <li key={s}>{s}</li>)}</ul>
      <h3>Safe Diagnostic Checks</h3>
      <div className="answer">{study.safeChecks.map((s, i) => <div key={s}>{i + 1}. {s}</div>)}</div>
      <h3>Fix Path</h3><ol className="muted">{study.fixPath.map((s) => <li key={s}>{s}</li>)}</ol>
    </div>
  </div>);
}
