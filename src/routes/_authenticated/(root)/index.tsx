import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/(root)/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authenticated/(root)/"!</div>;
}
