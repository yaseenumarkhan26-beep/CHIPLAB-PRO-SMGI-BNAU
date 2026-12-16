"use client";
import { useState } from "react";
import { quizQuestions } from "@/data/quiz";
import AuthGuard from "@/components/AuthGuard";

export default function AssessmentPage() {  const [i, setI] = useState(0);
  const q = quizQuestions[i];
  return (
    <AuthGuard>
      <div>
        <h1>Skill Assessment</h1>
        {q ? (
          <div className="card">
            <h3>{q.question}</h3>
            <div className="row" style={{ marginTop: 10 }}>
              {q.options.map((o) => (
                <button key={o} className="btn" onClick={() => setI(i + 1)}>{o}</button>
              ))}
            </div>
          </div>
        ) : (
          <div className="card"><h2>Done! 🎉</h2></div>
        )}
      </div>
    </AuthGuard>
  );
}


