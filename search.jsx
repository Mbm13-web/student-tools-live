import { createFileRoute } from "@tanstack/react-router";
import SearchPage from "@/components/pages/SearchPage";
import { dict } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/search")({
  validateSearch: (search) => ({ q: typeof search?.q === "string" ? search.q : undefined }),
  head: () => {
    const d = dict("en");
    return pageHead({ title: d.pages.searchTitle, description: d.pages.searchSub, path: "/search" });
  },
  component: SearchRoute,
});

function SearchRoute() {
  const { q } = Route.useSearch();
  return <SearchPage lang="en" query={q || ""} />;
}