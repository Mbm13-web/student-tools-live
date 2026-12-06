// Pure calculation functions. No UI, no side effects — every number a student
// sees on StudentTools comes out of one of these.

const finite = (value) => Number.isFinite(Number(value));

/**
 * Weighted final grade.
 * required = (desired − current × (1 − weight)) / weight, with all values as percentages.
 */
export function requiredFinalScore({ current, weight, desired }) {
  if (!finite(current) || !finite(weight) || !finite(desired)) {
    return { ok: false, reason: "missing" };
  }
  const c = Number(current);
  const w = Number(weight);
  const target = Number(desired);

  if (w <= 0) return { ok: false, reason: "weightZero" };
  if (w > 100) return { ok: false, reason: "weightOver" };

  const fraction = w / 100;
  const required = (target - c * (1 - fraction)) / fraction;
  const impossible = required > 100;
  const guaranteed = required <= 0;

  return {
    ok: true,
    required,
    current: c,
    weight: w,
    desired: target,
    impossible,
    guaranteed,
    bestPossible: c * (1 - fraction) + 100 * fraction,
    worstPossible: c * (1 - fraction),
  };
}

/** Weighted average of grading categories. */
export function weightedGrade(categories) {
  const rows = (categories || []).map((category) => {
    const weight = Number(category.weight);
    const grade = Number(category.grade);
    const valid = finite(weight) && finite(grade);
    return {
      ...category,
      weight: finite(weight) ? weight : 0,
      grade: finite(grade) ? grade : 0,
      valid,
      contribution: valid ? (weight * grade) / 100 : 0,
    };
  });

  const usable = rows.filter((row) => row.valid);
  const totalWeight = usable.reduce((sum, row) => sum + row.weight, 0);
  const weightedSum = usable.reduce((sum, row) => sum + row.contribution, 0);
  const grade = totalWeight > 0 ? weightedSum : NaN;
  const normalised = totalWeight > 0 && Math.abs(totalWeight - 100) > 0.01 ? (weightedSum / totalWeight) * 100 : weightedSum;

  return {
    rows,
    totalWeight,
    weightedSum,
    grade,
    normalised,
    weightsValid: Math.abs(totalWeight - 100) < 0.01,
    hasRows: usable.length > 0,
  };
}

/** Credit-hour weighted GPA: Σ(points × credits) / Σ credits. */
export function gpaFromCourses(courses, scale, resolvePoints) {
  const rows = (courses || []).map((course) => {
    const credits = Number(course.credits);
    const points = resolvePoints ? resolvePoints(course, scale) : Number(course.points);
    const valid = finite(credits) && credits > 0 && finite(points);
    return { ...course, credits: valid ? credits : 0, points: finite(points) ? points : 0, valid };
  });
  const usable = rows.filter((row) => row.valid);
  const credits = usable.reduce((sum, row) => sum + row.credits, 0);
  const qualityPoints = usable.reduce((sum, row) => sum + row.points * row.credits, 0);
  return {
    rows,
    credits,
    qualityPoints,
    gpa: credits > 0 ? qualityPoints / credits : NaN,
    count: usable.length,
  };
}

/** Combine an existing GPA with a new term. */
export function cumulativeGpa({ gpa1, credits1, gpa2, credits2 }) {
  const values = [gpa1, credits1, gpa2, credits2].map(Number);
  if (values.some((value) => !Number.isFinite(value))) return { ok: false };
  const [a, ca, b, cb] = values;
  const credits = ca + cb;
  if (credits <= 0) return { ok: false };
  return {
    ok: true,
    gpa: (a * ca + b * cb) / credits,
    credits,
    qualityPoints: a * ca + b * cb,
  };
}

/** Points earned ÷ points possible. */
export function percentage(earned, possible) {
  const e = Number(earned);
  const p = Number(possible);
  if (!Number.isFinite(e) || !Number.isFinite(p) || p <= 0) return NaN;
  return (e / p) * 100;
}

/** Exam score with an optional penalty per wrong answer. */
export function examScore({ correct, wrong, total, penalty }) {
  const c = Number(correct);
  const w = Number(wrong);
  const t = Number(total);
  const pen = Number(penalty) || 0;
  if (!Number.isFinite(c) || !Number.isFinite(w) || !Number.isFinite(t) || t <= 0) {
    return { ok: false };
  }
  const raw = (c / t) * 100;
  const adjusted = ((c - pen * w) / t) * 100;
  return { ok: true, raw, adjusted, score: Math.max(0, adjusted), correct: c, wrong: w, total: t, penalty: pen };
}

/** Attendance rate plus how many more classes can be missed. */
export function attendance({ attended, total, target }) {
  const a = Number(attended);
  const t = Number(total);
  const goal = Number(target);
  if (!Number.isFinite(a) || !Number.isFinite(t) || t <= 0 || a < 0 || a > t) {
    return { ok: false, reason: "invalid" };
  }
  const rate = (a / t) * 100;
  const absences = t - a;
  const hasGoal = Number.isFinite(goal) && goal > 0 && goal <= 100;
  const allowedAbsences = hasGoal ? Math.floor(t * (1 - goal / 100) + 1e-9) : null;
  return {
    ok: true,
    rate,
    absences,
    allowedAbsences,
    canMiss: hasGoal ? allowedAbsences - absences : null,
    meetsTarget: hasGoal ? rate >= goal - 1e-9 : null,
    target: hasGoal ? goal : null,
  };
}

/** Percentage change between two values. */
export function percentChange(from, to) {
  const a = Number(from);
  const b = Number(to);
  if (!Number.isFinite(a) || !Number.isFinite(b) || a === 0) return NaN;
  return ((b - a) / Math.abs(a)) * 100;
}

/** How much study time is needed before a date. */
export function studyPlan({ units, minutesPerUnit, days, sessionLength, sessionsPerWeek }) {
  const u = Number(units);
  const m = Number(minutesPerUnit);
  const d = Number(days);
  const session = Number(sessionLength) || 25;
  const perWeek = Number(sessionsPerWeek) || 5;
  if (!Number.isFinite(u) || !Number.isFinite(m) || u <= 0 || m <= 0) return { ok: false };
  const totalMinutes = u * m;
  const validDays = Number.isFinite(d) && d > 0 ? Math.floor(d) : null;
  const dailyMinutes = validDays ? totalMinutes / validDays : null;
  const sessions = Math.ceil(totalMinutes / session);
  return {
    ok: true,
    totalMinutes,
    totalHours: totalMinutes / 60,
    dailyMinutes,
    dailyHours: dailyMinutes ? dailyMinutes / 60 : null,
    sessions,
    sessionLength: session,
    weeks: perWeek > 0 ? sessions / perWeek : null,
    days: validDays,
  };
}