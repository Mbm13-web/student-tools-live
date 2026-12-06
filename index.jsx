import { createFileRoute, notFound } from "@tanstack/react-router";
import { dict, isLang } from "@/lib/i18n";
import { pageHead, SITE_NAME, SITE_TAGLINE } from "@/lib/seo";
import HomePage from "@/components/pages/HomePage";

export const Route = createFileRoute("/$lang/")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => {
    const lang = params?.lang || "en";
    const d = dict(lang);
    return pageHead({
      title: `${SITE_NAME} — ${d.home.tagline || SITE_TAGLINE}`,
      description: d.home.metaDescription,
      path: "/",
      lang,
      bare: true,
    });
  },
  component: LocalizedHome,
});

function LocalizedHome() {
  const { lang } = Route.useParams();
  return <HomePage lang={lang} />;
}