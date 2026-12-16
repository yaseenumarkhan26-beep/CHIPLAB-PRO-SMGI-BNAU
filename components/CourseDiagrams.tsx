"use client";

export function ComponentSymbolsSVG() {
  return (
    <div className="answer" style={{ background: "#0d1b2a", padding: 12 }}>
      <svg viewBox="0 0 700 260" width="100%" style={{ maxHeight: 280 }}>
        <text x="250" y="22" fill="#27d8e8" fontSize="14" fontWeight="bold">Electronic Component Symbols</text>
        {/* Resistor */}
        <polyline points="30,60 50,60 60,45 75,75 90,45 105,75 115,60 140,60" fill="none" stroke="#ff5db1" strokeWidth="2.5"/>
        <text x="75" y="90" fill="#eef7ff" fontSize="11" textAnchor="middle">Resistor (US)</text>
        {/* Inductor */}
        <path d="M190 60 Q200 40 210 60 Q220 40 230 60 Q240 40 250 60 Q260 40 270 60" fill="none" stroke="#27d8e8" strokeWidth="2.5"/>
        <text x="230" y="90" fill="#eef7ff" fontSize="11" textAnchor="middle">Inductor (L)</text>
        {/* Diode */}
        <polygon points="350,45 350,75 380,60" fill="none" stroke="#73e6a5" strokeWidth="2.5"/>
        <line x1="380" y1="45" x2="380" y2="75" stroke="#73e6a5" strokeWidth="2.5"/>
        <line x1="320" y1="60" x2="350" y2="60" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="380" y1="60" x2="410" y2="60" stroke="#73e6a5" strokeWidth="2"/>
        <text x="365" y="90" fill="#eef7ff" fontSize="11" textAnchor="middle">Diode (A→K)</text>
        {/* Capacitor */}
        <line x1="480" y1="45" x2="480" y2="75" stroke="#ffb0c8" strokeWidth="2.5"/>
        <line x1="492" y1="45" x2="492" y2="75" stroke="#ffb0c8" strokeWidth="2.5"/>
        <line x1="455" y1="60" x2="480" y2="60" stroke="#ffb0c8" strokeWidth="2"/>
        <line x1="492" y1="60" x2="517" y2="60" stroke="#ffb0c8" strokeWidth="2"/>
        <text x="486" y="90" fill="#eef7ff" fontSize="11" textAnchor="middle">Capacitor (C)</text>
        {/* MOSFET */}
        <line x1="580" y1="40" x2="580" y2="80" stroke="#27d8e8" strokeWidth="2.5"/>
        <line x1="592" y1="45" x2="592" y2="55" stroke="#27d8e8" strokeWidth="2.5"/>
        <line x1="592" y1="62" x2="592" y2="70" stroke="#27d8e8" strokeWidth="2.5"/>
        <line x1="592" y1="75" x2="592" y2="82" stroke="#27d8e8" strokeWidth="2.5"/>
        <line x1="560" y1="60" x2="580" y2="60" stroke="#27d8e8" strokeWidth="2"/>
        <line x1="592" y1="50" x2="620" y2="50" stroke="#27d8e8" strokeWidth="2"/>
        <line x1="592" y1="75" x2="620" y2="75" stroke="#27d8e8" strokeWidth="2"/>
        <text x="595" y="98" fill="#eef7ff" fontSize="11" textAnchor="middle">MOSFET (G D S)</text>
        {/* BJT */}
        <line x1="170" y1="160" x2="170" y2="200" stroke="#ff5db1" strokeWidth="2.5"/>
        <line x1="145" y1="180" x2="170" y2="180" stroke="#ff5db1" strokeWidth="2"/>
        <line x1="170" y1="170" x2="195" y2="155" stroke="#ff5db1" strokeWidth="2"/>
        <line x1="170" y1="190" x2="195" y2="205" stroke="#ff5db1" strokeWidth="2"/>
        <text x="175" y="222" fill="#eef7ff" fontSize="11" textAnchor="middle">BJT (NPN/PNP)</text>
        {/* Series-Parallel */}
        <rect x="260" y="145" width="160" height="55" rx="8" fill="none" stroke="#24415a"/>
        <line x1="280" y1="170" x2="310" y2="170" stroke="#27d8e8" strokeWidth="2"/>
        <rect x="310" y="160" width="22" height="20" fill="none" stroke="#27d8e8" strokeWidth="2"/>
        <line x1="332" y1="170" x2="362" y2="170" stroke="#27d8e8" strokeWidth="2"/>
        <rect x="362" y="160" width="22" height="20" fill="none" stroke="#27d8e8" strokeWidth="2"/>
        <line x1="384" y1="170" x2="405" y2="170" stroke="#27d8e8" strokeWidth="2"/>
        <text x="340" y="218" fill="#eef7ff" fontSize="11" textAnchor="middle">Series: R_T = R1 + R2</text>
        {/* Parallel */}
        <rect x="470" y="145" width="180" height="55" rx="8" fill="none" stroke="#24415a"/>
        <line x1="490" y1="170" x2="510" y2="170" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="510" y1="158" x2="510" y2="182" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="510" y1="158" x2="540" y2="158" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="510" y1="182" x2="540" y2="182" stroke="#73e6a5" strokeWidth="2"/>
        <rect x="540" y="151" width="18" height="14" fill="none" stroke="#73e6a5" strokeWidth="2"/>
        <rect x="540" y="175" width="18" height="14" fill="none" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="558" y1="158" x2="585" y2="158" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="558" y1="182" x2="585" y2="182" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="585" y1="158" x2="585" y2="182" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="585" y1="170" x2="610" y2="170" stroke="#73e6a5" strokeWidth="2"/>
        <text x="560" y="218" fill="#eef7ff" fontSize="11" textAnchor="middle">Parallel: Same Voltage</text>
      </svg>
    </div>
  );
}

export function LdoCircuitSVG() {
  return (
    <div className="answer" style={{ background: "#0d1b2a", padding: 12 }}>
      <svg viewBox="0 0 650 260" width="100%" style={{ maxHeight: 260 }}>
        <rect x="70" y="20" width="460" height="210" rx="10" fill="#102a43" stroke="#27d8e8" strokeWidth="2"/>
        <text x="300" y="42" fill="#27d8e8" fontSize="13" fontWeight="bold" textAnchor="middle">LDO (Low Dropout Regulator) Block Diagram</text>
        {/* Vin */}
        <line x1="20" y1="70" x2="70" y2="70" stroke="#eef7ff" strokeWidth="2"/>
        <text x="22" y="62" fill="#ffb0c8" fontSize="11">V_IN</text>
        {/* Cin */}
        <line x1="40" y1="70" x2="40" y2="110" stroke="#9bb0c4" strokeWidth="2"/>
        <line x1="30" y1="110" x2="50" y2="110" stroke="#9bb0c4" strokeWidth="2.5"/>
        <line x1="30" y1="118" x2="50" y2="118" stroke="#9bb0c4" strokeWidth="2.5"/>
        <text x="22" y="135" fill="#9bb0c4" fontSize="10">C_IN</text>
        {/* Pass Transistor */}
        <rect x="110" y="52" width="110" height="40" rx="5" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
        <text x="165" y="76" fill="#73e6a5" fontSize="11" textAnchor="middle">Pass Transistor</text>
        <line x1="70" y1="70" x2="110" y2="70" stroke="#27d8e8" strokeWidth="2"/>
        <line x1="220" y1="70" x2="530" y2="70" stroke="#27d8e8" strokeWidth="2"/>
        {/* Vout */}
        <text x="540" y="65" fill="#73e6a5" fontSize="11">V_OUT</text>
        {/* Error Amplifier */}
        <polygon points="230,120 310,145 230,170" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
        <text x="255" y="148" fill="#ff5db1" fontSize="10">Error Amp</text>
        <line x1="165" y1="92" x2="230" y2="145" stroke="#ff5db1" strokeWidth="1.5"/>
        {/* Bandgap Ref */}
        <rect x="330" y="175" width="120" height="35" rx="5" fill="#07111f" stroke="#ffb0c8" strokeWidth="1.5"/>
        <text x="390" y="196" fill="#ffb0c8" fontSize="10" textAnchor="middle">Bandgap V_REF</text>
        <line x1="330" y1="190" x2="280" y2="155" stroke="#ffb0c8" strokeWidth="1.5"/>
        {/* R1 R2 divider */}
        <polyline points="470,70 470,95 485,105 455,115 485,125 470,135 470,160" fill="none" stroke="#27d8e8" strokeWidth="2"/>
        <text x="492" y="105" fill="#27d8e8" fontSize="10">R1</text>
        <text x="492" y="140" fill="#27d8e8" fontSize="10">R2</text>
        <line x1="470" y1="120" x2="280" y2="135" stroke="#27d8e8" strokeWidth="1.5"/>
        {/* Cout */}
        <line x1="510" y1="70" x2="510" y2="105" stroke="#9bb0c4" strokeWidth="2"/>
        <line x1="500" y1="105" x2="520" y2="105" stroke="#9bb0c4" strokeWidth="2.5"/>
        <line x1="500" y1="113" x2="520" y2="113" stroke="#9bb0c4" strokeWidth="2.5"/>
        <text x="525" y="112" fill="#9bb0c4" fontSize="10">C_OUT</text>
        {/* EN */}
        <line x1="20" y1="180" x2="70" y2="180" stroke="#eef7ff" strokeWidth="2"/>
        <text x="30" y="172" fill="#eef7ff" fontSize="10">EN</text>
        <rect x="105" y="160" width="100" height="38" rx="5" fill="#07111f" stroke="#ff5db1" strokeWidth="1.5"/>
        <text x="155" y="183" fill="#ff5db1" fontSize="10" textAnchor="middle">Shutdown & UVLO</text>
        <line x1="70" y1="180" x2="105" y2="180" stroke="#ff5db1" strokeWidth="1.5"/>
      </svg>
    </div>
  );
}

export function BuckConverterSVG() {
  return (
    <div className="answer" style={{ background: "#0d1b2a", padding: 12 }}>
      <svg viewBox="0 0 650 220" width="100%" style={{ maxHeight: 220 }}>
        <text x="325" y="22" fill="#27d8e8" fontSize="13" fontWeight="bold" textAnchor="middle">Buck Converter Circuit Diagram</text>
        {/* Vs */}
        <line x1="60" y1="50" x2="60" y2="170" stroke="#eef7ff" strokeWidth="2"/>
        <line x1="45" y1="50" x2="75" y2="50" stroke="#eef7ff" strokeWidth="2"/>
        <line x1="50" y1="170" x2="70" y2="170" stroke="#eef7ff" strokeWidth="2"/>
        <text x="25" y="115" fill="#ffb0c8" fontSize="12">V_S</text>
        {/* Switch S1 */}
        <line x1="75" y1="50" x2="150" y2="50" stroke="#27d8e8" strokeWidth="2"/>
        <line x1="150" y1="50" x2="195" y2="32" stroke="#73e6a5" strokeWidth="2.5"/>
        <text x="165" y="25" fill="#73e6a5" fontSize="11">S1 (MOSFET)</text>
        {/* Node */}
        <line x1="210" y1="50" x2="340" y2="50" stroke="#27d8e8" strokeWidth="2"/>
        {/* Freewheeling Diode */}
        <line x1="210" y1="50" x2="210" y2="100" stroke="#ff5db1" strokeWidth="2"/>
        <polygon points="195,100 225,100 210,125" fill="none" stroke="#ff5db1" strokeWidth="2"/>
        <line x1="195" y1="125" x2="225" y2="125" stroke="#ff5db1" strokeWidth="2"/>
        <line x1="210" y1="125" x2="210" y2="170" stroke="#ff5db1" strokeWidth="2"/>
        <text x="175" y="115" fill="#ff5db1" fontSize="10">FD</text>
        {/* Inductor L */}
        <path d="M340 50 Q352 32 364 50 Q376 32 388 50 Q400 32 412 50 Q424 32 436 50" fill="none" stroke="#27d8e8" strokeWidth="2.5"/>
        <text x="385" y="28" fill="#27d8e8" fontSize="11" textAnchor="middle">L (V_L)</text>
        {/* Output node */}
        <line x1="436" y1="50" x2="560" y2="50" stroke="#27d8e8" strokeWidth="2"/>
        {/* Capacitor C */}
        <line x1="470" y1="50" x2="470" y2="95" stroke="#73e6a5" strokeWidth="2"/>
        <line x1="455" y1="95" x2="485" y2="95" stroke="#73e6a5" strokeWidth="2.5"/>
        <line x1="455" y1="105" x2="485" y2="105" stroke="#73e6a5" strokeWidth="2.5"/>
        <line x1="470" y1="105" x2="470" y2="170" stroke="#73e6a5" strokeWidth="2"/>
        <text x="435" y="100" fill="#73e6a5" fontSize="11">C</text>
        {/* Load R */}
        <line x1="540" y1="50" x2="540" y2="90" stroke="#ffb0c8" strokeWidth="2"/>
        <polyline points="540,90 525,100 555,110 525,120 555,130 540,140 540,170" fill="none" stroke="#ffb0c8" strokeWidth="2"/>
        <text x="558" y="115" fill="#ffb0c8" fontSize="11">R (V_out)</text>
        {/* Bottom line */}
        <line x1="60" y1="170" x2="540" y2="170" stroke="#eef7ff" strokeWidth="2"/>
      </svg>
    </div>
  );
}

export function BoardSectionsSVG() {
  return (
    <div className="answer" style={{ background: "#0d1b2a", padding: 12 }}>
      <svg viewBox="0 0 650 300" width="100%" style={{ maxHeight: 320 }}>
        <text x="325" y="22" fill="#27d8e8" fontSize="13" fontWeight="bold" textAnchor="middle">Mobile Motherboard Main Sections</text>
        {/* Board shape */}
        <rect x="190" y="35" width="180" height="245" rx="16" fill="#12304a" stroke="#27d8e8" strokeWidth="2"/>
        {/* Network / RF Section */}
        <rect x="205" y="50" width="150" height="65" rx="6" fill="#07111f" stroke="#ff5db1"/>
        <text x="280" y="72" fill="#ff5db1" fontSize="11" textAnchor="middle">Network / RF Section</text>
        <text x="280" y="90" fill="#9bb0c4" fontSize="9" textAnchor="middle">PFO/PA · Antenna Switch</text>
        <text x="280" y="104" fill="#9bb0c4" fontSize="9" textAnchor="middle">RX Filter · VCO · Network IC</text>
        {/* Power Section */}
        <rect x="205" y="125" width="150" height="65" rx="6" fill="#07111f" stroke="#73e6a5"/>
        <text x="280" y="147" fill="#73e6a5" fontSize="11" textAnchor="middle">Power Section</text>
        <text x="280" y="165" fill="#9bb0c4" fontSize="9" textAnchor="middle">PMIC · Charging IC</text>
        <text x="280" y="179" fill="#9bb0c4" fontSize="9" textAnchor="middle">RTC · CPU Rails</text>
        {/* CPU / Storage / Audio */}
        <rect x="205" y="200" width="150" height="65" rx="6" fill="#07111f" stroke="#ffb0c8"/>
        <text x="280" y="222" fill="#ffb0c8" fontSize="11" textAnchor="middle">CPU / Logic / Storage</text>
        <text x="280" y="240" fill="#9bb0c4" fontSize="9" textAnchor="middle">CPU · RAM · Flash/UFS</text>
        <text x="280" y="254" fill="#9bb0c4" fontSize="9" textAnchor="middle">Audio IC · UI Interface</text>
        {/* Callouts */}
        <line x1="100" y1="80" x2="205" y2="80" stroke="#27d8e8" strokeDasharray="3"/>
        <text x="95" y="76" fill="#eef7ff" fontSize="10" textAnchor="end">RF / Network</text>
        <line x1="100" y1="155" x2="205" y2="155" stroke="#27d8e8" strokeDasharray="3"/>
        <text x="95" y="151" fill="#eef7ff" fontSize="10" textAnchor="end">Power / Charging</text>
        <line x1="100" y1="230" x2="205" y2="230" stroke="#27d8e8" strokeDasharray="3"/>
        <text x="95" y="226" fill="#eef7ff" fontSize="10" textAnchor="end">CPU / Memory</text>
        <line x1="370" y1="155" x2="460" y2="155" stroke="#27d8e8" strokeDasharray="3"/>
        <text x="465" y="151" fill="#eef7ff" fontSize="10">Connectors:</text>
        <text x="465" y="166" fill="#9bb0c4" fontSize="9">Display / Touch</text>
        <text x="465" y="180" fill="#9bb0c4" fontSize="9">Battery · SIM · Charging</text>
      </svg>
    </div>
  );
}
