import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/attendance-calculator")({
  head: () => {
    const content = toolContent("en", "attendance-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/attendance-calculator" });
  },
  component: () => <ToolPage slug="attendance-calculator" lang="en" />,
});