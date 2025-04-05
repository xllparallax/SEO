/* eslint-disable @typescript-eslint/ban-ts-comment */
import { redirect, Outlet, useLocation } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { userQueryOptions } from "../../lib/api";
import {
  BarChart,
  Bell,
  ChevronLeft,
  CreditCard,
  Home,
  LayoutGrid,
  Search,
  Shield,
  ShoppingBag,
  Users,
} from "lucide-react";
import { NewUnifiedMenu } from "../components/user";
import { Link } from "../components/ui/link";
import { Can } from "../components/can";
import { Button } from "../components/ui/button";
import { Logo } from "../components/logo";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;
    try {
      await queryClient.fetchQuery(userQueryOptions);
    } catch (error) {
      console.log({ error });
      throw redirect({ to: "/login" });
    }
  },
  component: () => (
    <div className="flex">
      <Sidebar />
      <main className="flex flex-col flex-1">
        <Navbar />
        <section className="h-[calc(100vh-3.5rem)]">
          <Outlet />
        </section>
      </main>
    </div>
  ),
});

function Navbar() {
  return (
    <header className="w-full bg-white h-[3.5rem] p-4 flex justify-between items-center border-b border-gray-200">
      <div className="flex items-center">
        <button className="bg-white p-2 rounded-full hover:shadow-md transition-all mr-2 relative">
          <Bell size={20} className="text-gray-600" />
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center bg-white rounded-full px-3 py-1.5 borderhover:shadow-md transition-shadow">
          <CreditCard size={16} className="text-amber-500" />
          <span className="mx-2 text-sm font-medium">120</span>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            + Recargar
          </button>
        </div>
        <NewUnifiedMenu />
      </div>
    </header>
  );
}

function SidebarHome() {
  const pathname = useLocation().pathname;

  return (
    <nav className="p-4">
      <div className="mb-6">
        <p className="text-xs font-medium text-gray-500 uppercase mb-4 tracking-wider">
          PRINCIPAL
        </p>
        <Link
          to="/"
          className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/" ? "bg-blue-50 text-blue-600" : ""}`}
        >
          <Home
            size={18}
            className="mr-3 group-hover:scale-110 transition-transform"
          />
          <span className="font-medium">Inicio</span>
        </Link>
      </div>

      <div className="mb-6">
        <p className="text-xs font-medium text-gray-500 uppercase mb-4 tracking-wider">
          SERVICIOS
        </p>
        <div className="space-y-2">
          <Link
            to="/seo"
            className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 text-sm transition-all group ${pathname === "/seo" ? "bg-blue-50 text-blue-600" : ""}`}
          >
            <Search
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
            <span className="font-medium">SEO</span>
          </Link>
          <Link
            to="/agents"
            className={`bg-transparent  flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${pathname === "/agents" ? "bg-blue-50 text-blue-600" : ""}`}
          >
            <Users
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
            <span className="font-medium">Agentes</span>
          </Link>
          <Link
            to="/retail"
            className={`bg-transparent  flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${pathname === "/retail" ? "bg-blue-50 text-blue-600" : ""}`}
          >
            <ShoppingBag
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
            <span className="font-medium">Retail</span>
          </Link>
        </div>
      </div>

      <Can role="super_admin">
        <div className="mb-6">
          <p className="text-xs font-medium text-gray-500 uppercase mb-4 tracking-wider">
            ADMINISTRACIÓN
          </p>
          <Link
            to="/admin"
            className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/admin" ? "bg-blue-50 text-blue-600" : ""}`}
          >
            <Shield
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
            <span className="font-medium">Panel Admin</span>
          </Link>
        </div>
      </Can>
    </nav>
  );
}

function Sidebar() {
  const pathname = useLocation().pathname;

  const isHome = pathname === "/";
  const isSeo = pathname === "/seo";
  const isAgents = pathname === "/agents";
  const isRetail = pathname === "/retail";

  const isSidebarHome = isHome || isAgents || isRetail || isSeo;

  return (
    <aside className="h-screen w-64 bg-white border-r border-gray-200">
      <div className="p-2 border-b border-gray-200 h-[3.5rem]">
        <div className="flex items-center">
          <Button
            as="link"
            to="/"
            variant="outline"
            className="flex items-center gap-2 border-none hover:bg-transparent"
          >
            <Logo />
          </Button>
        </div>
      </div>
      {isSidebarHome && <SidebarHome />}
      {pathname.startsWith("/pricing") && (
        <div className="flex flex-col">
          <div
            className={`p-2 border-b border-gray-100 ${false ? "flex justify-center" : ""}`}
          >
            <Button
              as="link"
              to="/retail"
              className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/admin" ? "bg-blue-50 text-blue-600" : ""}`}
              icon={<ChevronLeft size={16} />}
            >
              {!false && <span className="ml-1">Volver</span>}
            </Button>
          </div>

          <div className={`p-4 border-gray-100 ${false ? "items-center" : ""}`}>
            <div
              className={`flex items-center ${false ? "justify-center" : ""} mb-4`}
            >
              {!false && (
                <h2 className="font-semibold text-gray-700 text-sm">
                  Administración
                </h2>
              )}
            </div>

            <nav className="flex flex-col gap-2">
              <Button
                as="link"
                to="/pricing"
                icon={<LayoutGrid size={15} />}
                className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/admin" ? "bg-blue-50 text-blue-600" : ""}`}
              >
                {!false && <span>Dashboard</span>}
              </Button>

              <Button
                as="link"
                to="/pricing/comparison"
                icon={<BarChart size={15} />}
                className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/admin" ? "bg-blue-50 text-blue-600" : ""}`}
              >
                {!false && <span>Comparación</span>}
              </Button>
            </nav>
          </div>
        </div>
      )}
      {pathname.startsWith("/admin") && (
        <div>
          <div className="flex flex-col">
            <div
              className={`p-2 border-b border-gray-100 ${false ? "flex justify-center" : ""}`}
            >
              <Button
                as="link"
                to="/"
                className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm`}
                icon={<ChevronLeft size={16} />}
              >
                {!false && <span className="ml-1">Volver</span>}
              </Button>
            </div>

            <div
              className={`p-4 border-gray-100 ${false ? "items-center" : ""}`}
            >
              <div
                className={`flex items-center ${false ? "justify-center" : ""} mb-4`}
              >
                {!false && (
                  <h2 className="font-semibold text-gray-700 text-sm">
                    Administración
                  </h2>
                )}
              </div>

              <nav className="flex flex-col gap-2">
                <Button
                  as="link"
                  to="/admin"
                  icon={<LayoutGrid size={15} />}
                  className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/admin" ? "bg-blue-50 text-blue-600" : ""}`}
                >
                  {!false && <span>Dashboard</span>}
                </Button>

                <Button
                  as="link"
                  to="/admin/organizations"
                  icon={<BarChart size={15} />}
                  className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/admin/organizations" ? "bg-blue-50 text-blue-600" : ""}`}
                >
                  {!false && <span>Organizaciones</span>}
                </Button>

                <Button
                  as="link"
                  to="/admin/users"
                  icon={<BarChart size={15} />}
                  className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/admin/users" ? "bg-blue-50 text-blue-600" : ""}`}
                >
                  {!false && <span>Usuarios</span>}
                </Button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
