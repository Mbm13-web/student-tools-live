import { createFileRoute, notFound } from "@tanstack/react-router";
import { dict, isLang } from "@/lib/i18n";
import { TOOL_MAP } from "@/lib/tools";
import { pageContent, toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";
import ToolPage from "@/components/pages/ToolPage";
import ToolsIndex from "@/components/pages/ToolsIndex";
import GuidesIndex from "@/components/pages/GuidesIndex";
import SearchPage from "@/components/pages/SearchPage";
import StaticPage from "@/components/pages/StaticPage";
import NotFoundPage from "@/components/pages/NotFoundPage";

const STATIC_KEYS = ["about", "contact", "faqs", "privacy", "terms", "cookies"];

function isKnownSlug(slug) {
  return Boolean(TOOL_MAP[slug]) || slug === "tools" || slug === "guides" || slug === "search" || STATIC_KEYS.includes(slug);
}

export const Route = createFileRoute("/$lang/$slug")({
  validateSearch: (search) => ({ q: typeof search?.q === "string" ? search.q : undefined }),
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
    if (!isKnownSlug(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const lang = params?.lang || "en";
    const slug = params?.slug || "";
    const d = dict(lang);

    if (TOOL_MAP[slug]) {
      const content = toolContent(lang, slug);
      return pageHead({ title: content.title, description: content.description, path: `/${slug}`, lang });
    }
    if (slug === "tools") {
      return pageHead({ title: d.pages.toolsTitle, description: d.pages.toolsSub, path: "/tools", lang });
    }
    if (slug === "guides") {
      return pageHead({ title: d.pages.guidesTitle, description: d.pages.guidesSub, path: "/guides", lang });
    }
    if (slug === "search") {
      return pageHead({ title: d.pages.searchTitle, description: d.pages.searchSub, path: "/search", lang });
    }
    const page = pageContent(lang, slug);
    return pageHead({ title: page?.title || "", description: page?.description || "", path: `/${slug}`, lang });
  },
  component: LocalizedSlug,
});

function LocalizedSlug() {
  const { lang, slug } = Route.useParams();
  const { q } = Route.useSearch();

  if (TOOL_MAP[slug]) return <ToolPage slug={slug} lang={lang} />;
  if (slug === "tools") return <ToolsIndex lang={lang} />;
  if (slug === "guides") return <GuidesIndex lang={lang} />;
  if (slug === "search") return <SearchPage lang={lang} query={q || ""} />;
  if (STATIC_KEYS.includes(slug)) return <StaticPage lang={lang} pageKey={slug} />;
  return <NotFoundPage lang={lang} />;
}