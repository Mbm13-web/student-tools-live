import { createFileRoute } from "@tanstack/react-router";
import StaticPage from "@/components/pages/StaticPage";
import { pageContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => {
    const page = pageContent("en", "contact");
    return pageHead({ title: page.title, description: page.description, path: "/contact" });
  },
  component: () => <StaticPage lang="en" pageKey="contact" />,
});