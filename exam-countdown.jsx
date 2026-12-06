import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/exam-countdown")({
  head: () => {
    const content = toolContent("en", "exam-countdown");
    return pageHead({ title: content.title, description: content.description, path: "/exam-countdown" });
  },
  component: () => <ToolPage slug="exam-countdown" lang="en" />,
});