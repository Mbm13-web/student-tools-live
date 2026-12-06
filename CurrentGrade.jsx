import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { percentage } from "@/lib/calc";
import { cloneScale, percentToLetter } from "@/lib/grades";
import { pushRecent } from "@/lib/recent";
import { ResultCard, ResultActions, Notice, Row, SubmitRow } from "./ToolUi";

const starter = () => [
  { id: 1, name: "Quiz 1", earned: "18", possible: "20" },
  { id: 2, name: "Essay", earned: "42", possible: "50" },
  { id: 3, name: "Test 1", earned: "76", possible: "100" },
];

export default function CurrentGrade({ lang, d, slug }) {
  const scale = cloneScale();
  const [rows, setRows] = useState(starter);
  const [result, setResult] = useState(null);

  const update = (id, field, value) => setRows((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  const addRow = () => setRows((prev) => [...prev, { id: Date.now(), name: "", earned: "", possible: "" }]);
  const removeRow = (id) => setRows((prev) => prev.filter((row) => row.id !== id));

  const onSubmit = (event) => {
    event.preventDefault();
    const items = rows.map((row) => ({
      ...row,
      earnedValue: parseNumber(row.earned),
      possibleValue: parseNumber(row.possible),
    }));
    const usable = items.filter((row) => Number.isFinite(row.earnedValue) && Number.isFinite(row.possibleValue) && row.possibleValue > 0);
    const earned = usable.reduce((sum, row) => sum + row.earnedValue, 0);
    const possible = usable.reduce((sum, row) => sum + row.possibleValue, 0);
    const value = percentage(earned, possible);
    setResult({ items: usable, earned, possible, value, count: usable.length });
    if (Number.isFinite(value)) pushRecent(slug, `${formatNumber(value, lang, 1)}%`);
  };

  const reset = () => {
    setRows([{ id: Date.now(), name: "", earned: "", possible: "" }]);
    setResult(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-separate border-spacing-y-2 text-[13.5px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.08em] text-brand-slate">
                <th className="pb-1 text-left font-semibold">{d.common.name}</th>
                <th className="w-24 pb-1 text-left font-semibold">{d.common.points}</th>
                <th className="w-24 pb-1 text-left font-semibold">{d.calc.pointsPossible}</th>
                <th className="w-9 pb-1" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.id}>
                  <td className="pr-2">
                    <input
                      aria-label={`${d.common.name} ${index + 1}`}
                      value={row.name}
                      onChange={(event) => update(row.id, "name", event.target.value)}
                      placeholder={`${d.common.name} ${index + 1}`}
                      className="field-input h-10"
                    />
                  </td>
                  <td className="pr-2">
                    <input
                      aria-label={`${d.calc.pointsEarned} ${index + 1}`}
                      type="text"
                      inputMode="decimal"
                      value={row.earned}
                      onChange={(event) => update(row.id, "earned", event.target.value)}
                      className="field-input h-10"
                      placeholder="18"
                    />
                  </td>
                  <td className="pr-2">
                    <input
                      aria-label={`${d.calc.pointsPossible} ${index + 1}`}
                      type="text"
                      inputMode="decimal"
                      value={row.possible}
                      onChange={(event) => update(row.id, "possible", event.target.value)}
                      className="field-input h-10"
                      placeholder="20"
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
          <Plus className="h-4 w-4" /> {d.common.add}
        </button>

        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.calc.currentGrade}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.common.yourResult}</p>
          </div>
        )}

        {result && result.count === 0 && <Notice tone="bad">{d.calc.invalid}</Notice>}

        {result && result.count > 0 && (
          <ResultCard
            label={d.calc.currentGrade}
            value={`${formatNumber(result.value, lang, 2)}%`}
            tone="good"
            note={`${d.common.letterGrade}: ${percentToLetter(scale, result.value)}`}
            actions={
              <ResultActions
                dict={d}
                onReset={reset}
                text={`${d.calc.currentGrade}: ${formatNumber(result.value, lang, 2)}% (${formatNumber(result.earned, lang, 1)}/${formatNumber(result.possible, lang, 1)})`}
              />
            }
          >
            {result.items.map((row) => (
              <Row
                key={row.id}
                label={row.name || d.common.name}
                value={`${formatNumber(row.earnedValue, lang, 1)}/${formatNumber(row.possibleValue, lang, 1)}`}
              />
            ))}
            <Row label={d.common.total} value={`${formatNumber(result.earned, lang, 1)}/${formatNumber(result.possible, lang, 1)}`} strong />
          </ResultCard>
        )}
      </div>
    </div>
  );
}