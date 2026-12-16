export type QuizQuestion = {
  id: string; level: "Beginner" | "Intermediate" | "Advanced";
  topic: string; question: string; options: string[]; correctIndex: number; explanation: string;
};
export const quizQuestions: QuizQuestion[] = [
  { id: "q1", level: "Beginner", topic: "Resistor", question: "Resistor का मुख्य कार्य क्या है?", options: ["Voltage बढ़ाना", "Current limit करना", "Charge store करना", "Signal amplify करना"], correctIndex: 1, explanation: "Resistor current को limit करता है।" },
  { id: "q2", level: "Beginner", topic: "Capacitor", question: "Capacitor DC को क्या करता है?", options: ["Pass करता है", "Block करता है", "Amplify करता है", "Rectify करता है"], correctIndex: 1, explanation: "Capacitor DC block और AC pass करता है।" },
  { id: "q3", level: "Beginner", topic: "Fuse", question: "Fuse का काम क्या है?", options: ["Voltage बढ़ाना", "Over-current protection", "Signal amplify", "Clock generate"], correctIndex: 1, explanation: "Fuse over-current पर circuit break करता है।" },
  { id: "q4", level: "Intermediate", topic: "Diode", question: "Silicon diode का forward voltage drop लगभग?", options: ["0.1V", "0.3V", "0.6V", "1.2V"], correctIndex: 2, explanation: "Silicon diode ~0.6V, Schottky ~0.3V।" },
  { id: "q5", level: "Intermediate", topic: "PMIC", question: "PMIC का काम क्या है?", options: ["Display control", "Power rails regulate करना", "Network handle करना", "Audio amplify करना"], correctIndex: 1, explanation: "PMIC power rails regulate और sequence करता है।" },
  { id: "q6", level: "Intermediate", topic: "Short Circuit", question: "Short-to-ground check किस mode में करते हैं?", options: ["Voltage mode", "Continuity mode", "Current mode", "Frequency mode"], correctIndex: 1, explanation: "Continuity mode में beep = short to ground।" },
  { id: "q7", level: "Advanced", topic: "Charging IC", question: "Charging IC कौन सा charging profile follow करता है?", options: ["CV only", "CC only", "CC/CV", "Pulse"], correctIndex: 2, explanation: "CC/CV charging profile।" },
  { id: "q8", level: "Advanced", topic: "PMIC", question: "PMIC rail short-to-ground हो तो voltage क्या होगी?", options: ["Full nominal", "Double", "0V", "Negative"], correctIndex: 2, explanation: "Short होने पर rail 0V रहती है।" },
  { id: "q9", level: "Advanced", topic: "Crystal", question: "Crystal oscillator किस effect पर काम करता है?", options: ["Photoelectric", "Piezoelectric", "Thermoelectric", "Magnetic"], correctIndex: 1, explanation: "Piezoelectric effect से oscillation।" },
];
