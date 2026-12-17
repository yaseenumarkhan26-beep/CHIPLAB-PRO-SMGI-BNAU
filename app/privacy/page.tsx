export default function PrivacyPage() {
  return (
    <div>
      <section className="hero">
        <span className="tag">Privacy Policy</span>
        <h1>आपका Data सुरक्षित है</h1>
        <p className="muted">Last updated: December 2026</p>
      </section>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>1. हम क्या data collect करते हैं</h3>
        <ul className="muted">
          <li>Google Login से: Name, Email, Profile picture (Supabase Auth के ज़रिए)</li>
          <li>Shop Management: Customer name, phone, device model, issue, parts (आपके द्वारा डाला गया)</li>
          <li>Learning Progress: Quiz attempts, completed chapters, achievements</li>
          <li>AI Requests: Symptom text और optional photo (Gemini API को भेजा जाता है, हमारे server पर store नहीं होता)</li>
        </ul>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>2. Data का उपयोग</h3>
        <ul className="muted">
          <li>आपके learning progress और shop data को save करने के लिए</li>
          <li>AI diagnosis के लिए (Gemini API के माध्यम से)</li>
          <li>Leaderboard और achievements दिखाने के लिए</li>
        </ul>
        <p className="muted" style={{ marginTop: 8 }}>
          हम आपका data किसी third-party को sell नहीं करते।
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>3. Data Security</h3>
        <p className="muted">
          आपका data Supabase (encrypted PostgreSQL) में सुरक्षित है। Row Level Security (RLS) enabled है — यानी हर user सिर्फ अपना data देख/बदल सकता है।
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>4. AI Services</h3>
        <p className="muted">
          Fault AI और UART AI के लिए Google Gemini API का उपयोग होता है। आपकी symptom text और image Gemini को भेजी जाती है, पर हमारे पास store नहीं होती। Google की privacy policy भी लागू होती है।
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>5. आपके अधिकार</h3>
        <ul className="muted">
          <li>Data deletion request: हमें WhatsApp group या email से contact करें</li>
          <li>Logout करके session end कर सकते हैं</li>
        </ul>
      </div>

      <div className="card">
        <h3>6. Contact</h3>
        <p className="muted">
          Privacy सवालों के लिए: <strong>yaseenumarkhan26@gmail.com</strong>
        </p>
      </div>
    </div>
  );
}
