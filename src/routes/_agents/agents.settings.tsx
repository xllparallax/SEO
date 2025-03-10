import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_agents/agents/settings")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_agents/agents/settings"!</div>;
}
