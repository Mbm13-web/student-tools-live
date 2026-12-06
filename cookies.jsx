import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/pages/StaticPage";
import { pageContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/cookies")({
  head: () => {
    const page = pageContent("en", "cookies");
    return pageHead({ title: page.title, description: page.description, path: "/cookies" });
  },
  component: () => <StaticPage lang="en" pageKey="cookies" />,
});