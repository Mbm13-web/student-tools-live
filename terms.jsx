import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/pages/StaticPage";
import { pageContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => {
    const page = pageContent("en", "terms");
    return pageHead({ title: page.title, description: page.description, path: "/terms" });
  },
  component: () => <StaticPage lang="en" pageKey="terms" />,
});