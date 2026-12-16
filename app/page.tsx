import Link from "next/link";
const features = [
  { href: "/fault-detective", title: "AI Fault Detective", desc: "समस्या लिखें, AI कारण और सुरक्षित checks बताएगा।" },
  { href: "/virtual-board", title: "Virtual Motherboard", desc: "Sections पर click करके components सीखें।" },
  { href: "/case-studies", title: "Real Case Study", desc: "No Power, Dead Boot, Charging, Network, Display, Heating।" },
  { href: "/components", title: "Component Master", desc: "हर component का function, input, output।" },
  { href: "/shop", title: "Repair Shop", desc: "Customer, job cards और inventory।" },
  { href: "/teacher", title: "AI Personal Teacher", desc: "गलत जवाबों के हिसाब से अगला lesson।" },
  { href: "/assessment", title: "Skill Assessment", desc: "Beginner से Advanced तक test।" },
];
export default function Home() {
  return (<>
    <section className="hero"><span className="tag">ChipLab Pro</span>
      <h1>मोबाइल रिपेयर सीखो — सुरक्षित और स्मार्ट तरीके से</h1>
      <p className="muted">Diagnostics, components, real cases, shop management और adaptive learning।</p>
    </section>
    <h2>Features</h2>
    <div className="grid">{features.map((f) => (
      <Link key={f.href} href={f.href} className="card lesson">
        <span className="tag">Module</span><h3>{f.title}</h3><p>{f.desc}</p>
      </Link>))}</div>
  </>);
}
