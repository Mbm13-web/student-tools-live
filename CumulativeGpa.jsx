import { useState } from "react";
import { formatFixed, formatNumber, parseNumber } from "@/lib/i18n";
import { cumulativeGpa } from "@/lib/calc";
import { pushRecent } from "@/lib/recent";
import { NumInput, ResultCard, ResultActions, Notice, Row, SubmitRow } from "./ToolUi";

export default function CumulativeGpa({ lang, d, slug }) {
  const [gpa1, setGpa1] = useState("3.4");
  const [credits1, setCredits1] = useState("60");
  const [gpa2, setGpa2] = useState("3.8");
  const [credits2, setCredits2] = useState("15");
  const [result, setResult] = useState(null);

  const onSubmit = (event) => {
    event.preventDefault();
    const outcome = cumulativeGpa({
      gpa1: parseNumber(gpa1),
      credits1: parseNumber(credits1),
      gpa2: parseNumber(gpa2),
      credits2: parseNumber(credits2),
    });
    setResult(outcome);
    if (outcome.ok) pushRecent(slug, formatNumber(outcome.gpa, lang, 2));
  };

  const reset = () => {
    setGpa1("");
    setCredits1("");
    setGpa2("");
    setCredits2("");
    setResult(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <NumInput id="gpa1" label={d.calc.priorGpa} value={gpa1} onChange={setGpa1} placeholder="3.4" />
          <NumInput id="credits1" label={d.calc.priorCredits} value={credits1} onChange={setCredits1} placeholder="60" />
          <NumInput id="gpa2" label={d.calc.newGpa} value={gpa2} onChange={setGpa2} placeholder="3.8" />
          <NumInput id="credits2" label={d.calc.newCredits} value={credits2} onChange={setCredits2} placeholder="15" />
        </div>
        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.calc.combinedGpa}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.common.yourResult}</p>
          </div>
        )}

        {result && !result.ok && <Notice tone="bad">{d.calc.invalid}</Notice>}

        {result && result.ok && (
          <ResultCard
            label={d.calc.combinedGpa}
            value={formatFixed(result.gpa, lang, 2)}
            tone="good"
            note={`${d.calc.totalCredits}: ${formatNumber(result.credits, lang, 1)}`}
            actions={
              <ResultActions
                dict={d}
                onReset={reset}
                text={`${d.calc.combinedGpa}: ${formatNumber(result.gpa, lang, 2)} (${formatNumber(result.credits, lang, 1)} ${d.calc.creditHours.toLowerCase()})`}
              />
            }
          >
            <Row label={`${d.calc.priorGpa} × ${formatNumber(parseNumber(credits1), lang, 1)}`} value={formatNumber(parseNumber(gpa1) * parseNumber(credits1), lang, 1)} />
            <Row label={`${d.calc.newGpa} × ${formatNumber(parseNumber(credits2), lang, 1)}`} value={formatNumber(parseNumber(gpa2) * parseNumber(credits2), lang, 1)} />
            <Row label={d.calc.totalCredits} value={formatNumber(result.credits, lang, 1)} strong />
          </ResultCard>
        )}
      </div>
    </div>
  );
}