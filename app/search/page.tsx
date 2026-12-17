"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { chapters } from "@/data/chapters";
import { components } from "@/data/components";
import { caseStudies } from "@/data/cases";
import { flashcards } from "@/data/flashcards";
import { proModules } from "@/data/proCourses";
import { videos } from "@/data/videos";

export default function SearchPage() {
  const [q, setQ] = useState("");

  const term = q.trim().toLowerCase();

  const matched = useMemo(() => {
    if (!term) return null;

    const chapterHits = chapters.filter(
      (c) =>
        c.title.toLowerCase().includes(term) ||
        c.theory.toLowerCase().includes(term) ||
        c.keyPoints.some((k) => k.toLowerCase().includes(term))
    );

    const componentHits = components.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.function.toLowerCase().includes(term) ||
        c.category.toLowerCase().includes(term)
    );

    const caseHits = caseStudies.filter(
      (c) =>
        c.title.toLowerCase().includes(term) ||
        c.symptoms.some((s) => s.toLowerCase().includes(term)) ||
        c.likelyCauses.some((s) => s.toLowerCase().includes(term))
    );

    const flashHits = flashcards.filter(
      (f) =>
        f.front.toLowerCase().includes(term) ||
        f.back.toLowerCase().includes(term) ||
        f.category.toLowerCase().includes(term)
    );

    const proHits = proModules.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.theory.some((t) => t.toLowerCase().includes(term))
    );

    const videoHits = videos.filter(
      (v) =>
        v.title.toLowerCase().includes(term) ||
        v.desc.toLowerCase().includes(term) ||
        v.category.toLowerCase().includes(term)
    );

    return { chapterHits, componentHits, caseHits, flashHits, proHits, videoHits };
  }, [term]);

  function Section({ title, count, children }: any) {
    if (!count) return null;
    return (
      <div style={{ marginBottom: 18 }}>
        <h2>{title} ({count})</h2>
        <div className="grid">{children}</div>
      </div>
    );
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Global Search</span>
        <h1>🔍 Smart Search</h1>
        <p className="muted">
          Chapters, Components, Cases, Flashcards, Pro Course और Videos — सब एक जगह से search करें।
        </p>
      </section>

      <div className="card" style={{ marginBottom: 16 }}>
        <input
          className="field"
          autoFocus
          placeholder="जैसे: PMIC, charging, 103, 4013, LDO, dead boot..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {!matched && (
        <div className="card">
          <p className="muted">ऊपर कुछ लिखें — results यहाँ दिखेंगे।</p>
        </div>
      )}

      {matched && (
        <>
          <Section
            title="📚 Chapters"
            count={matched.chapterHits.length}
          >
            {matched.chapterHits.map((c) => (
              <Link key={c.id} href="/teacher" className="card lesson">
                <span className="tag">Chapter {c.id} · {c.level}</span>
                <h3>{c.title}</h3>
                <p className="small">{c.theory}</p>
              </Link>
            ))}
          </Section>

          <Section
            title="🔧 Components"
            count={matched.componentHits.length}
          >
            {matched.componentHits.map((c) => (
              <Link key={c.id} href="/components" className="card lesson">
                <span className="tag">{c.category}</span>
                <h3>{c.name}</h3>
                <p className="small">{c.function}</p>
              </Link>
            ))}
          </Section>

          <Section title="📋 Real Cases" count={matched.caseHits.length}>
            {matched.caseHits.map((c) => (
              <Link key={c.id} href="/case-studies" className="card lesson">
                <span className="tag">Case Study</span>
                <h3>{c.title}</h3>
                <p className="small">{c.symptoms[0]}</p>
              </Link>
            ))}
          </Section>

          <Section title="🃏 Flashcards" count={matched.flashHits.length}>
            {matched.flashHits.map((f) => (
              <Link key={f.id} href="/flashcards" className="card lesson">
                <span className="tag">{f.category}</span>
                <h3>{f.front}</h3>
                <p className="small">{f.back}</p>
              </Link>
            ))}
          </Section>

          <Section title="🎓 Pro Course" count={matched.proHits.length}>
            {matched.proHits.map((p) => (
              <Link key={p.id} href="/pro-course" className="card lesson">
                <span className="tag">{p.track.toUpperCase()} · {p.level}</span>
                <h3>{p.title}</h3>
              </Link>
            ))}
          </Section>

          <Section title="🎥 Videos" count={matched.videoHits.length}>
            {matched.videoHits.map((v) => (
              <Link key={v.id} href="/videos" className="card lesson">
                <span className="tag">{v.category}</span>
                <h3>{v.title}</h3>
                <p className="small">{v.desc}</p>
              </Link>
            ))}
          </Section>

          {matched.chapterHits.length +
            matched.componentHits.length +
            matched.caseHits.length +
            matched.flashHits.length +
            matched.proHits.length +
            matched.videoHits.length === 0 && (
            <div className="card">
              <p className="muted">
                कोई result नहीं मिला — दूसरा keyword try करें।
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
