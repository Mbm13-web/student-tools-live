import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { percentage } from "@/lib/calc";
import { cloneScale, percentToLetter } from "@/lib/grades";
import { pushRecent } from "@/lib/recent";
import { useLocalState } from "@/lib/useLocalState";
import { NumInput, ResultCard, ResultActions, Notice, Row, SubmitRow, ScaleEditor } from "./ToolUi";

export default function GradePercentage({ lang, d, slug }) {
  const [scale, setScale] = useLocalState("studenttools:scale", cloneScale());
  const [showScale, setShowScale] = useState(false);
  const [earned, setEarned] = useState("42");
  const [possible, setPossible] = useState("50");
  const [result, setResult] = useState(null);

  const onSubmit = (event) => {
    event.preventDefault();
    const value = percentage(parseNumber(earned), parseNumber(possible));
    setResult(value);
    if (Number.isFinite(value)) pushRecent(slug, `${formatNumber(value, lang, 1)}%`);
  };

  const reset = () => {
    setEarned("");
    setPossible("");
    setResult(null);
  };

  const letter = Number.isFinite(result) ? percentToLetter(scale, result) : "";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="space-y-4">
          <NumInput id="earned" label={d.calc.pointsEarned} value={earned} onChange={setEarned} placeholder="42" />
          <NumInput id="possible" label={d.calc.pointsPossible} value={possible} onChange={setPossible} placeholder="50" />
        </div>

        <button
          type="button"
          onClick={() => setShowScale((open) => !open)}
          className="btn-quiet mt-4 w-full justify-start text-[13px]"
          aria-expanded={showScale}
        >
          <SlidersHorizontal className="h-4 w-4" /> {d.calc.customizeScale}
        </button>
        {showScale && (
          <div className="mt-3">
            <ScaleEditor scale={scale} onChange={setScale} dict={d} />
          </div>
        )}

        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {result === null && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.common.percent}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.common.yourResult}</p>
          </div>
        )}

        {result !== null && !Number.isFinite(result) && <Notice tone="bad">{d.calc.invalid}</Notice>}

        {Number.isFinite(result) && (
          <ResultCard
            label={d.common.percent}
            value={`${formatNumber(result, lang, 2)}%`}
            tone="good"
            note={`${d.common.letterGrade}: ${letter}`}
            actions={
              <ResultActions
                dict={d}
                onReset={reset}
                text={`${formatNumber(parseNumber(earned), lang, 1)} / ${formatNumber(parseNumber(possible), lang, 1)} = ${formatNumber(result, lang, 2)}% (${letter})`}
              />
            }
          >
            <Row label={d.calc.pointsEarned} value={formatNumber(parseNumber(earned), lang, 1)} />
            <Row label={d.calc.pointsPossible} value={formatNumber(parseNumber(possible), lang, 1)} />
            <Row label={d.common.letterGrade} value={letter} strong />
          </ResultCard>
        )}
      </div>
    </div>
  );
}