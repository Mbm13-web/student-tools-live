import { useState } from "react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { percentChange } from "@/lib/calc";
import { pushRecent } from "@/lib/recent";
import { NumInput, ResultCard, ResultActions, Notice, Row, Segmented } from "./ToolUi";

export default function Percentage({ lang, d, slug }) {
  const [mode, setMode] = useState("of");
  const [a, setA] = useState("25");
  const [b, setB] = useState("80");
  const [result, setResult] = useState(null);

  const compute = () => {
    const x = parseNumber(a);
    const y = parseNumber(b);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return setResult({ ok: false });
    let value = NaN;
    if (mode === "of") value = (x / 100) * y;
    if (mode === "share") value = y === 0 ? NaN : (x / y) * 100;
    if (mode === "change") value = percentChange(x, y);
    setResult({ ok: Number.isFinite(value), value });
    if (Number.isFinite(value)) pushRecent(slug, formatNumber(value, lang, 2));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    compute();
  };

  const reset = () => {
    setA("");
    setB("");
    setResult(null);
  };

  const label =
    mode === "of" ? d.calc.percentOf : mode === "share" ? d.calc.isWhatPercent : d.calc.percentChange;

  const unit = mode === "of" ? "" : "%";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form onSubmit={onSubmit} className="card-surface p-5 sm:p-6">
        <Segmented
          label={d.common.percent}
          value={mode}
          onChange={(next) => {
            setMode(next);
            setResult(null);
          }}
          options={[
            { value: "of", label: "% of" },
            { value: "share", label: "A / B" },
            { value: "change", label: "Δ%" },
          ]}
        />
        <p className="mt-3 text-[13px] font-medium text-brand-navy">{label}</p>

        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <NumInput
            id="pct-a"
            label={mode === "of" ? d.common.percent : mode === "share" ? d.calc.value : d.common.total}
            value={a}
            onChange={setA}
            suffix={mode === "of" ? "%" : undefined}
            placeholder="25"
          />
          <NumInput
            id="pct-b"
            label={mode === "of" ? d.calc.value : mode === "share" ? d.calc.value : d.calc.value}
            value={b}
            onChange={setB}
            placeholder="80"
          />
        </div>

        <div className="no-print mt-5 flex flex-wrap items-center gap-2">
          <button type="submit" className="btn-iris flex-1 sm:flex-none">
            {d.common.calculate}
          </button>
          <button type="button" onClick={reset} className="btn-quiet">
            {d.common.reset}
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {!result && (
          <div className="card-surface flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-6 text-center">
            <p className="font-heading text-[15px] font-semibold text-brand-navy">{label}</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-brand-slate">{d.common.yourResult}</p>
          </div>
        )}

        {result && !result.ok && <Notice tone="bad">{d.calc.invalid}</Notice>}

        {result && result.ok && (
          <ResultCard
            label={label}
            value={`${formatNumber(result.value, lang, 2)}${unit}`}
            tone="good"
            actions={
              <ResultActions
                dict={d}
                onReset={reset}
                text={`${label}: ${formatNumber(result.value, lang, 2)}${unit}`}
              />
            }
          >
            <Row label={mode === "change" ? d.common.total : d.common.percent} value={formatNumber(parseNumber(a), lang, 2)} />
            <Row label={d.calc.value} value={formatNumber(parseNumber(b), lang, 2)} strong />
          </ResultCard>
        )}
      </div>
    </div>
  );
}