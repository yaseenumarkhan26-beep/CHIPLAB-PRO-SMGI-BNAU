"use client";
import { playSound } from "@/lib/sound";
import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";

type LocalResult = {
  stage: string;
  severity: string;
  causes: string[];
  testPoints: string[];
  checks: string[];
  fix: string[];
};

type AIResult = {
  stage?: string;
  severity?: string;
  ai_summary?: string;
  causes?: string[];
  test_points?: string[];
  checks?: string[];
  fix?: string[];
};

const samples: { name: string; log: string }[] = [
  {
    name: "No Power (No Output)",
    log: "UART initialized at 1152000\nWaiting for target power on...\n[No boot log received]\nTX line idle high",
  },
  {
    name: "DDR / RAM Init Fail",
    log: "PBL Start...\nPMIC PON OK\nLPDDR4 init start\nDDR training failed at freq 1555MHz\nError: DRAM init timeout -10\nSystem halt",
  },
  {
    name: "PMIC / SPMI Fault",
    log: "PBL Start...\nSPMI bus init...\nPMIC0 not responding on SPMI\nVPH_PWR rail drop detected\nWatchdog reset\nBoot failed",
  },
  {
    name: "eMMC / UFS Timeout",
    log: "XBL Loaded\nUFS init start\nufshcd: link startup failed\neMMC/UFS timeout error\nNo boot device found\nFallback to EDL 9008",
  },
  {
    name: "CPU / PBL Clock Fail",
    log: "BootROM start\nWaiting for 19.2MHz XO clock\nXO not stable / PLL lock failed\nPBL hang at clock init\nUART silent after 1 line",
  },
];

function analyzeLocal(log: string): LocalResult {
  const l = log.toLowerCase();
  if (!l.trim() || l.includes("no boot log") || l.includes("no output") || l.includes("uart silent")) {
    return {
      stage: "Power / CPU Start (No UART Output)",
      severity: "Critical",
      causes: ["VBAT / VPH_PWR rail missing", "PMIC not starting", "19.2MHz / 32K clock missing", "CPU dead या TX test point open"],
      testPoints: ["VBUS 5V", "VBAT 3.8V", "VPH_PWR 3.8V", "PMIC rails", "UART TX TP", "GND"],
      checks: ["Black probe GND पर रखकर voltage check करें", "Power off में rails short check करें", "Clock crystal check करें"],
      fix: ["Missing rail trace करें", "TX continuity check करें", "Crystal / load caps replace करें"],
    };
  }
  if (l.includes("ddr") || l.includes("dram") || l.includes("lpddr") || l.includes("training")) {
    return {
      stage: "Memory / DDR Initialization",
      severity: "High",
      causes: ["RAM IC faulty या cold solder", "VDDQ / VDD2 rails missing", "CPU-RAM line open/short", "Corrupted XBL/DDR firmware"],
      testPoints: ["VDD2 / VDDQ memory rails", "RAM capacitors", "PMIC memory Buck", "GND"],
      checks: ["Memory rail voltage check करें", "Power off में short check करें", "CPU-RAM area heat history देखें"],
      fix: ["RAM reball/replace करें", "Memory Buck components check करें", "Firmware/XBL re-flash करें"],
    };
  }
  if (l.includes("pmic") || l.includes("spmi") || l.includes("pon")) {
    return {
      stage: "PMIC / Power Sequencing",
      severity: "High",
      causes: ["PMIC IC faulty या cold solder", "SPMI lines open/short", "VPH_PWR short/missing", "PMIC input capacitor short"],
      testPoints: ["VBAT", "VPH_PWR", "SPMI SDA/SCL", "PMIC PON pin", "GND"],
      checks: ["VPH_PWR पर 3.8V present है या नहीं", "SPMI lines continuity check करें", "PMIC के आसपास caps short test करें"],
      fix: ["PMIC reball/replace करें", "SPMI line repair करें", "Short capacitor replace करें"],
    };
  }
  if (l.includes("ufs") || l.includes("emmc") || l.includes("storage") || l.includes("9008")) {
    return {
      stage: "Storage (eMMC / UFS) Init",
      severity: "High",
      causes: ["UFS/eMMC IC faulty या corrupted firmware", "Storage VCC/VCCQ rail missing", "Clock/Reset/Data lines issue", "ISP connection fault"],
      testPoints: ["VCC / VCCQ storage rails", "UFS REF_CLK", "RESET line", "GND"],
      checks: ["Storage rails 2.8V/1.8V/1.2V check करें", "Power off में data lines short check करें", "ISP/EDL detection test करें"],
      fix: ["Storage IC reball/replace करें", "UFS/eMMC firmware ISP से flash करें", "Missing VCCQ rail repair करें"],
    };
  }
  if (l.includes("clock") || l.includes("xo") || l.includes("pll") || l.includes("pbl")) {
    return {
      stage: "CPU / PBL Clock & Reset",
      severity: "Critical",
      causes: ["19.2MHz/38.4MHz crystal faulty", "CPU cold solder या faulty", "Reset line stuck low", "PMIC core rail missing"],
      testPoints: ["XO crystal pins", "PMIC core 0.8V/1.2V", "RESET_IN TP", "GND"],
      checks: ["Crystal load caps check करें", "Core rail voltage check करें", "CPU reflow history देखें"],
      fix: ["Crystal replace करें", "CPU reball/replace करें", "PMIC core Buck check करें"],
    };
  }
  return {
    stage: "General Boot Fault (Mixed Log)",
    severity: "Medium",
    causes: ["Multiple rails / firmware issue", "Cold solder या liquid damage", "Bootloader corruption"],
    testPoints: ["VBAT", "VPH_PWR", "Main Buck rails", "UART TX", "GND"],
    checks: ["सभी main rails voltage measure करें", "Power off shorts check करें", "Board clean & inspect करें"],
    fix: ["Primary missing rail ठीक करें", "EDL/ISP firmware flash करें", "Suspect IC reball करें"],
  };
}

function AnalyzerInner() {
  const [log, setLog] = useState("");
  const [localRes, setLocalRes] = useState<LocalResult | null>(null);
  const [aiRes, setAiRes] = useState<AIResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiErr, setAiErr] = useState("");

  function runLocal() {
    setLocalRes(analyzeLocal(log));
    setAiRes(null);
    setAiErr("");
  }

  async function runAI() {
    if (!log.trim()) return;
    setAiLoading(true);
    setAiErr("");
    setAiRes(null);
    setLocalRes(analyzeLocal(log));

    try {
      const res = await fetch("/api/uart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ log }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "AI analysis failed");
      }
      const data = await res.json();
      setAiRes(data); playSound("complete");
    } catch (e: any) {
      setAiErr(e.message ?? "AI call failed"); playSound("error");
    } finally {
      setAiLoading(false);
    }
  }

  function joinGroup() {
    window.open("https://chat.whatsapp.com/I3QNErr16eOCcZSN5VKiPx", "_blank");
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Free UART AI Analyzer · Gemini Powered</span>
        <h1>Boot Log Fault Detector</h1>
        <p className="muted">
          UART / Boot log paste करें — Local rules + Gemini AI दोनों से deep diagnosis पाएँ।
        </p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>Sample Boot Logs (Practice)</h3>
        <div className="row">
          {samples.map((s) => (
            <button
              key={s.name}
              className="btn"
              onClick={() => {
                setLog(s.log);
                setLocalRes(analyzeLocal(s.log));
                setAiRes(null);
                setAiErr("");
              }}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>अपना UART / Boot Log Paste करें</h3>
        <textarea
          className="field"
          rows={6}
          placeholder="यहाँ boot log paste करें... या ऊपर से sample चुनें"
          value={log}
          onChange={(e) => setLog(e.target.value)}
        />
        <div className="row">
          <button className="btn" onClick={runLocal}>
            ⚡ Quick Local Analysis
          </button>
          <button
            className="btn primary"
            onClick={runAI}
            disabled={aiLoading || !log.trim()}
          >
            {aiLoading ? "🤖 Gemini Analyzing..." : "🤖 Deep AI Analysis (Gemini)"}
          </button>
          <button
            className="btn"
            onClick={() => {
              setLog("");
              setLocalRes(null);
              setAiRes(null);
              setAiErr("");
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {aiLoading && (
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="shimmer" />
          <p className="muted" style={{ marginTop: 10 }}>
            <span className="pulse-dot" />
            Gemini AI boot log analyze कर रहा है...
          </p>
        </div>
      )}

      {aiErr && (
        <div className="answer danger" style={{ marginBottom: 14 }}>
          ❌ AI: {aiErr}
        </div>
      )}

      {aiRes && (
        <div
          className="card"
          style={{ marginBottom: 14, borderColor: "var(--cyan)" }}
        >
          <span className="tag" style={{ color: "var(--pink)" }}>
            🤖 Gemini AI Diagnosis
          </span>
          <h2>{aiRes.stage}</h2>
          <p className="small">
            Severity: <strong>{aiRes.severity}</strong>
          </p>
          {aiRes.ai_summary && (
            <div
              className="answer"
              style={{ marginTop: 10, marginBottom: 10 }}
            >
              {aiRes.ai_summary}
            </div>
          )}

          {aiRes.causes && aiRes.causes.length > 0 && (
            <>
              <h3>AI Likely Causes</h3>
              <ul className="muted">
                {aiRes.causes.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </>
          )}

          {aiRes.test_points && aiRes.test_points.length > 0 && (
            <>
              <h3>AI Test Points</h3>
              <div className="row">
                {aiRes.test_points.map((t, i) => (
                  <span key={i} className="btn">
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}

          {aiRes.checks && aiRes.checks.length > 0 && (
            <>
              <h3>AI Safe Checks</h3>
              <div className="answer">
                {aiRes.checks.map((c, i) => (
                  <div key={i}>
                    {i + 1}. {c}
                  </div>
                ))}
              </div>
            </>
          )}

          {aiRes.fix && aiRes.fix.length > 0 && (
            <>
              <h3>AI Repair Steps</h3>
              <ol className="muted">
                {aiRes.fix.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ol>
            </>
          )}
        </div>
      )}

      {localRes && (
        <div className="card" style={{ marginBottom: 14 }}>
          <span className="tag">⚡ Local Rules Diagnosis</span>
          <h2>{localRes.stage}</h2>
          <p className="small">
            Severity: <strong>{localRes.severity}</strong>
          </p>

          <h3>Likely Causes</h3>
          <ul className="muted">
            {localRes.causes.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>

          <h3>Test Points</h3>
          <div className="row">
            {localRes.testPoints.map((t, i) => (
              <span key={i} className="btn">
                {t}
              </span>
            ))}
          </div>

          <h3>Safe Diagnostic Checks</h3>
          <div className="answer">
            {localRes.checks.map((c, i) => (
              <div key={i}>
                {i + 1}. {c}
              </div>
            ))}
          </div>

          <h3>Repair Action</h3>
          <ol className="muted">
            {localRes.fix.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="card" style={{ marginBottom: 14 }}>
        <span className="tag">DIY UART Wiring (Zero Cost)</span>
        <h3>Connection Guide</h3>
        <p className="muted">
          1. Adapter का <strong>RX</strong> → मदरबोर्ड का{" "}
          <strong>UART TX Test Point</strong>
        </p>
        <p className="muted">
          2. Adapter का <strong>GND</strong> → मदरबोर्ड का <strong>GND</strong>
        </p>
        <p className="muted">
          3. <strong>VCC / Power wire कभी न लगाएँ</strong> ⚠️
        </p>
        <p className="muted">
          4. Baud Rate: <strong>1152000</strong> (या 115200) → बोर्ड ON करके log
          capture करें।
        </p>
        <div className="answer danger" style={{ marginTop: 10 }}>
          ⚠️ Safety: हमेशा GND पहले जोड़ें, Power wire न लगाएँ, short-circuit से
          बचें।
        </div>
      </div>

      <div className="card">
        <h3>Repair Community</h3>
        <p className="muted">
          ChipLab Pro WhatsApp Group से जुड़कर doubts पूछें और logs share करें।
        </p>
        <button className="btn primary" onClick={joinGroup}>
          👥 WhatsApp Group Join करें
        </button>
      </div>
    </div>
  );
}

export default function UartAnalyzerPage() {
  return (
    <AuthGuard>
      <AnalyzerInner />
    </AuthGuard>
  );
}
