"use client";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { achievements } from "@/data/achievements";
import AuthGuard from "@/components/AuthGuard";
import { useUser } from "@/lib/auth";
import { playSound } from "@/lib/sound";

function AchievementsInner() {
  const { user, loading } = useUser();
  const [stats, setStats] = useState({ chaptersDone: 0, quizAttempts: 0, quizCorrect: 0, jobsDone: 0 });
  const [loadingData, setLoadingData] = useState(true);
  const previousUnlockedRef = useRef<string[] | null>(null);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const [p, q, j] = await Promise.all([
        supabase.from("lesson_progress").select("lesson_id"),
        supabase.from("quiz_attempts").select("is_correct"),
        supabase.from("job_cards").select("id"),
      ]);
      const quizAttempts = q.data?.length ?? 0;
      const quizCorrect = (q.data ?? []).filter((x: any) => x.is_correct).length;
      setStats({
        chaptersDone: p.data?.length ?? 0,
        quizAttempts,
        quizCorrect,
        jobsDone: j.data?.length ?? 0,
      });
      setLoadingData(false);
    }
    load();
  }, [user]);

  useEffect(() => {
    if (loadingData) return;
    const currentUnlocked = achievements
      .filter((a) => a.condition(stats))
      .map((a) => a.id);
    const previous = previousUnlockedRef.current;
    if (previous !== null && currentUnlocked.some((id) => !previous.includes(id))) {
      playSound("complete");
    }
    previousUnlockedRef.current = currentUnlocked;
  }, [stats, loadingData]);

  if (loading) return <p className="muted">Loading...</p>;
  if (!user) return (
    <div>
      <section className="hero"><span className="tag">Achievements</span><h1>🏆 Badges</h1></section>
      <div className="card"><h3>🔒 Login ज़रूरी</h3><p className="muted">Achievements देखने के लिए Login करें।</p></div>
    </div>
  );

  const unlocked = achievements.filter((a) => a.condition(stats));
  const locked = achievements.filter((a) => !a.condition(stats));

  return (
    <div>
      <section className="hero">
        <span className="tag">Achievements</span>
        <h1>🏆 Badges & Progress</h1>
        <p className="muted">Unlocked: {unlocked.length} / {achievements.length}</p>
      </section>

      <div className="grid" style={{ marginBottom: 14 }}>
        <div className="card"><span className="tag">Chapters Done</span><p className="stat">{stats.chaptersDone}</p></div>
        <div className="card"><span className="tag">Quiz Attempts</span><p className="stat">{stats.quizAttempts}</p></div>
        <div className="card"><span className="tag">Correct Answers</span><p className="stat">{stats.quizCorrect}</p></div>
        <div className="card"><span className="tag">Jobs Created</span><p className="stat">{stats.jobsDone}</p></div>
      </div>

      <h2>🏆 Unlocked</h2>
      <div className="grid">
        {unlocked.length === 0 && <p className="muted">अभी कोई badge नहीं मिला — Quiz/Chapters/Jobs से कमाएँ!</p>}
        {unlocked.map((a) => (
          <div key={a.id} className="card" style={{ borderColor: "var(--green)" }}>
            <div style={{ fontSize: 32 }}>{a.icon}</div>
            <span className="tag" style={{ color: "var(--green)" }}>✅ Unlocked</span>
            <h3>{a.title}</h3>
            <p className="muted">{a.desc}</p>
          </div>
        ))}
      </div>

      <h2>🔒 Locked</h2>
      <div className="grid">
        {locked.map((a) => (
          <div key={a.id} className="card" style={{ opacity: 0.6 }}>
            <div style={{ fontSize: 32 }}>{a.icon}</div>
            <span className="tag">Locked</span>
            <h3>{a.title}</h3>
            <p className="muted">{a.desc}</p>
          </div>
        ))}
      </div>

      {loadingData && <p className="muted">Loading data...</p>}
    </div>
  );
}

export default function AchievementsPage() {
  return <AuthGuard><AchievementsInner /></AuthGuard>;
}
