export default function AboutPage() {
  return (
    <div>
      <section className="hero">
        <span className="tag">About ChipLab Pro</span>
        <h1>Mobile Repair Learning & Practice Platform</h1>
        <p className="muted">
          ChipLab Pro एक मोबाइल-फर्स्ट लर्निंग और प्रैक्टिस प्लेटफॉर्म है, जो मोबाइल/हार्डवेयर रिपेयर सीखने वालों और छोटे repair shops के लिए बनाया गया है।
        </p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>🎯 हमारा उद्देश्य (Mission)</h3>
        <p className="muted">
          महँगी और बिखरी हुई ट्रेनिंग को सस्ता, structured और सुरक्षित बनाना — ताकि हर beginner से expert तक आसानी से सीख सके और अपनी shop भी manage कर सके।
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>⚡ मुख्य Modules</h3>
        <ul className="muted">
          <li><strong>AI Fault Detective:</strong> Photo + symptom से Vision AI diagnosis</li>
          <li><strong>UART AI Analyzer:</strong> Boot logs से CPU/PMIC/DDR/UFS fault</li>
          <li><strong>Virtual Motherboard & Multimeter Simulator:</strong> Safe practice</li>
          <li><strong>Pro Course:</strong> Android + iPhone deep study + Diagrams</li>
          <li><strong>20 Chapters Syllabus + 50 Q IQ Check:</strong> Structured learning</li>
          <li><strong>Repair Shop Management:</strong> Customer, Job Cards, Inventory</li>
        </ul>
      </div>

      <div className="card">
        <h3>👥 Community</h3>
        <p className="muted">Technicians से जुड़ें और doubts पूछें:</p>
        <a
          href="https://chat.whatsapp.com/I3QNErr16eOCcZSN5VKiPx"
          target="_blank"
          rel="noopener noreferrer"
          className="btn primary"
        >
          👥 WhatsApp Group Join करें
        </a>
      </div>
    </div>
  );
}
