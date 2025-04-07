import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/(root)/admin/users")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authenticated/(root)/admin/users"!</div>;
}
