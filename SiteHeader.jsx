import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Globe2, Menu, Search, X } from "lucide-react";
import { LANG_META, langPath, splitLang } from "@/lib/i18n";
import SiteLogo from "@/components/SiteLogo";

export default function SiteHeader({ lang, dict, pathname }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { base } = splitLang(pathname || "/");
  const nav = dict.nav;

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [pathname]);

  const links = [
    { to: langPath(lang, "/tools"), label: nav.tools },
    { to: langPath(lang, "/guides"), label: nav.guides },
    { to: langPath(lang, "/faqs"), label: nav.faqs },
    { to: langPath(lang, "/about"), label: nav.about },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-brand-line/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <SiteLogo lang={lang} />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-lg px-3 py-2 text-[14.5px] font-medium text-brand-slate transition hover:bg-brand-mist hover:text-brand-navy"
              activeProps={{ className: "rounded-lg px-3 py-2 text-[14.5px] font-semibold text-brand-navy bg-brand-mist" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            to={langPath(lang, "/search")}
            className="grid h-9 w-9 place-items-center rounded-lg text-brand-slate transition hover:bg-brand-mist hover:text-brand-navy"
            aria-label={nav.search}
          >
            <Search className="h-[18px] w-[18px]" />
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((open) => !open)}
              className="flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold text-brand-slate transition hover:bg-brand-mist hover:text-brand-navy"
              aria-label={dict.a11y.switchLang}
              aria-expanded={langOpen}
            >
              <Globe2 className="h-[17px] w-[17px]" />
              <span className="hidden sm:inline">{LANG_META.find((item) => item.code === lang)?.short || "EN"}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </button>
            {langOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} aria-hidden="true" />
                <div className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-brand-line bg-white p-1 shadow-lift">
                  {LANG_META.map((item) => (
                    <Link
                      key={item.code}
                      to={langPath(item.code, base)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-[14px] transition hover:bg-brand-mist ${
                        item.code === lang ? "font-semibold text-brand-navy" : "text-brand-slate"
                      }`}
                      onClick={() => setLangOpen(false)}
                    >
                      {item.label}
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                        {item.short}
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-lg text-brand-navy transition hover:bg-brand-mist md:hidden"
            aria-label={menuOpen ? dict.a11y.closeMenu : dict.a11y.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-brand-line bg-white px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {[...links, { to: langPath(lang, "/contact"), label: nav.contact }].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-brand-slate transition hover:bg-brand-mist hover:text-brand-navy"
                activeProps={{ className: "rounded-lg px-3 py-2.5 text-[15px] font-semibold text-brand-navy bg-brand-mist" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}