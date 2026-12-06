import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/study-planner")({
  head: () => {
    const content = toolContent("en", "study-planner");
    return pageHead({ title: content.title, description: content.description, path: "/study-planner" });
  },
  component: () => <ToolPage slug="study-planner" lang="en" />,
});