import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/percentage-calculator")({
  head: () => {
    const content = toolContent("en", "percentage-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/percentage-calculator" });
  },
  component: () => <ToolPage slug="percentage-calculator" lang="en" />,
});