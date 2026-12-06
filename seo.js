import { LANGS, langPath } from "@/lib/i18n";

export const SITE_NAME = "StudentTools";
export const SITE_TAGLINE = "School Calculations Made Simple.";

/**
 * Builds the head() payload for a page: title, description, Open Graph,
 * canonical and hreflang alternates for every supported language.
 * URLs are relative on purpose so they stay correct on any domain.
 */
export function pageHead({ title, description, path = "/", lang = "en", bare = false, type = "website" }) {
  const fullTitle = bare ? title : `${title} | ${SITE_NAME}`;
  const canonical = langPath(lang, path);
  const links = [
    { rel: "canonical", href: canonical },
    { rel: "alternate", hrefLang: "x-default", href: path },
    ...LANGS.map((code) => ({ rel: "alternate", hrefLang: code, href: langPath(code, path) })),
  ];
  const meta = [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: canonical },
    { property: "og:locale", content: lang },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
  ];
  return { meta, links };
}