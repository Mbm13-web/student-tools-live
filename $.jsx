import { createFileRoute } from "@tanstack/react-router";
import NotFoundPage from "@/components/pages/NotFoundPage";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [{ title: "Page not found | StudentTools" }, { name: "robots", content: "noindex, follow" }],
  }),
  component: () => <NotFoundPage lang="en" />,
});