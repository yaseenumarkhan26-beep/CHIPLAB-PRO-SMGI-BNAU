"use client";
import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";

export default function FaultPage() {
  const [s, setS] = useState("");
  const [r, setR] = useState<any>(null);
  async function go() {
    const res = await fetch("/api/diagnose", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptom: s }),
    });
    setR(await res.json());
  }
  return (
    <AuthGuard>
      <div>
        <h1>AI Fault Detective</h1>
        <div className="card">
          <textarea className="field" rows={3} value={s} onChange={(e) => setS(e.target.value)} placeholder="समस्या लिखें..." />
          <button className="btn primary" onClick={go}>Analyze</button>
          {r && <div className="answer" style={{ marginTop: 10 }}>{JSON.stringify(r)}</div>}
        </div>
      </div>
    </AuthGuard>
  );
}

