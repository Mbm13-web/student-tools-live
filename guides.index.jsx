import { createFileRoute } from "@tanstack/react-router";
import GuidesIndex from "@/components/pages/GuidesIndex";
import { dict } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/guides/")({
  head: () => {
    const d = dict("en");
    return pageHead({ title: d.pages.guidesTitle, description: d.pages.guidesSub, path: "/guides" });
  },
  component: () => <GuidesIndex lang="en" />,
});