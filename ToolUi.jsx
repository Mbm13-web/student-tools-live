import { useState } from "react";
import { parseNumber } from "@/lib/i18n";

export function NumInput({ id, label, value, onChange, suffix, placeholder, hint, min, max }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          min={min}
          max={max}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`field-input ${suffix ? "pr-11" : ""}`}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[13px] font-medium text-slate-400">
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400">{hint}</p>}
    </div>
  );
}

export function TextInput({ id, label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="field-input"
      />
    </div>
  );
}

export function Select({ id, label, value, onChange, options, className = "" }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="field-label">
          {label}
        </label>
      )}
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="field-input cursor-pointer">
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

const TONES = {
  neutral: "border-brand-line bg-brand-sky/70",
  good: "border-emerald-200 bg-emerald-50/80",
  warn: "border-amber-200 bg-amber-50/80",
  bad: "border-rose-200 bg-rose-50/80",
};

export function ResultCard({ label, value, unit, tone = "neutral", note, actions, children }) {
  return (
    <div className={`print-plain rounded-2xl border p-5 ${TONES[tone]}`} aria-live="polite">
      <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-slate/80">{label}</p>
      <p className="mt-2 font-display text-[42px] leading-none text-brand-navy">
        {value}
        {unit && <span className="ml-1 text-[17px] font-body font-medium text-brand-slate">{unit}</span>}
      </p>
      {note && <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">{note}</p>}
      {children && <div className="mt-4 space-y-1.5 border-t border-black/5 pt-3.5">{children}</div>}
      {actions && <div className="mt-4">{actions}</div>}
    </div>
  );
}

export function Row({ label, value, strong = false }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-[13.5px]">
      <span className="text-brand-slate">{label}</span>
      <span className={strong ? "font-semibold text-brand-navy" : "font-medium text-brand-navy"}>{value}</span>
    </div>
  );
}

export function Notice({ tone = "info", title, children }) {
  const styles = {
    info: "border-brand-line bg-brand-mist/70 text-brand-slate",
    warn: "border-amber-200 bg-amber-50 text-amber-900",
    bad: "border-rose-200 bg-rose-50 text-rose-900",
    good: "border-emerald-200 bg-emerald-50 text-emerald-900",
  };
  return (
    <div className={`rounded-xl border px-4 py-3 text-[13px] leading-relaxed ${styles[tone]}`} role={tone === "bad" ? "alert" : undefined}>
      {title && <p className="font-semibold">{title}</p>}
      <div className={title ? "mt-1" : ""}>{children}</div>
    </div>
  );
}

export function ResultActions({ text, onReset, dict }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="no-print flex flex-wrap gap-2">
      <button type="button" onClick={copy} className="btn-quiet text-[12.5px]">
        {copied ? dict.common.copied : dict.common.copy}
      </button>
      <button type="button" onClick={() => window.print()} className="btn-quiet text-[12.5px]">
        {dict.common.print}
      </button>
      {onReset && (
        <button type="button" onClick={onReset} className="btn-quiet text-[12.5px]">
          {dict.common.reset}
        </button>
      )}
    </div>
  );
}

export function CalcForm({ onSubmit, children, footer }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {children}
      {footer}
    </form>
  );
}

export function SubmitRow({ dict, onReset }) {
  return (
    <div className="no-print flex flex-wrap items-center gap-2 pt-1">
      <button type="submit" className="btn-iris flex-1 sm:flex-none">
        {dict.common.calculate}
      </button>
      {onReset && (
        <button type="button" onClick={onReset} className="btn-quiet">
          {dict.common.reset}
        </button>
      )}
    </div>
  );
}

export function Segmented({ options, value, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="no-print flex flex-wrap gap-1 rounded-xl bg-brand-mist/80 p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          onClick={() => onChange(option.value)}
          className={`flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-[12.5px] font-semibold transition ${
            value === option.value ? "bg-white text-brand-navy shadow-sm" : "text-brand-slate hover:text-brand-navy"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function ScaleEditor({ scale, onChange, dict }) {
  const update = (letter, field, raw) => {
    const value = field === "letter" ? raw : parseNumber(raw);
    onChange(scale.map((row) => (row.letter === letter ? { ...row, [field]: Number.isFinite(value) ? value : 0 } : row)));
  };

  return (
    <div className="overflow-hidden rounded-xl border border-brand-line">
      <table className="w-full text-[13px]">
        <thead className="bg-brand-mist/80 text-[10.5px] uppercase tracking-[0.08em] text-brand-slate">
          <tr>
            <th className="px-3 py-2 text-left font-semibold">{dict.common.letterGrade}</th>
            <th className="px-2 py-2 text-left font-semibold">{dict.common.points}</th>
            <th className="px-2 py-2 text-left font-semibold">Min %</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-line">
          {scale.map((row) => (
            <tr key={row.letter}>
              <td className="px-3 py-1.5 font-semibold text-brand-navy">{row.letter}</td>
              <td className="px-2 py-1.5">
                <input
                  type="text"
                  inputMode="decimal"
                  aria-label={`${row.letter} grade points`}
                  value={row.points}
                  onChange={(event) => update(row.letter, "points", event.target.value)}
                  className="h-8 w-16 rounded-lg border border-brand-line px-2 text-[13px] outline-none focus:border-brand-iris focus:ring-2 focus:ring-brand-iris/15"
                />
              </td>
              <td className="px-2 py-1.5">
                <input
                  type="text"
                  inputMode="decimal"
                  aria-label={`${row.letter} minimum percent`}
                  value={row.min}
                  onChange={(event) => update(row.letter, "min", event.target.value)}
                  className="h-8 w-16 rounded-lg border border-brand-line px-2 text-[13px] outline-none focus:border-brand-iris focus:ring-2 focus:ring-brand-iris/15"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}