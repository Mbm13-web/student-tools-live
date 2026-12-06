import { createFileRoute, notFound } from "@tanstack/react-router";
import { isLang } from "@/lib/i18n";
import { guideContent } from "@/content/index";
import { pageHead } from "@/lib/seo";
import GuidePage from "@/components/pages/GuidePage";

export const Route = createFileRoute("/$lang/guides/$slug")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
    if (!guideContent(params.lang, params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const lang = params?.lang || "en";
    const slug = params?.slug || "";
    const guide = guideContent(lang, slug);
    return pageHead({
      title: guide?.title || "Student guide",
      description: guide?.description || guide?.blurb || "",
      path: `/guides/${slug}`,
      lang,
      type: "article",
    });
  },
  component: LocalizedGuide,
});

function LocalizedGuide() {
  const { lang, slug } = Route.useParams();
  return <GuidePage lang={lang} slug={slug} />;
}