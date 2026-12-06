import { useState } from "react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { examScore } from "@/lib/calc";
import { cloneScale, percentToLetter } from "@/lib/grades";
import { pushRecent } from "@/lib/recent";
import { NumInput, ResultCard, ResultActions, Notice, Row, SubmitRow } from "./ToolUi";

export default function ExamScore({ lang, d, slug }) {
  const scale = cloneScale();
  const [total, setTotal] = useState("40");
  const [correct, setCorrect] = useState("34");
  const [wrong, setWrong] = useState("6");
  const [penalty, setPenalty] = useState("0");
  const [result, setResult] = useState(null);

  const onSubmit = (event) => {
    event.preventDefault();
    const outcome = examScore({
      correct: parseNumber(correct),
      wrong: parseNumber(wrong),
      total: parseNumber(total),
      penalty: parseNumber(penalty),
    });
    setResult(outcome);
    if (outcome.ok) pushRecent(slug, `${formatNumber(outcome.score, lang, 1)}%`);
  };

  const reset = () => {
    setTotal("");
    setCorrect("");
    setWrong("");
    setPenalty("0");
    setResult(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="space-y-4">
          <NumInput id="total-q" label={d.calc.questionsTotal} value={total} onChange={setTotal} placeholder="40" />
          <div className="grid gap-4 sm:grid-cols-2">
            <NumInput id="correct-q" label={d.calc.correct} value={correct} onChange={setCorrect} placeholder="34" />
            <NumInput id="wrong-q" label={d.calc.wrong} value={wrong} onChange={setWrong} placeholder="6" />
          </div>
          <NumInput
            id="penalty"
            label={d.calc.penalty}
            value={penalty}
            onChange={setPenalty}
            hint={d.calc.penaltyHint}
            placeholder="0"
          />
        </div>
        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.calc.examScore}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.common.yourResult}</p>
          </div>
        )}

        {result && !result.ok && <Notice tone="bad">{d.calc.invalid}</Notice>}

        {result && result.ok && (
          <ResultCard
            label={d.calc.examScore}
            value={`${formatNumber(result.score, lang, 2)}%`}
            tone="good"
            note={`${d.common.letterGrade}: ${percentToLetter(scale, result.score)}`}
            actions={
              <ResultActions
                dict={d}
                onReset={reset}
                text={`${d.calc.examScore}: ${formatNumber(result.score, lang, 2)}% (${result.correct}/${result.total})`}
              />
            }
          >
            <Row label={d.calc.correct} value={formatNumber(result.correct, lang, 0)} />
            <Row label={d.calc.wrong} value={formatNumber(result.wrong, lang, 0)} />
            <Row label={d.calc.questionsTotal} value={formatNumber(result.total, lang, 0)} />
            {result.penalty > 0 && <Row label={d.calc.penalty} value={`−${formatNumber(result.penalty, lang, 2)} / ${d.calc.wrong.toLowerCase()}`} />}
            <Row label={d.common.percent} value={`${formatNumber(result.raw, lang, 2)}%`} strong />
          </ResultCard>
        )}
      </div>
    </div>
  );
}