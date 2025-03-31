import { userQueryOptions } from "../lib/api";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_pricing")({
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
  component: Pricing,
});

function Pricing() {
  return (
    <main className="flex h-screen">
      <section className="flex-1 overflow-y-auto">
        <Outlet />
      </section>
    </main>
  );
}
