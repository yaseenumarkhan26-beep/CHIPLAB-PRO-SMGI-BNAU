import Link from "next/link";

const stats = [
  { label: "20 Chapters", value: "20" },
  { label: "IQ Questions", value: "50" },
  { label: "Pro Modules", value: "8" },
  { label: "Case Studies", value: "6" },
];

const features = [
  { href: "/fault-detective", title: "AI Fault Detective", desc: "समस्या लिखें — AI संभावित कारण और सुरक्षित checks बताएगा।", icon: "🤖" },
  { href: "/uart-analyzer", title: "UART AI Analyzer", desc: "Boot log paste करें — CPU/PMIC/DDR/UFS fault detect करें (Free)।", icon: "🧠" },
  { href: "/virtual-board", title: "Virtual Motherboard", desc: "Sections पर click करके components की working सीखें।", icon: "🖥️" },
  { href: "/multimeter", title: "Multimeter Simulator", desc: "Modes, probe placement और test points के साथ practice।", icon: "📟" },
  { href: "/pro-course", title: "Pro Course", desc: "Android + iPhone deep study, SVG diagrams, formulas और quizzes।", icon: "🎓" },
  { href: "/teacher", title: "AI Personal Teacher", desc: "20 chapters syllabus — Beginner से Advanced तक (Hinglish)।", icon: "📚" },
  { href: "/assessment", title: "IQ Check (50 Q)", desc: "20 Easy + 15 Android + 15 iPhone technician test।", icon: "📊" },
  { href: "/case-studies", title: "Real Case Studies", desc: "No Power, Dead Boot, Charging, Network, Display, Heating।", icon: "📋" },
  { href: "/components", title: "Component Master", desc: "हर component का function, input, output और test tips।", icon: "🔧" },
  { href: "/shop", title: "Repair Shop", desc: "Customer, job cards और parts inventory manage करें।", icon: "🏪" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="tag">ChipLab Pro · Mobile Repair Learning Platform</span>
        <h1>मोबाइल रिपेयर सीखो —<br/>सुरक्षित और स्मार्ट तरीके से</h1>
        <p className="muted">
          AI diagnostics, UART boot log analysis, 20 chapters, Pro Course (Android + iPhone), Multimeter simulator और Repair Shop management — सब एक जगह।
        </p>
        <div className="row" style={{ marginTop: 18 }}>
          <Link href="/uart-analyzer" className="btn primary">🧠 UART AI Analyzer</Link>
          <Link href="/pro-course" className="btn">🎓 Pro Course सीखें</Link>
          <Link href="/assessment" className="btn">📊 IQ Check (50 Q)</Link>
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
            <span className="tag">Module</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
