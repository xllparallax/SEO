import { createFileRoute, redirect } from "@tanstack/react-router";
import { userQueryOptions } from "../lib/api";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;

    try {
      await queryClient.fetchQuery(userQueryOptions);
    } catch (error) {
      console.log("error", { error });
      throw redirect({
        to: "/login",
      });
    }
  },
});

function RouteComponent() {
  return <div>welcome to nebula</div>;
}
