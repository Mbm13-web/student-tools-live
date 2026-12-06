// Grading scale helpers. Every GPA tool lets the student edit these values,
// because grade points differ between schools and countries.

export const BASE_SCALE = [
  { letter: "A+", points: 4.0, min: 97 },
  { letter: "A", points: 4.0, min: 93 },
  { letter: "A-", points: 3.7, min: 90 },
  { letter: "B+", points: 3.3, min: 87 },
  { letter: "B", points: 3.0, min: 83 },
  { letter: "B-", points: 2.7, min: 80 },
  { letter: "C+", points: 2.3, min: 77 },
  { letter: "C", points: 2.0, min: 73 },
  { letter: "C-", points: 1.7, min: 70 },
  { letter: "D+", points: 1.3, min: 67 },
  { letter: "D", points: 1.0, min: 63 },
  { letter: "D-", points: 0.7, min: 60 },
  { letter: "F", points: 0, min: 0 },
];

const withPoints = (map) => BASE_SCALE.map((row) => ({ ...row, points: map[row.letter] ?? row.points }));

export const SCALE_PRESETS = [
  { id: "standard", label: "4.0 scale (standard US)", rows: BASE_SCALE },
  { id: "plus", label: "4.3 scale (A+ = 4.3)", rows: withPoints({ "A+": 4.3 }) },
  {
    id: "weighted",
    label: "5.0 scale (honours / AP)",
    rows: withPoints({
      "A+": 5.3,
      A: 5.0,
      "A-": 4.7,
      "B+": 4.3,
      B: 4.0,
      "B-": 3.7,
      "C+": 3.3,
      C: 3.0,
      "C-": 2.7,
      "D+": 2.3,
      D: 2.0,
      "D-": 1.7,
    }),
  },
];

export function cloneScale(rows = BASE_SCALE) {
  return rows.map((row) => ({ ...row }));
}

export function letterToPoints(scale, letter) {
  const row = scale.find((item) => item.letter === letter);
  return row ? Number(row.points) || 0 : 0;
}

export function pointsToLetter(scale, points) {
  const value = Number(points);
  if (!Number.isFinite(value)) return "—";
  const sorted = [...scale].sort((a, b) => b.points - a.points || a.letter.localeCompare(b.letter));
  const match = sorted.find((row) => value >= row.points - 0.0001);
  return match ? match.letter : sorted[sorted.length - 1]?.letter || "—";
}

export function percentToLetter(scale, percent) {
  const value = Number(percent);
  if (!Number.isFinite(value)) return "—";
  const sorted = [...scale].sort((a, b) => b.min - a.min);
  const match = sorted.find((row) => value >= row.min);
  return match ? match.letter : sorted[sorted.length - 1]?.letter || "—";
}

export function lettersOf(scale) {
  return scale.map((row) => row.letter);
}