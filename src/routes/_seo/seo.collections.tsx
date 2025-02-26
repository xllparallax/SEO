import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_seo/seo/collections")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>hello from collections</div>;
}
