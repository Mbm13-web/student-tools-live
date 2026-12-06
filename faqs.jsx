import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/pages/StaticPage";
import { pageContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faqs")({
  head: () => {
    const page = pageContent("en", "faqs");
    return pageHead({ title: page.title, description: page.description, path: "/faqs" });
  },
  component: () => <StaticPage lang="en" pageKey="faqs" />,
});