import { useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { langPath } from "@/lib/i18n";
import { searchTools } from "@/lib/tools";
import { toolLabel } from "@/content/index";
import ToolIcon from "@/components/ToolIcon";

export default function SearchBox({ lang, dict, size = "lg", autoFocus = false }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const results = useMemo(() => (query.trim() ? searchTools(query).slice(0, 6) : []), [query]);
  const open = focused && query.trim().length > 0;

  const submit = (event) => {
    event.preventDefault();
    navigate({ to: langPath(lang, "/search"), search: { q: query.trim() } });
    setFocused(false);
    inputRef.current?.blur();
  };

  const goToTool = (slug) => {
    setFocused(false);
    setQuery("");
    navigate({ to: langPath(lang, `/${slug}`) });
  };

  return (
    <form onSubmit={submit} className="relative w-full">
      <div
        className={`flex items-center gap-2 rounded-2xl border bg-white px-3 shadow-soft transition ${
          focused ? "border-brand-iris ring-4 ring-brand-iris/15" : "border-brand-line"
        } ${size === "lg" ? "h-14 sm:h-16 sm:px-4" : "h-12"}`}
      >
        <Search className={`shrink-0 text-slate-400 ${size === "lg" ? "h-5 w-5" : "h-4 w-4"}`} aria-hidden="true" />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 120)}
          autoFocus={autoFocus}
          type="search"
          enterKeyHint="search"
          placeholder={dict.common.searchPlaceholder}
          aria-label={dict.common.searchPlaceholder}
          className={`h-full flex-1 bg-transparent text-brand-navy outline-none placeholder:text-slate-400 ${
            size === "lg" ? "text-[15px] sm:text-[16px]" : "text-[14px]"
          }`}
        />
        <button type="submit" className={size === "lg" ? "btn-iris hidden shrink-0 px-4 py-2 sm:inline-flex" : "btn-iris shrink-0 px-3 py-1.5 text-[13px]"}>
          {dict.common.searchButton}
        </button>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-2xl border border-brand-line bg-white shadow-lift">
          {results.length === 0 ? (
            <div className="px-4 py-5 text-[14px] text-brand-slate">
              <p className="font-medium text-brand-navy">{dict.common.noResults}</p>
              <p className="mt-1 text-[13px]">{dict.common.noResultsSub}</p>
            </div>
          ) : (
            <ul className="max-h-[320px] overflow-auto py-1.5">
              {results.map((tool) => {
                const label = toolLabel(lang, tool);
                return (
                  <li key={tool.slug}>
                    <button
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => goToTool(tool.slug)}
                      className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition hover:bg-brand-sky"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-navy">
                        <ToolIcon name={tool.icon} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[14px] font-medium text-brand-navy">{label.name}</span>
                        <span className="block truncate text-[12.5px] text-brand-slate">{label.short}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </form>
  );
}