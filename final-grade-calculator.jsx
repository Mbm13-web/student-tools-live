import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/final-grade-calculator")({
  head: () => {
    const content = toolContent("en", "final-grade-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/final-grade-calculator" });
  },
  component: () => <ToolPage slug="final-grade-calculator" lang="en" />,
});