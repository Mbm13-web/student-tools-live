import { createFileRoute } from "@tanstack/react-router";
import { LANGS, langPath } from "@/lib/i18n";
import { TOOLS } from "@/lib/tools";
import { guideList } from "@/content/index";

const STATIC_PATHS = ["/", "/tools", "/guides", "/faqs", "/about", "/contact", "/privacy", "/terms", "/cookies", "/search"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const guides = guideList("en").map((guide) => `/guides/${guide.slug}`);
        const paths = [...STATIC_PATHS, ...TOOLS.map((tool) => `/${tool.slug}`), ...guides];

        const entries = paths.flatMap((path) =>
          LANGS.map((lang) => {
            const loc = `${origin}${langPath(lang, path)}`;
            const alternates = LANGS.map(
              (code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${origin}${langPath(code, path)}"/>`
            ).join("");
            const priority = path === "/" ? "1.0" : path.startsWith("/guides/") ? "0.6" : "0.8";
            return `<url><loc>${loc}</loc>${alternates}<changefreq>monthly</changefreq><priority>${priority}</priority></url>`;
          })
        );

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join(
          ""
        )}</urlset>`;

        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});