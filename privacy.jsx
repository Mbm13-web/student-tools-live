import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/pages/StaticPage";
import { pageContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => {
    const page = pageContent("en", "privacy");
    return pageHead({ title: page.title, description: page.description, path: "/privacy" });
  },
  component: () => <StaticPage lang="en" pageKey="privacy" />,
});