import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart } from "lucide-react";
import { langPath } from "@/lib/i18n";
import { toolLabel } from "@/content/index";
import { useFavorites } from "@/lib/useLocalState";
import ToolIcon from "@/components/ToolIcon";

export default function ToolCard({ tool, lang, dict, showFavorite = true }) {
  const label = toolLabel(lang, tool);
  const { isFavorite, toggle } = useFavorites();
  const saved = isFavorite(tool.slug);

  return (
    <div className="group relative">
      <Link
        to={langPath(lang, `/${tool.slug}`)}
        className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-brand-iris/40 hover:shadow-lift focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-iris/25"
      >
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-mist text-brand-navy transition group-hover:bg-brand-iris group-hover:text-white">
          <ToolIcon name={tool.icon} className="h-[18px] w-[18px]" />
        </span>
        <span className="mt-4 block pr-7 font-heading text-[15.5px] font-semibold leading-snug text-brand-navy">
          {label.name}
        </span>
        <span className="mt-1.5 block flex-1 text-[13.5px] leading-relaxed text-brand-slate">{label.short}</span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-iris">
          {dict.common.open}
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </Link>

      {showFavorite && (
        <button
          type="button"
          onClick={() => toggle(tool.slug)}
          aria-label={dict.a11y.toggleFavorite}
          aria-pressed={saved}
          className={`absolute right-3.5 top-3.5 grid h-8 w-8 place-items-center rounded-lg transition ${
            saved ? "text-rose-500 hover:bg-rose-50" : "text-slate-300 hover:bg-brand-mist hover:text-brand-slate"
          }`}
        >
          <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        </button>
      )}
    </div>
  );
}