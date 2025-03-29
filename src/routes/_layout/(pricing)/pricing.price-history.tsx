import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_layout/(pricing)/pricing/price-history"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_pricing/(pricing)/pricing/price-history"!</div>;
}
