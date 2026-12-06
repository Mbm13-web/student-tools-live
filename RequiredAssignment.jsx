import { useState } from "react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { requiredFinalScore } from "@/lib/calc";
import { pushRecent } from "@/lib/recent";
import { NumInput, ResultCard, ResultActions, Notice, Row, SubmitRow } from "./ToolUi";

export default function RequiredAssignment({ lang, d, slug }) {
  const [current, setCurrent] = useState("82");
  const [target, setTarget] = useState("88");
  const [weight, setWeight] = useState("25");
  const [result, setResult] = useState(null);

  const onSubmit = (event) => {
    event.preventDefault();
    const outcome = requiredFinalScore({
      current: parseNumber(current),
      weight: parseNumber(weight),
      desired: parseNumber(target),
    });
    setResult(outcome);
    if (outcome.ok) pushRecent(slug, `${formatNumber(outcome.required, lang, 1)}%`);
  };

  const reset = () => {
    setCurrent("");
    setTarget("");
    setWeight("");
    setResult(null);
  };

  const messages = { missing: d.calc.invalid, weightZero: d.calc.weightZero, weightOver: d.calc.weightOver };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="space-y-4">
          <NumInput id="current" label={d.calc.currentGrade} value={current} onChange={setCurrent} suffix="%" placeholder="82" />
          <NumInput id="target" label={d.calc.desiredGrade} value={target} onChange={setTarget} suffix="%" placeholder="88" />
          <NumInput
            id="weight"
            label={d.calc.examWeight}
            value={weight}
            onChange={setWeight}
            suffix="%"
            placeholder="25"
            hint={d.calc.examWeightHint}
          />
        </div>
        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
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
              tone={result.impossible ? "warn" : "good"}
              note={result.impossible ? d.calc.impossibleBody : result.guaranteed ? d.calc.guaranteedBody : d.calc.requiredScoreHelp}
              actions={
                <ResultActions
                  dict={d}
                  onReset={reset}
                  text={`${d.calc.requiredScore}: ${formatNumber(Math.max(result.required, 0), lang, 1)}%`}
                />
              }
            >
              <Row label={d.calc.currentGrade} value={`${formatNumber(result.current, lang, 1)}%`} />
              <Row label={d.calc.examWeight} value={`${formatNumber(result.weight, lang, 1)}%`} />
              <Row label={d.calc.desiredGrade} value={`${formatNumber(result.desired, lang, 1)}%`} />
            </ResultCard>
            {result.impossible && <Notice tone="warn" title={d.calc.impossibleTitle}>{d.calc.impossibleBody}</Notice>}
            {result.guaranteed && <Notice tone="good" title={d.calc.guaranteedTitle}>{d.calc.guaranteedBody}</Notice>}
          </>
        )}
      </div>
    </div>
  );
}