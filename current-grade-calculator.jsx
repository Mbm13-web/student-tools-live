import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/current-grade-calculator")({
  head: () => {
    const content = toolContent("en", "current-grade-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/current-grade-calculator" });
  },
  component: () => <ToolPage slug="current-grade-calculator" lang="en" />,
});