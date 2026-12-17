export type TestPoint = {
  id: string;
  name: string;
  voltage: string;
  continuity: string;
  diode: string;
};

export type PracticeCase = {
  id: string;
  title: string;
  symptom: string;
  faultAnswer: string;
  explanation: string;
  options: string[];
  testPoints: TestPoint[];
};

export const practiceCases: PracticeCase[] = [
  {
    id: "no-power",
    title: "Case 1: Phone Completely Dead",
    symptom: "Phone dead है, charging पर कोई reaction नहीं।",
    faultAnswer: "Fuse Open",
    explanation: "VBUS 5V मौजूद है लेकिन Fuse पर continuity नहीं (OL) — यानी Fuse blown है। Fuse replace करने से charging path restore होगा।",
    options: ["Fuse Open", "PMIC Short", "CPU Dead", "Display Flex"],
    testPoints: [
      { id: "vbus", name: "VBUS TP", voltage: "5.02V", continuity: "No beep", diode: "0.45V" },
      { id: "fuse_in", name: "Fuse Input", voltage: "5.02V", continuity: "No beep", diode: "0.45V" },
      { id: "fuse_out", name: "Fuse Output", voltage: "0.00V", continuity: "No beep (OL)", diode: "OL" },
      { id: "vph", name: "VPH_PWR", voltage: "0.00V", continuity: "No beep", diode: "0.40V" },
      { id: "gnd", name: "GND", voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
    ],
  },
  {
    id: "dead-boot",
    title: "Case 2: Dead Boot (No UART Log)",
    symptom: "Power on होता है पर boot नहीं होता, UART silent है।",
    faultAnswer: "PMIC 1.8V Short",
    explanation: "PMIC 1.8V rail short-to-ground है (Continuity में Beep)। इसी वजह से CPU को power नहीं मिल रही और boot fail है। Shorted capacitor/IC trace करके हटाएँ।",
    options: ["PMIC 1.8V Short", "Display Connector", "Battery Low", "Charging Port"],
    testPoints: [
      { id: "vbat", name: "VBAT", voltage: "3.85V", continuity: "No beep", diode: "0.38V" },
      { id: "vph", name: "VPH_PWR", voltage: "3.80V", continuity: "No beep", diode: "0.42V" },
      { id: "pmic_18", name: "PMIC 1.8V Rail", voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
      { id: "cpu_core", name: "CPU Core Rail", voltage: "0.00V", continuity: "No beep", diode: "0.30V" },
      { id: "gnd", name: "GND", voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
    ],
  },
  {
    id: "charging",
    title: "Case 3: Slow / No Charging",
    symptom: "Phone detect होता है पर charging current नहीं आ रही।",
    faultAnswer: "Charging IC Fault",
    explanation: "VBUS 5V आ रहा है और Battery voltage भी ठीक है, पर Charging IC का output 0V है। Charging IC faulty है — replace/reball करें।",
    options: ["Charging IC Fault", "Speaker Short", "RAM Fault", "SIM IC"],
    testPoints: [
      { id: "vbus", name: "VBUS", voltage: "5.00V", continuity: "No beep", diode: "0.45V" },
      { id: "vbat", name: "Battery VBAT", voltage: "3.70V", continuity: "No beep", diode: "0.38V" },
      { id: "chg_out", name: "Charging IC Output", voltage: "0.00V", continuity: "No beep", diode: "0.20V" },
      { id: "cc", name: "USB CC Line", voltage: "1.65V", continuity: "No beep", diode: "0.50V" },
      { id: "gnd", name: "GND", voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
    ],
  },
  {
    id: "display",
    title: "Case 4: Black Screen (No Backlight)",
    symptom: "Phone चालू है (vibrate/sound आता है) पर screen black है।",
    faultAnswer: "Backlight Boost Missing",
    explanation: "Display connector और 1.8V logic rail ठीक है, पर Backlight boost voltage (15-20V) 0V है। Backlight IC या boost coil faulty है।",
    options: ["Backlight Boost Missing", "CPU Dead", "Battery Fault", "Wi-Fi IC"],
    testPoints: [
      { id: "disp_18", name: "Display 1.8V", voltage: "1.80V", continuity: "No beep", diode: "0.40V" },
      { id: "bl_out", name: "Backlight Boost Out", voltage: "0.00V", continuity: "No beep", diode: "0.35V" },
      { id: "bl_en", name: "Backlight Enable", voltage: "1.80V", continuity: "No beep", diode: "0.45V" },
      { id: "gnd", name: "GND", voltage: "0.00V", continuity: "Beep 🔔", diode: "0.00V" },
    ],
  },
];
