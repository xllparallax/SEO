import { Link } from "@tanstack/react-router";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import {
  BarChart,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Grid,
  Home,
  LayoutGrid,
  LineChart,
  PanelTop,
  Plus,
  Search,
  Settings,
  Shield,
  Store,
  Tag,
} from "lucide-react";
import { useState } from "react";
import { Navbar } from "../components/navbar";
import { Button } from "../components/ui/button";

export const Route = createFileRoute("/_layout")({
  component: RouteComponent,
});

function CollectionsSidebar({
  sidebarCollapsed,
}: {
  sidebarCollapsed: boolean;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Botón de regreso */}
      <div
        className={`p-4 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
      >
        <button
          // onClick={goBack}
          className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
          title="Volver"
        >
          <ChevronLeft className="w-4 h-4" />
          {!sidebarCollapsed && <span className="ml-1">Volver</span>}
        </button>
      </div>

      <div
        className={`p-4 border-b border-gray-100 ${sidebarCollapsed ? "items-center" : ""}`}
      >
        <div
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-800 text-lg">Colecciones</h2>
          )}
        </div>

        <nav className="flex flex-col gap-2">
          <button
            className={`flex items-center text-blue-600 px-3 py-2 bg-blue-50 rounded-lg font-medium text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Dashboard"
          >
            <LayoutGrid className="w-4 h-4" />
            {!sidebarCollapsed && <span className="ml-2">Dashboard</span>}
          </button>

          <button
            className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Analíticas"
          >
            <BarChart className="w-4 h-4" />
            {!sidebarCollapsed && <span className="ml-2">Analíticas</span>}
          </button>

          <button
            className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Configuración"
          >
            <Settings className="w-4 h-4" />
            {!sidebarCollapsed && <span className="ml-2">Configuración</span>}
          </button>
        </nav>
      </div>

      <div className={`p-4 flex-1 ${sidebarCollapsed ? "items-center" : ""}`}>
        <div
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-medium text-sm text-gray-500 uppercase tracking-wider">
              Acciones
            </h2>
          )}
        </div>

        <nav className="flex flex-col gap-2">
          <button
            className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Nueva Colección"
          >
            <Plus className="w-4 h-4" />
            {!sidebarCollapsed && (
              <span className="ml-2">Generar colección</span>
            )}
          </button>

          <button
            className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Importar datos"
          >
            <FileText className="w-4 h-4" />
            {!sidebarCollapsed && <span className="ml-2">Importar datos</span>}
          </button>
        </nav>
      </div>
    </div>
  );
}

function PricingSidebar({ sidebarCollapsed }: { sidebarCollapsed: boolean }) {
  return (
    <div className="flex flex-col h-full">
      <div
        className={`p-4 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
      >
        <button
          className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
          title="Volver"
        >
          <ChevronLeft className="w-4 h-4" />
          {!sidebarCollapsed && <span className="ml-1">Volver</span>}
        </button>
      </div>

      <div
        className={`p-4 border-gray-100 ${sidebarCollapsed ? "items-center" : ""}`}
      >
        <div
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-800 text-lg">Pricing</h2>
          )}
        </div>

        <nav className="flex flex-col gap-2">
          <button
            className={`flex items-center text-blue-600 px-3 py-2 bg-blue-50 rounded-lg font-medium text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Dashboard"
          >
            <LayoutGrid className="w-4 h-4" />
            {!sidebarCollapsed && <span className="ml-2">Dashboard</span>}
          </button>

          <Button
            as="link"
            to="/pricing/comparison"
            icon={<BarChart className="w-4 h-4" />}
            className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""}`}
          >
            {!sidebarCollapsed && <span className="ml-2">Comparación</span>}
          </Button>

          <button
            className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Configuración"
          >
            <Settings className="w-4 h-4" />
            {!sidebarCollapsed && <span className="ml-2">Configuración</span>}
          </button>
        </nav>
      </div>
    </div>
  );
}

function DynamicSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const pathname = useLocation().pathname;

  return (
    <aside
      className={`fixed inset-0 z-20 h-[calc(100vh-57px)] transform lg:transform-none lg:opacity-100 lg:relative lg:flex transition-all duration-300 ease-in-out ${sidebarOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0 lg:translate-x-0 lg:opacity-100"}`}
    >
      <div
        className={`relative bg-white h-full overflow-y-auto border-r border-gray-100 flex flex-col transition-all duration-300 ${sidebarCollapsed ? "w-16" : "w-64 max-w-xs"}`}
      >
        <>
          {pathname.startsWith("/collections") && (
            <CollectionsSidebar sidebarCollapsed={sidebarCollapsed} />
          )}
          {pathname.startsWith("/pricing") && (
            <PricingSidebar sidebarCollapsed={sidebarCollapsed} />
          )}
        </>
      </div>
    </aside>
  );
}

function RouteComponent() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1">
        <DynamicSidebar />
        <Outlet />
      </main>
    </>
  );
}

export function Sidebar() {
  const location = useLocation();
  const [expandedCategories, setExpandedCategories] = useState<{
    [key: string]: boolean;
  }>({
    seo: true,
    agents: true,
    retail: true,
    admin: true,
  });

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  return (
    <aside className="w-64 bg-white border-gray-200 border-r overflow-y-auto pt-[3.5rem]">
      <nav className="py-4">
        <div className="px-4 mb-5">
          <Link
            to="/"
            className={`flex items-center px-3 py-2 rounded-md ${
              isActive("/")
                ? "bg-gray-100 text-gray-900"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Home className="w-5 h-5 mr-3" />
            Dashboard
          </Link>
        </div>

        <div className="px-4 mb-4">
          <div className="mb-1">
            <button
              onClick={() => toggleCategory("seo")}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50"
            >
              <div className="flex items-center">
                <span className="flex items-center justify-center w-6 h-6 rounded-md bg-blue-50 text-blue-600 mr-2">
                  <Search className="w-4 h-4" />
                </span>
                <span>SEO</span>
              </div>
              {expandedCategories.seo ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>

          {expandedCategories.seo && (
            <div className="ml-2 pl-5 border-l-2 border-gray-100 space-y-1">
              <Link
                to="/collections"
                className={`flex items-center px-3 py-2 text-sm rounded-md ${
                  isActive("/collections")
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Grid className="w-4 h-4 mr-2" />
                Colecciones
              </Link>
              <Link
                to="/recipes"
                className={`flex items-center px-3 py-2 text-sm rounded-md ${
                  isActive("/recipes")
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <ClipboardCheck className="w-4 h-4 mr-2" />
                Recetas
              </Link>
              <Link
                to="/enriched-content"
                className={`flex items-center px-3 py-2 text-sm rounded-md ${
                  isActive("/enriched-content")
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <FileText className="w-4 h-4 mr-2" />
                Contenido Enriquecido
              </Link>
              <Link
                to="/on-page"
                className={`flex items-center px-3 py-2 text-sm rounded-md ${
                  isActive("/on-page-seo")
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <PanelTop className="w-4 h-4 mr-2" />
                SEO On Page
              </Link>
              <Link
                to="/blogs"
                className={`flex items-center px-3 py-2 text-sm rounded-md ${
                  isActive("/blogs")
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Blogs
              </Link>
            </div>
          )}
        </div>

        <div className="px-4 mb-4">
          <div className="mb-1">
            <button
              onClick={() => toggleCategory("agents")}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50"
            >
              <div className="flex items-center">
                <span className="flex items-center justify-center w-6 h-6 rounded-md bg-purple-50 text-purple-600 mr-2">
                  <Bot className="w-4 h-4" />
                </span>
                <span>Agentes</span>
              </div>
              {expandedCategories.agents ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>

          {expandedCategories.agents && (
            <div className="ml-2 pl-5 border-l-2 border-gray-100 space-y-1">
              <Link
                to="/restaurants"
                className={`flex items-center px-3 py-2 text-sm rounded-md ${
                  isActive("/restaurants")
                    ? "bg-purple-50 text-purple-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Store className="w-4 h-4 mr-2" />
                Restaurantes
              </Link>
            </div>
          )}
        </div>

        <div className="px-4 mb-4">
          <div className="mb-1">
            <button
              onClick={() => toggleCategory("Retail")}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50"
            >
              <div className="flex items-center">
                <span className="flex items-center justify-center w-6 h-6 rounded-md bg-amber-50 text-amber-600 mr-2">
                  <Tag className="w-4 h-4" />
                </span>
                <span>Retail</span>
              </div>
              {expandedCategories.pricing ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>

          {expandedCategories.pricing && (
            <div className="ml-2 pl-5 border-l-2 border-gray-100 space-y-1">
              <Link
                to="/pricing"
                className={`flex items-center px-3 py-2 text-sm rounded-md ${
                  isActive("/price-comparator")
                    ? "bg-amber-50 text-amber-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <LineChart className="w-4 h-4 mr-2" />
                Comparador de Precios
              </Link>
            </div>
          )}
        </div>

        <div className="px-4 mb-4">
          <div className="mb-1">
            <button
              onClick={() => toggleCategory("admin")}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50"
            >
              <div className="flex items-center">
                <span className="flex items-center justify-center w-6 h-6 rounded-md bg-blue-50 text-blue-600 mr-2">
                  <Shield className="w-4 h-4" />
                </span>
                <span>Administración</span>
              </div>
              {expandedCategories.admin ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>

          {expandedCategories.admin && (
            <div className="ml-2 pl-5 border-l-2 border-gray-100 space-y-1">
              <Link
                to="/settings"
                className={`flex items-center px-3 py-2 text-sm rounded-md ${
                  isActive("/collections")
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Settings className="w-4 h-4 mr-2" />
                Configuración
              </Link>
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}
