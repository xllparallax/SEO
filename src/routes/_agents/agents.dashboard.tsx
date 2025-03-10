import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_agents/agents/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div className="text-red-500">Hello "/_agents/agents/dashboard"!</div>;
}
