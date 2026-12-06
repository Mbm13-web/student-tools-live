// Central registry of every calculator and study tool on StudentTools.
// `name` and `short` are the English defaults; other languages override them
// through the per-language content files (see src/content/index.js).

export const CATEGORIES = ["grade", "gpa", "study"];

export const TOOLS = [
  {
    slug: "final-grade-calculator",
    category: "grade",
    icon: "target",
    popular: true,
    name: "Final Grade Calculator",
    short: "Find the score you need on your final exam to reach your target grade.",
    keywords: ["final", "exam", "what grade do i need", "target grade", "final exam score"],
  },
  {
    slug: "weighted-grade-calculator",
    category: "grade",
    icon: "scale",
    popular: true,
    name: "Weighted Grade Calculator",
    short: "Combine homework, quizzes, tests and exams using category weights.",
    keywords: ["weighted", "categories", "homework", "quizzes", "tests", "weights"],
  },
  {
    slug: "gpa-calculator",
    category: "gpa",
    icon: "graduation-cap",
    popular: true,
    name: "GPA Calculator",
    short: "Turn course grades and credit hours into a grade point average.",
    keywords: ["gpa", "grade point average", "credits", "4.0 scale"],
  },
  {
    slug: "semester-gpa-calculator",
    category: "gpa",
    icon: "calendar-range",
    popular: true,
    name: "Semester GPA Calculator",
    short: "Work out one semester's GPA subject by subject.",
    keywords: ["semester gpa", "term gpa", "subjects"],
  },
  {
    slug: "grade-percentage-calculator",
    category: "grade",
    icon: "percent",
    popular: true,
    name: "Grade Percentage Calculator",
    short: "Convert points earned into a percentage and a letter grade.",
    keywords: ["percentage", "points", "letter grade", "score"],
  },
  {
    slug: "exam-score-calculator",
    category: "grade",
    icon: "clipboard-check",
    name: "Exam Score Calculator",
    short: "Score a test from correct and incorrect answers, with penalty options.",
    keywords: ["exam score", "test score", "correct answers", "penalty"],
  },
  {
    slug: "current-grade-calculator",
    category: "grade",
    icon: "list-checks",
    name: "Current Grade Calculator",
    short: "See exactly where you stand from the work you have been graded on.",
    keywords: ["current grade", "class grade", "points based"],
  },
  {
    slug: "attendance-calculator",
    category: "grade",
    icon: "calendar-check",
    name: "Attendance Percentage Calculator",
    short: "Track your attendance rate and how many classes you can still miss.",
    keywords: ["attendance", "absent", "missed classes", "attendance percentage"],
  },
  {
    slug: "required-assignment-score-calculator",
    category: "grade",
    icon: "crosshair",
    name: "Required Assignment Score",
    short: "The score you need on remaining work to reach your target grade.",
    keywords: ["required score", "remaining work", "assignment", "target"],
  },
  {
    slug: "percentage-calculator",
    category: "grade",
    icon: "divide",
    name: "Percentage Calculator",
    short: "Percent of a number, percent change, and how much one value is of another.",
    keywords: ["percentage", "percent change", "increase", "decrease"],
  },
  {
    slug: "cumulative-gpa-calculator",
    category: "gpa",
    icon: "layers",
    name: "Cumulative GPA Calculator",
    short: "Merge your existing GPA with a new term to see your cumulative GPA.",
    keywords: ["cumulative gpa", "overall gpa", "transfer"],
  },
  {
    slug: "grade-point-converter",
    category: "gpa",
    icon: "arrow-left-right",
    name: "Grade Point Converter",
    short: "Convert between letter grades, percentages and grade points.",
    keywords: ["converter", "letter grade", "grade points", "percentage"],
  },
  {
    slug: "study-time-calculator",
    category: "study",
    icon: "hourglass",
    name: "Study Time Calculator",
    short: "Plan how much study time you need before an exam.",
    keywords: ["study time", "revision", "plan", "hours"],
  },
  {
    slug: "study-timer",
    category: "study",
    icon: "timer",
    name: "Study Timer",
    short: "A Pomodoro timer with custom study and break lengths.",
    keywords: ["timer", "pomodoro", "focus", "break"],
  },
  {
    slug: "study-planner",
    category: "study",
    icon: "notebook-pen",
    name: "Study Planner",
    short: "Plan tasks by subject and date — saved on your own device.",
    keywords: ["planner", "tasks", "to do", "schedule"],
  },
  {
    slug: "exam-countdown",
    category: "study",
    icon: "calendar-clock",
    name: "Exam Countdown",
    short: "Count down the days to every exam on your list.",
    keywords: ["countdown", "exam date", "days left"],
  },
];

export const TOOL_MAP = TOOLS.reduce((acc, tool) => {
  acc[tool.slug] = tool;
  return acc;
}, {});

export function getTool(slug) {
  return TOOL_MAP[slug] ?? null;
}

export function toolsByCategory(category) {
  return TOOLS.filter((tool) => tool.category === category);
}

export function popularTools() {
  return TOOLS.filter((tool) => tool.popular);
}

export function relatedTools(slug, limit = 4) {
  const tool = getTool(slug);
  if (!tool) return TOOLS.slice(0, limit);
  const same = TOOLS.filter((t) => t.category === tool.category && t.slug !== slug);
  const rest = TOOLS.filter((t) => t.category !== tool.category);
  return [...same, ...rest].slice(0, limit);
}

export function searchTools(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return TOOLS;
  return TOOLS.filter((tool) => {
    const haystack = [tool.name, tool.short, tool.slug, ...tool.keywords].join(" ").toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}