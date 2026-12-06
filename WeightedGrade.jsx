import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { weightedGrade } from "@/lib/calc";
import { cloneScale, percentToLetter } from "@/lib/grades";
import { pushRecent } from "@/lib/recent";
import { ResultCard, ResultActions, Notice, Row, SubmitRow, ScaleEditor } from "./ToolUi";

const DEFAULT_ROWS = [
  { id: 1, name: "Homework", weight: "20", grade: "92" },
  { id: 2, name: "Quizzes", weight: "20", grade: "88" },
  { id: 3, name: "Tests", weight: "35", grade: "84" },
  { id: 4, name: "Final exam", weight: "25", grade: "90" },
];

export default function WeightedGrade({ lang, d, slug }) {
  const scale = cloneScale();
  const [rows, setRows] = useState(DEFAULT_ROWS);
  const [result, setResult] = useState(null);

  const update = (id, field, value) => setRows((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  const addRow = () =>
    setRows((prev) => [...prev, { id: Date.now(), name: `${d.calc.category} ${prev.length + 1}`, weight: "", grade: "" }]);
  const removeRow = (id) => setRows((prev) => prev.filter((row) => row.id !== id));

  const onSubmit = (event) => {
    event.preventDefault();
    const outcome = weightedGrade(rows.map((row) => ({ ...row, weight: parseNumber(row.weight), grade: parseNumber(row.grade) })));
    setResult(outcome);
    if (outcome.hasRows && Number.isFinite(outcome.grade)) {
      pushRecent(slug, `${formatNumber(outcome.normalised, lang, 1)}%`);
    }
  };

  const reset = () => {
    setRows([{ id: Date.now(), name: "", weight: "", grade: "" }]);
    setResult(null);
  };

  const totalWeight = rows.reduce((sum, row) => sum + (parseNumber(row.weight) || 0), 0);
  const offWeight = Math.abs(totalWeight - 100) > 0.01;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-separate border-spacing-y-2 text-[13.5px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.08em] text-brand-slate">
                <th className="pb-1 text-left font-semibold">{d.calc.category}</th>
                <th className="w-24 pb-1 text-left font-semibold">{d.calc.weightPct}</th>
                <th className="w-24 pb-1 text-left font-semibold">{d.calc.gradePct}</th>
                <th className="w-9 pb-1" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="pr-2">
                    <input
                      aria-label={d.calc.category}
                      value={row.name}
                      onChange={(event) => update(row.id, "name", event.target.value)}
                      className="field-input h-10"
                      placeholder={d.calc.category}
                    />
                  </td>
                  <td className="pr-2">
                    <input
                      aria-label={d.calc.weightPct}
                      type="text"
                      inputMode="decimal"
                      value={row.weight}
                      onChange={(event) => update(row.id, "weight", event.target.value)}
                      className="field-input h-10"
                      placeholder="20"
                    />
                  </td>
                  <td className="pr-2">
                    <input
                      aria-label={d.calc.gradePct}
                      type="text"
                      inputMode="decimal"
                      value={row.grade}
                      onChange={(event) => update(row.id, "grade", event.target.value)}
                      className="field-input h-10"
                      placeholder="90"
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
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

        <button type="button" onClick={addRow} className="btn-quiet mt-3 w-full border-dashed text-[13px]">
          <Plus className="h-4 w-4" /> {d.calc.addCategory}
        </button>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-brand-mist/70 px-4 py-2.5 text-[13px]">
          <span className="font-medium text-brand-slate">{d.calc.totalWeight}</span>
          <span className={`font-semibold ${offWeight ? "text-amber-700" : "text-emerald-700"}`}>
            {formatNumber(totalWeight, lang, 1)}%
          </span>
        </div>

        {offWeight && (
          <div className="mt-3">
            <Notice tone="warn">{d.calc.weightsWarn.replace("{total}", formatNumber(totalWeight, lang, 1))}</Notice>
          </div>
        )}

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

        {result && !result.hasRows && <Notice tone="bad">{d.calc.invalid}</Notice>}

        {result && result.hasRows && (
          <ResultCard
            label={d.common.yourResult}
            value={`${formatNumber(result.normalised, lang, 1)}%`}
            tone="good"
            note={`${d.common.letterGrade}: ${percentToLetter(scale, result.normalised)}`}
            actions={
              <ResultActions
                dict={d}
                onReset={reset}
                text={`${d.common.yourResult}: ${formatNumber(result.normalised, lang, 1)}%`}
              />
            }
          >
            {result.rows.map((row) => (
              <Row
                key={row.id}
                label={`${row.name || d.calc.category} · ${formatNumber(row.weight, lang, 1)}%`}
                value={`${formatNumber(row.contribution, lang, 1)} ${d.common.points.toLowerCase()}`}
              />
            ))}
            <Row label={d.calc.totalWeight} value={`${formatNumber(result.totalWeight, lang, 1)}%`} strong />
          </ResultCard>
        )}

        {result && result.hasRows && !result.weightsValid && (
          <Notice tone="warn">{d.calc.normalizeNote}</Notice>
        )}
      </div>
    </div>
  );
}