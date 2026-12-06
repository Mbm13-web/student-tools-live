import { Outlet, createFileRoute } from "@tanstack/react-router";

// Shared layout for /guides and /guides/$slug. It only renders the child
// route, so the list and the individual articles each keep their own page.
export const Route = createFileRoute("/guides")({
  component: GuidesLayout,
});

function GuidesLayout() {
  return <Outlet />;
}