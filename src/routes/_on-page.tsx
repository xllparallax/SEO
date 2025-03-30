import {
  createFileRoute,
  Link,
  Outlet,
  useLocation,
} from "@tanstack/react-router";
import { Navbar } from "../components/navbar";
import { ChevronLeft, Grid, Home } from "lucide-react";

export const Route = createFileRoute("/_on-page")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="flex h-screen">
      <Navbar />
      <Sidebar />
      <section className="flex-1 overflow-y-auto pt-[3.5rem]">
        <Outlet />
      </section>
    </main>
  );
}

function Sidebar() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <aside className="w-64 bg-white border-gray-200 border-r mt-[3.5rem] overflow-y-auto">
      <div className="py-4">
        <div className="px-4 mb-5 border-gray-200 border-b pb-4">
          <Link
            to="/"
            className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Volver al catálogo
          </Link>
        </div>

        <div className="px-4 py-2">
          <div className="flex items-center mb-6">
            <span className="flex items-center justify-center w-8 h-8 rounded-md bg-blue-50 text-blue-600 mr-3">
              <Grid className="w-5 h-5" />
            </span>
            <span className="font-semibold text-gray-800">SEO on page</span>
          </div>
        </div>

        <nav className="px-4 space-y-1">
          <Link
            to="/on-page"
            className={`flex items-center px-3 py-2 rounded-md ${
              isActive("/on-page")
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Home className="w-4 h-4 mr-3" />
            Dashboard
          </Link>
        </nav>
      </div>
    </aside>
  );
}
