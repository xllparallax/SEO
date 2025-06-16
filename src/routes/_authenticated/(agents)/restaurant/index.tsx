import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/(agents)/restaurant/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authenticated/(agents)/restaurant/"!</div>;
}
