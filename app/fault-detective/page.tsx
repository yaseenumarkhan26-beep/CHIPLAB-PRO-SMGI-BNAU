"use client";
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
  const [image, setImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const camRef = useRef<HTMLInputElement>(null);

  function pickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function analyze() {
    if (!symptom.trim() && !image) return;
    setLoading(true);
    setErr("");
    setResult(null);

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptom, image }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setResult(data);

      try {
        await supabase.from("diagnosis_logs").insert({
          symptom: symptom || "(image only)",
          ai_response: JSON.stringify(data),
        });
      } catch {}
    } catch (e: any) {
      setErr(e.message ?? "AI service unavailable");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">AI Fault Detective · Vision AI</span>
        <h1>Photo + Problem → AI Diagnosis</h1>
        <p className="muted">
          Board की फोटो लगाएँ, या समस्या लिखें — AI संभावित कारण और सुरक्षित checks बताएगा।
        </p>
        <p className="small danger">
          ⚠️ कभी भी live voltage inject न करें — केवल multimeter/continuity checks।
        </p>
      </section>

      <div className="slider-row">
        {["No Power", "Dead Boot", "Charging Issue", "Display Issue", "Network Issue", "Heating"].map((s) => (
          <button key={s} className="btn slider-card" onClick={() => setSymptom(s)}>
            {s}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>1. समस्या लिखें</h3>
        <textarea
          className="field"
          rows={3}
          placeholder="जैसे: Phone charging नहीं हो रही, VBUS पर 5V है..."
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
        />

        <h3 style={{ marginTop: 14 }}>2. Photo जोड़ें (Optional)</h3>
        <div className="upload-zone">
          <p className="muted" style={{ margin: "0 0 10px" }}>
            📷 Board की फोटो खींचें या गैलरी से चुनें
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <button className="btn" onClick={() => camRef.current?.click()}>
              📷 Camera
            </button>
            <button className="btn" onClick={() => fileRef.current?.click()}>
              🖼️ Gallery
            </button>
            {image && (
              <button className="btn" onClick={() => { setImage(null); setImageName(""); }}>
                ❌ Remove
              </button>
            )}
          </div>
          <input ref={camRef} type="file" accept="image/*" capture="environment" onChange={pickFile} style={{ display: "none" }} />
          <input ref={fileRef} type="file" accept="image/*" onChange={pickFile} style={{ display: "none" }} />
        </div>

        {image && (
          <>
            <img src={image} alt="board" className="img-preview" />
            <p className="small">📎 {imageName}</p>
          </>
        )}

        <div className="row" style={{ marginTop: 16 }}>
          <button className="btn primary" onClick={analyze} disabled={loading || (!symptom.trim() && !image)}>
            {loading ? "🤖 AI Analyzing..." : "⚡ Analyze with AI"}
          </button>
          {(symptom || image) && (
            <button className="btn" onClick={() => { setSymptom(""); setImage(null); setImageName(""); setResult(null); }}>
              Clear
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className="card" style={{ marginTop: 14 }}>
          <div className="shimmer" />
          <p className="muted" style={{ marginTop: 10 }}>
            <span className="pulse-dot" />
            AI board photo और symptom analyze कर रहा है...
          </p>
        </div>
      )}

      {err && (
        <div className="answer danger" style={{ marginTop: 14 }}>
          ❌ {err}
        </div>
      )}

      {result && (
        <div className="card" style={{ marginTop: 14 }}>
          <span className="tag">AI Diagnosis</span>
          <h3>Likely Causes</h3>
          <ul className="muted">
            {result.likely_causes.map((c) => <li key={c}>{c}</li>)}
          </ul>

          <h3>Safe Diagnostic Checks</h3>
          <div className="answer">
            {result.safe_checks.map((s, i) => <div key={s}>{i + 1}. {s}</div>)}
          </div>

          <p className="small danger" style={{ marginTop: 10 }}>{result.warning}</p>

          <div className="row" style={{ marginTop: 14 }}>
            <button
              className="btn"
              onClick={() => navigator.clipboard?.writeText(JSON.stringify(result, null, 2))}
            >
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
