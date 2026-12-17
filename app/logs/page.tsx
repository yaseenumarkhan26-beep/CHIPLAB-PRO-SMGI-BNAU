"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";
import { useUser } from "@/lib/auth";

function LogsInner() {
  const { user, loading } = useUser();
  const [logs, setLogs] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("diagnosis_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50)
      .then(({ data }) => {
        setLogs(data ?? []);
        setLoadingData(false);
      });
  }, [user]);

  const filtered = logs.filter((l) =>
    (l.symptom || "").toLowerCase().includes(search.toLowerCase()) ||
    (l.ai_response || "").toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="muted">Loading...</p>;
  if (!user) {
    return (
      <div>
        <section className="hero"><span className="tag">Diagnosis Logs</span><h1>📜 Repair History</h1></section>
        <div className="card"><h3>🔒 Login ज़रूरी</h3><p className="muted">Logs देखने के लिए Google Login करें।</p></div>
      </div>
    );
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Diagnosis Logs · History</span>
        <h1>📜 Repair History</h1>
        <p className="muted">आपके सभी AI diagnosis और repair actions की searchable history।</p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <input
          className="field"
          placeholder="🔍 Search symptom / diagnosis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loadingData && <p className="muted">Loading logs...</p>}
      {!loadingData && filtered.length === 0 && (
        <div className="card"><p className="muted">अभी कोई log नहीं — Fault AI से diagnosis करें!</p></div>
      )}

      <div className="grid">
        {filtered.map((l) => {
          let parsed: any = null;
          try { parsed = JSON.parse(l.ai_response || "{}"); } catch {}
          return (
            <div key={l.id} className="card">
              <span className="tag">{new Date(l.created_at).toLocaleString("en-IN")}</span>
              <h3>💬 {l.symptom}</h3>
              {parsed?.likely_causes && (
                <>
                  <p className="small"><strong>Causes:</strong></p>
                  <ul className="muted small">
                    {parsed.likely_causes.slice(0, 3).map((c: string, i: number) => <li key={i}>{c}</li>)}
                  </ul>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function LogsPage() {
  return <AuthGuard><LogsInner /></AuthGuard>;
}
