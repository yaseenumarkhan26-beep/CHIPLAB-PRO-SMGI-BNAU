"use client";
import { useState } from "react";
import { flashcards } from "@/data/flashcards";
import { playSound } from "@/lib/sound";

export default function FlashcardsPage() {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<string[]>([]);

  const card = flashcards[idx];
  const isKnown = known.includes(card.id);

  function next() {
    setFlipped(false);
    setIdx((i) => (i + 1) % flashcards.length);
  }

  function prev() {
    setFlipped(false);
    setIdx((i) => (i - 1 + flashcards.length) % flashcards.length);
  }

  function markKnown() {
    if (!isKnown) { setKnown([...known, card.id]); playSound("success"); }
    next();
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 1 · Flashcards</span>
        <h1>🃏 Technician Flashcards</h1>
        <p className="muted">
          SMD Codes, Pinouts, Power Rails और iPhone Error Codes को swipe/click करके रिवाइज़ करें।
        </p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <span className="tag">{card.category}</span>
        <p className="small" style={{ marginTop: 6 }}>
          Card {idx + 1} / {flashcards.length} · Known: {known.length}
        </p>

        <div
          onClick={() => { setFlipped(!flipped); playSound("tick"); }}
          className="answer"
          style={{
            marginTop: 12,
            minHeight: 150,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            cursor: "pointer",
            borderColor: flipped ? "var(--cyan)" : "var(--line)",
            padding: 24,
          }}
        >
          {!flipped ? (
            <>
              <span className="small">प्रश्न (Click to Reveal)</span>
              <h2 style={{ margin: "10px 0" }}>{card.front}</h2>
              <span className="tag">Tap करके जवाब देखें</span>
            </>
          ) : (
            <>
              <span className="small" style={{ color: "var(--green)" }}>✅ उत्तर</span>
              <h3 style={{ margin: "10px 0", color: "var(--cyan)" }}>{card.back}</h3>
              <span className="tag">दोबारा tap करके प्रश्न देखें</span>
            </>
          )}
        </div>

        <div className="row" style={{ marginTop: 14, justifyContent: "center" }}>
          <button className="btn" onClick={prev}>← पिछला</button>
          <button className="btn primary" onClick={() => { setFlipped(!flipped); playSound("tick"); }}>
            🔄 Flip
          </button>
          <button className="btn" onClick={markKnown}>
            ✅ आता है
          </button>
          <button className="btn" onClick={next}>अगला →</button>
        </div>
      </div>
    </div>
  );
}
