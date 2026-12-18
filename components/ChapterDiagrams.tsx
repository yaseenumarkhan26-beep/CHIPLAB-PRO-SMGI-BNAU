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
