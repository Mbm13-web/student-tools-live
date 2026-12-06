import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/weighted-grade-calculator")({
  head: () => {
    const content = toolContent("en", "weighted-grade-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/weighted-grade-calculator" });
  },
  component: () => <ToolPage slug="weighted-grade-calculator" lang="en" />,
});