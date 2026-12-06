import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { dict, langPath } from "@/lib/i18n";
import { guideList } from "@/content/index";

export default function GuidesIndex({ lang }) {
  const d = dict(lang);
  const guides = guideList(lang);

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <header className="max-w-2xl">
        <h1 className="font-display text-[38px] leading-[1.05] text-brand-navy sm:text-[46px]">{d.pages.guidesTitle}</h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-brand-slate">{d.pages.guidesSub}</p>
      </header>

      <div className="mt-10 space-y-4">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            to={langPath(lang, `/guides/${guide.slug}`)}
            className="group block rounded-2xl border border-brand-line bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-brand-iris/40 hover:shadow-lift"
          >
            <span className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-brand-iris">
              <BookOpen className="h-3.5 w-3.5" /> {guide.minutes} {d.common.minRead}
            </span>
            <h2 className="mt-2.5 font-display text-[24px] leading-tight text-brand-navy">{guide.title}</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-brand-slate">{guide.blurb}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-navy">
              {d.common.open} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}