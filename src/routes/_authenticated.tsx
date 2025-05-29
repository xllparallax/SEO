import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { Sidebar } from "../components/sidebar";
// import { Sidebar } from "../components/sidebar2";
// import { Sidebar } from "../components/sidebar";
// import { Navbar } from "../components/ui/navbar";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context, location }) => {
    const isAdminLocation = location.pathname.startsWith("/admin");
    const isOrganizationLocation = location.pathname === "/admin/organizations";

    if (context.auth.status === "PENDING") {
      const data = await context.auth.ensureData();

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
    <div className="flex bg-white dark:bg-gray-800">
      <Sidebar />
      <main className="flex flex-col w-full bg-[#fbfbff] dark:bg-gray-900 md:rounded-tl-4xl border border-gray-200 dark:border-gray-700 transition-all duration-150">
        <section className="h-[calc(100vh-0.1rem)] overflow-y-auto">
          <Outlet />
        </section>
      </main>
    </div>
  ),
});
