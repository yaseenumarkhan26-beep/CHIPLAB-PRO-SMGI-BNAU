export default function DisclaimerPage() {
  return (
    <div>
      <section className="hero">
        <span className="tag">Safety & Disclaimer</span>
        <h1>⚠️ सुरक्षा निर्देश</h1>
        <p className="muted">कृपया इन नियमों का पालन करें — यह आपकी और आपके device की सुरक्षा के लिए है।</p>
      </section>

      <div className="card danger" style={{ marginBottom: 14, borderColor: "var(--pink)" }}>
        <h3>🚨 Live Voltage Warning</h3>
        <p className="muted">
          कभी भी live board पर voltage inject न करें, short न करें, या बिना isolation multimeter के अलावा कुछ न जोड़ें। केवल multimeter, continuity, diode, resistance mode और visual inspection करें।
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>🛡️ ESD Protection</h3>
        <p className="muted">
          Motherboard को handle करने से पहले ESD strap या grounded surface का उपयोग करें। Static electricity से IC silently damage हो सकती हैं।
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>🔋 Battery Safety</h3>
        <p className="muted">
          Swollen या damaged battery को कभी भी charge या puncture न करें। Lithium-ion battery में आग लगने का खतरा रहता है। Battery को सुरक्षित तरीके से dispose करें।
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>🤖 AI Limitations</h3>
        <p className="muted">
          ChipLab Pro में AI diagnosis, UART log analysis और simulator केवल educational guidance के लिए हैं। यह 100% accurate नहीं हो सकते। किसी भी repair से पहले datasheet, schematic और physical measurement से verify करें। AI कभी-कभी गलत या अपूर्ण सुझाव दे सकता है।
        </p>
      </div>

      <div className="card">
        <h3>⚖️ Liability</h3>
        <p className="muted">
          इस ऐप का उपयोग करके किए गए किसी भी repair, hardware damage, data loss या injury के लिए ChipLab Pro ज़िम्मेदार नहीं है। हर repair अपनी ज़िम्मेदारी पर करें। शुरुआती learners को experienced technician के मार्गदर्शन में ही practice करनी चाहिए।
        </p>
      </div>
    </div>
  );
}
