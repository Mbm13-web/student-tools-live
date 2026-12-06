import { dict } from "@/lib/i18n";
import { pageContent } from "@/content/index";
import FaqList from "@/components/FaqList";
import ContactForm from "@/components/ContactForm";
import AdSlot from "@/components/AdSlot";

export default function StaticPage({ lang, pageKey }) {
  const d = dict(lang);
  const page = pageContent(lang, pageKey);
  if (!page) return null;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <header className="max-w-2xl">
        <h1 className="font-display text-[38px] leading-[1.05] text-brand-navy sm:text-[46px]">{page.h1}</h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-brand-slate">{page.lede}</p>
        {page.updated && (
          <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.1em] text-slate-400">
            {d.common.lastUpdated}: {page.updated}
          </p>
        )}
      </header>

      {pageKey === "faqs" && page.groups ? (
        <div className="mt-10 space-y-10">
          {page.groups.map((group) => (
            <section key={group.title}>
              <h2 className="font-display text-[26px] leading-tight text-brand-navy">{group.title}</h2>
              <FaqList items={group.items} className="mt-4" />
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-8">
            {page.body?.map((section) => (
              <section key={section.h}>
                <h2 className="font-display text-[24px] leading-tight text-brand-navy">{section.h}</h2>
                <p className="mt-2 text-[15px] leading-[1.78] text-brand-slate">{section.p}</p>
              </section>
            ))}
          </div>
          {pageKey === "contact" && (
            <div className="lg:pt-1">
              <ContactForm lang={lang} />
            </div>
          )}
        </div>
      )}

      {pageKey !== "contact" && <AdSlot id="article-bottom" />}
    </div>
  );
}