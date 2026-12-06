import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { formatNumber, parseNumber } from "@/lib/i18n";
import { cloneScale, letterToPoints, lettersOf, percentToLetter, pointsToLetter } from "@/lib/grades";
import { useLocalState } from "@/lib/useLocalState";
import { NumInput, ResultCard, ResultActions, Notice, Row, Segmented, Select, ScaleEditor } from "./ToolUi";

export default function GradePointConverter({ lang, d }) {
  const [scale, setScale] = useLocalState("studenttools:scale", cloneScale());
  const [mode, setMode] = useState("letter");
  const [letter, setLetter] = useState("B+");
  const [percent, setPercent] = useState("87");
  const [points, setPoints] = useState("3.3");
  const [showScale, setShowScale] = useState(false);

  const letterOptions = lettersOf(scale).map((item) => ({ value: item, label: item }));

  let card = null;

  if (mode === "letter") {
    const value = letterToPoints(scale, letter);
    card = (
      <ResultCard
        label={`${letter} → ${d.common.points}`}
        value={formatNumber(value, lang, 2)}
        tone="good"
        note={`${d.common.letterGrade} ${letter} = ${formatNumber(value, lang, 2)} ${d.common.points.toLowerCase()}`}
        actions={<ResultActions dict={d} text={`${letter} = ${formatNumber(value, lang, 2)}`} />}
      >
        <Row label={d.calc.percentToLetter} value={percentToLetter(scale, Number(scale.find((row) => row.letter === letter)?.min ?? 0))} />
      </ResultCard>
    );
  } else if (mode === "percent") {
    const value = parseNumber(percent);
    const result = Number.isFinite(value) ? percentToLetter(scale, value) : "—";
    card = Number.isFinite(value) ? (
      <ResultCard
        label={`${formatNumber(value, lang, 1)}% → ${d.common.letterGrade}`}
        value={result}
        tone="good"
        note={`${d.common.letterGrade}: ${result} · ${d.common.points}: ${formatNumber(letterToPoints(scale, result), lang, 2)}`}
        actions={<ResultActions dict={d} text={`${formatNumber(value, lang, 1)}% = ${result}`} />}
      >
        <Row label={d.common.points} value={formatNumber(letterToPoints(scale, result), lang, 2)} strong />
      </ResultCard>
    ) : (
      <Notice tone="bad">{d.calc.invalid}</Notice>
    );
  } else {
    const value = parseNumber(points);
    const result = Number.isFinite(value) ? pointsToLetter(scale, value) : "—";
    card = Number.isFinite(value) ? (
      <ResultCard
        label={`${formatNumber(value, lang, 2)} → ${d.common.letterGrade}`}
        value={result}
        tone="good"
        note={`${d.common.points} ${formatNumber(value, lang, 2)} ≈ ${d.common.letterGrade} ${result}`}
        actions={<ResultActions dict={d} text={`${formatNumber(value, lang, 2)} = ${result}`} />}
      >
        <Row label={d.common.letterGrade} value={result} strong />
      </ResultCard>
    ) : (
      <Notice tone="bad">{d.calc.invalid}</Notice>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="card-surface p-5 sm:p-6">
        <Segmented
          label={d.calc.scaleName}
          value={mode}
          onChange={setMode}
          options={[
            { value: "letter", label: d.calc.letterToPoints },
            { value: "percent", label: d.calc.percentToLetter },
            { value: "points", label: d.calc.pointsToLetter },
          ]}
        />

        <div className="mt-5 space-y-4">
          {mode === "letter" && (
            <Select id="letter" label={d.common.letterGrade} value={letter} onChange={setLetter} options={letterOptions} />
          )}
          {mode === "percent" && (
            <NumInput id="percent" label={d.common.percent} value={percent} onChange={setPercent} suffix="%" placeholder="87" />
          )}
          {mode === "points" && (
            <NumInput id="points" label={d.common.points} value={points} onChange={setPoints} placeholder="3.3" />
          )}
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
      </div>

      <div>{card}</div>
    </div>
  );
}