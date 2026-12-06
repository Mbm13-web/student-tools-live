import { createFileRoute } from "@tanstack/react-router";
import ToolsIndex from "@/components/pages/ToolsIndex";
import { dict } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tools")({
  head: () => {
    const d = dict("en");
    return pageHead({ title: d.pages.toolsTitle, description: d.pages.toolsSub, path: "/tools" });
  },
  component: () => <ToolsIndex lang="en" />,
});