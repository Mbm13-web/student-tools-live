import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/study-time-calculator")({
  head: () => {
    const content = toolContent("en", "study-time-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/study-time-calculator" });
  },
  component: () => <ToolPage slug="study-time-calculator" lang="en" />,
});