import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Sparkles, Check } from "lucide-react";
import { dict, langPath } from "@/lib/i18n";
import { TOOLS, toolsByCategory, popularTools } from "@/lib/tools";
import { toolLabel } from "@/content/index";
import { useFavorites, useRecent } from "@/lib/useLocalState";
import ToolCard from "@/components/ToolCard";
import SearchBox from "@/components/SearchBox";
import FaqList from "@/components/FaqList";
import AdSlot from "@/components/AdSlot";
import ToolIcon from "@/components/ToolIcon";

export default function HomePage({ lang }) {
  const d = dict(lang);
  const popular = popularTools();
  const { favorites } = useFavorites();
  const { recent, clearRecent } = useRecent();
  const savedTools = TOOLS.filter((tool) => favorites.includes(tool.slug));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-brand-line/70">
        <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-32 top-4 h-80 w-80 rounded-full bg-[#E0F2FE] opacity-70 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#EEF2FF] opacity-80 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <div className="st-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white/90 px-3 py-1.5 text-[12.5px] font-medium text-brand-slate shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-iris" aria-hidden="true" />
                {d.home.eyebrow}
              </span>

              <h1 className="mt-6 font-display text-[44px] leading-[1.02] text-brand-navy sm:text-[60px] lg:text-[66px]">
                {d.home.titleLead}
                <br />
                <span className="italic text-brand-iris">{d.home.titleAccent}</span>
              </h1>

              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-brand-slate sm:text-[17px]">{d.home.sub}</p>

              <div className="mt-8 max-w-xl">
                <SearchBox lang={lang} dict={d} />
              </div>

              <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
                {[
                  { value: TOOLS.length, label: d.home.stat1 },
                  { value: 4, label: d.home.stat2 },
                  { value: "0", label: d.home.stat3 },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-display text-[28px] leading-none text-brand-navy">{stat.value}</dd>
                    <dd className="mt-1 text-[12.5px] font-medium uppercase tracking-[0.1em] text-slate-400">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Quick start panel */}
            <div className="st-rise rounded-3xl border border-brand-line bg-white/90 p-2.5 shadow-lift backdrop-blur">
              <div className="flex items-center justify-between px-3.5 pb-2 pt-2.5">
                <div>
                  <p className="font-heading text-[13px] font-semibold text-brand-navy">{d.home.quickStart}</p>
                  <p className="mt-0.5 text-[12px] text-slate-400">{d.home.quickStartSub}</p>
                </div>
                <Sparkles className="h-4 w-4 text-brand-iris" aria-hidden="true" />
              </div>
              <ul className="space-y-1">
                {popular.map((tool) => {
                  const label = toolLabel(lang, tool);
                  return (
                    <li key={tool.slug}>
                      <Link
                        to={langPath(lang, `/${tool.slug}`)}
                        className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-brand-sky"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-mist text-brand-navy transition group-hover:bg-white">
                          <ToolIcon name={tool.icon} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14px] font-semibold text-brand-navy">{label.name}</span>
                          <span className="block truncate text-[12px] text-brand-slate">{label.short}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-iris" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                to={langPath(lang, "/tools")}
                className="mt-2 flex items-center justify-center gap-1.5 rounded-2xl bg-brand-navy py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#1b2740]"
              >
                {d.common.allTools}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AdSlot id="home-top" />

      {/* Saved + recent (only when the visitor has any) */}
      {(savedTools.length > 0 || recent.length > 0) && (
        <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
          {savedTools.length > 0 && (
            <div>
              <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                {d.common.favorites}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {savedTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} lang={lang} dict={d} />
                ))}
              </div>
            </div>
          )}
          {recent.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  {d.common.recent}
                </h2>
                <button type="button" onClick={clearRecent} className="text-[12.5px] font-medium text-brand-iris hover:underline">
                  {d.common.clearAll}
                </button>
              </div>
              <ul className="mt-3 divide-y divide-brand-line overflow-hidden rounded-2xl border border-brand-line bg-white">
                {recent.map((item, index) => (
                  <li key={`${item.slug}-${index}`}>
                    <Link
                      to={langPath(lang, `/${item.slug}`)}
                      className="flex items-center justify-between gap-4 px-4 py-3 transition hover:bg-brand-sky"
                    >
                      <span className="text-[14px] font-medium text-brand-navy">
                        {toolLabel(lang, TOOLS.find((tool) => tool.slug === item.slug) || { slug: item.slug, name: item.slug, short: "" }).name}
                      </span>
                      <span className="truncate text-[13.5px] font-semibold text-brand-iris">{item.value}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Popular */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        <SectionHeading title={d.home.popularTitle} sub={d.home.popularSub} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} lang={lang} dict={d} />
          ))}
        </div>
      </section>

      {/* Categories */}
      {["grade", "gpa", "study"].map((category) => {
        const meta = d.categories[category];
        const items = toolsByCategory(category);
        return (
          <section key={category} className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-brand-line pb-4">
              <div>
                <h2 className="font-display text-[28px] leading-tight text-brand-navy sm:text-[32px]">{meta.title}</h2>
                <p className="mt-1.5 text-[14px] text-brand-slate">{meta.sub}</p>
              </div>
              <Link
                to={langPath(lang, "/tools")}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-brand-iris hover:underline"
              >
                {d.common.viewAll} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} lang={lang} dict={d} showFavorite={false} />
              ))}
            </div>
          </section>
        );
      })}

      <AdSlot id="home-middle" />

      {/* Guides */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        <SectionHeading title={d.home.guidesTitle} sub={d.home.guidesSub} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {d.home.guides.map((guide) => (
            <Link
              key={guide.slug}
              to={langPath(lang, `/guides/${guide.slug}`)}
              className="group flex flex-col rounded-2xl border border-brand-line bg-brand-sky/60 p-6 transition hover:border-brand-iris/40 hover:bg-white hover:shadow-lift"
            >
              <span className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-brand-iris">
                <BookOpen className="h-3.5 w-3.5" /> {guide.minutes} {d.common.minRead}
              </span>
              <span className="mt-3 font-heading text-[17px] font-semibold leading-snug text-brand-navy">{guide.title}</span>
              <span className="mt-2 flex-1 text-[14px] leading-relaxed text-brand-slate">{guide.blurb}</span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-navy">
                {d.common.open} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[30px] leading-tight text-brand-navy sm:text-[34px]">{d.home.faqTitle}</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-brand-slate">{d.home.faqSub}</p>
            <Link
              to={langPath(lang, "/faqs")}
              className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand-iris hover:underline"
            >
              {d.common.viewAll} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <FaqList items={d.home.faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:mt-24 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-brand-navy px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 opacity-[0.15] bg-grid" aria-hidden="true" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-[30px] leading-tight text-white sm:text-[38px]">
              {d.home.ctaTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-slate-300">{d.home.ctaSub}</p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to={langPath(lang, "/tools")} className="btn-iris w-full sm:w-auto">
                {d.home.ctaButton} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={langPath(lang, "/guides")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                {d.nav.guides}
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-slate-400">
              {[d.common.noAccount, d.common.onDevice, d.common.allLanguages].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-brand-iris" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ title, sub }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-[30px] leading-tight text-brand-navy sm:text-[34px]">{title}</h2>
      <p className="mt-2 text-[14.5px] leading-relaxed text-brand-slate">{sub}</p>
    </div>
  );
}