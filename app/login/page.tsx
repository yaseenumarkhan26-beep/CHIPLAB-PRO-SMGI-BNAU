"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function googleLogin() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: typeof window !== "undefined" ? `${window.location.origin}/` : undefined,
      },
    });
    if (error) setMsg("Error: " + error.message);
    setLoading(false);
  }

  async function magicLink(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: typeof window !== "undefined" ? `${window.location.origin}/` : undefined,
      },
    });
    if (error) setMsg("Error: " + error.message);
    else setMsg("Magic link भेजा गया है — Inbox check करें।");
    setLoading(false);
  }

  return (
    <section className="hero">
      <span className="tag">Login</span>
      <h1>Sign In</h1>
      <div className="card" style={{ maxWidth: 420 }}>
        <button className="btn primary" onClick={googleLogin} disabled={loading} style={{ width: "100%", marginBottom: 14 }}>
          🔵 Google से Login करें
        </button>
        <div style={{ textAlign: "center", margin: "14px 0", color: "var(--muted)" }}>── या ──</div>
        <form onSubmit={magicLink}>
          <input className="field" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button className="btn" type="submit" disabled={loading} style={{ width: "100%" }}>
            📧 Magic Link भेजें
          </button>
        </form>
        {msg && <p className="muted" style={{ marginTop: 12 }}>{msg}</p>}
      </div>
    </section>
  );
}
