import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/pages/StaticPage";
import { pageContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => {
    const page = pageContent("en", "about");
    return pageHead({ title: page.title, description: page.description, path: "/about" });
  },
  component: () => <StaticPage lang="en" pageKey="about" />,
});