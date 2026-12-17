import Link from "next/link";
import ShareApp from "@/components/ShareApp";

const stats = [
  { label: "20 Chapters", value: "20" },
  { label: "IQ Questions", value: "50" },
  { label: "Pro Modules", value: "8" },
  { label: "Case Studies", value: "6" },
];

const features = [
  { href: "/fault-detective", title: "AI Fault Detective", desc: "Photo + symptom → AI diagnosis", icon: "🤖" },
  { href: "/uart-analyzer", title: "UART AI Analyzer", desc: "Boot log से CPU/PMIC/DDR fault", icon: "🧠" },
  { href: "/virtual-board", title: "Virtual Motherboard", desc: "Sections पर click करके सीखें", icon: "🖥️" },
  { href: "/multimeter", title: "Multimeter Simulator", desc: "5 modes, probes, test points", icon: "📟" },
  { href: "/practice", title: "Practice Lab", desc: "Fault Hunter Game", icon: "🎮" },
  { href: "/boardview", title: "Boardview", desc: "Interactive PCB Tracer", icon: "🔍" },
  { href: "/pro-course", title: "Pro Course", desc: "Android + iPhone deep study", icon: "🎓" },
  { href: "/teacher", title: "AI Personal Teacher", desc: "20 chapters + audio", icon: "📚" },
  { href: "/flashcards", title: "Flashcards", desc: "SMD codes & Pinouts", icon: "🃏" },
  { href: "/assessment", title: "IQ Check (50 Q)", desc: "20 Easy + 15 Android + 15 iPhone", icon: "📊" },
  { href: "/certificate", title: "Certificate", desc: "ChipLab Certified", icon: "📜" },
  { href: "/case-studies", title: "Real Case Studies", desc: "6 real repair cases", icon: "📋" },
  { href: "/components", title: "Component Master", desc: "Functions + test tips", icon: "🔧" },
  { href: "/shop", title: "Repair Shop", desc: "Customer, Jobs, PDF, WhatsApp", icon: "🏪" },
  { href: "/videos", title: "Videos", desc: "AI Busketweelz YouTube", icon: "🎥" },
  { href: "/logs", title: "Repair History", desc: "Diagnosis logs", icon: "📜" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="tag">ChipLab Pro · by AI Busketweelz</span>
        <h1>मोबाइल रिपेयर सीखो —<br/>सुरक्षित और स्मार्ट तरीके से</h1>
        <p className="muted">
          Vision AI, UART boot log analysis, 20 chapters, Pro Course, Multimeter 2.0 और Repair Shop — सब एक जगह।
        </p>
        <div className="row" style={{ marginTop: 18 }}>
          <Link href="/fault-detective" className="btn primary">📷 Photo से AI Diagnosis</Link>
          <Link href="/uart-analyzer" className="btn">🧠 UART AI</Link>
          <Link href="/assessment" className="btn">📊 IQ Check</Link>
          <ShareApp />
        </div>
      </section>

      <h2>Quick Stats</h2>
      <div className="grid">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <span className="tag">{s.label}</span>
            <p className="stat">{s.value}</p>
          </div>
        ))}
      </div>

      <h2>All Modules</h2>
      <div className="grid">
        {features.map((f) => (
          <Link key={f.href} href={f.href} className="card lesson">
            <div style={{ fontSize: 28, marginBottom: 8 }}>{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
