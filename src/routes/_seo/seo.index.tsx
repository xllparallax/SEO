import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_seo/seo/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>hello from seo</div>;
}
