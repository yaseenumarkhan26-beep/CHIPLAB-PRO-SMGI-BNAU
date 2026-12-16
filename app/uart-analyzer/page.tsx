"use client";
import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";

type Result = {
  stage: string;
  severity: string;
  causes: string[];
  testPoints: string[];
  checks: string[];
  fix: string[];
};

const samples: { name: string; log: string }[] = [
  { name: "No Power (No Output)", log: "UART initialized at 1152000\nWaiting for target power on...\n[No boot log received]\nTX line idle high" },
  { name: "DDR / RAM Init Fail", log: "PBL Start...\nPMIC PON OK\nLPDDR4 init start\nDDR training failed at freq 1555MHz\nError: DRAM init timeout -10\nSystem halt" },
  { name: "PMIC / SPMI Fault", log: "PBL Start...\nSPMI bus init...\nPMIC0 not responding on SPMI\nVPH_PWR rail drop detected\nWatchdog reset\nBoot failed" },
  { name: "eMMC / UFS Timeout", log: "XBL Loaded\nUFS init start\nufshcd: link startup failed\neMMC/UFS timeout error\nNo boot device found\nFallback to EDL 9008" },
  { name: "CPU / PBL Clock Fail", log: "BootROM start\nWaiting for 19.2MHz XO clock\nXO not stable / PLL lock failed\nPBL hang at clock init\nUART silent after 1 line" }
];

function analyzeLog(log: string): Result {
  const l = log.toLowerCase();
  if (!l.trim() || l.includes("no boot log") || l.includes("no output") || l.includes("uart silent")) {
    return {
      stage: "Power / CPU Start (No UART Output)",
      severity: "Critical",
      causes: ["VBAT / VPH_PWR rail missing", "PMIC not starting", "19.2MHz / 32K clock missing", "CPU dead या TX test point open", "Baud rate mismatch"],
      testPoints: ["VBUS 5V", "VBAT 3.8V", "VPH_PWR 3.8V", "PMIC Buck rails (1.8V/3.3V)", "UART TX TP", "GND"],
      checks: ["Black probe GND पर रखकर voltage check करें", "Power off में VPH_PWR और core rails short-to-ground check करें", "Crystal clock aur PMIC enable pin check करें"],
      fix: ["Missing rail trace करके PMIC / Buck check करें", "TX test point continuity check करें", "Clock crystal / load caps replace करें"]
    };
  }
  if (l.includes("ddr") || l.includes("dram") || l.includes("lpddr") || l.includes("training")) {
    return {
      stage: "Memory / DDR Initialization",
      severity: "High",
      causes: ["RAM IC faulty या cold solder (reball needed)", "VDDQ / VDD2 memory rails missing", "CPU-RAM data line open/short", "Corrupted XBL / DDR firmware"],
      testPoints: ["VDD2 / VDDQ memory rails", "RAM capacitors", "PMIC memory Buck rail", "GND"],
      checks: ["Memory rail voltage check करें (nominal 1.1V–1.8V)", "Power off में memory rail short check करें", "CPU-RAM area heat/reflow history देखें"],
      fix: ["RAM reball या replace करें", "Memory Buck rail components check करें", "Firmware/XBL re-flash करें (EDL/ISP)"]
    };
  }
  if (l.includes("pmic") || l.includes("spmi") || l.includes("pon")) {
    return {
      stage: "PMIC / Power Sequencing",
      severity: "High",
      causes: ["PMIC IC faulty या cold solder", "SPMI I2C lines open/short", "VPH_PWR short या missing", "PMIC input capacitor short"],
      testPoints: ["VBAT", "VPH_PWR", "SPMI SDA/SCL", "PMIC PON pin", "GND"],
      checks: ["VPH_PWR पर 3.8V present है या नहीं", "SPMI lines continuity/diode mode check करें", "PMIC के आसपास capacitor short test करें"],
      fix: ["PMIC reball/replace करें", "SPMI line jumper/trace repair करें", "Short capacitor replace करें"]
    };
  }
  if (l.includes("ufs") || l.includes("emmc") || l.includes("storage") || l.includes("9008")) {
    return {
      stage: "Storage (eMMC / UFS) Init",
      severity: "High",
      causes: ["UFS/eMMC IC faulty या corrupted firmware", "Storage VCC / VCCQ rail missing", "Clock / Reset / Data lines issue", "ISP connection fault"],
      testPoints: ["VCC / VCCQ storage rails", "UFS REF_CLK", "RESET line", "GND"],
      checks: ["Storage rails 2.8V / 1.8V / 1.2V check करें", "Power off में data lines short check करें", "ISP/EDL detection test करें"],
      fix: ["Storage IC reball/replace करें", "UFS/eMMC firmware ISP से flash करें", "Missing VCCQ rail repair करें"]
    };
  }
  if (l.includes("clock") || l.includes("xo") || l.includes("pll") || l.includes("pbl")) {
    return {
      stage: "CPU / PBL Clock & Reset",
      severity: "Critical",
      causes: ["19.2MHz / 38.4MHz crystal faulty", "CPU cold solder या faulty", "Reset line stuck low", "PMIC core rail missing"],
      testPoints: ["XO crystal pins", "PMIC core 0.8V/1.2V rail", "RESET_IN TP", "GND"],
      checks: ["Crystal load capacitors check करें", "Core rail voltage check करें", "CPU reflow history देखें"],
      fix: ["Crystal replace करें", "CPU reball/replace करें", "PMIC core Buck check करें"]
    };
  }
  return {
    stage: "General Boot Fault (Mixed Log)",
    severity: "Medium",
    causes: ["Multiple rails / firmware issue", "Cold solder या liquid damage", "Bootloader corruption"],
    testPoints: ["VBAT", "VPH_PWR", "Main Buck rails", "UART TX", "GND"],
    checks: ["सभी main rails पर voltage measure करें", "Power off continuity में shorts check करें", "Board को clean & inspect करें"],
    fix: ["Primary missing rail ठीक करें", "EDL/ISP firmware flash करें", "Suspect IC reball करें"]
  };
}

function AnalyzerInner() {
  const [log, setLog] = useState("");
  const [res, setRes] = useState<Result | null>(null);

  function run() {
    setRes(analyzeLog(log));
  }

  function joinGroup() {
    window.open("https://chat.whatsapp.com/I3QNErr16eOCcZSN5VKiPx", "_blank");
  }

  return (
    <div>
      <section className="hero">
        <span className="tag">Free UART AI Analyzer · No Hardware Needed</span>
        <h1>Boot Log Fault Detector</h1>
        <p className="muted">UART / Boot log paste करें या sample चुनें — CPU, PMIC, DDR, UFS fault और test points तुरंत पाएँ।</p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>Sample Boot Logs (Practice)</h3>
        <div className="row">
          {samples.map((s) => (
            <button key={s.name} className="btn" onClick={() => { setLog(s.log); setRes(analyzeLog(s.log)); }}>
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>Apna UART / Boot Log Paste करें</h3>
        <textarea className="field" rows={5} placeholder="यहाँ boot log paste करें... या ऊपर से sample चुनें" value={log} onChange={(e) => setLog(e.target.value)} />
        <div className="row">
          <button className="btn primary" onClick={run}>⚡ Analyze Log (Free AI)</button>
          <button className="btn" onClick={() => { setLog(""); setRes(null); }}>Clear</button>
        </div>
      </div>

      {res && (
        <div className="card" style={{ marginBottom: 14 }}>
          <span className="tag">Fault Stage · {res.severity}</span>
          <h2>{res.stage}</h2>

          <h3>Likely Causes</h3>
          <ul className="muted">{res.causes.map((c) => <li key={c}>{c}</li>)}</ul>

          <h3>Test Points (Multimeter से Check करें)</h3>
          <div className="row">{res.testPoints.map((t) => <span key={t} className="btn">{t}</span>)}</div>

          <h3 style={{ marginTop: 12 }}>Safe Diagnostic Checks</h3>
          <div className="answer">{res.checks.map((c, i) => <div key={c}>{i + 1}. {c}</div>)}</div>

          <h3 style={{ marginTop: 12 }}>Repair Action</h3>
          <ol className="muted">{res.fix.map((f) => <li key={f}>{f}</li>)}</ol>
        </div>
      )}

      <div className="card" style={{ marginBottom: 14 }}>
        <span className="tag">DIY UART Wiring (Zero Cost / Basic Adapter)</span>
        <h3>Connection Guide</h3>
        <p className="muted">1. Adapter का <strong>RX</strong> → मदरबोर्ड का <strong>UART TX Test Point</strong></p>
        <p className="muted">2. Adapter का <strong>GND</strong> → मदरबोर्ड का <strong>GND</strong></p>
        <p className="muted">3. <strong>VCC / Power wire कभी न लगाएँ</strong> ⚠️</p>
        <p className="muted">4. Baud Rate: <strong>1152000</strong> (या 115200) → बोर्ड ON करके log capture करें।</p>
        <div className="answer danger" style={{ marginTop: 10 }}>
          ⚠️ Safety: हमेशा GND पहले जोड़ें, Power wire न लगाएँ, short-circuit से बचें।
        </div>
      </div>

      <div className="card">
        <h3>Repair Community</h3>
        <p className="muted">ChipLab Pro WhatsApp Group से जुड़कर doubts पूछें और logs share करें।</p>
        <button className="btn primary" onClick={joinGroup}>👥 WhatsApp Group Join करें</button>
      </div>
    </div>
  );
}

export default function UartAnalyzerPage() {
  return <AuthGuard><AnalyzerInner /></AuthGuard>;
}
