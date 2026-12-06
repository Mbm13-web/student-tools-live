import { useState } from "react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { attendance } from "@/lib/calc";
import { pushRecent } from "@/lib/recent";
import { NumInput, ResultCard, ResultActions, Notice, Row, SubmitRow } from "./ToolUi";

export default function Attendance({ lang, d, slug }) {
  const [attended, setAttended] = useState("34");
  const [total, setTotal] = useState("40");
  const [target, setTarget] = useState("90");
  const [result, setResult] = useState(null);

  const onSubmit = (event) => {
    event.preventDefault();
    const outcome = attendance({
      attended: parseNumber(attended),
      total: parseNumber(total),
      target: parseNumber(target),
    });
    setResult(outcome);
    if (outcome.ok) pushRecent(slug, `${formatNumber(outcome.rate, lang, 1)}%`);
  };

  const reset = () => {
    setAttended("");
    setTotal("");
    setTarget("");
    setResult(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="space-y-4">
          <NumInput id="attended" label={d.calc.attended} value={attended} onChange={setAttended} placeholder="34" />
          <NumInput id="classes" label={d.calc.totalClasses} value={total} onChange={setTotal} placeholder="40" />
          <NumInput
            id="target"
            label={d.calc.attendanceTarget}
            value={target}
            onChange={setTarget}
            suffix="%"
            placeholder="90"
          />
        </div>
        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.calc.attendanceRate}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.common.yourResult}</p>
          </div>
        )}

        {result && !result.ok && <Notice tone="bad">{d.calc.invalid}</Notice>}

        {result && result.ok && (
          <>
            <ResultCard
              label={d.calc.attendanceRate}
              value={`${formatNumber(result.rate, lang, 1)}%`}
              tone={result.meetsTarget === false ? "warn" : "good"}
              note={
                result.canMiss === null
                  ? undefined
                  : result.canMiss > 0
                    ? `${d.calc.canStillMiss}: ${formatNumber(result.canMiss, lang, 0)}`
                    : d.calc.missedTooMany
              }
              actions={
                <ResultActions
                  dict={d}
                  onReset={reset}
                  text={`${d.calc.attendanceRate}: ${formatNumber(result.rate, lang, 1)}% (${formatNumber(parseNumber(attended), lang, 0)}/${formatNumber(parseNumber(total), lang, 0)})`}
                />
              }
            >
              <Row label={d.calc.attended} value={formatNumber(parseNumber(attended), lang, 0)} />
              <Row label={d.calc.totalClasses} value={formatNumber(parseNumber(total), lang, 0)} />
              <Row label={d.common.total} value={formatNumber(result.absences, lang, 0)} />
              {result.allowedAbsences !== null && (
                <Row label={`${d.calc.attendanceTarget} ${formatNumber(result.target, lang, 0)}%`} value={formatNumber(result.allowedAbsences, lang, 0)} strong />
              )}
            </ResultCard>
            {result.meetsTarget === false && <Notice tone="warn">{d.calc.missedTooMany}</Notice>}
          </>
        )}
      </div>
    </div>
  );
}