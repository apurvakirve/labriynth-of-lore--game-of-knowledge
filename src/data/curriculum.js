export const EDUCATION_STAGES = [
  {
    id: "school",
    label: "Stage 1 · School",
    subtitle: "Class 1 to Class 10",
  },
  {
    id: "higher_secondary",
    label: "Stage 2 · Higher Secondary",
    subtitle: "Class 11 & 12 Streams",
  },
  {
    id: "ug",
    label: "Stage 3 · UG / College",
    subtitle: "Degrees & Competitive",
  },
];

export const SCHOOL_CLASSES = [
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
];

export const HIGHER_SECONDARY_CLASSES = ["Class 11", "Class 12"];

export const HIGHER_SECONDARY_STREAMS = [
  {
    id: "Commerce",
    subjects: "Accountancy, Economics, Business Studies",
  },
  {
    id: "Science",
    subjects: "Physics, Chemistry, Mathematics, Biology",
  },
  {
    id: "Arts / Humanities",
    subjects: "History, Political Science, Geography, Psychology",
  },
];

export const UG_COURSES = [
  {
    id: "B.Com / BBA",
    subjects: "Corporate Accounting, Taxation, Business Law, Management",
  },
  {
    id: "B.A.",
    subjects: "Literature, Sociology, Public Administration, Economics",
  },
  {
    id: "B.Sc.",
    subjects: "Applied Physics, Organic Chemistry, Statistics, Life Sciences",
  },
  {
    id: "B.E. / B.Tech / BCA",
    subjects: "Programming, Data Structures, DBMS, Cloud & AI",
  },
  {
    id: "Medical / Pharmacy",
    subjects: "Anatomy, Pharmacology, Physiology",
  },
  {
    id: "Competitive Aptitude",
    subjects: "Quantitative Aptitude, Logical Reasoning, Current Affairs",
  },
];

export function getTierTuning(selection) {
  if (selection.stage === "school") {
    const classNum = parseInt(selection.classOrCourse.replace(/\D/g, ""), 10) || 5;
    if (classNum <= 4) {
      return {
        walkSpeed: 6.4,
        sprintSpeed: 10.6,
        quizTimerSec: 20,
        tierLabel: "Junior Explorer",
      };
    }
    if (classNum <= 7) {
      return {
        walkSpeed: 6.8,
        sprintSpeed: 11.4,
        quizTimerSec: 18,
        tierLabel: "Middle School",
      };
    }
    return {
      walkSpeed: 7.2,
      sprintSpeed: 12.0,
      quizTimerSec: 16,
      tierLabel: "Secondary Scholar",
    };
  }

  if (selection.stage === "higher_secondary") {
    return {
      walkSpeed: 7.4,
      sprintSpeed: 12.4,
      quizTimerSec: 15,
      tierLabel: "Senior Secondary",
    };
  }

  return {
    walkSpeed: 7.6,
    sprintSpeed: 12.8,
    quizTimerSec: 14,
    tierLabel: "Collegiate",
  };
}

export function formatSelectionBadge(selection) {
  if (selection.stage === "higher_secondary" && selection.stream) {
    return `${selection.classOrCourse} · ${selection.stream}`;
  }
  return selection.classOrCourse;
}

export function getBladeRankName(rank, weaponPower = 24) {
  if (weaponPower <= 16) return "Dulled Steel";
  if (rank === 1) return "Tempered Silver";
  if (rank === 2) return "Runed Silver";
  return "Masterwork Blade";
}
