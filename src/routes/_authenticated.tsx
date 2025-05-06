import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { Sidebar } from "../components/ui/sidebar";
import { Navbar } from "../components/ui/navbar";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context, location }) => {
    const isAdminLocation = location.pathname.startsWith("/admin");
    const isOrganizationLocation = location.pathname === "/admin/organizations";

    if (context.auth.status === "PENDING") {
      const data = await context.auth.ensureData();

      console.log({ data });

      if (!data) {
        throw redirect({
          to: "/login",
        });
      }
      const userRole = data?.user?.role;
      const isAdmin = userRole === "admin" || userRole === "super_admin";

      if (
        (isAdminLocation && !isAdmin) ||
        (userRole === "admin" && isOrganizationLocation)
      ) {
        if (isAdminLocation && !isAdmin) {
          throw redirect({
            to: "/",
          });
        }

        if (userRole === "admin" && isOrganizationLocation) {
          throw redirect({
            to: "/admin/users",
          });
        }
      }
    }
  },
  component: () => (
    <div className="flex">
      <Sidebar />
      <main className="flex flex-col flex-1">
        <Navbar />
        <section className="h-[calc(100vh-3.5rem)] overflow-y-auto">
          <Outlet />
        </section>
      </main>
    </div>
  ),
});
