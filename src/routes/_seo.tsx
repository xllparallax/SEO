import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_seo")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_seo"!</div>;
}
