import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing/products/$mappingId/price-history"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello
      "/_authenticated/(retail)/pricing/products/$mappingId/price-history"!
    </div>
  );
}
