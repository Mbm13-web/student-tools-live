import { Link } from "@tanstack/react-router";
import { Sigma } from "lucide-react";
import { dict, langPath } from "@/lib/i18n";
import { getTool, relatedTools } from "@/lib/tools";
import { toolContent } from "@/content/index";
import { TOOL_COMPONENTS } from "@/components/tools";
import ToolCard from "@/components/ToolCard";
import FaqList from "@/components/FaqList";
import AdSlot from "@/components/AdSlot";

export default function ToolPage({ slug, lang }) {
  const d = dict(lang);
  const tool = getTool(slug);
  const content = toolContent(lang, slug);
  const Component = TOOL_COMPONENTS[slug];
  if (!tool || !Component) return null;

  const related = relatedTools(slug, 4);
  const category = d.categories[tool.category];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] text-slate-400">
        <Link to={langPath(lang, "/")} className="transition hover:text-brand-navy">
          {d.common.home}
        </Link>
        <span aria-hidden="true">/</span>
        <Link to={langPath(lang, "/tools")} className="transition hover:text-brand-navy">
          {d.nav.tools}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-brand-slate">{content.name}</span>
      </nav>

      <header className="mt-5 max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-brand-mist px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-iris">
          {category.title}
        </span>
        <h1 className="mt-4 font-display text-[38px] leading-[1.04] text-brand-navy sm:text-[46px]">{content.h1}</h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-brand-slate">{content.lede}</p>
      </header>

      <div className="mt-8">
        <Component lang={lang} d={d} slug={slug} />
      </div>

      <AdSlot id="tool-result" />

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.78fr] lg:gap-12">
        <div>
          {content.steps.length > 0 && (
            <section className="card-surface p-6">
              <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                {d.common.instructions}
              </h2>
              <ol className="mt-4 space-y-3">
                {content.steps.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-navy text-[11.5px] font-semibold text-white">
                      {index + 1}
                    </span>
                    <span className="text-[14.5px] leading-relaxed text-brand-slate">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {content.sections.length > 0 && (
            <div className="mt-10 space-y-9">
              {content.sections.map((section) => (
                <section key={section.h}>
                  <h2 className="font-display text-[26px] leading-tight text-brand-navy sm:text-[28px]">{section.h}</h2>
                  <p className="mt-2.5 text-[15px] leading-[1.75] text-brand-slate">{section.p}</p>
                </section>
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-5">
          {content.formula && (
            <div className="card-surface p-5">
              <h2 className="flex items-center gap-2 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                <Sigma className="h-4 w-4 text-brand-iris" /> {d.common.formula}
              </h2>
              <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-brand-navy/[0.04] p-4 font-mono text-[12.5px] leading-relaxed text-brand-navy">
                {content.formula}
              </pre>
            </div>
          )}

          {content.example && (
            <div className="rounded-2xl border border-brand-iris/25 bg-brand-sky/80 p-5">
              <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-iris">
                {d.common.example}
              </h2>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">{content.example}</p>
            </div>
          )}

          <div className="rounded-2xl border border-brand-line bg-white p-5">
            <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              {d.nav.tools}
            </h2>
            <ul className="mt-3 space-y-2">
              {related.slice(0, 3).map((item) => (
                <li key={item.slug}>
                  <Link
                    to={langPath(lang, `/${item.slug}`)}
                    className="text-[13.5px] font-medium text-brand-slate transition hover:text-brand-iris"
                  >
                    {toolContent(lang, item.slug).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {content.faqs.length > 0 && (
        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-[28px] leading-tight text-brand-navy">{d.common.faqs}</h2>
          <FaqList items={content.faqs} className="mt-5" />
        </section>
      )}

      <section className="mt-14">
        <h2 className="font-display text-[28px] leading-tight text-brand-navy">{d.common.related}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ToolCard key={item.slug} tool={item} lang={lang} dict={d} showFavorite={false} />
          ))}
        </div>
      </section>

      <AdSlot id="article-bottom" />
    </div>
  );
}