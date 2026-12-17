"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { chapters } from "@/data/chapters";
import { components } from "@/data/components";
import { caseStudies } from "@/data/cases";
import { flashcards } from "@/data/flashcards";
import { proModules } from "@/data/proCourses";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();

  const matched = useMemo(() => {
    if (!term) return null;
    const chapterHits = chapters.filter((c) => c.title.toLowerCase().includes(term) || c.theory.toLowerCase().includes(term));
    const componentHits = components.filter((c) => c.name.toLowerCase().includes(term) || c.function.toLowerCase().includes(term));
    const caseHits = caseStudies.filter((c) => c.title.toLowerCase().includes(term) || c.symptoms.some((s) => s.toLowerCase().includes(term)));
    const flashHits = flashcards.filter((f) => f.front.toLowerCase().includes(term) || f.back.toLowerCase().includes(term));
    const proHits = proModules.filter((p) => p.title.toLowerCase().includes(term) || p.theory.some((t) => t.toLowerCase().includes(term)));
    return { chapterHits, componentHits, caseHits, flashHits, proHits };
  }, [term]);

  return (
    <div>
      <section className="hero">
        <span className="tag">Global Search</span>
        <h1>🔍 Smart Search</h1>
        <p className="muted">Chapters, Components, Cases, Flashcards, Pro Course — सब एक जगह।</p>
      </section>

      <div className="card" style={{ marginBottom: 16 }}>
        <input className="field" autoFocus placeholder="जैसे: PMIC, charging, 4013, LDO..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {!matched && <div className="card"><p className="muted">ऊपर कुछ लिखें — results यहाँ दिखेंगे।</p></div>}

      {matched && (
        <>
          {matched.chapterHits.length > 0 && (
            <>
              <h2>📚 Chapters ({matched.chapterHits.length})</h2>
              <div className="grid">
                {matched.chapterHits.map((c) => (
                  <Link key={c.id} href="/teacher" className="card lesson">
                    <span className="tag">Chapter {c.id}</span>
                    <h3>{c.title}</h3>
                    <p className="small">{c.theory}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
          {matched.componentHits.length > 0 && (
            <>
              <h2>🔧 Components ({matched.componentHits.length})</h2>
              <div className="grid">
                {matched.componentHits.map((c) => (
                  <Link key={c.id} href="/components" className="card lesson">
                    <span className="tag">{c.category}</span>
                    <h3>{c.name}</h3>
                    <p className="small">{c.function}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
          {matched.caseHits.length > 0 && (
            <>
              <h2>📋 Cases ({matched.caseHits.length})</h2>
              <div className="grid">
                {matched.caseHits.map((c) => (
                  <Link key={c.id} href="/case-studies" className="card lesson">
                    <span className="tag">Case Study</span>
                    <h3>{c.title}</h3>
                  </Link>
                ))}
              </div>
            </>
          )}
          {matched.flashHits.length > 0 && (
            <>
              <h2>🃏 Flashcards ({matched.flashHits.length})</h2>
              <div className="grid">
                {matched.flashHits.map((f) => (
                  <Link key={f.id} href="/flashcards" className="card lesson">
                    <span className="tag">{f.category}</span>
                    <h3>{f.front}</h3>
                    <p className="small">{f.back}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
          {matched.proHits.length > 0 && (
            <>
              <h2>🎓 Pro Course ({matched.proHits.length})</h2>
              <div className="grid">
                {matched.proHits.map((p) => (
                  <Link key={p.id} href="/pro-course" className="card lesson">
                    <span className="tag">{p.track}</span>
                    <h3>{p.title}</h3>
                  </Link>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
