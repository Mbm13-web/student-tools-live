import { useState } from "react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { requiredFinalScore } from "@/lib/calc";
import { pushRecent } from "@/lib/recent";
import { NumInput, ResultCard, ResultActions, Notice, Row, SubmitRow } from "./ToolUi";

export default function FinalGrade({ lang, d, slug }) {
  const [current, setCurrent] = useState("85");
  const [weight, setWeight] = useState("30");
  const [desired, setDesired] = useState("90");
  const [result, setResult] = useState(null);

  const onSubmit = (event) => {
    event.preventDefault();
    const outcome = requiredFinalScore({
      current: parseNumber(current),
      weight: parseNumber(weight),
      desired: parseNumber(desired),
    });
    setResult(outcome);
    if (outcome.ok) pushRecent(slug, `${formatNumber(outcome.required, lang, 1)}%`);
  };

  const reset = () => {
    setCurrent("");
    setWeight("");
    setDesired("");
    setResult(null);
  };

  const messages = {
    missing: d.calc.invalid,
    weightZero: d.calc.weightZero,
    weightOver: d.calc.weightOver,
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="space-y-4">
          <NumInput id="current-grade" label={d.calc.currentGrade} value={current} onChange={setCurrent} suffix="%" placeholder="85" />
          <NumInput
            id="final-weight"
            label={d.calc.finalWeight}
            value={weight}
            onChange={setWeight}
            suffix="%"
            placeholder="30"
            hint={d.calc.examWeightHint || "How much of your overall grade the final exam is worth."}
          />
          <NumInput id="desired-grade" label={d.calc.desiredGrade} value={desired} onChange={setDesired} suffix="%" placeholder="90" />
        </div>
        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[220px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.calc.requiredScore}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.calc.requiredScoreHelp}</p>
          </div>
        )}

        {result && !result.ok && <Notice tone="bad">{messages[result.reason] || d.calc.invalid}</Notice>}

        {result && result.ok && (
          <>
            <ResultCard
              label={d.calc.requiredScore}
              value={`${formatNumber(Math.max(result.required, 0), lang, 1)}%`}
              tone={result.impossible ? "warn" : result.guaranteed ? "good" : "good"}
              note={
                result.impossible
                  ? d.calc.impossibleBody
                  : result.guaranteed
                    ? d.calc.guaranteedBody
                    : d.calc.requiredScoreHelp
              }
              actions={
                <ResultActions
                  dict={d}
                  onReset={reset}
                  text={`${d.calc.requiredScore}: ${formatNumber(Math.max(result.required, 0), lang, 1)}% (${d.calc.currentGrade} ${formatNumber(result.current, lang, 1)}%, ${d.calc.finalWeight} ${formatNumber(result.weight, lang, 1)}%, ${d.calc.desiredGrade} ${formatNumber(result.desired, lang, 1)}%)`}
                />
              }
            >
              <Row label={d.calc.currentGrade} value={`${formatNumber(result.current, lang, 1)}%`} />
              <Row label={d.calc.finalWeight} value={`${formatNumber(result.weight, lang, 1)}%`} />
              <Row label={d.calc.desiredGrade} value={`${formatNumber(result.desired, lang, 1)}%`} />
              <Row label={d.common.total} value={`${formatNumber(result.bestPossible, lang, 1)}%`} strong />
            </ResultCard>

            {result.impossible && <Notice tone="warn" title={d.calc.impossibleTitle}>{d.calc.impossibleBody}</Notice>}
            {result.guaranteed && <Notice tone="good" title={d.calc.guaranteedTitle}>{d.calc.guaranteedBody}</Notice>}
          </>
        )}
      </div>
    </div>
  );
}