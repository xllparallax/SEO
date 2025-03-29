import { createFileRoute, useLocation } from "@tanstack/react-router";
import { Navbar } from "../components/navbar";
import { Outlet } from "@tanstack/react-router";
import {
  ChevronLeft,
  Home,
  Grid,
  Calendar,
  LineChart,
  Layers,
  ArrowLeft,
  Plus,
  ChevronDown,
  Upload,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/_collections")({
  component: RouteComponent,
});

// const navItems: NavItem[] = [
//   {
//     path: "/collections",
//     label: "Dashboard",
//     icon: <LayoutDashboard size={20} />,
//     isActive: location.pathname === "/collections",
//   },
//   {
//     label: "Eventos",
//     icon: <Layers size={20} />,
//     path: "/seo/collections",
//     isActive: location.pathname.startsWith("/seo/collections"),
//   },
//   {
//     label: "Banners",
//     icon: <BookOpen size={20} />,
//     path: "/seo/recipes",
//     isActive: location.pathname === "/seo/recipes",
//   },
// ];

function RouteComponent() {
  const pathname = useLocation().pathname;
  const [showActionMenu, setShowActionMenu] = useState(false);

  return (
    <main className="flex h-screen">
      <Navbar />
      <CollectionsSidebar />
      <section className="flex-1 overflow-y-auto pt-[3.5rem]">
        {pathname === "/collections/banners" && (
          <div className="bg-amber-600 py-8 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center mb-1">
                    <Link
                      to="/"
                      className="text-amber-100 hover:text-white mr-3"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-3xl font-bold text-white">Banners</h1>
                  </div>
                  <p className="text-amber-100 max-w-xl">
                    Gestiona banners promocionales para tus colecciones,
                    mejorando la visibilidad de tus productos.
                  </p>
                </div>

                {/* Primary action - Create new banner button */}
                <button
                  // onClick={handleCreateBanner}
                  className="bg-white text-amber-600 rounded-md px-4 py-2 flex items-center hover:bg-amber-50 shadow-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nuevo Banner
                </button>
              </div>
            </div>
          </div>
        )}
        {pathname === "/collections" && (
          <div className="relative bg-linear-to-r overflow-x-hidden from-indigo-500 to-indigo-600">
            <div className="max-w-6xl mx-auto h-44  flex items-start justify-between gap-3 py-10">
              <div>
                <p className="text-3xl font-bold text-white">Colecciones</p>
                <span className="text-sm text-white font-semibold tracking-wide">
                  Gestiona y optimiza tus colecciones de productos para un mejor
                  SEO.
                </span>
                <div className="absolute top-0 right-0">
                  <Layers
                    className="absolute -right-7 text-indigo-500"
                    size={170}
                  />
                </div>
              </div>
              <div className="relative">
                <button
                  onClick={() => setShowActionMenu(!showActionMenu)}
                  className="bg-white text-blue-600 rounded-md px-4 py-2 flex items-center hover:bg-blue-50 shadow-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nueva colección
                  <ChevronDown className="w-4 h-4 ml-2" />
                </button>

                {/* Dropdown menu for actions */}
                {showActionMenu && (
                  <div className="absolute z-10 right-0 mt-2 w-64 bg-white rounded-md shadow-lg z-10 py-1 border border-gray-200">
                    <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-200">
                      CREAR COLECCIÓN
                    </div>
                    <button
                      // onClick={handleCreateCollection}
                      className="w-full px-4 py-3 text-left flex items-center hover:bg-gray-50"
                    >
                      <Plus className="w-4 h-4 mr-3 text-blue-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-800">
                          Crear manualmente
                        </div>
                        <div className="text-xs text-gray-500">
                          Diseña tu colección paso a paso
                        </div>
                      </div>
                    </button>
                    <button
                      // onClick={handleScheduleCollection}
                      className="w-full px-4 py-3 text-left flex items-center hover:bg-gray-50"
                    >
                      <Calendar className="w-4 h-4 mr-3 text-blue-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-800">
                          Programar generación
                        </div>
                        <div className="text-xs text-gray-500">
                          Generar automáticamente según calendario
                        </div>
                      </div>
                    </button>
                    <div className="px-4 py-2 text-xs text-gray-500 border-b border-t border-gray-200">
                      IMPORTAR
                    </div>
                    <button className="w-full px-4 py-3 text-left flex items-center hover:bg-gray-50">
                      <Upload className="w-4 h-4 mr-3 text-gray-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-800">
                          Importar desde CSV
                        </div>
                        <div className="text-xs text-gray-500">
                          Cargar colecciones desde archivo
                        </div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {pathname === "/collections/events" && (
          <div className="bg-purple-600 py-8 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center mb-1">
                    <h1 className="text-3xl font-bold text-white">Eventos</h1>
                  </div>
                  <p className="text-purple-100 max-w-xl">
                    Duplica y adapta tus colecciones para eventos especiales,
                    optimizando su contenido para SEO.
                  </p>
                </div>

                <button className="bg-white text-purple-600 rounded-md px-4 py-2 flex items-center hover:bg-purple-50 shadow-sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Evento
                </button>
              </div>
            </div>
          </div>
        )}

        <Outlet />
      </section>
    </main>
  );
}

function CollectionsSidebar() {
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
            <span className="font-semibold text-gray-800">Colecciones</span>
          </div>
        </div>

        <nav className="px-4 space-y-1">
          <Link
            to="/collections"
            className={`flex items-center px-3 py-2 rounded-md ${
              isActive("/collections")
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Home className="w-4 h-4 mr-3" />
            Dashboard
          </Link>

          <Link
            to="/collections/events"
            className={`flex items-center px-3 py-2 rounded-md ${
              location.pathname.startsWith("/collection/events") ||
              location.pathname.startsWith("/collection/event")
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Calendar className="w-4 h-4 mr-3" />
            Eventos
          </Link>

          <Link
            to="/collections/banners"
            className={`flex items-center px-3 py-2 rounded-md ${
              isActive("/collections/banners")
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <LineChart className="w-4 h-4 mr-3" />
            Banners
          </Link>
        </nav>
      </div>
    </aside>
  );
}
