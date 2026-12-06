import { useState } from "react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { studyPlan } from "@/lib/calc";
import { pushRecent } from "@/lib/recent";
import { NumInput, ResultCard, ResultActions, Notice, Row, SubmitRow } from "./ToolUi";

export default function StudyTime({ lang, d, slug }) {
  const [units, setUnits] = useState("12");
  const [minutes, setMinutes] = useState("25");
  const [days, setDays] = useState("7");
  const [sessionLength, setSessionLength] = useState("25");
  const [perWeek, setPerWeek] = useState("5");
  const [result, setResult] = useState(null);

  const onSubmit = (event) => {
    event.preventDefault();
    const outcome = studyPlan({
      units: parseNumber(units),
      minutesPerUnit: parseNumber(minutes),
      days: parseNumber(days),
      sessionLength: parseNumber(sessionLength),
      sessionsPerWeek: parseNumber(perWeek),
    });
    setResult(outcome);
    if (outcome.ok) pushRecent(slug, `${formatNumber(outcome.totalHours, lang, 1)}h`);
  };

  const reset = () => {
    setUnits("");
    setMinutes("");
    setDays("");
    setResult(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <div className="space-y-4">
          <NumInput id="units" label={d.calc.studyUnits} value={units} onChange={setUnits} placeholder="12" />
          <NumInput id="minutes" label={d.calc.minutesPerUnit} value={minutes} onChange={setMinutes} placeholder="25" />
          <NumInput id="days" label={d.calc.daysUntil} value={days} onChange={setDays} placeholder="7" />
          <div className="grid gap-4 sm:grid-cols-2">
            <NumInput id="session" label={d.calc.sessionLength} value={sessionLength} onChange={setSessionLength} placeholder="25" />
            <NumInput id="perweek" label={d.calc.sessionsPerWeek} value={perWeek} onChange={setPerWeek} placeholder="5" />
          </div>
        </div>
        <div className="mt-5">
          <SubmitRow dict={d} onReset={reset} />
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.calc.totalHours}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.common.yourResult}</p>
          </div>
        )}

        {result && !result.ok && <Notice tone="bad">{d.calc.invalid}</Notice>}

        {result && result.ok && (
          <ResultCard
            label={d.calc.dailyMinutes}
            value={result.dailyMinutes ? formatNumber(result.dailyMinutes, lang, 0) : "—"}
            unit={d.common.minutes}
            tone="good"
            note={
              result.days
                ? `${d.calc.totalHours}: ${formatNumber(result.totalHours, lang, 1)}h · ${d.calc.daysUntil}: ${formatNumber(result.days, lang, 0)}`
                : `${d.calc.totalHours}: ${formatNumber(result.totalHours, lang, 1)}h`
            }
            actions={
              <ResultActions
                dict={d}
                onReset={reset}
                text={`${d.calc.totalHours}: ${formatNumber(result.totalHours, lang, 1)}h`}
              />
            }
          >
            <Row label={d.calc.studyUnits} value={formatNumber(parseNumber(units), lang, 0)} />
            <Row label={d.calc.minutesPerUnit} value={`${formatNumber(parseNumber(minutes), lang, 0)} ${d.common.minutes}`} />
            <Row label={d.calc.totalHours} value={`${formatNumber(result.totalHours, lang, 1)} h`} />
            <Row label={`${result.sessionLength} ${d.common.minutes}`} value={formatNumber(result.sessions, lang, 0)} strong />
          </ResultCard>
        )}
      </div>
    </div>
  );
}