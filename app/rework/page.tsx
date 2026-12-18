"use client";
import { useState } from "react";
import { reworkProfiles } from "@/data/reworkTemps";
import AuthGuard from "@/components/AuthGuard";

const riskColor: Record<string, string> = {
  Low: "var(--green)",
  Medium: "var(--cyan)",
  High: "var(--pink)",
  Expert: "#ff8c00",
};

function ReworkInner() {
  const [sel, setSel] = useState<string>("cpu");
  const profile = reworkProfiles.find((p) => p.id === sel)!;

  return (
    <div>
      <section className="hero">
        <span className="tag">Pillar 2 · SMD Rework Guide</span>
        <h1>🌡️ SMD Rework Temperature Guide</h1>
        <p className="muted">
          Hot Air + Preheater settings for CPU, eMMC/UFS, PMIC, small ICs, connectors — हर component का profile।
        </p>
        <p className="small danger">
          ⚠️ यह reference guide है — अपने station की calibration और boards की practice से ही final settings decide करें। Practice board पर पहले try करें।
        </p>
      </section>

      {/* Quick reference table */}
      <div className="card" style={{ marginBottom: 14 }}>
        <h3>⚡ Quick Reference Table</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--line)", color: "var(--cyan)" }}>
                <th style={{ textAlign: "left", padding: 8 }}>Component</th>
                <th style={{ padding: 8 }}>Hot Air</th>
                <th style={{ padding: 8 }}>Preheater</th>
                <th style={{ padding: 8 }}>Airflow</th>
                <th style={{ padding: 8 }}>Risk</th>
              </tr>
            </thead>
            <tbody>
              {reworkProfiles.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => setSel(p.id)}
                  style={{
                    borderBottom: "1px solid var(--line)",
                    cursor: "pointer",
                    background: sel === p.id ? "rgba(39,216,232,.08)" : "transparent",
                  }}
                >
                  <td style={{ padding: 8 }}>
                    {p.icon} {p.component}
                  </td>
                  <td style={{ padding: 8, textAlign: "center", color: "var(--cyan)" }}>{p.hotAirTemp}</td>
                  <td style={{ padding: 8, textAlign: "center", color: "var(--green)" }}>{p.preheaterTemp}</td>
                  <td style={{ padding: 8, textAlign: "center" }}>{p.airflow}</td>
                  <td style={{ padding: 8, textAlign: "center", color: riskColor[p.risk], fontWeight: 700 }}>
                    {p.risk}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Component selector */}
      <div className="card" style={{ marginBottom: 14 }}>
        <h3>🔍 Component चुनें (Detailed Profile)</h3>
        <div className="row">
          {reworkProfiles.map((p) => (
            <button
              key={p.id}
              className={sel === p.id ? "btn primary" : "btn"}
              onClick={() => setSel(p.id)}
            >
              {p.icon} {p.component.split(" (")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed profile */}
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="row" style={{ justifyContent: "space-between", marginBottom: 10 }}>
          <span className="tag">{profile.icon} {profile.component}</span>
          <span className="tag" style={{ color: riskColor[profile.risk] }}>
            Risk: {profile.risk}
          </span>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", marginBottom: 14 }}>
          <div className="card" style={{ padding: 12, background: "#07111f" }}>
            <span className="tag">Hot Air</span>
            <p style={{ color: "var(--cyan)", fontWeight: 800, fontSize: 18, margin: "6px 0 0" }}>
              {profile.hotAirTemp}
            </p>
          </div>
          <div className="card" style={{ padding: 12, background: "#07111f" }}>
            <span className="tag">Preheater</span>
            <p style={{ color: "var(--green)", fontWeight: 800, fontSize: 18, margin: "6px 0 0" }}>
              {profile.preheaterTemp}
            </p>
          </div>
          <div className="card" style={{ padding: 12, background: "#07111f" }}>
            <span className="tag">Airflow</span>
            <p style={{ color: "var(--pink)", fontWeight: 800, fontSize: 18, margin: "6px 0 0" }}>
              {profile.airflow}
            </p>
          </div>
          <div className="card" style={{ padding: 12, background: "#07111f" }}>
            <span className="tag">Time</span>
            <p style={{ color: "var(--cyan)", fontWeight: 800, fontSize: 15, margin: "6px 0 0" }}>
              {profile.time}
            </p>
          </div>
        </div>

        <p className="muted"><strong>Size:</strong> {profile.size}</p>
        <p className="muted"><strong>Flux:</strong> {profile.flux}</p>
        <p className="muted"><strong>Bottom Heat:</strong> {profile.bottomHeat}</p>

        <h3 style={{ marginTop: 14 }}>📋 Step-by-Step Notes</h3>
        <div className="answer">
          {profile.notes.map((n, i) => (
            <div key={i} style={{ marginBottom: 6 }}>
              {i + 1}. {n}
            </div>
          ))}
        </div>
      </div>

      {/* General process flow */}
      <div className="card" style={{ marginBottom: 14 }}>
        <h3>🔄 Universal Rework Process (IC Remove / Reball)</h3>
        <div className="answer">
          <div><strong>1. Prep:</strong> Board clean (IPA), Kapton tape से neighbours protect करें, ESD strap लगाएँ।</div>
          <div><strong>2. Preheat:</strong> Preheater पर board रखें (target temp 150–180°C)। 60s soak।</div>
          <div><strong>3. Flux:</strong> IC के edges पर gel flux लगाएँ (capillary action से अंदर जाएगा)।</div>
          <div><strong>4. Hot Air:</strong> Nozzle IC के ऊपर 2–3cm, circular motion। 2–3 sec पर पूरा IC cover।</div>
          <div><strong>5. Remove:</strong> Solder melt होने पर tweezers से हल्का lift करें — force न लगाएँ।</div>
          <div><strong>6. Clean pads:</strong> Solder wick + flux से pads clean करें (350°C, low airflow)।</div>
          <div><strong>7. Reball:</strong> Stencil + 0.25–0.3mm balls + flux → reflow (300°C, low airflow)।</div>
          <div><strong>8. Place IC:</strong> Alignment marks से IC place करें — गर्म करके settle करें।</div>
          <div><strong>9. Verify:</strong> Continuity (no short) + rail voltage check + boot test।</div>
        </div>
      </div>

      {/* Safety */}
      <div className="card" style={{ borderColor: "var(--pink)" }}>
        <h3>⚠️ Safety Rules</h3>
        <ul className="muted">
          <li>Kabhi bhi board को बिना preheater के CPU rework न करें — board warp/crack हो जाएगा।</li>
          <li>Kapton tape से plastic connectors और nearby ICs को बचाएँ।</li>
          <li>Nozzle को IC से चिपकाएँ नहीं — distance 2–3cm रखें।</li>
          <li>Flux ज़रूर use करें — dry heat से pad उखड़ सकते हैं।</li>
          <li>Practice board पर पहले settings test करें — हर station की calibration अलग होती है।</li>
          <li>Smoke exhaust fan ज़रूरी — flux fumes toxic होते हैं।</li>
          <li>Temperature verify करने के लिए thermocouple tester use करें (hot air station का display ≈ actual नहीं होता)।</li>
        </ul>
      </div>
    </div>
  );
}

export default function ReworkPage() {
  return <AuthGuard><ReworkInner /></AuthGuard>;
}
