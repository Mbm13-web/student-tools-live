import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { dict } from "@/lib/i18n";
import { CATEGORIES, searchTools } from "@/lib/tools";
import { toolLabel } from "@/content/index";
import ToolCard from "@/components/ToolCard";
import AdSlot from "@/components/AdSlot";

export default function ToolsIndex({ lang }) {
  const d = dict(lang);
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const found = searchTools(query);
    const q = query.trim().toLowerCase();
    return found.filter((tool) => {
      if (!q) return true;
      const label = toolLabel(lang, tool);
      return `${label.name} ${label.short}`.toLowerCase().includes(q);
    });
  }, [query, lang]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <header className="max-w-2xl">
        <h1 className="font-display text-[38px] leading-[1.05] text-brand-navy sm:text-[46px]">{d.pages.toolsTitle}</h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-brand-slate">{d.pages.toolsSub}</p>
      </header>

      <div className="mt-7 flex h-12 max-w-xl items-center gap-2 rounded-xl border border-brand-line bg-white px-3 shadow-sm focus-within:border-brand-iris focus-within:ring-4 focus-within:ring-brand-iris/15">
        <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          type="search"
          placeholder={d.common.searchPlaceholder}
          aria-label={d.common.searchPlaceholder}
          className="h-full flex-1 bg-transparent text-[14.5px] text-brand-navy outline-none placeholder:text-slate-400"
        />
      </div>

      {matches.length === 0 && (
        <p className="mt-10 rounded-2xl border border-dashed border-brand-line px-5 py-10 text-center text-[14px] text-brand-slate">
          {d.common.noResults} {d.common.noResultsSub}
        </p>
      )}

      {CATEGORIES.map((category) => {
        const items = matches.filter((tool) => tool.category === category);
        if (items.length === 0) return null;
        return (
          <section key={category} className="mt-12">
            <div className="border-b border-brand-line pb-3">
              <h2 className="font-display text-[26px] leading-tight text-brand-navy">{d.categories[category].title}</h2>
              <p className="mt-1 text-[13.5px] text-brand-slate">{d.categories[category].sub}</p>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} lang={lang} dict={d} />
              ))}
            </div>
          </section>
        );
      })}

      <AdSlot id="tools-index" />
    </div>
  );
}