"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";
import { useUser } from "@/lib/auth";

function CommunityInner() {
  const { user } = useUser();
  const [cases, setCases] = useState<any[]>([]);
  const [device, setDevice] = useState("");
  const [symptom, setSymptom] = useState("");
  const [fault, setFault] = useState("");
  const [solution, setSolution] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    const { data } = await supabase.from("community_cases").select("*").order("created_at", { ascending: false }).limit(50);
    setCases(data ?? []);
  }
  useEffect(() => { load(); }, []);

  async function submitCase() {
    if (!user || !device || !symptom) return;
    const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "Technician";
    const { error } = await supabase.from("community_cases").insert({ user_id: user.id, author_name: name, device, symptom, fault, solution });
    if (error) setMsg("Error: " + error.message);
    else { setDevice(""); setSymptom(""); setFault(""); setSolution(""); setMsg("Case shared ✅"); load(); }
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Community</span>
        <h1>🗣️ Technician Community</h1>
      </section>

      {user && (
        <div className="card" style={{ marginBottom: 14 }}>
          <h3>➕ नया Case Share करें</h3>
          <div className="row">
            <input className="field" placeholder="Device" value={device} onChange={(e) => setDevice(e.target.value)} />
            <input className="field" placeholder="Symptom" value={symptom} onChange={(e) => setSymptom(e.target.value)} />
            <input className="field" placeholder="Fault" value={fault} onChange={(e) => setFault(e.target.value)} />
            <input className="field" placeholder="Solution" value={solution} onChange={(e) => setSolution(e.target.value)} />
            <button className="btn primary" onClick={submitCase}>Share</button>
          </div>
          {msg && <p className="small">{msg}</p>}
        </div>
      )}

      <div className="grid">
        {cases.map((c) => (
          <div className="card" key={c.id}>
            <span className="tag">{c.device}</span>
            <h3>{c.symptom}</h3>
            {c.fault && <p className="small">Fault: {c.fault}</p>}
            {c.solution && <p className="muted">Solution: {c.solution}</p>}
            <p className="small">👤 {c.author_name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CommunityPage() {
  return <AuthGuard><CommunityInner /></AuthGuard>;
}
