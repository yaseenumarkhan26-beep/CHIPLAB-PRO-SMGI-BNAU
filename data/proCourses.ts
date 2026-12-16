export type ProModule = {
  id: string;
  track: "android" | "iphone" | "core";
  title: string;
  level: "Core" | "Intermediate" | "Advanced" | "Expert";
  diagram?: "symbols" | "ldo" | "buck" | "board";
  theory: string[];
  terms?: { term: string; meaning: string }[];
  formula?: string;
  checks: string[];
  quiz: { q: string; options: string[]; answer: number; explain: string };
};

export const proModules: ProModule[] = [
  {
    id: "core-symbols", track: "core", title: "Component Symbols & Series/Parallel", level: "Core", diagram: "symbols",
    theory: [
      "Resistor (R), Inductor/Coil (L), Diode (A→K), Capacitor (C), MOSFET (G/D/S), BJT (NPN/PNP) — मोबाइल PCB पर यही basic building blocks हैं।",
      "Diode types: Rectifier (AC→DC), Schottky (~0.2–0.3V drop, fast), Zener (voltage regulation), TVS (ESD/transient protection), LED।",
      "Series connection: same current, R_T = R1 + R2। Parallel connection: same voltage, R_T छोटी होती है (1/R_T = 1/R1 + 1/R2)।"
    ],
    terms: [
      { term: "PCB", meaning: "Printed Circuit Board" },
      { term: "SMD", meaning: "Surface Mount Device" },
      { term: "ESD", meaning: "Electrostatic Discharge" },
      { term: "TP", meaning: "Test Point" },
      { term: "NC", meaning: "No Connect" },
      { term: "NTC", meaning: "Negative Temperature Coefficient (thermistor)" }
    ],
    checks: [
      "ESD protection: TVS diode near connector check करें (diode mode ~0.3–0.6V)।",
      "Series/Parallel track: GND plane direct beep देगा।",
      "Schottky diode forward drop ~0.2–0.3V, normal Si ~0.6V।"
    ],
    quiz: { q: "Schottky diode का typical forward drop कितना होता है?", options: ["0.1V–0.2V", "0.2V–0.3V", "0.6V–0.7V", "1.2V"], answer: 1, explain: "Schottky diode का forward drop ~0.2–0.3V होता है, इसलिए power path में low loss के लिए use होता है।" }
  },
  {
    id: "core-ldo", track: "core", title: "LDO Regulator & Power Loss Calculation", level: "Core", diagram: "ldo",
    theory: [
      "LDO (Low Dropout Regulator) में Pass Transistor, Error Amplifier, Bandgap Voltage Reference (V_REF), R1/R2 feedback divider, Shutdown & UVLO, EN pin होते हैं।",
      "Input और output voltage का difference heat के रूप में dissipate होता है।",
      "Mobile board में LDO छोटे rails (1.8V, 2.8V, 3.3V) बनाने के लिए use होता है जहाँ low noise ज़रूरी हो।"
    ],
    formula: "P_loss = (V_IN − V_OUT) × I_load  |  उदाहरण: (3.8V − 1.8V) × 0.1A = 0.2W",
    checks: [
      "VIN पर voltage present है या नहीं measure करें।",
      "VOUT rail 0V हो तो short-to-ground (continuity) check करें।",
      "Pass transistor short हो तो VIN = VOUT आ सकता है।",
      "C_IN / C_OUT short या open check करें।"
    ],
    quiz: { q: "LDO का full form क्या है?", options: ["Low Data Output", "Low Dropout Regulator", "Linear Digital Output", "Logic Drive Output"], answer: 1, explain: "LDO = Low Dropout Regulator — कम input-output difference पर regulated output देता है।" }
  },
  {
    id: "core-buck", track: "core", title: "Buck Converter (DC-DC Step Down)", level: "Core", diagram: "buck",
    theory: [
      "Buck Converter में Switch (S1/MOSFET), Freewheeling Diode (FD), Inductor (L), Capacitor (C) और Load (R) होते हैं।",
      "PMIC के अंदर यही Buck converters बड़े rails (VBAT/VPH_PWR) को CPU/RAM के छोटे rails में step-down करते हैं।",
      "Output voltage duty cycle पर depend करता है: V_OUT ≈ D × V_S।"
    ],
    formula: "V_OUT = D × V_S (D = ON time / Total period)",
    checks: [
      "Inductor continuity check करें (open होने पर rail नहीं आएगी)।",
      "FD (Schottky) short या open check करें।",
      "Output capacitor पर short-to-ground check करें।",
      "Switch MOSFET (PMIC internal या external) की drive check करें।"
    ],
    quiz: { q: "Buck converter का मुख्य काम क्या है?", options: ["AC से DC बनाना", "DC voltage को step-down करना", "Voltage amplify करना", "Signal modulate करना"], answer: 1, explain: "Buck converter DC input को lower DC output में convert करता है (step-down)।" }
  },
  {
    id: "android-power-boot", track: "android", title: "Android Power Architecture & Boot Sequence", level: "Intermediate", diagram: "board",
    theory: [
      "VBUS (5V) → Charging IC → VBAT (3.7–4.4V) → System rail VPH_PWR (~3.8V) → PMIC rails (Buck/LDO) → CPU/RAM/eMMC/UFS।",
      "Qualcomm platform: Snapdragon + PMIC (PMxxxx) + EDL mode (9008) test points। MediaTek: MTK + SP Flash Tool + Preloader/BROM mode।",
      "Boot order: PMIC PON → 32.768kHz RTC clock + 19.2MHz main clock → PMIC rails sequence → CPU reset/PBL → Preloader/XBL → Aboot/Bootloader → Kernel → Android।",
      "Dead boot के मुख्य कारण: missing PMIC rail, shorted VPH_PWR, corrupted firmware, eMMC/UFS fault, CPU/RAM reball issue।"
    ],
    checks: [
      "VBUS पर 5V check करें।",
      "VBAT पर 3.7V+ check करें।",
      "VPH_PWR पर ~3.8V check करें।",
      "PMIC की secondary rails (1.8V, 3.3V) check करें।",
      "Short-to-ground continuity test (power off) करें।",
      "EDL/Download mode test points identify करें।"
    ],
    quiz: { q: "Qualcomm फोन में EDL mode का code क्या होता है?", options: ["9008", "9006", "9100", "8008"], answer: 0, explain: "Qualcomm EDL (Emergency Download) mode को 9008 mode कहा जाता है, जिसका use फर्मवेयर फ्लैशिंग/अनब्रिक करने में होता है।" }
  },
  {
    id: "android-storage-flashing", track: "android", title: "Android Storage (eMMC/UFS) & Flashing", level: "Advanced",
    theory: [
      "eMMC (older/mid-range) और UFS (modern fast storage) — दोनों में NAND + controller होता है। UFS में high speed serial interface (MIPI M-PHY) होता है।",
      "Flashing tools: Qualcomm QFIL/QPST, MTK SP Flash Tool, Odin (Samsung), Unisoc/Spreadtrum tools।",
      "Faults: eMMC/UFS को detect न करना, bootloop, storage corruption, ISP (In-System Programming) से repair।",
      "हमेशा backup/PIT/scatter file सही firmware के साथ match करें, वरना dead boot हो सकता है।"
    ],
    checks: [
      "Storage IC के आसपास capacitors check करें।",
      "Flashing के बाद भी dead boot हो तो hardware (CPU/RAM/eMMC) check करें।",
      "UFS/eMMC test points से ISP connection verify करें।"
    ],
    quiz: { q: "MTK फोन में firmware flash करने के लिए कौन सा tool common है?", options: ["QFIL", "SP Flash Tool", "Odin", "iTunes"], answer: 1, explain: "MediaTek (MTK) फोन के लिए SP Flash Tool का इस्तेमाल होता है।" }
  },
  {
    id: "iphone-power-charging", track: "iphone", title: "iPhone Power Tree & Charging ICs", level: "Intermediate", diagram: "board",
    theory: [
      "iPhone में power nets Apple naming convention (PP_...) से होते हैं — जैसे PP_VDD_MAIN, PP1V8, PP3V3, PP_BATT_VCC।",
      "Charging path: Lightning/USB-C VBUS → Tristar/Hydra/Tigris IC → Battery connector → PMU rails।",
      "PMU (Power Management Unit) A-series CPU के लिए multiple Buck/LDO rails generate करता है।",
      "FaceID/TouchID IC, Wi-Fi/BT IC, Audio Codec, NAND — सबकी अपनी power rails होती हैं; इनमें से कोई rail missing हो तो corresponding function fail होगा।"
    ],
    checks: [
      "VBUS 5V check करें (charging port)।",
      "Battery connector पर voltage check करें।",
      "Tristar/Hydra IC के आसपास short-to-ground check करें।",
      "PP_VDD_MAIN और PP1V8 rails check करें।",
      "Diode mode में rail short readings लें (power off)।"
    ],
    quiz: { q: "iPhone में USB/Lightning charging path को control करने वाला main IC कौन सा है?", options: ["Tristar / Hydra / Tigris", "PMIC only", "Wi-Fi IC", "Audio Codec"], answer: 0, explain: "iPhone में Tristar/Hydra/Tigris IC charging port और USB communication को manage करता है।" }
  },
  {
    id: "iphone-boot-errors", track: "iphone", title: "iPhone Boot Modes & Error Codes", level: "Advanced",
    theory: [
      "Boot modes: DFU (low-level recovery), Recovery Mode, Bootloop, Panic Logs (Analytics Data में panic-full logs)।",
      "Common iTunes/Finder errors: 4013 (NAND/CPU/i2c/FaceID/Baseband bus), 4014 (USB communication/hardware), 9 (iBoot/NAND), 56/78/75 (FaceID/TouchID sensors), 4005 (recovery/NAND)।",
      "4013 अक्सर NAND, CPU-RAM reball, या FaceID/Baseband I2C fault से जुड़ा होता है।",
      "Passcode/Apple ID lock में DFU restore fail हो सकता है — पहले hardware diagnostic करें।"
    ],
    checks: [
      "Panic log में last kernel panic / I2C bus address देखें।",
      "NAND power rails और I2C lines check करें।",
      "FaceID/TouchID flex cable और sensors check करें।",
      "Baseband power और I2C lines check करें।"
    ],
    quiz: { q: "iPhone restore में Error 4013 आने का सबसे common hardware कारण क्या है?", options: ["Display flex", "NAND/CPU/RAM या I2C bus fault", "Speaker", "Camera"], answer: 1, explain: "4013 आमतौर पर NAND, CPU/RAM reball, या I2C bus/FaceID/Baseband fault से आता है।" }
  },
  {
    id: "iphone-boardview", track: "iphone", title: "iPhone Boardview, Schematics & Diagnostic Tools", level: "Expert",
    theory: [
      "iPhone repair में XinZhiZao / ZXW / WUXINJI जैसे boardview tools और schematic diagrams का उपयोग होता है।",
      "Net name (जैसे PP1V8_SDRAM, PP_VDD_MAIN) से boardview पर component locate करें और pad/trace trace करें।",
      "Battery health data transfer के लिए JCID/V1S जैसे tools से BMS data read/write होता है।",
      "Microsoldering: reballing, jumper wire, NAND/CPU reball, FPC connector replacement आदि advanced skills।"
    ],
    checks: [
      "Boardview में net highlight करके shorted component find करें।",
      "Diode mode readings से rail short confirm करें।",
      "Microscope + flux + hot air + preheater का proper use करें।"
    ],
    quiz: { q: "iPhone board repair में boardview का मुख्य फायदा क्या है?", options: ["Battery charge करना", "Net/component location तेज़ी से ढूँढना", "Software flash करना", "Wi-Fi speed बढ़ाना"], answer: 1, explain: "Boardview से schematic net names के ज़रिए component और track location तुरंत मिल जाती है।" }
  }
];
