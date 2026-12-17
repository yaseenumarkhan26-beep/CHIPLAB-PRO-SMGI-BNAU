export type Flashcard = {
  id: string;
  category: string;
  front: string;
  back: string;
};

export const flashcards: Flashcard[] = [
  { id: "f1", category: "SMD Code", front: "SMD Resistor: '103'", back: "10 × 10^3 = 10,000Ω = 10kΩ" },
  { id: "f2", category: "SMD Code", front: "SMD Resistor: '470'", back: "47 × 10^0 = 47Ω" },
  { id: "f3", category: "SMD Code", front: "SMD Resistor: 'R005'", back: "0.005Ω (5 mΩ) current sense resistor" },
  { id: "f4", category: "Diode", front: "Silicon Diode Forward Drop", back: "~0.6V (0.6–0.7V)" },
  { id: "f5", category: "Diode", front: "Schottky Diode Forward Drop", back: "~0.2V–0.3V (fast, low loss)" },
  { id: "f6", category: "Diode", front: "TVS Diode का काम", back: "ESD और transient voltage protection" },
  { id: "f7", category: "Power Rail", front: "VBUS Normal Voltage", back: "5.0V (USB charging input)" },
  { id: "f8", category: "Power Rail", front: "VBAT Normal Voltage", back: "3.7V–3.85V (full: 4.2–4.4V)" },
  { id: "f9", category: "Power Rail", front: "VPH_PWR Normal Voltage", back: "~3.8V (PMIC की main system rail)" },
  { id: "f10", category: "Power Rail", front: "LDO Power Loss Formula", back: "P = (V_IN − V_OUT) × I" },
  { id: "f11", category: "Boot / UART", front: "Qualcomm EDL Mode Code", back: "9008 (Emergency Download mode)" },
  { id: "f12", category: "Boot / UART", front: "Qualcomm Boot Order", back: "PBL → XBL → ABL → Kernel → Android" },
  { id: "f13", category: "Boot / UART", front: "PMIC- CPU Bus (Qualcomm)", back: "SPMI (System Power Management Interface)" },
  { id: "f14", category: "Clock", front: "RTC Clock Frequency", back: "32.768 kHz" },
  { id: "f15", category: "Clock", front: "Main System Clock (Qualcomm)", back: "19.2 MHz (XO crystal)" },
  { id: "f16", category: "iPhone Error", front: "iPhone Restore Error 4013", back: "NAND / CPU / RAM reball या I2C bus / FaceID / Baseband fault" },
  { id: "f17", category: "iPhone Error", front: "iPhone Restore Error 4014", back: "USB communication / hardware fault" },
  { id: "f18", category: "iPhone Error", front: "iPhone Restore Error 9", back: "iBoot / NAND fault" },
  { id: "f19", category: "iPhone Error", front: "Error 56 / 78", back: "FaceID / TouchID sensors या flex fault" },
  { id: "f20", category: "iPhone Power", front: "iPhone Power Net Prefix", back: "PP_ (जैसे PP_VDD_MAIN, PP1V8)" },
  { id: "f21", category: "iPhone Charging", front: "iPhone Charging IC", back: "Tristar / Hydra / Tigris IC" },
  { id: "f22", category: "Battery", front: "NTC Pin का काम", back: "Battery temperature sense (thermistor protection)" },
  { id: "f23", category: "Tools", front: "Soldering में Flux का काम", back: "Oxidation हटाना और solder flow आसान करना" },
  { id: "f24", category: "Safety", front: "Continuity Mode Beep का मतलब", back: "Short-to-ground या connection present (power off में test करें)" },
];
