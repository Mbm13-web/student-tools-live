import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/exam-score-calculator")({
  head: () => {
    const content = toolContent("en", "exam-score-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/exam-score-calculator" });
  },
  component: () => <ToolPage slug="exam-score-calculator" lang="en" />,
});