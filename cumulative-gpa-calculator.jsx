import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/cumulative-gpa-calculator")({
  head: () => {
    const content = toolContent("en", "cumulative-gpa-calculator");
    return pageHead({ title: content.title, description: content.description, path: "/cumulative-gpa-calculator" });
  },
  component: () => <ToolPage slug="cumulative-gpa-calculator" lang="en" />,
});