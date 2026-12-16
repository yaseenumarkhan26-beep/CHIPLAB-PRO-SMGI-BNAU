"use client";
import AuthGuard from "@/components/AuthGuard";

export default function TeacherPage() {
  return (
    <AuthGuard>
      <div>
        <h1>AI Personal Teacher</h1>
        <div className="card">
          <h3>Next Lesson: Resistor</h3>
          <p className="muted">गलत जवाबों के हिसाब से lesson बदलेगा।</p>
        </div>
      </div>
    </AuthGuard>
  );
}


