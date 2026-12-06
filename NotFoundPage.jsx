import { Link } from "@tanstack/react-router";
import { dict, langPath } from "@/lib/i18n";
import { popularTools } from "@/lib/tools";
import { toolLabel } from "@/content/index";
import SearchBox from "@/components/SearchBox";

export default function NotFoundPage({ lang = "en" }) {
  const d = dict(lang);
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-28">
      <p className="font-display text-[76px] leading-none text-brand-iris/30">404</p>
      <h1 className="mt-4 font-display text-[34px] leading-tight text-brand-navy sm:text-[42px]">
        {d.notFound?.title || "This page could not be found"}
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-brand-slate">
        {d.notFound?.text ||
          "The link may be old, or the tool may have moved. Try the search, or start from the full list of calculators."}
      </p>

      <div className="mx-auto mt-8 max-w-md">
        <SearchBox lang={lang} dict={d} size="md" />
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {popularTools().slice(0, 4).map((tool) => (
          <Link
            key={tool.slug}
            to={langPath(lang, `/${tool.slug}`)}
            className="rounded-full border border-brand-line bg-white px-3.5 py-2 text-[13px] font-medium text-brand-slate transition hover:border-brand-iris/40 hover:text-brand-navy"
          >
            {toolLabel(lang, tool).name}
          </Link>
        ))}
      </div>

      <Link to={langPath(lang, "/tools")} className="btn-primary mt-8">
        {d.common.allTools}
      </Link>
    </div>
  );
}