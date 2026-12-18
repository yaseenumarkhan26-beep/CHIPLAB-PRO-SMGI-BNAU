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
