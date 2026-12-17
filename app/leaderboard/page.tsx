"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";
import { useUser } from "@/lib/auth";

function LeaderboardInner() {
  const { user } = useUser();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("leaderboard")
        .select("*")
        .order("correct_answers", { ascending: false })
        .limit(50);
      setRows(data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div>
      <section className="hero">
        <span className="tag">Community Leaderboard</span>
        <h1>🏆 Top Technicians</h1>
        <p className="muted">IQ Check में सबसे ज़्यादा सही जवाब देने वाले technicians की list।</p>
      </section>

      <div className="card">
        <div className="row" style={{ marginBottom: 10 }}>
          <span className="tag">Rank</span>
          <span className="tag">User</span>
          <span className="tag">Correct</span>
          <span className="tag">Accuracy</span>
        </div>

        {loading && <p className="muted">Loading...</p>}
        {!loading && rows.length === 0 && (
          <p className="muted">अभी कोई data नहीं — पहला quiz attempt करके list में आएँ!</p>
        )}

        {rows.map((r, i) => {
          const isMe = r.user_id === user?.id;
          return (
            <div
              key={r.user_id}
              className="answer"
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
                borderColor: isMe ? "var(--cyan)" : undefined,
              }}
            >
              <span>
                {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`} {r.user_id.slice(0, 8)}
                {isMe && " (You)"}
              </span>
              <span>{r.correct_answers}</span>
              <span>{r.accuracy}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function LeaderboardPage() {
  return <AuthGuard><LeaderboardInner /></AuthGuard>;
}
