import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/gpa-calculator")({
  head: () => {
    const content = toolContent("en", "gpa-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/gpa-calculator" });
  },
  component: () => <ToolPage slug="gpa-calculator" lang="en" />,
});