import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { NumInput } from "./ToolUi";

function beep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);
    osc.start();
    osc.stop(ctx.currentTime + 0.75);
    window.setTimeout(() => ctx.close(), 1000);
  } catch {
    /* audio blocked */
  }
}

const pad = (value) => String(value).padStart(2, "0");

export default function StudyTimer({ d }) {
  const [studyLength, setStudyLength] = useState("25");
  const [breakLength, setBreakLength] = useState("5");
  const [phase, setPhase] = useState("focus");
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [rounds, setRounds] = useState(0);
  const [sound, setSound] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (remaining !== 0 || !running) return;
    setRunning(false);
    if (sound) beep();
    if (phase === "focus") {
      setRounds((value) => value + 1);
      setPhase("break");
      setRemaining((Number(breakLength) || 5) * 60);
    } else {
      setPhase("focus");
      setRemaining((Number(studyLength) || 25) * 60);
    }
  }, [remaining, running, phase, sound, breakLength, studyLength]);

  const applyLength = (kind, raw) => {
    const clean = raw.replace(/[^\d]/g, "").slice(0, 3);
    if (kind === "study") {
      setStudyLength(clean);
      if (!running && phase === "focus") setRemaining((Number(clean) || 0) * 60);
    } else {
      setBreakLength(clean);
      if (!running && phase === "break") setRemaining((Number(clean) || 0) * 60);
    }
  };

  const reset = () => {
    setRunning(false);
    setPhase("focus");
    setRemaining((Number(studyLength) || 25) * 60);
  };

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const total = (Number(phase === "focus" ? studyLength : breakLength) || 1) * 60;
  const progress = Math.min(100, Math.max(0, ((total - remaining) / total) * 100));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      <div className="card-surface p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] ${
              phase === "focus" ? "bg-brand-iris/10 text-brand-iris" : "bg-emerald-100 text-emerald-700"
            }`}
          >
            {phase === "focus" ? d.calc.focus : d.calc.breakTime}
          </span>
          <button
            type="button"
            onClick={() => setSound((value) => !value)}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[12.5px] font-medium text-brand-slate transition hover:bg-brand-mist"
            aria-pressed={sound}
          >
            {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {sound ? d.calc.soundOn : d.calc.soundOff}
          </button>
        </div>

        <p className="mt-6 text-center font-display text-[76px] leading-none tabular-nums text-brand-navy sm:text-[96px]">
          {pad(minutes)}:{pad(seconds)}
        </p>

        <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-brand-mist">
          <div
            className={`h-full rounded-full transition-[width] duration-500 ${phase === "focus" ? "bg-brand-iris" : "bg-emerald-500"}`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={() => setRunning((value) => !value)} className="btn-iris min-w-[130px]">
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? d.calc.pause : remaining === 0 ? d.calc.start : d.calc.start}
          </button>
          <button type="button" onClick={reset} className="btn-quiet">
            <RotateCcw className="h-4 w-4" /> {d.calc.resetTimer}
          </button>
        </div>

        <p className="mt-5 text-center text-[13px] text-brand-slate">
          {d.calc.rounds}: <span className="font-semibold text-brand-navy">{rounds}</span>
        </p>
      </div>

      <div className="card-surface p-5 sm:p-6">
        <div className="space-y-4">
          <NumInput
            id="study-len"
            label={d.calc.studyLength}
            value={studyLength}
            onChange={(value) => applyLength("study", value)}
            suffix="min"
          />
          <NumInput
            id="break-len"
            label={d.calc.breakLength}
            value={breakLength}
            onChange={(value) => applyLength("break", value)}
            suffix="min"
          />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => applyLength("study", "25")} className="btn-quiet text-[12.5px]">
            25 / 5
          </button>
          <button type="button" onClick={() => applyLength("study", "50")} className="btn-quiet text-[12.5px]">
            50 / 10
          </button>
        </div>
        <p className="mt-5 text-[12.5px] leading-relaxed text-slate-400">{d.common.onDevice}</p>
      </div>
    </div>
  );
}