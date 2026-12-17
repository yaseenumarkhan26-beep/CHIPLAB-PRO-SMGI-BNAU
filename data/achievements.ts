export type Achievement = {
  id: string;
  title: string;
  desc: string;
  icon: string;
  condition: (stats: {
    chaptersDone: number;
    quizAttempts: number;
    quizCorrect: number;
    jobsDone: number;
  }) => boolean;
};

export const achievements: Achievement[] = [
  { id: "first-quiz", title: "First Quiz", desc: "पहला quiz attempt पूरा करें", icon: "🎯", condition: (s) => s.quizAttempts >= 1 },
  { id: "quiz-10", title: "Quiz Rookie", desc: "10 सही जवाब दें", icon: "🧠", condition: (s) => s.quizCorrect >= 10 },
  { id: "quiz-25", title: "Quiz Pro", desc: "25 सही जवाब दें", icon: "🏅", condition: (s) => s.quizCorrect >= 25 },
  { id: "chapter-1", title: "First Chapter", desc: "पहला chapter complete करें", icon: "📖", condition: (s) => s.chaptersDone >= 1 },
  { id: "chapter-5", title: "Learner", desc: "5 chapters complete करें", icon: "📚", condition: (s) => s.chaptersDone >= 5 },
  { id: "chapter-10", title: "Halfway", desc: "10 chapters complete करें", icon: "🎓", condition: (s) => s.chaptersDone >= 10 },
  { id: "chapter-20", title: "Syllabus Complete", desc: "सभी 20 chapters complete करें", icon: "🏆", condition: (s) => s.chaptersDone >= 20 },
  { id: "job-1", title: "First Repair", desc: "पहला job card बनाएँ", icon: "🔧", condition: (s) => s.jobsDone >= 1 },
  { id: "job-5", title: "Technician", desc: "5 jobs create करें", icon: "🛠️", condition: (s) => s.jobsDone >= 5 },
  { id: "job-20", title: "Shop Owner", desc: "20 jobs create करें", icon: "🏪", condition: (s) => s.jobsDone >= 20 },
];
