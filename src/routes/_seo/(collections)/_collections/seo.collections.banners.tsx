import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_seo/(collections)/_collections/seo/collections/banners"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>Hello "/_seo/(collections)/_collections/seo/collections/banners"!</div>
  );
}
