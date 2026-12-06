import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/semester-gpa-calculator")({
  head: () => {
    const content = toolContent("en", "semester-gpa-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/semester-gpa-calculator" });
  },
  component: () => <ToolPage slug="semester-gpa-calculator" lang="en" />,
});