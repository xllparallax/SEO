import {
  createFileRoute,
  Link,
  Outlet,
  useLocation,
} from "@tanstack/react-router";
import { Navbar } from "../components/navbar";
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  ChevronLeft,
  Grid,
  Home,
  Layers,
  Plus,
  Upload,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../components/ui/button";

export const Route = createFileRoute("/_recipes")({
  component: RouteComponent,
});

function RouteComponent() {
  const pathname = useLocation().pathname;
  const [showActionMenu, setShowActionMenu] = useState(false);

  return (
    <main className="flex h-screen">
      <Navbar />
      <Sidebar />

      <section className="flex-1 overflow-y-auto pt-[3.5rem]">
        {pathname === "/recipes" && (
          <div className="relative bg-linear-to-r  from-indigo-500 to-indigo-600">
            <div className="max-w-6xl mx-auto h-44  flex items-start justify-between gap-3 py-10">
              <div>
                <p className="text-3xl font-bold text-white">Recetas</p>
                <span className="text-sm text-white font-semibold tracking-wide">
                  Gestiona y optimiza tus recetas para un mejor SEO.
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
                  className="bg-white text-blue-600 rounded-md px-4 py-2 flex items-center hover:bg-blue-50 shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nueva Receta
                  <ChevronDown className="w-4 h-4 ml-2" />
                </button>

                {/* Dropdown menu for actions */}
                {showActionMenu && (
                  <div className="absolute z-10 right-0 mt-2 w-64 bg-white rounded-md shadow-lg z-10 py-1 border border-gray-200">
                    <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-200">
                      GENERAR RECETA
                    </div>
                    <Button
                      as="link"
                      to="/recipes/generate"
                      icon={<Plus className="w-4 h-4 mr-3 text-blue-600" />}
                      className="w-full px-4 py-3 text-left flex items-center hover:bg-gray-50 cursor-pointer"
                      variant="outline border-none"
                    >
                      <div>
                        <div className="text-sm font-medium text-gray-800">
                          Generar manualmente
                        </div>
                        <div className="text-xs text-gray-500">
                          Diseña tu colección paso a paso
                        </div>
                      </div>
                    </Button>
                    <button
                      // onClick={handleScheduleCollection}
                      className="w-full px-4 py-3 text-left flex items-center hover:bg-gray-50 cursor-pointer"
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
                    <button className="w-full px-4 py-3 text-left flex items-center hover:bg-gray-50 cursor-pointer">
                      <Upload className="w-4 h-4 mr-3 text-gray-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-800">
                          Importar desde CSV
                        </div>
                        <div className="text-xs text-gray-500">
                          Cargar recetas desde archivo
                        </div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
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
            <span className="font-semibold text-gray-800">Recetas</span>
          </div>
        </div>

        <nav className="px-4 space-y-1">
          <Link
            to="/recipes"
            className={`flex items-center px-3 py-2 rounded-md ${
              isActive("/recipes")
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
