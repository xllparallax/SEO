import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/(seo)/collecions/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authenticated/(seo)/collecions/"!</div>;
}
