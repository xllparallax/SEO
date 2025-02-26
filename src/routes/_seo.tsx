import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { userQueryOptions } from "../lib/api";

export const Route = createFileRoute("/_seo")({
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
      <main className="flex">
        <aside>
          <h1>hello froms seo</h1>
        </aside>
        <section>
          <Outlet />
        </section>
      </main>
    );
  },
});
