"use client";
import { playSound } from "@/lib/sound";
import { useRef, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { supabase } from "@/lib/supabase";

type Result = {
  likely_causes: string[];
  safe_checks: string[];
  warning: string;
};

function FaultInner() {
  const [symptom, setSymptom] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [err, setErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const camRef = useRef<HTMLInputElement>(null);

  function addFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    const readAll = Array.from(files).slice(0, 3 - images.length);
    readAll.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setImages((prev) => (prev.length >= 3 ? prev : [...prev, reader.result as string]));
      };
      reader.readAsDataURL(file);
    });
    // Reset input
    if (fileRef.current) fileRef.current.value = "";
    if (camRef.current) camRef.current.value = "";
  }

  function removeImage(idx: number) {
    setImages(images.filter((_, i) => i !== idx));
  }

  function startVoice() {
    if (typeof window === "undefined") return;
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setErr("Voice Input support नहीं है (Chrome use करें)।");
      return;
    }
    const rec = new SR();
    rec.lang = "hi-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => { setListening(true); setErr(""); };
    rec.onend = () => setListening(false);
    rec.onerror = () => { setListening(false); setErr("Voice सुनने में error आया।"); };
    rec.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setSymptom((prev) => (prev ? prev + " " + text : text));
    };
    rec.start();
  }

  async function analyze() {
    if (!symptom.trim() && images.length === 0) return;
    setLoading(true);
    setErr("");
    setResult(null);

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptom, images }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setResult(data); playSound("complete");

      try {
        await supabase.from("diagnosis_logs").insert({
          symptom: symptom || "(image only)",
          ai_response: JSON.stringify(data),
        });
      } catch {}
    } catch (e: any) {
      setErr(e.message ?? "AI service unavailable"); playSound("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">AI Fault Detective · Vision AI + Voice + Multi-Photo</span>
        <h1>Photo + Problem → AI Diagnosis</h1>
        <p className="muted">
          बोलकर या लिखकर समस्या बताएँ, 2-3 board photos जोड़ें (Top + Bottom + Zoom) — AI cross-check करेगा।
        </p>
        <p className="small danger">⚠️ कभी live voltage inject न करें — केवल multimeter/continuity checks।</p>
      </section>

      <div className="slider-row">
        {["No Power", "Dead Boot", "Charging Issue", "Display Issue", "Network Issue", "Heating"].map((s) => (
          <button key={s} className="btn slider-card" onClick={() => setSymptom(s)}>
            {s}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>1. समस्या लिखें या बोलें 🎤</h3>
        <textarea
          className="field"
          rows={3}
          placeholder="जैसे: Phone charging नहीं हो रही, VBUS पर 5V है..."
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
        />

        <div className="row" style={{ marginTop: 8 }}>
          <button type="button" className={listening ? "btn primary" : "btn"} onClick={startVoice}>
            {listening ? "🎙️ सुन रहे हैं... (बोलें)" : "🎤 बोलकर लिखें"}
          </button>
          {symptom && <button className="btn" onClick={() => setSymptom("")}>Clear Text</button>}
        </div>

        <h3 style={{ marginTop: 14 }}>2. Photos जोड़ें ({images.length}/3)</h3>
        <div className="upload-zone">
          <p className="muted" style={{ margin: "0 0 10px" }}>
            📷 अधिकतम 3 photos — Top, Bottom, Zoom (जैसे चाहें)
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <button className="btn" onClick={() => camRef.current?.click()} disabled={images.length >= 3}>📷 Camera</button>
            <button className="btn" onClick={() => fileRef.current?.click()} disabled={images.length >= 3}>🖼️ Gallery</button>
            {images.length > 0 && (
              <button className="btn" onClick={() => setImages([])}>❌ सभी हटाएँ</button>
            )}
          </div>
          <input ref={camRef} type="file" accept="image/*" capture="environment" onChange={addFiles} style={{ display: "none" }} />
          <input ref={fileRef} type="file" accept="image/*" multiple onChange={addFiles} style={{ display: "none" }} />
        </div>

        {images.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginTop: 10 }}>
            {images.map((img, i) => (
              <div key={i} style={{ position: "relative" }}>
                <img src={img} alt={`board ${i + 1}`} className="img-preview" style={{ maxHeight: 120 }} />
                <button
                  className="btn"
                  style={{ position: "absolute", top: 4, right: 4, padding: "2px 6px", fontSize: 11 }}
                  onClick={() => removeImage(i)}
                >
                  ✖
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="row" style={{ marginTop: 16 }}>
          <button className="btn primary" onClick={analyze} disabled={loading || (!symptom.trim() && images.length === 0)}>
            {loading ? "🤖 AI Analyzing..." : "⚡ Analyze with AI"}
          </button>
        </div>
      </div>

      {loading && (
        <div className="card" style={{ marginTop: 14 }}>
          <div className="shimmer" />
          <p className="muted" style={{ marginTop: 10 }}>
            <span className="pulse-dot" />
            AI {images.length} photo{images.length > 1 ? "s" : ""} + symptom analyze कर रहा है...
          </p>
        </div>
      )}

      {err && <div className="answer danger" style={{ marginTop: 14 }}>❌ {err}</div>}

      {result && (
        <div className="card" style={{ marginTop: 14 }}>
          <span className="tag">AI Diagnosis</span>
          <h3>Likely Causes</h3>
          <ul className="muted">{result.likely_causes.map((c) => <li key={c}>{c}</li>)}</ul>
          <h3>Safe Diagnostic Checks</h3>
          <div className="answer">{result.safe_checks.map((s, i) => <div key={s}>{i + 1}. {s}</div>)}</div>
          <p className="small danger" style={{ marginTop: 10 }}>{result.warning}</p>
          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn" onClick={() => navigator.clipboard?.writeText(JSON.stringify(result, null, 2))}>
              📋 Copy Result
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FaultDetectivePage() {
  return <AuthGuard><FaultInner /></AuthGuard>;
}
