import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/grade-percentage-calculator")({
  head: () => {
    const content = toolContent("en", "grade-percentage-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/grade-percentage-calculator" });
  },
  component: () => <ToolPage slug="grade-percentage-calculator" lang="en" />,
});