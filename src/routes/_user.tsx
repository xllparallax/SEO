import { Outlet } from "@tanstack/react-router";
import { redirect } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { userQueryOptions } from "../lib/api";

export const Route = createFileRoute("/_user")({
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
  component: () => {
    return (
      <main className="flex h-screen">
        <section className="flex-1 overflow-y-auto pt-[3.5rem]">
          <Outlet />
        </section>
      </main>
    );
  },
});
