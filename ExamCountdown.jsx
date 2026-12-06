import { useEffect, useState } from "react";
import { CalendarPlus, Trash2 } from "lucide-react";
import { useLocalState } from "@/lib/useLocalState";

function daysBetween(dateString) {
  if (!dateString) return null;
  const [year, month, day] = dateString.split("-").map(Number);
  if (!year || !month || !day) return null;
  const target = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

export default function ExamCountdown({ d }) {
  const [exams, setExams] = useLocalState("studenttools:exams", []);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const list = Array.isArray(exams) ? exams : [];

  const add = (event) => {
    event.preventDefault();
    if (!name.trim() || !date) return;
    setExams((prev) => [...(Array.isArray(prev) ? prev : []), { id: `${Date.now()}`, name: name.trim(), date }]);
    setName("");
    setDate("");
  };

  const remove = (id) => setExams((prev) => prev.filter((exam) => exam.id !== id));

  const sorted = [...list].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const next = sorted.find((exam) => (daysBetween(exam.date) ?? -1) >= 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      <div className="card-surface p-5 sm:p-6">
        <form onSubmit={add} className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="exam-name" className="field-label">
              {d.calc.examName}
            </label>
            <input
              id="exam-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Biology final"
              className="field-input"
            />
          </div>
          <div>
            <label htmlFor="exam-date" className="field-label">
              {d.common.date}
            </label>
            <input
              id="exam-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="field-input"
            />
          </div>
          <button type="submit" className="btn-iris sm:col-span-2">
            <CalendarPlus className="h-4 w-4" /> {d.common.add}
          </button>
        </form>

        <ul className="mt-6 space-y-2">
          {sorted.length === 0 && (
            <li className="rounded-xl border border-dashed border-brand-line px-4 py-8 text-center text-[13.5px] text-brand-slate">
              {d.common.empty}
            </li>
          )}
          {sorted.map((exam) => {
            const days = mounted ? daysBetween(exam.date) : null;
            return (
              <li key={exam.id} className="flex items-center gap-3 rounded-xl border border-brand-line bg-white px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold text-brand-navy">{exam.name}</p>
                  <p className="text-[12px] text-slate-400">{exam.date}</p>
                </div>
                <span
                  className={`shrink-0 rounded-lg px-2.5 py-1 text-[12.5px] font-semibold ${
                    days === null
                      ? "bg-brand-mist text-brand-slate"
                      : days < 0
                        ? "bg-slate-100 text-slate-500"
                        : days <= 3
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {days === null
                    ? "—"
                    : days === 0
                      ? d.calc.today
                      : days > 0
                        ? `${days} ${d.calc.daysLeft}`
                        : `${Math.abs(days)} ${d.calc.daysAgo}`}
                </span>
                <button
                  type="button"
                  onClick={() => remove(exam.id)}
                  aria-label={d.common.delete}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-300 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="space-y-4">
        <div className="card-surface p-6 text-center">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-slate">{next ? next.name : d.calc.daysLeft}</p>
          <p className="mt-2 font-display text-[54px] leading-none text-brand-navy">
            {next && mounted ? Math.max(0, daysBetween(next.date) ?? 0) : "—"}
          </p>
          <p className="mt-2 text-[13px] text-brand-slate">{next ? `${d.calc.daysLeft} · ${next.date}` : d.common.empty}</p>
        </div>
        <p className="px-1 text-[12.5px] leading-relaxed text-slate-400">{d.common.onDevice}</p>
      </div>
    </div>
  );
}