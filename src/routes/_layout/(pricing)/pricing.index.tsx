import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/(pricing)/pricing/")({
  component: () => {
    return <div>hello world</div>;
  },
});
