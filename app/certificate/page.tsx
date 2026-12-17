"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AuthGuard from "@/components/AuthGuard";
import { useUser } from "@/lib/auth";

function CertificateInner() {
  const { user, loading } = useUser();
  const [chaptersDone, setChaptersDone] = useState(0);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const [p, q] = await Promise.all([
        supabase.from("lesson_progress").select("lesson_id"),
        supabase.from("quiz_attempts").select("is_correct"),
      ]);
      setChaptersDone(p.data?.length ?? 0);
      setQuizCorrect((q.data ?? []).filter((x: any) => x.is_correct).length);
      setFetching(false);
    }
    load();
  }, [user]);

  if (loading) return <p className="muted">Loading...</p>;
  if (!user) {
    return (
      <div>
        <section className="hero"><span className="tag">Certificate</span><h1>📜 Certificate</h1></section>
        <div className="card">
          <h3>🔒 Login ज़रूरी है</h3>
          <p className="muted">Certificate देखने के लिए Google से Login करें।</p>
        </div>
      </div>
    );
  }

  const eligible = chaptersDone >= 20 || quizCorrect >= 40;
  const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "Technician";
  const certId = "CLP-" + user.id.slice(0, 8).toUpperCase();
  const date = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 1 · Certification</span>
        <h1>📜 ChipLab Certificate</h1>
        <p className="muted">20 Chapters या 40 सही Quiz Answers पूरे होने पर Certificate Unlock होगा।</p>
      </section>

      <div className="grid" style={{ marginBottom: 14 }}>
        <div className="card">
          <span className="tag">Chapters Completed</span>
          <p className="stat">{chaptersDone} / 20</p>
        </div>
        <div className="card">
          <span className="tag">Correct Quiz Answers</span>
          <p className="stat">{quizCorrect} / 40</p>
        </div>
      </div>

      {!eligible ? (
        <div className="card">
          <h3>🔒 अभी Locked है</h3>
          <p className="muted">
            Certificate unlock करने के लिए Teacher से 20 chapters complete करें या Assessment में 40 सही जवाब दें।
          </p>
        </div>
      ) : (
        <>
          <div
            className="card"
            id="certificate-box"
            style={{
              border: "3px solid var(--cyan)",
              textAlign: "center",
              padding: 28,
              background: "linear-gradient(145deg, #0b1c30, #06111f)",
            }}
          >
            <span className="tag">ChipLab Pro · Verified</span>
            <h1 style={{ fontSize: 28, margin: "10px 0" }}>Certificate of Completion</h1>
            <p className="muted">This certifies that</p>
            <h2 style={{ color: "var(--cyan)", fontSize: 32, margin: "8px 0" }}>{name}</h2>
            <p className="muted">
              has successfully completed the <strong>Mobile Hardware Repair Technician Syllabus</strong> at ChipLab Pro.
            </p>
            <div className="row" style={{ justifyContent: "space-between", marginTop: 24 }}>
              <span className="small">📅 {date}</span>
              <span className="small">🆔 {certId}</span>
            </div>
          </div>

          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn primary" onClick={() => window.print()}>
              🖨️ Print / Save PDF
            </button>
          </div>
        </>
      )}

      {fetching && <p className="muted">Progress check हो रहा है...</p>}
    </div>
  );
}

export default function CertificatePage() {
  return <AuthGuard><CertificateInner /></AuthGuard>;
}
