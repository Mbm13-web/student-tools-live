import { createFileRoute } from "@tanstack/react-router";
import ToolPage from "@/components/pages/ToolPage";
import { toolContent } from "@/content/index";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/grade-point-converter")({
  head: () => {
    const content = toolContent("en", "grade-point-converter");
    return pageHead({ title: content.title, description: content.description, path: "/grade-point-converter" });
  },
  component: () => <ToolPage slug="grade-point-converter" lang="en" />,
});