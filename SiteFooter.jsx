import { Link } from "@tanstack/react-router";
import { langPath } from "@/lib/i18n";
import SiteLogo from "@/components/SiteLogo";
import { SITE_TAGLINE } from "@/lib/seo";
import { TOOLS } from "@/lib/tools";
import { toolLabel } from "@/content/index";

export default function SiteFooter({ lang, dict }) {
  const nav = dict.nav;
  const legal = dict.footer || {};
  const columnOne = TOOLS.filter((tool) => tool.category === "grade").slice(0, 5);
  const columnTwo = TOOLS.filter((tool) => tool.category === "gpa" || tool.category === "study").slice(0, 5);

  return (
    <footer className="no-print mt-24 bg-brand-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="rounded-xl bg-white/95 p-2 pr-3 inline-block">
              <SiteLogo lang={lang} />
            </div>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-slate-300">{SITE_TAGLINE}</p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-slate-400">
              {legal.blurb ||
                "Free grade, GPA and study calculators for middle school, high school and college students."}
            </p>
          </div>

          <FooterColumn title={nav.tools}>
            {columnOne.map((tool) => (
              <FooterLink key={tool.slug} lang={lang} to={langPath(lang, `/${tool.slug}`)}>
                {toolLabel(lang, tool).name}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title={legal.more || "More tools"}>
            {columnTwo.map((tool) => (
              <FooterLink key={tool.slug} lang={lang} to={langPath(lang, `/${tool.slug}`)}>
                {toolLabel(lang, tool).name}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title={legal.company || "StudentTools"}>
            <FooterLink lang={lang} to={langPath(lang, "/guides")}>{nav.guides}</FooterLink>
            <FooterLink lang={lang} to={langPath(lang, "/faqs")}>{nav.faqs}</FooterLink>
            <FooterLink lang={lang} to={langPath(lang, "/about")}>{nav.about}</FooterLink>
            <FooterLink lang={lang} to={langPath(lang, "/contact")}>{nav.contact}</FooterLink>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-slate-400">
            © {new Date().getFullYear()} StudentTools. {legal.rights || "All rights reserved."}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-slate-400">
            <Link to={langPath(lang, "/privacy")} className="transition hover:text-white">
              {legal.privacy || "Privacy Policy"}
            </Link>
            <Link to={langPath(lang, "/terms")} className="transition hover:text-white">
              {legal.terms || "Terms of Service"}
            </Link>
            <Link to={langPath(lang, "/cookies")} className="transition hover:text-white">
              {legal.cookies || "Cookie Policy"}
            </Link>
            <Link to={langPath(lang, "/contact")} className="transition hover:text-white">
              {nav.contact}
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("studenttools:consent:open"))}
              className="transition hover:text-white"
            >
              {legal.cookieSettings || "Cookie settings"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="font-heading text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-400">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link to={to} className="text-[14px] text-slate-300 transition hover:text-white">
        {children}
      </Link>
    </li>
  );
}