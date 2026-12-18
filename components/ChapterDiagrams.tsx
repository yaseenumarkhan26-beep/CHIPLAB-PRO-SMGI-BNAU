export function Ch1Diagram() {
  return (
    <svg viewBox="0 0 500 280" width="100%">
      <text x="250" y="25" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">AC vs DC</text>
      <line x1="40" y1="120" x2="230" y2="120" stroke="#73e6a5" strokeWidth="3"/>
      <text x="140" y="150" fill="#73e6a5" fontSize="11" textAnchor="middle">DC — constant direction</text>
      <path d="M280 120 Q300 70 320 120 T360 120 T400 120 T440 120" fill="none" stroke="#ff5db1" strokeWidth="3"/>
      <text x="360" y="150" fill="#ff5db1" fontSize="11" textAnchor="middle">AC — alternating</text>
      <line x1="30" y1="120" x2="470" y2="120" stroke="#24415a" strokeDasharray="3"/>
      <text x="250" y="220" fill="#9bb0c4" fontSize="11" textAnchor="middle">Mobile battery = DC | Wall socket = AC</text>
    </svg>
  );
}
export function Ch2Diagram() {
  return (
    <svg viewBox="0 0 500 280" width="100%">
      <text x="250" y="25" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Ohm's Law & Circuits</text>
      <polygon points="120,60 200,60 160,140" fill="none" stroke="#27d8e8" strokeWidth="2"/>
      <line x1="140" y1="100" x2="180" y2="100" stroke="#27d8e8" strokeWidth="2"/>
      <line x1="160" y1="100" x2="160" y2="140" stroke="#27d8e8" strokeWidth="2"/>
      <text x="160" y="82" fill="#eef7ff" fontSize="12" textAnchor="middle">V</text>
      <text x="145" y="118" fill="#eef7ff" fontSize="11" textAnchor="middle">I × R</text>
      <text x="160" y="160" fill="#9bb0c4" fontSize="10" textAnchor="middle">V = I × R</text>
      <text x="350" y="60" fill="#73e6a5" fontSize="11" textAnchor="middle">Series</text>
      <line x1="270" y1="90" x2="430" y2="90" stroke="#73e6a5" strokeWidth="2"/>
      <rect x="290" y="80" width="30" height="20" fill="none" stroke="#73e6a5"/>
      <rect x="380" y="80" width="30" height="20" fill="none" stroke="#73e6a5"/>
      <text x="350" y="120" fill="#9bb0c4" fontSize="10" textAnchor="middle">Same current</text>
      <text x="350" y="170" fill="#ff5db1" fontSize="11" textAnchor="middle">Parallel</text>
      <line x1="270" y1="200" x2="310" y2="200" stroke="#ff5db1" strokeWidth="2"/>
      <line x1="310" y1="200" x2="310" y2="240" stroke="#ff5db1" strokeWidth="2"/>
      <line x1="310" y1="220" x2="390" y2="220" stroke="#ff5db1" strokeWidth="2"/>
      <line x1="310" y1="240" x2="390" y2="240" stroke="#ff5db1" strokeWidth="2"/>
      <line x1="390" y1="220" x2="390" y2="240" stroke="#ff5db1" strokeWidth="2"/>
      <line x1="390" y1="230" x2="430" y2="230" stroke="#ff5db1" strokeWidth="2"/>
      <text x="350" y="262" fill="#9bb0c4" fontSize="10" textAnchor="middle">Same voltage</text>
    </svg>
  );
}
export function Ch3Diagram() {
  return (
    <svg viewBox="0 0 500 280" width="100%">
      <text x="250" y="25" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">R · C · D · L Symbols</text>
      <polyline points="50,70 70,70 80,55 95,85 110,55 125,85 135,70 160,70" fill="none" stroke="#ffb0c8" strokeWidth="2.5"/>
      <text x="105" y="100" fill="#ffb0c8" fontSize="11" textAnchor="middle">Resistor (R)</text>
      <line x1="200" y1="55" x2="200" y2="85" stroke="#27d8e8" strokeWidth="2.5"/>
      <line x1="215" y1="55" x2="215" y2="85" stroke="#27d8e8" strokeWidth="2.5"/>
      <line x1="180" y1="70" x2="200" y2="70" stroke="#27d8e8" strokeWidth="2"/>
      <line x1="215" y1="70" x2="235" y2="70" stroke="#27d8e8" strokeWidth="2"/>
      <text x="207" y="100" fill="#27d8e8" fontSize="11" textAnchor="middle">Capacitor (C)</text>
      <polygon points="280,60 280,90 310,75" fill="none" stroke="#73e6a5" strokeWidth="2.5"/>
      <line x1="310" y1="60" x2="310" y2="90" stroke="#73e6a5" strokeWidth="2.5"/>
      <line x1="255" y1="75" x2="280" y2="75" stroke="#73e6a5" strokeWidth="2"/>
      <line x1="310" y1="75" x2="335" y2="75" stroke="#73e6a5" strokeWidth="2"/>
      <text x="295" y="100" fill="#73e6a5" fontSize="11" textAnchor="middle">Diode (D)</text>
      <path d="M370 75 Q378 60 386 75 Q394 60 402 75 Q410 60 418 75 Q426 60 434 75" fill="none" stroke="#ff5db1" strokeWidth="2.5"/>
      <text x="402" y="100" fill="#ff5db1" fontSize="11" textAnchor="middle">Coil (L)</text>
      <text x="250" y="160" fill="#9bb0c4" fontSize="12" textAnchor="middle">Capacitor → DC block, AC pass</text>
      <text x="250" y="185" fill="#9bb0c4" fontSize="12" textAnchor="middle">Diode → A→K one direction</text>
      <text x="250" y="210" fill="#9bb0c4" fontSize="12" textAnchor="middle">Coil → Buck converter energy store</text>
      <text x="250" y="245" fill="#ffb0c8" fontSize="11" textAnchor="middle">Test power off in diode/continuity mode</text>
    </svg>
  );
}
export function Ch4Diagram() {
  return (
    <svg viewBox="0 0 500 280" width="100%">
      <text x="250" y="25" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">MOSFET vs BJT</text>
      <rect x="40" y="50" width="200" height="150" rx="8" fill="none" stroke="#27d8e8"/>
      <text x="140" y="72" fill="#27d8e8" fontSize="11" textAnchor="middle">N-Channel MOSFET</text>
      <line x1="100" y1="120" x2="100" y2="160" stroke="#27d8e8" strokeWidth="3"/>
      <line x1="115" y1="130" x2="115" y2="150" stroke="#27d8e8" strokeWidth="3"/>
      <line x1="115" y1="110" x2="115" y2="125" stroke="#27d8e8" strokeWidth="3"/>
      <line x1="115" y1="155" x2="115" y2="170" stroke="#27d8e8" strokeWidth="3"/>
      <line x1="80" y1="140" x2="100" y2="140" stroke="#27d8e8" strokeWidth="2"/>
      <line x1="115" y1="115" x2="145" y2="115" stroke="#27d8e8" strokeWidth="2"/>
      <line x1="115" y1="165" x2="145" y2="165" stroke="#27d8e8" strokeWidth="2"/>
      <text x="70" y="143" fill="#eef7ff" fontSize="11">G</text>
      <text x="150" y="118" fill="#eef7ff" fontSize="11">D</text>
      <text x="150" y="168" fill="#eef7ff" fontSize="11">S</text>
      <text x="140" y="190" fill="#9bb0c4" fontSize="10" textAnchor="middle">Gate voltage control</text>
      <rect x="260" y="50" width="200" height="150" rx="8" fill="none" stroke="#ff5db1"/>
      <text x="360" y="72" fill="#ff5db1" fontSize="11" textAnchor="middle">NPN BJT</text>
      <line x1="320" y1="120" x2="320" y2="160" stroke="#ff5db1" strokeWidth="3"/>
      <line x1="295" y1="140" x2="320" y2="140" stroke="#ff5db1" strokeWidth="2"/>
      <line x1="320" y1="130" x2="345" y2="115" stroke="#ff5db1" strokeWidth="2"/>
      <line x1="320" y1="150" x2="345" y2="165" stroke="#ff5db1" strokeWidth="2"/>
      <text x="285" y="143" fill="#eef7ff" fontSize="11">B</text>
      <text x="355" y="118" fill="#eef7ff" fontSize="11">C</text>
      <text x="355" y="168" fill="#eef7ff" fontSize="11">E</text>
      <text x="360" y="190" fill="#9bb0c4" fontSize="10" textAnchor="middle">Base current control</text>
      <text x="250" y="235" fill="#73e6a5" fontSize="11" textAnchor="middle">MOSFET: G→D→S | BJT: B→C→E</text>
      <text x="250" y="260" fill="#9bb0c4" fontSize="10" textAnchor="middle">Power path switching = MOSFET (low Rds_on)</text>
    </svg>
  );
}
export function Ch5Diagram() {
  return (
    <svg viewBox="0 0 500 280" width="100%">
      <text x="250" y="25" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Multimeter Probe Placement</text>
      <rect x="30" y="50" width="140" height="180" rx="10" fill="#0b2236" stroke="#27d8e8"/>
      <rect x="50" y="70" width="100" height="60" rx="5" fill="#07111f" stroke="#27d8e8"/>
      <text x="100" y="105" fill="#27d8e8" fontSize="18" textAnchor="middle">5.00V</text>
      <text x="100" y="150" fill="#9bb0c4" fontSize="11" textAnchor="middle">Multimeter</text>
      <text x="100" y="170" fill="#ffb0c8" fontSize="10" textAnchor="middle">DC Voltage Mode</text>
      <circle cx="100" cy="200" r="8" fill="#07111f" stroke="#eef7ff" strokeWidth="2"/>
      <text x="100" y="222" fill="#eef7ff" fontSize="10" textAnchor="middle">Black</text>
      <line x1="108" y1="200" x2="300" y2="200" stroke="#eef7ff" strokeWidth="2"/>
      <text x="310" y="203" fill="#eef7ff" fontSize="11">→ GND (0V)</text>
      <circle cx="100" cy="175" r="8" fill="#ff5db1" stroke="#ff5db1" strokeWidth="2"/>
      <text x="100" y="163" fill="#ff5db1" fontSize="10" textAnchor="middle">Red</text>
      <line x1="108" y1="175" x2="300" y2="175" stroke="#ff5db1" strokeWidth="2"/>
      <text x="310" y="178" fill="#ff5db1" fontSize="11">→ TP (VBUS 5V)</text>
      <rect x="280" y="90" width="200" height="150" rx="8" fill="#0b2236" stroke="#24415a"/>
      <text x="380" y="112" fill="#27d8e8" fontSize="11" textAnchor="middle">MOBILE PCB</text>
      <circle cx="330" cy="150" r="6" fill="#73e6a5"/>
      <text x="330" y="172" fill="#73e6a5" fontSize="10" textAnchor="middle">GND</text>
      <circle cx="400" cy="150" r="6" fill="#ff5db1"/>
      <text x="400" y="172" fill="#ff5db1" fontSize="10" textAnchor="middle">TP_VBUS</text>
      <text x="250" y="265" fill="#9bb0c4" fontSize="11" textAnchor="middle">Power OFF for continuity/diode · Black probe always GND</text>
    </svg>
  );
}

export function Ch6Diagram() {
  return (
    <svg viewBox="0 0 500 320" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">PCB Layers · Via · Ground Plane</text>
      {/* Stacked layers */}
      {[
        { y: 50, label: "Top Layer (Components)", color: "#27d8e8" },
        { y: 82, label: "GND Plane", color: "#73e6a5" },
        { y: 114, label: "Signal Layer 1", color: "#ffb0c8" },
        { y: 146, label: "Power Plane (VPH_PWR)", color: "#ff5db1" },
        { y: 178, label: "Signal Layer 2", color: "#ffb0c8" },
        { y: 210, label: "Bottom Layer (Components)", color: "#27d8e8" },
      ].map((l, i) => (
        <g key={i}>
          <rect x="40" y={l.y} width="240" height="24" fill="#0b2236" stroke={l.color} strokeWidth="1.5" />
          <text x="160" y={l.y + 16} fill={l.color} fontSize="10" textAnchor="middle">{l.label}</text>
        </g>
      ))}
      {/* Via */}
      <line x1="270" y1="60" x2="270" y2="220" stroke="#ff5db1" strokeWidth="3" strokeDasharray="4"/>
      <circle cx="270" cy="60" r="5" fill="#ff5db1"/>
      <circle cx="270" cy="220" r="5" fill="#ff5db1"/>
      <text x="295" y="70" fill="#ff5db1" fontSize="10">Via</text>
      <text x="295" y="85" fill="#9bb0c4" fontSize="9">(connects layers)</text>
      <text x="295" y="105" fill="#9bb0c4" fontSize="9">Open via = break</text>
      {/* Component */}
      <rect x="100" y="30" width="50" height="20" fill="#07111f" stroke="#eef7ff" strokeWidth="1"/>
      <text x="125" y="24" fill="#eef7ff" fontSize="10" textAnchor="middle">IC</text>
      <line x1="125" y1="50" x2="125" y2="70" stroke="#27d8e8" strokeWidth="2"/>
      <text x="380" y="120" fill="#eef7ff" fontSize="11" textAnchor="middle">Track = copper line</text>
      <text x="380" y="145" fill="#9bb0c4" fontSize="10" textAnchor="middle">Power: wide · Signal: thin</text>
      <text x="380" y="180" fill="#73e6a5" fontSize="11" textAnchor="middle">GND Plane = Return path</text>
      <text x="380" y="200" fill="#9bb0c4" fontSize="10" textAnchor="middle">Black probe always here</text>
      <text x="250" y="290" fill="#ffb0c8" fontSize="11" textAnchor="middle">Liquid damage → corrosion → hidden open tracks/vias</text>
      <text x="250" y="310" fill="#9bb0c4" fontSize="10" textAnchor="middle">Jumper wire se open track bypass karo</text>
    </svg>
  );
}

export function Ch7Diagram() {
  return (
    <svg viewBox="0 0 500 300" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Power Path: VBAT → VPH_PWR → PMIC → Rails</text>
      {/* Blocks */}
      <rect x="20" y="55" width="90" height="60" rx="6" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="65" y="80" fill="#73e6a5" fontSize="11" textAnchor="middle">Battery</text>
      <text x="65" y="100" fill="#9bb0c4" fontSize="10" textAnchor="middle">VBAT 3.7-4.4V</text>

      <line x1="110" y1="85" x2="150" y2="85" stroke="#27d8e8" strokeWidth="2" markerEnd="url(#arr)"/>

      <rect x="150" y="55" width="100" height="60" rx="6" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="200" y="78" fill="#ff5db1" fontSize="11" textAnchor="middle">Charging IC</text>
      <text x="200" y="95" fill="#9bb0c4" fontSize="9" textAnchor="middle">VBUS→VBAT</text>
      <text x="200" y="108" fill="#9bb0c4" fontSize="9" textAnchor="middle">(or PMIC)</text>

      <line x1="250" y1="85" x2="290" y2="85" stroke="#27d8e8" strokeWidth="2"/>

      <rect x="290" y="55" width="90" height="60" rx="6" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="335" y="80" fill="#27d8e8" fontSize="11" textAnchor="middle">VPH_PWR</text>
      <text x="335" y="100" fill="#9bb0c4" fontSize="10" textAnchor="middle">~3.8V</text>

      <line x1="380" y1="85" x2="420" y2="85" stroke="#27d8e8" strokeWidth="2"/>

      <rect x="420" y="55" width="65" height="60" rx="6" fill="#07111f" stroke="#ffb0c8" strokeWidth="2"/>
      <text x="452" y="80" fill="#ffb0c8" fontSize="11" textAnchor="middle">PMIC</text>
      <text x="452" y="100" fill="#9bb0c4" fontSize="10" textAnchor="middle">input</text>

      {/* Rails from PMIC */}
      <line x1="452" y1="115" x2="452" y2="150" stroke="#27d8e8" strokeWidth="2"/>
      <line x1="452" y1="150" x2="60" y2="150" stroke="#27d8e8" strokeWidth="2"/>
      {[
        { x: 60, v: "0.8V CPU", c: "#73e6a5" },
        { x: 160, v: "1.1V RAM", c: "#73e6a5" },
        { x: 260, v: "1.8V Logic", c: "#73e6a5" },
        { x: 360, v: "3.3V IO", c: "#73e6a5" },
      ].map((r, i) => (
        <g key={i}>
          <line x1={r.x} y1="150" x2={r.x} y2="185" stroke="#27d8e8" strokeWidth="2"/>
          <rect x={r.x - 30} y="185" width="60" height="30" rx="4" fill="#07111f" stroke={r.c} strokeWidth="1.5"/>
          <text x={r.x} y="205" fill={r.c} fontSize="10" textAnchor="middle">{r.v}</text>
        </g>
      ))}
      <text x="250" y="250" fill="#ffb0c8" fontSize="11" textAnchor="middle">Power Button (PWR_KEY) → PMIC PON → Sequence start</text>
      <text x="250" y="275" fill="#9bb0c4" fontSize="10" textAnchor="middle">Dead phone: VBUS → VBAT → VPH_PWR → PMIC rails check karo</text>
      <defs>
        <marker id="arr" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#27d8e8"/>
        </marker>
      </defs>
    </svg>
  );
}

export function Ch8Diagram() {
  return (
    <svg viewBox="0 0 500 300" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">PMIC: Buck vs LDO</text>
      {/* LDO block */}
      <rect x="20" y="50" width="220" height="180" rx="8" fill="none" stroke="#ff5db1" strokeWidth="2"/>
      <text x="130" y="72" fill="#ff5db1" fontSize="12" textAnchor="middle" fontWeight="bold">LDO (Linear)</text>
      <rect x="45" y="95" width="70" height="40" rx="4" fill="#07111f" stroke="#73e6a5"/>
      <text x="80" y="119" fill="#73e6a5" fontSize="10" textAnchor="middle">Pass</text>
      <text x="80" y="133" fill="#9bb0c4" fontSize="9" textAnchor="middle">Transistor</text>
      <polygon points="130,140 160,110 160,170" fill="#07111f" stroke="#ff5db1"/>
      <text x="145" y="145" fill="#ff5db1" fontSize="9" textAnchor="middle">Error</text>
      <text x="145" y="158" fill="#ff5db1" fontSize="9" textAnchor="middle">Amp</text>
      <rect x="170" y="105" width="55" height="35" rx="4" fill="#07111f" stroke="#ffb0c8"/>
      <text x="197" y="128" fill="#ffb0c8" fontSize="9" textAnchor="middle">V_REF</text>
      <text x="130" y="205" fill="#ffb0c8" fontSize="10" textAnchor="middle">P_loss = (V_IN−V_OUT) × I</text>
      <text x="130" y="222" fill="#9bb0c4" fontSize="9" textAnchor="middle">Heat zyada, output clean</text>

      {/* Buck block */}
      <rect x="260" y="50" width="220" height="180" rx="8" fill="none" stroke="#27d8e8" strokeWidth="2"/>
      <text x="370" y="72" fill="#27d8e8" fontSize="12" textAnchor="middle" fontWeight="bold">Buck (Switching)</text>
      {/* Switch */}
      <line x1="285" y1="100" x2="320" y2="100" stroke="#eef7ff" strokeWidth="2"/>
      <line x1="320" y1="100" x2="345" y2="88" stroke="#73e6a5" strokeWidth="2.5"/>
      <text x="330" y="80" fill="#73e6a5" fontSize="9" textAnchor="middle">MOSFET</text>
      {/* Diode */}
      <line x1="345" y1="100" x2="345" y2="125" stroke="#ff5db1" strokeWidth="2"/>
      <polygon points="335,125 355,125 345,140" fill="none" stroke="#ff5db1"/>
      <text x="355" y="135" fill="#ff5db1" fontSize="9">FD</text>
      {/* Inductor */}
      <path d="M345 100 Q355 88 365 100 Q375 88 385 100 Q395 88 405 100 Q415 88 425 100" fill="none" stroke="#27d8e8" strokeWidth="2"/>
      <text x="385" y="90" fill="#27d8e8" fontSize="10" textAnchor="middle">L</text>
      {/* Cap */}
      <line x1="430" y1="100" x2="430" y2="125" stroke="#73e6a5" strokeWidth="2"/>
      <line x1="422" y1="125" x2="438" y2="125" stroke="#73e6a5" strokeWidth="2.5"/>
      <line x1="422" y1="133" x2="438" y2="133" stroke="#73e6a5" strokeWidth="2.5"/>
      <line x1="430" y1="133" x2="430" y2="160" stroke="#73e6a5" strokeWidth="2"/>
      <text x="445" y="130" fill="#73e6a5" fontSize="10">C_out</text>
      <text x="370" y="205" fill="#27d8e8" fontSize="10" textAnchor="middle">V_OUT = D × V_IN</text>
      <text x="370" y="222" fill="#9bb0c4" fontSize="9" textAnchor="middle">High efficiency (~90%)</text>

      <text x="250" y="265" fill="#73e6a5" fontSize="11" textAnchor="middle">PMIC = Buck (CPU/RAM) + LDO (noise-sensitive rails)</text>
      <text x="250" y="285" fill="#9bb0c4" fontSize="10" textAnchor="middle">Rail short hone par heating + 0V</text>
    </svg>
  );
}

export function Ch9Diagram() {
  return (
    <svg viewBox="0 0 500 280" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Charging Path & Type-C CC Lines</text>
      {/* USB port */}
      <rect x="20" y="55" width="70" height="70" rx="6" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="55" y="80" fill="#27d8e8" fontSize="11" textAnchor="middle">USB-C</text>
      <text x="55" y="95" fill="#9bb0c4" fontSize="9" textAnchor="middle">Port</text>
      <text x="55" y="110" fill="#ffb0c8" fontSize="9" textAnchor="middle">VBUS 5V</text>

      {/* VBUS line */}
      <line x1="90" y1="75" x2="160" y2="75" stroke="#ff5db1" strokeWidth="2"/>
      <text x="125" y="70" fill="#ff5db1" fontSize="10" textAnchor="middle">VBUS 5V</text>

      {/* Fuse */}
      <rect x="160" y="62" width="45" height="26" rx="4" fill="#07111f" stroke="#ffb0c8" strokeWidth="1.5"/>
      <text x="182" y="80" fill="#ffb0c8" fontSize="10" textAnchor="middle">Fuse</text>

      <line x1="205" y1="75" x2="245" y2="75" stroke="#27d8e8" strokeWidth="2"/>

      {/* Charging IC */}
      <rect x="245" y="55" width="110" height="90" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="300" y="80" fill="#ff5db1" fontSize="12" textAnchor="middle">Charging IC</text>
      <text x="300" y="98" fill="#9bb0c4" fontSize="9" textAnchor="middle">(Tristar/Hydra)</text>
      <text x="300" y="115" fill="#9bb0c4" fontSize="9" textAnchor="middle">VBUS → VBAT</text>
      <text x="300" y="132" fill="#9bb0c4" fontSize="9" textAnchor="middle">CC/CV profile</text>

      {/* To battery */}
      <line x1="355" y1="100" x2="400" y2="100" stroke="#27d8e8" strokeWidth="2"/>
      <text x="378" y="95" fill="#27d8e8" fontSize="10" textAnchor="middle">VBAT 3.8V</text>
      <rect x="400" y="75" width="80" height="55" rx="6" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="440" y="100" fill="#73e6a5" fontSize="12" textAnchor="middle">Battery</text>
      <text x="440" y="118" fill="#9bb0c4" fontSize="9" textAnchor="middle">3.7-4.4V</text>

      {/* CC line */}
      <line x1="55" y1="115" x2="55" y2="165" stroke="#ff5db1" strokeWidth="2"/>
      <line x1="55" y1="165" x2="160" y2="165" stroke="#ff5db1" strokeWidth="2"/>
      <text x="110" y="160" fill="#ff5db1" fontSize="10" textAnchor="middle">CC1 / CC2 (1.65V)</text>
      <text x="110" y="185" fill="#9bb0c4" fontSize="9" textAnchor="middle">Charger detect</text>

      <text x="250" y="215" fill="#73e6a5" fontSize="11" textAnchor="middle">Charging flow: VBUS → Fuse → Charging IC → VBAT → Battery</text>
      <text x="250" y="238" fill="#9bb0c4" fontSize="10" textAnchor="middle">CC line 1.65V expected — open/short par charger detect nahi hoga</text>
      <text x="250" y="260" fill="#ffb0c8" fontSize="10" textAnchor="middle">VBUS 5V OK + battery charge nahi = Charging IC ya fuse check</text>
    </svg>
  );
}

export function Ch10Diagram() {
  return (
    <svg viewBox="0 0 500 300" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">CPU · RAM · Storage & Boot Order</text>
      {/* CPU */}
      <rect x="40" y="55" width="120" height="80" rx="8" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="100" y="90" fill="#27d8e8" fontSize="12" textAnchor="middle">CPU (SoC)</text>
      <text x="100" y="110" fill="#9bb0c4" fontSize="9" textAnchor="middle">core 0.8V</text>
      <text x="100" y="125" fill="#9bb0c4" fontSize="9" textAnchor="middle">IO 1.8V</text>

      <line x1="160" y1="95" x2="200" y2="95" stroke="#27d8e8" strokeWidth="2"/>
      <text x="180" y="88" fill="#27d8e8" fontSize="9" textAnchor="middle">DDR</text>

      {/* RAM */}
      <rect x="200" y="55" width="90" height="80" rx="8" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="245" y="90" fill="#73e6a5" fontSize="11" textAnchor="middle">RAM</text>
      <text x="245" y="105" fill="#9bb0c4" fontSize="9" textAnchor="middle">LPDDR</text>
      <text x="245" y="120" fill="#9bb0c4" fontSize="9" textAnchor="middle">VDD2 1.1V</text>
      <text x="245" y="132" fill="#9bb0c4" fontSize="9" textAnchor="middle">VDDQ 0.6V</text>

      <line x1="100" y1="135" x2="100" y2="175" stroke="#27d8e8" strokeWidth="2"/>
      <text x="80" y="160" fill="#27d8e8" fontSize="9" textAnchor="middle">UFS/eMMC</text>

      {/* Storage */}
      <rect x="40" y="175" width="120" height="70" rx="8" fill="#07111f" stroke="#ffb0c8" strokeWidth="2"/>
      <text x="100" y="205" fill="#ffb0c8" fontSize="11" textAnchor="middle">Storage</text>
      <text x="100" y="220" fill="#9bb0c4" fontSize="9" textAnchor="middle">UFS: VCC 2.8V</text>
      <text x="100" y="232" fill="#9bb0c4" fontSize="9" textAnchor="middle">eMMC: VCC 2.8V</text>

      {/* Boot order */}
      <rect x="320" y="55" width="160" height="190" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="400" y="78" fill="#ff5db1" fontSize="12" textAnchor="middle" fontWeight="bold">Boot Order</text>
      {[
        "1. PBL (ROM)",
        "2. RAM init",
        "3. Storage read",
        "4. XBL / ABL",
        "5. Kernel",
        "6. Android OS",
      ].map((s, i) => (
        <text key={i} x="335" y={105 + i * 25} fill="#eef7ff" fontSize="11">{s}</text>
      ))}

      <text x="250" y="275" fill="#9bb0c4" fontSize="10" textAnchor="middle">Boot fail stage UART log mein dikhta hai</text>
      <text x="250" y="292" fill="#ffb0c8" fontSize="10" textAnchor="middle">DDR training fail = RAM/rails · UFS timeout = storage/rails</text>
    </svg>
  );
}

export function Ch11Diagram() {
  return (
    <svg viewBox="0 0 500 300" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Clock · Reset · Boot Sequence</text>
      {/* 32.768 kHz */}
      <rect x="20" y="50" width="140" height="60" rx="6" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="90" y="75" fill="#73e6a5" fontSize="11" textAnchor="middle">32.768 kHz</text>
      <text x="90" y="92" fill="#9bb0c4" fontSize="9" textAnchor="middle">RTC Clock</text>
      <text x="90" y="105" fill="#9bb0c4" fontSize="9" textAnchor="middle">(always-on)</text>
      {/* 19.2 MHz */}
      <rect x="180" y="50" width="140" height="60" rx="6" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="250" y="75" fill="#27d8e8" fontSize="11" textAnchor="middle">19.2 / 38.4 MHz</text>
      <text x="250" y="92" fill="#9bb0c4" fontSize="9" textAnchor="middle">Main XO Crystal</text>
      <text x="250" y="105" fill="#9bb0c4" fontSize="9" textAnchor="middle">→ CPU clock</text>
      {/* PLL */}
      <rect x="340" y="50" width="140" height="60" rx="6" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="410" y="75" fill="#ff5db1" fontSize="11" textAnchor="middle">PLL</text>
      <text x="410" y="92" fill="#9bb0c4" fontSize="9" textAnchor="middle">Multiply ×100</text>
      <text x="410" y="105" fill="#9bb0c4" fontSize="9" textAnchor="middle">→ 1.8 GHz</text>
      <line x1="160" y1="80" x2="180" y2="80" stroke="#24415a" strokeWidth="1.5"/>
      <line x1="320" y1="80" x2="340" y2="80" stroke="#24415a" strokeWidth="1.5"/>

      {/* Reset */}
      <rect x="20" y="130" width="460" height="35" rx="6" fill="#07111f" stroke="#ffb0c8" strokeWidth="1.5"/>
      <text x="250" y="153" fill="#ffb0c8" fontSize="11" textAnchor="middle">POR (Power-On Reset) — active low → high = CPU start</text>

      {/* Boot sequence */}
      <text x="250" y="195" fill="#27d8e8" fontSize="12" textAnchor="middle" fontWeight="bold">Boot Sequence</text>
      {[
        { x: 50, l: "PBL", s: "ROM" },
        { x: 145, l: "XBL", s: "DRAM" },
        { x: 240, l: "ABL", s: "Boot load" },
        { x: 335, l: "Kernel", s: "Linux" },
        { x: 430, l: "Android", s: "OS" },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x - 40} y="215" width="80" height="45" rx="6" fill="#07111f" stroke="#27d8e8" strokeWidth="1.5"/>
          <text x={b.x} y="235" fill="#27d8e8" fontSize="11" textAnchor="middle">{b.l}</text>
          <text x={b.x} y="250" fill="#9bb0c4" fontSize="9" textAnchor="middle">{b.s}</text>
          {i < 4 && (
            <line x1={b.x + 40} y1="237" x2={b.x + 55} y2="237" stroke="#73e6a5" strokeWidth="2"/>
          )}
        </g>
      ))}
      <text x="250" y="285" fill="#ffb0c8" fontSize="10" textAnchor="middle">UART log: PBL Start → DDR training → Storage → Kernel</text>
    </svg>
  );
}

export function Ch12Diagram() {
  return (
    <svg viewBox="0 0 500 320" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Communication Buses</text>

      {/* I2C */}
      <rect x="20" y="50" width="220" height="105" rx="8" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="130" y="72" fill="#27d8e8" fontSize="12" textAnchor="middle" fontWeight="bold">I2C / SPMI</text>
      <line x1="40" y1="95" x2="220" y2="95" stroke="#eef7ff" strokeWidth="2"/>
      <line x1="40" y1="115" x2="220" y2="115" stroke="#73e6a5" strokeWidth="2"/>
      <text x="230" y="98" fill="#eef7ff" fontSize="10">SDA</text>
      <text x="230" y="118" fill="#73e6a5" fontSize="10">SCL</text>
      <text x="130" y="145" fill="#9bb0c4" fontSize="9" textAnchor="middle">2-wire · pull-up resistors · 1.8V · CPU↔PMIC</text>

      {/* SPI */}
      <rect x="260" y="50" width="220" height="105" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="370" y="72" fill="#ff5db1" fontSize="12" textAnchor="middle" fontWeight="bold">SPI</text>
      {["MOSI", "MISO", "CLK", "CS"].map((s, i) => (
        <g key={s}>
          <line x1="280" y1={90 + i * 14} x2="440" y2={90 + i * 14} stroke="#ffb0c8" strokeWidth="1.5"/>
          <text x="275" y={93 + i * 14} fill="#ffb0c8" fontSize="9">{s}</text>
        </g>
      ))}
      <text x="370" y="145" fill="#9bb0c4" fontSize="9" textAnchor="middle">4-wire · fast · touch/sensor</text>

      {/* UART */}
      <rect x="20" y="175" width="220" height="115" rx="8" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="130" y="197" fill="#73e6a5" fontSize="12" textAnchor="middle" fontWeight="bold">UART (Boot Logs)</text>
      <line x1="40" y1="225" x2="220" y2="225" stroke="#73e6a5" strokeWidth="2"/>
      <text x="230" y="228" fill="#73e6a5" fontSize="10">TX</text>
      <line x1="40" y1="245" x2="220" y2="245" stroke="#eef7ff" strokeWidth="2"/>
      <text x="230" y="248" fill="#eef7ff" fontSize="10">RX</text>
      <line x1="40" y1="265" x2="220" y2="265" stroke="#9bb0c4" strokeWidth="2"/>
      <text x="230" y="268" fill="#9bb0c4" fontSize="10">GND</text>
      <text x="130" y="285" fill="#9bb0c4" fontSize="9" textAnchor="middle">Baud 1152000 · adapter RX→board TX · VCC नहीं</text>

      {/* MIPI */}
      <rect x="260" y="175" width="220" height="115" rx="8" fill="#07111f" stroke="#ffb0c8" strokeWidth="2"/>
      <text x="370" y="197" fill="#ffb0c8" fontSize="12" textAnchor="middle" fontWeight="bold">MIPI (Differential)</text>
      {[
        { y: 225, l: "DSI → Display" },
        { y: 245, l: "CSI → Camera" },
        { y: 265, l: "M-PHY → UFS" },
      ].map((r) => (
        <g key={r.l}>
          <line x1="280" y1={r.y - 5} x2="440" y2={r.y - 5} stroke="#27d8e8" strokeWidth="1.5"/>
          <line x1="280" y1={r.y + 5} x2="440" y2={r.y + 5} stroke="#ff5db1" strokeWidth="1.5"/>
          <text x="370" y={r.y + 20} fill="#9bb0c4" fontSize="9" textAnchor="middle">{r.l}</text>
        </g>
      ))}
    </svg>
  );
}

export function Ch13Diagram() {
  return (
    <svg viewBox="0 0 500 280" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Schematic Reading</text>

      {/* VBUS path */}
      <rect x="20" y="50" width="80" height="50" rx="6" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="60" y="75" fill="#ff5db1" fontSize="11" textAnchor="middle">USB Port</text>
      <text x="60" y="90" fill="#9bb0c4" fontSize="9" textAnchor="middle">J1</text>

      <line x1="100" y1="75" x2="140" y2="75" stroke="#27d8e8" strokeWidth="2"/>
      <text x="120" y="68" fill="#27d8e8" fontSize="9" textAnchor="middle">VBUS</text>

      <rect x="140" y="62" width="55" height="26" rx="4" fill="#07111f" stroke="#ffb0c8"/>
      <text x="167" y="80" fill="#ffb0c8" fontSize="10" textAnchor="middle">F1 Fuse</text>

      <line x1="195" y1="75" x2="235" y2="75" stroke="#27d8e8" strokeWidth="2"/>
      <text x="215" y="68" fill="#27d8e8" fontSize="9" textAnchor="middle">VCHG</text>

      <rect x="235" y="55" width="120" height="90" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="295" y="80" fill="#ff5db1" fontSize="12" textAnchor="middle">U1 Charging IC</text>
      <text x="255" y="100" fill="#eef7ff" fontSize="10">pin 1 VIN</text>
      <text x="255" y="115" fill="#eef7ff" fontSize="10">pin 4 VBAT</text>
      <text x="255" y="130" fill="#eef7ff" fontSize="10">pin 8 GND</text>

      {/* Test Points */}
      <circle cx="120" cy="75" r="4" fill="#73e6a5"/>
      <text x="120" y="105" fill="#73e6a5" fontSize="9" textAnchor="middle">TP_VBUS</text>

      <circle cx="215" cy="75" r="4" fill="#73e6a5"/>
      <text x="215" y="105" fill="#73e6a5" fontSize="9" textAnchor="middle">TP_VCHG</text>

      <circle cx="295" cy="155" r="4" fill="#73e6a5"/>
      <text x="295" y="175" fill="#73e6a5" fontSize="9" textAnchor="middle">TP_VBAT</text>

      {/* Net labels */}
      <text x="400" y="100" fill="#27d8e8" fontSize="11" textAnchor="middle">Net Names (Same = Connected)</text>
      <text x="400" y="125" fill="#9bb0c4" fontSize="10" textAnchor="middle">Android: VBUS, VPH_PWR, VREG_Lx</text>
      <text x="400" y="145" fill="#9bb0c4" fontSize="10" textAnchor="middle">iPhone: PP_VDD_MAIN, PP1V8, PP_BATT_VCC</text>

      <text x="250" y="215" fill="#73e6a5" fontSize="11" textAnchor="middle">Trace: Schematic → Boardview → Datasheet → Multimeter</text>
      <text x="250" y="240" fill="#9bb0c4" fontSize="10" textAnchor="middle">Designators: R(resistor) C(cap) L(coil) D(diode) Q(transistor)</text>
      <text x="250" y="260" fill="#9bb0c4" fontSize="10" textAnchor="middle">U(IC) TP(test point) J(connector) F(fuse)</text>
    </svg>
  );
}

export function Ch14Diagram() {
  return (
    <svg viewBox="0 0 500 300" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Boardview (Physical PCB)</text>
      <rect x="40" y="45" width="200" height="220" rx="12" fill="#0b2236" stroke="#27d8e8" strokeWidth="2"/>
      {/* IC blocks */}
      <rect x="60" y="65" width="60" height="50" rx="4" fill="#07111f" stroke="#ff5db1" strokeWidth="1.5"/>
      <text x="90" y="95" fill="#ff5db1" fontSize="10" textAnchor="middle">PMIC</text>
      <rect x="150" y="65" width="70" height="60" rx="4" fill="#07111f" stroke="#ffb0c8" strokeWidth="1.5"/>
      <text x="185" y="100" fill="#ffb0c8" fontSize="10" textAnchor="middle">CPU+RAM</text>
      <rect x="60" y="140" width="80" height="45" rx="4" fill="#07111f" stroke="#73e6a5" strokeWidth="1.5"/>
      <text x="100" y="165" fill="#73e6a5" fontSize="10" textAnchor="middle">Charging IC</text>
      <rect x="150" y="150" width="70" height="45" rx="4" fill="#07111f" stroke="#73e6a5" strokeWidth="1.5"/>
      <text x="185" y="175" fill="#73e6a5" fontSize="10" textAnchor="middle">UFS/eMMC</text>
      {/* TPs */}
      <circle cx="90" cy="210" r="6" fill="#27d8e8"/>
      <text x="90" y="235" fill="#27d8e8" fontSize="9" textAnchor="middle">TP_VBUS</text>
      <circle cx="185" cy="210" r="6" fill="#27d8e8"/>
      <text x="185" y="235" fill="#27d8e8" fontSize="9" textAnchor="middle">TP_VPH</text>
      {/* Track highlights */}
      <line x1="90" y1="130" x2="90" y2="200" stroke="#27d8e8" strokeWidth="2" strokeDasharray="3"/>
      <text x="140" y="255" fill="#9bb0c4" fontSize="9" textAnchor="middle">Net highlighted = all connected points glow</text>

      {/* Right info panel */}
      <rect x="260" y="45" width="220" height="220" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="370" y="70" fill="#ff5db1" fontSize="12" textAnchor="middle" fontWeight="bold">Boardview Features</text>
      {[
        "• Net highlight (VBUS, VPH_PWR)",
        "• Component search (C1234)",
        "• IC search (PM660)",
        "• Test Point locate",
        "• Via layer view",
        "• Ground plane map",
        "• Actual track path",
      ].map((s, i) => (
        <text key={i} x="275" y={100 + i * 22} fill="#eef7ff" fontSize="10">{s}</text>
      ))}
      <text x="370" y="255" fill="#73e6a5" fontSize="10" textAnchor="middle">Tools: XinZhiZao · ZXW · WUXINJI</text>
    </svg>
  );
}

export function Ch15Diagram() {
  return (
    <svg viewBox="0 0 500 340" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Dead Phone Diagnosis Flow</text>
      {/* Step boxes */}
      {[
        { y: 45, n: "1", t: "Battery", v: "VBAT 3.7–4.4V?" },
        { y: 95, n: "2", t: "VBUS", v: "5V at USB port?" },
        { y: 145, n: "3", t: "Fuse", v: "Continuity beep?" },
        { y: 195, n: "4", t: "VPH_PWR", v: "3.8V present?" },
        { y: 245, n: "5", t: "PMIC Rails", v: "0.8/1.1/1.8V?" },
      ].map((b) => (
        <g key={b.n}>
          <rect x="40" y={b.y} width="200" height="38" rx="6" fill="#07111f" stroke="#27d8e8" strokeWidth="1.5"/>
          <circle cx="65" cy={b.y + 19} r="12" fill="#27d8e8"/>
          <text x="65" y={b.y + 24} fill="#06121c" fontSize="12" textAnchor="middle" fontWeight="bold">{b.n}</text>
          <text x="90" y={b.y + 17} fill="#27d8e8" fontSize="11">{b.t}</text>
          <text x="90" y={b.y + 31} fill="#9bb0c4" fontSize="9">{b.v}</text>
          {b.n !== "5" && (
            <line x1="240" y1={b.y + 19} x2="240" y2={b.y + 38} stroke="#73e6a5" strokeWidth="2"/>
          )}
        </g>
      ))}
      <line x1="140" y1="283" x2="140" y2="300" stroke="#73e6a5" strokeWidth="2"/>

      {/* Final check */}
      <rect x="270" y="45" width="200" height="120" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="370" y="70" fill="#ff5db1" fontSize="12" textAnchor="middle" fontWeight="bold">UART Boot Log</text>
      <text x="280" y="95" fill="#eef7ff" fontSize="10">• PBL Start → CPU alive</text>
      <text x="280" y="112" fill="#eef7ff" fontSize="10">• DDR training → RAM init</text>
      <text x="280" y="129" fill="#eef7ff" fontSize="10">• UFS link → Storage</text>
      <text x="280" y="146" fill="#eef7ff" fontSize="10">• No log → CPU/clock/reset</text>

      <rect x="270" y="175" width="200" height="90" rx="8" fill="#07111f" stroke="#ffb0c8" strokeWidth="2"/>
      <text x="370" y="200" fill="#ffb0c8" fontSize="12" textAnchor="middle" fontWeight="bold">Current Test</text>
      <text x="280" y="222" fill="#eef7ff" fontSize="10">• 0mA = no power</text>
      <text x="280" y="238" fill="#eef7ff" fontSize="10">• High constant = short</text>
      <text x="280" y="254" fill="#eef7ff" fontSize="10">• Spike+0 = boot attempt</text>

      <text x="250" y="320" fill="#9bb0c4" fontSize="10" textAnchor="middle">Every step fail par us path ko trace karo (schematic + boardview)</text>
    </svg>
  );
}

export function Ch16Diagram() {
  return (
    <svg viewBox="0 0 500 310" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Short Circuit Diagnosis</text>
      {/* Rail with short */}
      <line x1="40" y1="70" x2="460" y2="70" stroke="#ff5db1" strokeWidth="3"/>
      <text x="250" y="58" fill="#ff5db1" fontSize="11" textAnchor="middle">VPH_PWR Rail (3.8V expected)</text>
      {/* GND */}
      <line x1="40" y1="240" x2="460" y2="240" stroke="#73e6a5" strokeWidth="3"/>
      <text x="250" y="262" fill="#73e6a5" fontSize="11" textAnchor="middle">GND Plane</text>
      {/* Components */}
      <rect x="100" y="90" width="70" height="40" rx="4" fill="#07111f" stroke="#27d8e8"/>
      <text x="135" y="115" fill="#27d8e8" fontSize="10" textAnchor="middle">Cap C1</text>
      <rect x="210" y="90" width="70" height="40" rx="4" fill="#07111f" stroke="#27d8e8"/>
      <text x="245" y="115" fill="#27d8e8" fontSize="10" textAnchor="middle">Cap C2</text>
      <rect x="320" y="90" width="70" height="40" rx="4" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="355" y="115" fill="#ff5db1" fontSize="10" textAnchor="middle">Cap C3 ⚡</text>
      {/* Short connection */}
      <line x1="355" y1="130" x2="355" y2="240" stroke="#ff5db1" strokeWidth="3" strokeDasharray="4"/>
      <text x="385" y="175" fill="#ff5db1" fontSize="10">Short 0Ω</text>
      <text x="385" y="190" fill="#ff5db1" fontSize="9">(beep on continuity)</text>
      {/* Hot spot */}
      <circle cx="355" cy="115" r="28" fill="none" stroke="#ff5db1" strokeDasharray="3" opacity="0.6"/>
      <text x="355" y="68" fill="#ffb0c8" fontSize="9" textAnchor="middle">🔥 Hot Spot</text>

      {/* Methods */}
      <text x="250" y="285" fill="#9bb0c4" fontSize="10" textAnchor="middle">Methods: Continuity (beep) · Diode (0V) · Thermal (hot spot) · Current</text>
      <text x="250" y="302" fill="#73e6a5" fontSize="10" textAnchor="middle">Fix: Shorted cap remove → rail wapas → replace cap</text>
    </svg>
  );
}

export function Ch17Diagram() {
  return (
    <svg viewBox="0 0 500 310" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Display · Backlight · Touch</text>
      {/* CPU to Display IC */}
      <rect x="20" y="55" width="80" height="50" rx="6" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="60" y="85" fill="#27d8e8" fontSize="11" textAnchor="middle">CPU</text>
      <line x1="100" y1="80" x2="130" y2="80" stroke="#27d8e8" strokeWidth="2"/>
      <rect x="130" y="55" width="100" height="50" rx="6" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="180" y="78" fill="#ff5db1" fontSize="11" textAnchor="middle">Display IC</text>
      <text x="180" y="94" fill="#9bb0c4" fontSize="9" textAnchor="middle">MIPI DSI</text>
      <line x1="230" y1="80" x2="270" y2="80" stroke="#27d8e8" strokeWidth="2"/>
      <rect x="270" y="55" width="100" height="50" rx="6" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="320" y="78" fill="#73e6a5" fontSize="11" textAnchor="middle">Connector</text>
      <text x="320" y="94" fill="#9bb0c4" fontSize="9" textAnchor="middle">J_DISP</text>
      <line x1="370" y1="80" x2="410" y2="80" stroke="#27d8e8" strokeWidth="2"/>
      <rect x="410" y="55" width="70" height="50" rx="6" fill="#07111f" stroke="#ffb0c8" strokeWidth="2"/>
      <text x="445" y="80" fill="#ffb0c8" fontSize="11" textAnchor="middle">Panel</text>
      <text x="445" y="94" fill="#9bb0c4" fontSize="9" textAnchor="middle">LCD/OLED</text>

      {/* Backlight */}
      <rect x="20" y="135" width="200" height="75" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="120" y="155" fill="#ff5db1" fontSize="11" textAnchor="middle" fontWeight="bold">Backlight Boost (LCD)</text>
      <text x="30" y="175" fill="#eef7ff" fontSize="10">3.8V → Boost IC → 15–20V</text>
      <text x="30" y="192" fill="#9bb0c4" fontSize="10">BL_EN signal (CPU/Display IC)</text>
      <text x="30" y="206" fill="#9bb0c4" fontSize="9">Inductor + Diode + Cap</text>

      {/* Touch */}
      <rect x="250" y="135" width="230" height="75" rx="8" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="365" y="155" fill="#27d8e8" fontSize="11" textAnchor="middle" fontWeight="bold">Touch Circuit</text>
      <text x="260" y="175" fill="#eef7ff" fontSize="10">Touch Panel → Touch IC → I2C/SPI → CPU</text>
      <text x="260" y="192" fill="#9bb0c4" fontSize="10">Rails: 1.8V / 3.3V · INT/RESET signals</text>
      <text x="260" y="206" fill="#9bb0c4" fontSize="9">Connector corrosion common fault</text>

      <text x="250" y="245" fill="#73e6a5" fontSize="11" textAnchor="middle">Black screen + backlight ON → MIPI / Display IC / Connector</text>
      <text x="250" y="265" fill="#ffb0c8" fontSize="11" textAnchor="middle">Black screen + no backlight → Boost circuit / BL_EN</text>
      <text x="250" y="290" fill="#9bb0c4" fontSize="10" textAnchor="middle">Check: connector reseat → rails → boost → MIPI lanes</text>
    </svg>
  );
}

export function Ch18Diagram() {
  return (
    <svg viewBox="0 0 500 320" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Audio · RF · SIM · Camera</text>

      {/* Audio */}
      <rect x="20" y="50" width="220" height="80" rx="8" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="130" y="70" fill="#73e6a5" fontSize="11" textAnchor="middle" fontWeight="bold">Audio Path</text>
      <text x="30" y="90" fill="#eef7ff" fontSize="10">Codec IC → Amp → Speaker (4-8Ω)</text>
      <text x="30" y="106" fill="#9bb0c4" fontSize="10">Mic: bias ~2V differential</text>
      <text x="30" y="120" fill="#9bb0c4" fontSize="9">Rails: 1.8V, 3.3V</text>

      {/* RF */}
      <rect x="260" y="50" width="220" height="80" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="370" y="70" fill="#ff5db1" fontSize="11" textAnchor="middle" fontWeight="bold">RF Section</text>
      <text x="270" y="90" fill="#eef7ff" fontSize="10">Antenna → Switch → PA → Transceiver</text>
      <text x="270" y="106" fill="#9bb0c4" fontSize="10">→ Baseband (CPU)</text>
      <text x="270" y="120" fill="#9bb0c4" fontSize="9">PA VCC + MIPI RFFE control</text>

      {/* SIM */}
      <rect x="20" y="150" width="220" height="110" rx="8" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="130" y="170" fill="#27d8e8" fontSize="11" textAnchor="middle" fontWeight="bold">SIM Pins</text>
      {[
        { y: 190, l: "VCC (1.8V / 3V)" },
        { y: 205, l: "RST (Reset)" },
        { y: 220, l: "CLK (Clock)" },
        { y: 235, l: "I/O (Data — bidirectional)" },
        { y: 250, l: "GND" },
      ].map((p) => (
        <text key={p.l} x="30" y={p.y} fill="#eef7ff" fontSize="10">• {p.l}</text>
      ))}

      {/* Camera */}
      <rect x="260" y="150" width="220" height="110" rx="8" fill="#07111f" stroke="#ffb0c8" strokeWidth="2"/>
      <text x="370" y="170" fill="#ffb0c8" fontSize="11" textAnchor="middle" fontWeight="bold">Camera Module</text>
      <text x="270" y="192" fill="#eef7ff" fontSize="10">Data: MIPI CSI (differential lanes)</text>
      <text x="270" y="208" fill="#eef7ff" fontSize="10">Control: I2C (focus, settings)</text>
      <text x="270" y="224" fill="#9bb0c4" fontSize="10">Rails: 1.8V, 2.8V, 1.2V</text>
      <text x="270" y="240" fill="#9bb0c4" fontSize="9">No camera → connector, rails, CSI lanes</text>

      <text x="250" y="285" fill="#73e6a5" fontSize="10" textAnchor="middle">Sensors (prox/light/fingerprint) → I2C bus + power + flex</text>
      <text x="250" y="305" fill="#9bb0c4" fontSize="10" textAnchor="middle">Diagnosis order: Connector → Rails → Bus lines → IC</text>
    </svg>
  );
}

export function Ch19Diagram() {
  return (
    <svg viewBox="0 0 500 310" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Bootloop · Dead Boot · Flash Modes</text>

      {/* Modes */}
      <rect x="20" y="50" width="140" height="80" rx="8" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="90" y="72" fill="#73e6a5" fontSize="11" textAnchor="middle" fontWeight="bold">Recovery</text>
      <text x="30" y="92" fill="#eef7ff" fontSize="10">Vol Down + Power</text>
      <text x="30" y="108" fill="#9bb0c4" fontSize="9">Wipe cache / Factory reset</text>
      <text x="30" y="120" fill="#9bb0c4" fontSize="9">ADB sideload</text>

      <rect x="180" y="50" width="140" height="80" rx="8" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="250" y="72" fill="#27d8e8" fontSize="11" textAnchor="middle" fontWeight="bold">Fastboot</text>
      <text x="190" y="92" fill="#eef7ff" fontSize="10">PC se commands</text>
      <text x="190" y="108" fill="#9bb0c4" fontSize="9">fastboot flash</text>
      <text x="190" y="120" fill="#9bb0c4" fontSize="9">Partition direct flash</text>

      <rect x="340" y="50" width="140" height="80" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="410" y="72" fill="#ff5db1" fontSize="11" textAnchor="middle" fontWeight="bold">EDL / Preloader</text>
      <text x="350" y="92" fill="#eef7ff" fontSize="10">Qualcomm: 9008</text>
      <text x="350" y="108" fill="#9bb0c4" fontSize="9">MTK: Preloader</text>
      <text x="350" y="120" fill="#9bb0c4" fontSize="9">Lowest level mode</text>

      {/* Flash tools */}
      <rect x="20" y="155" width="460" height="70" rx="8" fill="#07111f" stroke="#ffb0c8" strokeWidth="2"/>
      <text x="250" y="177" fill="#ffb0c8" fontSize="11" textAnchor="middle" fontWeight="bold">Flash Tools</text>
      <text x="35" y="198" fill="#eef7ff" fontSize="10">Qualcomm: QFIL / QPST</text>
      <text x="200" y="198" fill="#eef7ff" fontSize="10">MTK: SP Flash Tool</text>
      <text x="370" y="198" fill="#eef7ff" fontSize="10">Samsung: Odin</text>
      <text x="35" y="215" fill="#9bb0c4" fontSize="9">Xiaomi: MiFlash · Pixel: fastboot factory image</text>

      {/* Symptoms */}
      <text x="250" y="250" fill="#73e6a5" fontSize="11" textAnchor="middle">Bootloop = firmware/system corrupt → recovery/fastboot flash</text>
      <text x="250" y="270" fill="#ffb0c8" fontSize="11" textAnchor="middle">EDL detect + black screen = firmware dead boot (recoverable)</text>
      <text x="250" y="290" fill="#9bb0c4" fontSize="10" textAnchor="middle">No EDL/Preloader detect = hardware fault (rails/CPU/storage)</text>
    </svg>
  );
}

export function Ch20Diagram() {
  return (
    <svg viewBox="0 0 500 320" width="100%">
      <text x="250" y="22" fill="#27d8e8" fontSize="14" textAnchor="middle" fontWeight="bold">Advanced Fault Analysis</text>

      {/* Primary vs secondary short */}
      <rect x="20" y="50" width="220" height="95" rx="8" fill="#07111f" stroke="#ff5db1" strokeWidth="2"/>
      <text x="130" y="72" fill="#ff5db1" fontSize="11" textAnchor="middle" fontWeight="bold">Multi-Rail Short</text>
      <text x="30" y="92" fill="#eef7ff" fontSize="10">1. Primary: VPH_PWR / VBAT</text>
      <text x="30" y="108" fill="#9bb0c4" fontSize="10">   Check first (input rail)</text>
      <text x="30" y="126" fill="#eef7ff" fontSize="10">2. Secondary: PMIC outputs</text>
      <text x="30" y="140" fill="#9bb0c4" fontSize="9">   Only if primary OK</text>

      {/* Thermal */}
      <rect x="260" y="50" width="220" height="95" rx="8" fill="#07111f" stroke="#27d8e8" strokeWidth="2"/>
      <text x="370" y="72" fill="#27d8e8" fontSize="11" textAnchor="middle" fontWeight="bold">Thermal Patterns</text>
      <text x="270" y="92" fill="#eef7ff" fontSize="10">• Instant heat = short</text>
      <text x="270" y="108" fill="#eef7ff" fontSize="10">• Gradual heat = leaky/overload</text>
      <text x="270" y="124" fill="#eef7ff" fontSize="10">• Local hot spot = component</text>
      <text x="270" y="140" fill="#9bb0c4" fontSize="9">Thermal cam / freeze spray</text>

      {/* BGA / PoP */}
      <rect x="20" y="160" width="220" height="100" rx="8" fill="#07111f" stroke="#73e6a5" strokeWidth="2"/>
      <text x="130" y="182" fill="#73e6a5" fontSize="11" textAnchor="middle" fontWeight="bold">BGA / PoP Rework</text>
      <text x="30" y="202" fill="#eef7ff" fontSize="10">• Hot air 350–400°C</text>
      <text x="30" y="218" fill="#eef7ff" fontSize="10">• Flux + stencil + reflow</text>
      <text x="30" y="234" fill="#eef7ff" fontSize="10">• CPU+RAM sandwich (PoP)</text>
      <text x="30" y="250" fill="#9bb0c4" fontSize="9">Intermittent fault = cold solder</text>

      {/* Liquid / Jumper */}
      <rect x="260" y="160" width="220" height="100" rx="8" fill="#07111f" stroke="#ffb0c8" strokeWidth="2"/>
      <text x="370" y="182" fill="#ffb0c8" fontSize="11" textAnchor="middle" fontWeight="bold">Liquid & Track Repair</text>
      <text x="270" y="202" fill="#eef7ff" fontSize="10">• Ultrasonic clean (IPA)</text>
      <text x="270" y="218" fill="#eef7ff" fontSize="10">• Green/white deposit = corrosion</text>
      <text x="270" y="234" fill="#eef7ff" fontSize="10">• Jumper wire bypass (0.05mm)</text>
      <text x="270" y="250" fill="#9bb0c4" fontSize="9">Pad rebuild with copper foil</text>

      <text x="250" y="288" fill="#73e6a5" fontSize="11" textAnchor="middle">Advanced combo: Schematic + Boardview + Datasheet + Logic Analyzer</text>
      <text x="250" y="308" fill="#9bb0c4" fontSize="10" textAnchor="middle">Every repair ke baad continuity + voltage verify karo</text>
    </svg>
  );
}
