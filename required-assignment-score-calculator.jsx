import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/required-assignment-score-calculator")({
  head: () => {
    const content = toolContent("en", "required-assignment-score-calculator");
    return pageHead({
      title: content.title,
      description: content.description,
      path: "/required-assignment-score-calculator",
    });
  },
  component: () => <ToolPage slug="required-assignment-score-calculator" lang="en" />,
});