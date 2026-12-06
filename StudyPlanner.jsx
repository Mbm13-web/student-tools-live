import { useMemo, useState } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { useLocalState } from "@/lib/useLocalState";

export default function StudyPlanner({ d }) {
  const [tasks, setTasks] = useLocalState("studenttools:planner", []);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [filter, setFilter] = useState("all");

  const list = Array.isArray(tasks) ? tasks : [];
  const subjects = useMemo(() => [...new Set(list.map((task) => task.subject).filter(Boolean))], [list]);

  const add = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    setTasks((prev) => [
      ...(Array.isArray(prev) ? prev : []),
      { id: `${Date.now()}`, title: title.trim(), subject: subject.trim(), date, done: false },
    ]);
    setTitle("");
    setDate("");
  };

  const toggle = (id) => setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  const remove = (id) => setTasks((prev) => prev.filter((task) => task.id !== id));

  const visible = list
    .filter((task) => (filter === "all" ? true : task.subject === filter))
    .sort((a, b) => String(a.date || "9999").localeCompare(String(b.date || "9999")) || a.title.localeCompare(b.title));

  const openCount = list.filter((task) => !task.done).length;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      <div className="card-surface p-5 sm:p-6">
        <form onSubmit={add} className="space-y-3">
          <div>
            <label htmlFor="task-title" className="field-label">
              {d.calc.taskName}
            </label>
            <input
              id="task-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Read chapter 4 and summarise"
              className="field-input"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="task-subject" className="field-label">
                {d.common.subject}
              </label>
              <input
                id="task-subject"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Biology"
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="task-date" className="field-label">
                {d.common.date}
              </label>
              <input
                id="task-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="field-input"
              />
            </div>
          </div>
          <button type="submit" className="btn-iris w-full">
            <Plus className="h-4 w-4" /> {d.calc.addTask}
          </button>
        </form>

        <div className="mt-6 flex flex-wrap gap-1.5">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            {d.calc.allSubjects}
          </FilterChip>
          {subjects.map((item) => (
            <FilterChip key={item} active={filter === item} onClick={() => setFilter(item)}>
              {item}
            </FilterChip>
          ))}
        </div>

        <ul className="mt-4 space-y-2">
          {visible.length === 0 && <li className="rounded-xl border border-dashed border-brand-line px-4 py-8 text-center text-[13.5px] text-brand-slate">{d.calc.tasksEmpty}</li>}
          {visible.map((task) => (
            <li key={task.id} className="flex items-start gap-3 rounded-xl border border-brand-line bg-white px-3 py-2.5">
              <button
                type="button"
                onClick={() => toggle(task.id)}
                aria-label={task.done ? d.calc.markUndone : d.calc.markDone}
                aria-pressed={task.done}
                className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border transition ${
                  task.done ? "border-emerald-500 bg-emerald-500 text-white" : "border-brand-line text-transparent hover:border-brand-iris"
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </button>
              <div className="min-w-0 flex-1">
                <p className={`text-[14px] font-medium ${task.done ? "text-slate-400 line-through" : "text-brand-navy"}`}>{task.title}</p>
                <p className="mt-0.5 flex flex-wrap gap-x-2 text-[12px] text-slate-400">
                  {task.subject && <span>{task.subject}</span>}
                  {task.date && <span>· {task.date}</span>}
                </p>
              </div>
              <button
                type="button"
                onClick={() => remove(task.id)}
                aria-label={d.calc.deleteTask}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-300 transition hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <div className="card-surface p-6 text-center">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-slate">{d.common.pending}</p>
          <p className="mt-2 font-display text-[54px] leading-none text-brand-navy">{openCount}</p>
          <p className="mt-2 text-[13px] text-brand-slate">
            {list.length - openCount} / {list.length} {d.common.done.toLowerCase()}
          </p>
        </div>
        <p className="px-1 text-[12.5px] leading-relaxed text-slate-400">{d.common.onDevice}</p>
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition ${
        active ? "bg-brand-navy text-white" : "bg-brand-mist text-brand-slate hover:text-brand-navy"
      }`}
    >
      {children}
    </button>
  );
}