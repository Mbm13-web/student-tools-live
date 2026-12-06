import { Link } from "@tanstack/react-router";
import { Calculator } from "lucide-react";
import { langPath } from "@/lib/i18n";

export default function SiteLogo({ lang = "en", tone = "dark", compact = false }) {
  return (
    <Link
      to={langPath(lang, "/")}
      className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-iris/25"
    >
      <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-brand-navy text-white shadow-sm transition group-hover:bg-[#1b2740]">
        <Calculator className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
      </span>
      {!compact && (
        <span
          className={`font-heading text-[17px] font-semibold tracking-tight ${
            tone === "light" ? "text-white" : "text-brand-navy"
          }`}
        >
          Student<span className="text-brand-iris">Tools</span>
        </span>
      )}
    </Link>
  );
}