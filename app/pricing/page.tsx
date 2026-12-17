"use client";
import { useEffect, useState } from "react";
import { getUserPlan } from "@/lib/plan";
import AuthGuard from "@/components/AuthGuard";

function PricingInner() {
  const [plan, setPlan] = useState<any>(null);

  useEffect(() => {
    getUserPlan().then(setPlan);
  }, []);

  return (
    <div>
      <section className="hero">
        <span className="tag">Pricing · Premium</span>
        <h1>Upgrade to Pro</h1>
        <p className="muted">Unlimited AI diagnosis + Priority support + Pro badge</p>
      </section>

      <div className="grid" style={{ marginBottom: 14 }}>
        <div className="card">
          <span className="tag">Free</span>
          <h2>₹0 / month</h2>
          <ul className="muted">
            <li>✅ 5 AI diagnosis / day</li>
            <li>✅ 20 chapters syllabus</li>
            <li>✅ 50 Q IQ Check</li>
            <li>✅ UART AI Analyzer</li>
            <li>✅ Multimeter Simulator</li>
            <li>✅ Community Leaderboard</li>
          </ul>
          {plan?.plan === "free" && (
            <p className="tag" style={{ color: "var(--green)" }}>✓ Current Plan</p>
          )}
        </div>

        <div className="card" style={{ borderColor: "var(--cyan)" }}>
          <span className="tag" style={{ color: "var(--pink)" }}>PRO ⭐</span>
          <h2>₹99 / month</h2>
          <ul className="muted">
            <li>🚀 Unlimited AI diagnosis</li>
            <li>📷 Photo Vision AI</li>
            <li>🎓 Pro Course (Android + iPhone)</li>
            <li>📊 Unlimited Quiz attempts</li>
            <li>💬 Priority WhatsApp group</li>
            <li>🏆 Pro badge</li>
          </ul>
          <button
            className="btn primary"
            onClick={() => alert("Payment (Razorpay) integration जल्द आ रहा है। अभी WhatsApp group से contact करें।")}
          >
            Upgrade Now
          </button>
        </div>
      </div>

      <div className="card">
        <h3>💡 Payment Integration</h3>
        <p className="muted">
          Razorpay/Stripe payment जल्द connect होगा — तब तक WhatsApp group से contact करें।
        </p>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return <AuthGuard><PricingInner /></AuthGuard>;
}
