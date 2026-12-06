import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { dict, langPath } from "@/lib/i18n";
import { guideContent, guideList, toolContent } from "@/content/index";
import { relatedTools } from "@/lib/tools";
import FaqList from "@/components/FaqList";
import AdSlot from "@/components/AdSlot";

export default function GuidePage({ lang, slug }) {
  const d = dict(lang);
  const guide = guideContent(lang, slug);
  if (!guide) return null;

  const others = guideList(lang).filter((item) => item.slug !== slug);
  const tools = relatedTools("final-grade-calculator", 4);

  return (
    <article className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <Link
        to={langPath(lang, "/guides")}
        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-slate transition hover:text-brand-iris"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> {d.pages.guideBack}
      </Link>

      <header className="mt-5 max-w-2xl">
        <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-iris">
          {guide.minutes} {d.common.minRead}
        </span>
        <h1 className="mt-2.5 font-display text-[36px] leading-[1.05] text-brand-navy sm:text-[44px]">{guide.title}</h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-brand-slate">{guide.blurb}</p>
      </header>

      <div className="mt-9 space-y-8">
        {guide.body.map((section) => (
          <section key={section.h}>
            <h2 className="font-display text-[26px] leading-tight text-brand-navy">{section.h}</h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.78] text-brand-slate">{section.p}</p>
          </section>
        ))}
      </div>

      {guide.faqs?.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-[26px] leading-tight text-brand-navy">{d.common.faqs}</h2>
          <FaqList items={guide.faqs} className="mt-4" />
        </section>
      )}

      <AdSlot id="article-bottom" />

      <section className="mt-12 rounded-2xl border border-brand-line bg-brand-sky/60 p-6">
        <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          {d.common.related}
        </h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {tools.map((tool) => (
            <li key={tool.slug}>
              <Link
                to={langPath(lang, `/${tool.slug}`)}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-navy transition hover:text-brand-iris"
              >
                {toolContent(lang, tool.slug).name} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {others.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-[24px] leading-tight text-brand-navy">{d.pages.relatedTitle}</h2>
          <ul className="mt-3 divide-y divide-brand-line border-y border-brand-line">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  to={langPath(lang, `/guides/${item.slug}`)}
                  className="flex items-center justify-between gap-4 py-3.5 transition hover:text-brand-iris"
                >
                  <span className="text-[14.5px] font-medium text-brand-navy">{item.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}