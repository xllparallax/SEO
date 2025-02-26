import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_agents/agents/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authenticated/agents/"!</div>;
}
