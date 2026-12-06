import { useState } from "react";
import { Plus, Trash2, SlidersHorizontal } from "lucide-react";
import { formatFixed, formatNumber, parseNumber } from "@/lib/i18n";
import { gpaFromCourses } from "@/lib/calc";
import { cloneScale, letterToPoints, lettersOf, SCALE_PRESETS, pointsToLetter } from "@/lib/grades";
import { pushRecent } from "@/lib/recent";
import { useLocalState } from "@/lib/useLocalState";
import { ResultCard, ResultActions, Notice, Row, SubmitRow, ScaleEditor, Select } from "./ToolUi";

const starter = (count) =>
  Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: "",
    letter: "A",
    credits: index === 0 ? "3" : "3",
  }));

export default function GpaCalculator({ lang, d, slug, variant = "gpa" }) {
  const [scale, setScale] = useLocalState("studenttools:scale", cloneScale());
  const [preset, setPreset] = useState("standard");
  const [showScale, setShowScale] = useState(false);
  const [courses, setCourses] = useState(starter(4));
  const [result, setResult] = useState(null);

  const options = lettersOf(scale).map((letter) => ({
    value: letter,
    label: `${letter} (${formatNumber(letterToPoints(scale, letter), lang, 2)})`,
  }));

  const update = (id, field, value) =>
    setCourses((prev) => prev.map((course) => (course.id === id ? { ...course, [field]: value } : course)));

  const addCourse = () =>
    setCourses((prev) => [...prev, { id: Date.now(), name: "", letter: "A", credits: "3" }]);

  const removeCourse = (id) => setCourses((prev) => prev.filter((course) => course.id !== id));

  const changePreset = (id) => {
    setPreset(id);
    const found = SCALE_PRESETS.find((item) => item.id === id);
    if (found) setScale(cloneScale(found.rows));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const outcome = gpaFromCourses(
      courses.map((course) => ({ ...course, credits: parseNumber(course.credits) })),
      scale,
      (course, rows) => letterToPoints(rows, course.letter)
    );
    setResult(outcome);
    if (outcome.count > 0 && Number.isFinite(outcome.gpa)) {
      pushRecent(slug, formatNumber(outcome.gpa, lang, 2));
    }
  };

  const reset = () => {
    setCourses(starter(1));
    setResult(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-end gap-3">
          <Select
            id="scale-preset"
            label={d.calc.scaleName}
            value={preset}
            onChange={changePreset}
            options={SCALE_PRESETS.map((item) => ({ value: item.id, label: item.label }))}
            className="flex-1 min-w-[200px]"
          />
          <button
            type="button"
            onClick={() => setShowScale((open) => !open)}
            className="btn-quiet h-11 text-[13px]"
            aria-expanded={showScale}
          >
            <SlidersHorizontal className="h-4 w-4" /> {d.calc.customizeScale}
          </button>
        </div>

        {showScale && (
          <div className="mt-4">
            <ScaleEditor scale={scale} onChange={setScale} dict={d} />
            <button
              type="button"
              onClick={() => {
                setScale(cloneScale());
                setPreset("standard");
              }}
              className="mt-2 text-[12.5px] font-medium text-brand-iris hover:underline"
            >
              {d.calc.resetScale}
            </button>
          </div>
        )}

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[380px] border-separate border-spacing-y-2 text-[13.5px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.08em] text-brand-slate">
                <th className="pb-1 text-left font-semibold">{d.common.course}</th>
                <th className="w-32 pb-1 text-left font-semibold">{d.common.grade}</th>
                <th className="w-24 pb-1 text-left font-semibold">{d.calc.creditHours}</th>
                <th className="w-9 pb-1" />
              </tr>
            </thead>
            <tbody>
              {courses.map((course, index) => (
                <tr key={course.id}>
                  <td className="pr-2">
                    <input
                      aria-label={`${d.common.course} ${index + 1}`}
                      value={course.name}
                      onChange={(event) => update(course.id, "name", event.target.value)}
                      placeholder={`${d.common.course} ${index + 1}`}
                      className="field-input h-10"
                    />
                  </td>
                  <td className="pr-2">
                    <select
                      aria-label={`${d.common.grade} ${index + 1}`}
                      value={course.letter}
                      onChange={(event) => update(course.id, "letter", event.target.value)}
                      className="field-input h-10 cursor-pointer"
                    >
                      {options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="pr-2">
                    <input
                      aria-label={`${d.calc.creditHours} ${index + 1}`}
                      type="text"
                      inputMode="decimal"
                      value={course.credits}
                      onChange={(event) => update(course.id, "credits", event.target.value)}
                      className="field-input h-10"
                      placeholder="3"
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => removeCourse(course.id)}
                      aria-label={d.common.delete}
                      className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button type="button" onClick={addCourse} className="btn-quiet mt-3 w-full border-dashed text-[13px]">
          <Plus className="h-4 w-4" /> {d.calc.addCourse}
        </button>

        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.calc.gpaResult}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.common.yourResult}</p>
          </div>
        )}

        {result && result.count === 0 && <Notice tone="bad">{d.calc.noCourses}</Notice>}

        {result && result.count > 0 && (
          <>
            <ResultCard
              label={d.calc.gpaResult}
              value={formatFixed(result.gpa, lang, 2)}
              unit={`/ ${formatFixed(scale[0]?.points ?? 4, lang, 1)}`}
              tone="good"
              note={`${d.common.total} ${d.calc.creditHours}: ${formatNumber(result.credits, lang, 1)} · ${d.common.average}: ${pointsToLetter(scale, result.gpa)}`}
              actions={
                <ResultActions
                  dict={d}
                  onReset={reset}
                  text={`${d.calc.gpaResult}: ${formatFixed(result.gpa, lang, 2)}`}
                />
              }
            >
              {result.rows
                .filter((row) => row.valid)
                .map((row) => (
                  <Row
                    key={row.id}
                    label={`${row.name || d.common.course} · ${row.letter} · ${formatNumber(row.credits, lang, 1)} ${d.calc.creditHours.toLowerCase()}`}
                    value={formatNumber(row.points * row.credits, lang, 2)}
                  />
                ))}
              <Row label={d.calc.totalCredits} value={formatNumber(result.credits, lang, 1)} strong />
            </ResultCard>
            <Notice tone="info">{d.calc.scaleNote}</Notice>
          </>
        )}
      </div>
    </div>
  );
}