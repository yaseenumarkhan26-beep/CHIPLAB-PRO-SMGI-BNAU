"use client";
import { useState } from "react";
import { signInWithEmail } from "@/lib/auth";
export default function LoginPage() {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("भेजा जा रहा है...");
    const { error } = await signInWithEmail(email);
    if (error) setMsg("Error: " + error.message);
    else setMsg("Magic link आपके email पर भेजा गया है। Inbox check करें।");
  }
  return (<section className="hero"><span className="tag">Login</span><h1>Email Magic Link</h1>
    <form className="card" onSubmit={submit} style={{ maxWidth: 420 }}>
      <input className="field" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button className="btn primary" type="submit">Send Magic Link</button>
      {msg && <p className="muted" style={{ marginTop: 12 }}>{msg}</p>}
    </form></section>);
}
