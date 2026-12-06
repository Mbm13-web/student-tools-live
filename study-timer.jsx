import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/study-timer")({
  head: () => {
    const content = toolContent("en", "study-timer");
    return pageHead({ title: content.title, description: content.description, path: "/study-timer" });
  },
  component: () => <ToolPage slug="study-timer" lang="en" />,
});