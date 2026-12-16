import Link from "next/link";

const features = [
  { href: "/fault-detective", title: "AI Fault Detective", desc: "समस्या लिखें, AI कारण और सुरक्षित checks बताएगा।", icon: "🤖" },
  { href: "/virtual-board", title: "Virtual Motherboard", desc: "Sections पर click करके components सीखें।", icon: "🖥️" },
  { href: "/case-studies", title: "Real Case Study", desc: "No Power, Dead Boot, Charging, Network, Display, Heating।", icon: "📋" },
  { href: "/components", title: "Component Master", desc: "हर component का function, input, output।", icon: "🔧" },
  { href: "/shop", title: "Repair Shop", desc: "Customer, job cards और inventory।", icon: "🏪" },
  { href: "/teacher", title: "AI Personal Teacher", desc: "20 chapters syllabus — Beginner से Advanced तक।", icon: "🎓" },
  { href: "/assessment", title: "Skill Assessment", desc: "Beginner से Advanced तक test।", icon: "📊" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="tag">ChipLab Pro · Mobile Repair Learning Platform</span>
        <h1>मोबाइल रिपेयर सीखो —<br/>सुरक्षित और स्मार्ट तरीके से</h1>
        <p className="muted">
          Diagnostics, 20 chapters syllabus, real cases, shop management और adaptive learning — सब एक जगह।
        </p>
        <div className="row" style={{ marginTop: 18 }}>
          <Link href="/teacher" className="btn primary">📚 20 Chapters सीखें</Link>
          <Link href="/virtual-board" className="btn">🖥️ Virtual Board देखें</Link>
        </div>
      </section>

      <h2>Features</h2>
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
