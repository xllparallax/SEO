import { Sidebar } from "../components/sidebar";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context, location }) => {
    const isAdminLocation = location.pathname.startsWith("/admin");
    const isOrganizationLocation = location.pathname === "/admin/organizations";
    try {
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
    } catch (error) {
      console.log(error);
      // throw redirect({
      //   to: "/login",
      // });
    }
  },
  component: () => (
    <div className="flex bg-white dark:bg-gray-800">
      <Sidebar />
      <main className="flex flex-col w-full bg-[#fbfbff] dark:bg-gray-900 md:rounded-tl-4xl md:rounded-br-4xl border border-gray-200 dark:border-gray-700 transition-all duration-150">
        <section
          style={{ scrollbarWidth: "none" }}
          className="h-[calc(100vh-0.1rem)] overflow-y-auto"
        >
          <Outlet />
        </section>
      </main>
    </div>
  ),
});
