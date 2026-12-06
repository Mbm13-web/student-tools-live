import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { dict, langPath } from "@/lib/i18n";
import { searchTools } from "@/lib/tools";
import { guideList, toolLabel } from "@/content/index";
import ToolCard from "@/components/ToolCard";
import SearchBox from "@/components/SearchBox";

export default function SearchPage({ lang, query = "" }) {
  const d = dict(lang);
  const term = query.trim();
  const tools = term
    ? searchTools(term).filter((tool) => {
        const label = toolLabel(lang, tool);
        return `${label.name} ${label.short}`.toLowerCase().includes(term.toLowerCase());
      })
    : [];
  const guides = term
    ? guideList(lang).filter((guide) => `${guide.title} ${guide.blurb}`.toLowerCase().includes(term.toLowerCase()))
    : [];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <header className="max-w-2xl">
        <h1 className="font-display text-[34px] leading-tight text-brand-navy sm:text-[42px]">{d.pages.searchTitle}</h1>
        <p className="mt-2 text-[15px] text-brand-slate">{d.pages.searchSub}</p>
      </header>

      <div className="mt-6 max-w-xl">
        <SearchBox lang={lang} dict={d} size="md" autoFocus />
      </div>

      {term && (
        <p className="mt-6 text-[13.5px] text-slate-400">
          {tools.length + guides.length} {d.common.tool.toLowerCase()} · “{term}”
        </p>
      )}

      {term && tools.length === 0 && guides.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-brand-line px-5 py-12 text-center">
          <p className="font-heading text-[15px] font-semibold text-brand-navy">{d.common.noResults}</p>
          <p className="mt-1 text-[13.5px] text-brand-slate">{d.common.noResultsSub}</p>
          <Link to={langPath(lang, "/tools")} className="btn-primary mt-5">
            {d.common.allTools}
          </Link>
        </div>
      )}

      {tools.length > 0 && (
        <section className="mt-8">
          <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            {d.nav.tools}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} lang={lang} dict={d} showFavorite={false} />
            ))}
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="mt-10">
          <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            {d.nav.guides}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                to={langPath(lang, `/guides/${guide.slug}`)}
                className="group rounded-2xl border border-brand-line bg-brand-sky/60 p-5 transition hover:border-brand-iris/40 hover:bg-white hover:shadow-lift"
              >
                <span className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-brand-iris">
                  <BookOpen className="h-3.5 w-3.5" /> {guide.minutes} {d.common.minRead}
                </span>
                <span className="mt-2 block font-heading text-[16px] font-semibold text-brand-navy">{guide.title}</span>
                <span className="mt-1.5 block text-[13.5px] leading-relaxed text-brand-slate">{guide.blurb}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-navy">
                  {d.common.open} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {!term && (
        <section className="mt-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {searchTools("").slice(0, 8).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} lang={lang} dict={d} showFavorite={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}