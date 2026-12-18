export type LessonSection = {
  heading: string;
  explanation: string;
  example: string;
};

export type LessonQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type DetailedLesson = {
  chapterId: number;
  introduction: string;
  objectives: string[];
  sections: LessonSection[];
  recap: string[];
  questions: LessonQuestion[];
};

export const detailedLessons: DetailedLesson[] = [
  {
    chapterId: 1,
    introduction:
      "Electronics woh field hai jisme electrical energy aur electronic components ki help se signals aur devices ko control kiya jata hai. Mobile phone bhi ek electronic system hai. Is lesson mein hum bilkul zero se basic concepts samjhenge.",
    objectives: [
      "Electronics aur electrical system ka basic difference samajhna.",
      "Conductor aur insulator ko identify karna.",
      "Voltage, current aur resistance ka meaning samajhna.",
      "AC aur DC ke beech difference samajhna.",
      "Mobile motherboard mein in concepts ka basic role samajhna."
    ],
    sections: [
      {
        heading: "1. Electronics kya hai?",
        explanation:
          "Electronics mein components electrical signals aur energy ko control karte hain. Resistor, capacitor, diode, transistor aur IC jaise components milkar circuits banate hain. Mobile motherboard par alag-alag circuits power, charging, display, audio aur communication jaise functions ko manage karte hain.",
        example:
          "Mobile ka display, speaker aur charging system alag electronic circuits ki help se kaam karte hain."
      },
      {
        heading: "2. Conductor aur Insulator",
        explanation:
          "Conductor aisa material hai jisme electric charge comparatively aasani se move kar sakta hai. Copper aur aluminium common conductors hain. Insulator current ke flow ko strongly oppose karta hai. Plastic, rubber aur glass common examples hain. Real materials ka behaviour conditions ke hisaab se badal sakta hai.",
        example:
          "Wire ke andar copper conductor hota hai aur uske bahar plastic insulation hoti hai."
      },
      {
        heading: "3. Voltage (V) kya hai?",
        explanation:
          "Voltage do points ke beech electric potential difference hota hai. Iski unit Volt (V) hai. Voltage ko electrical pressure ki simple analogy se samajh sakte hain, lekin ye water pressure ke exactly same nahi hota.",
        example:
          "Agar kisi circuit ke do points ke beech potential difference 5 V hai, toh un points ke beech voltage 5 Volt hai."
      },
      {
        heading: "4. Current (I) kya hai?",
        explanation:
          "Current electric charge ke flow ki rate hai. Iski unit Ampere (A) hai. Current batata hai ki ek second mein kitna electric charge kisi point se pass ho raha hai. Conventional current direction ko positive se negative maana jata hai; electron flow ki direction iske opposite hoti hai.",
        example:
          "Circuit mein current 0.5 A hone ka matlab hai ki charge flow ki rate aadha Ampere hai."
      },
      {
        heading: "5. Resistance (R) kya hai?",
        explanation:
          "Resistance current ke flow ka opposition hai. Iski unit Ohm (Ω) hai. Resistance circuit ke current ko affect karta hai. Ideal basic Ohm's Law model mein voltage, current aur resistance ka relation V = I × R hota hai.",
        example:
          "Same voltage par resistance badhne se simple resistive circuit mein current kam hota hai."
      },
      {
        heading: "6. AC aur DC ka difference",
        explanation:
          "AC (Alternating Current) mein current ki direction time ke saath periodically change hoti hai. DC (Direct Current) mein current ki direction ek hi taraf rehti hai. Mobile battery DC supply deti hai. Wall socket ki supply AC hoti hai; phone ka charger us energy ko phone ke liye suitable DC output mein convert karta hai.",
        example:
          "Battery-powered mobile circuit DC use karta hai, jabki ghar ki mains supply AC hoti hai."
      },
      {
        heading: "7. Mobile motherboard mein inka role",
        explanation:
          "Motherboard par power-management circuits voltage ko different sections ke liye manage karte hain. Conductive tracks electrical connections banate hain. Components current ko control, filter ya switch karne mein help karte hain. Har rail aur signal ka apna purpose hota hai; exact values phone model ke design par depend karti hain.",
        example:
          "Display, memory aur processor ko apne design ke mutabik alag power supplies ki zaroorat ho sakti hai."
      }
    ],
    recap: [
      "Voltage = electric potential difference; unit Volt (V).",
      "Current = charge flow ki rate; unit Ampere (A).",
      "Resistance = current ke flow ka opposition; unit Ohm (Ω).",
      "Conductor charge ko aasani se pass hone deta hai; insulator strongly oppose karta hai.",
      "AC direction periodically change karta hai; DC ki direction same rehti hai.",
      "Mobile battery DC supply deti hai."
    ],
    questions: [
      {
        question: "Voltage ki unit kya hoti hai?",
        options: ["Ampere", "Volt", "Ohm", "Watt"],
        correctIndex: 1,
        explanation: "Voltage ki unit Volt (V) hoti hai."
      },
      {
        question: "Current kis cheez ki rate batata hai?",
        options: [
          "Charge flow",
          "Temperature",
          "Component size",
          "Frequency only"
        ],
        correctIndex: 0,
        explanation: "Electric current charge ke flow ki rate hota hai."
      },
      {
        question: "Resistance ki unit kya hai?",
        options: ["Volt", "Ampere", "Ohm", "Hertz"],
        correctIndex: 2,
        explanation: "Resistance ko Ohm (Ω) mein measure kiya jata hai."
      },
      {
        question: "Mobile battery normally kis type ki supply deti hai?",
        options: ["AC", "DC", "Dono hamesha", "Koi nahi"],
        correctIndex: 1,
        explanation: "Mobile battery DC supply deti hai."
      },
      {
        question: "Copper generally kis category mein aata hai?",
        options: ["Insulator", "Conductor", "Battery", "Semiconductor only"],
        correctIndex: 1,
        explanation: "Copper ek common electrical conductor hai."
      }
    ]
  }
];
