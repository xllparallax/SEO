import { Link } from "@tanstack/react-router";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import {
  BarChart,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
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
import { cloneElement, useState } from "react";
import { Navbar } from "../components/navbar";

export const Route = createFileRoute("/_layout")({
  component: RouteComponent,
});

function CollectionsSidebar({
  sidebarCollapsed,
}: {
  sidebarCollapsed: boolean;
}) {
  const goBack = () => {};

  return (
    <div className="flex flex-col h-full">
      {/* Botón de regreso */}
      <div
        className={`p-4 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
      >
        <button
          onClick={goBack}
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

const categories = [
  {
    slug: "/seo",
    id: "seo",
    title: "SEO",
    description:
      "Optimiza tu contenido y mejora el posicionamiento de tu negocio en los buscadores.",
    icon: <Search className="w-5 h-5" />,
    color: "bg-blue-50 text-blue-600",
    services: [
      {
        id: "collections",
        title: "Colecciones",
        description:
          "Organiza y optimiza colecciones de productos para mejor visibilidad en buscadores.",
        icon: <LayoutGrid className="w-4 h-4" />,
      },
      {
        id: "recipes",
        title: "Recetas",
        description:
          "Estructura y optimiza recetas para destacar en resultados de búsqueda.",
        icon: <ClipboardCheck className="w-4 h-4" />,
      },
      {
        id: "enriched-content",
        title: "Contenido Enriquecido",
        description:
          "Mejora tu contenido con datos estructurados y elementos multimedia optimizados.",
        icon: <FileText className="w-4 h-4" />,
      },
      {
        id: "on-page",
        title: "SEO On Page",
        description:
          "Optimiza elementos internos de tu sitio web para mejorar rankings.",
        icon: <PanelTop className="w-4 h-4" />,
      },
      {
        id: "blogs",
        title: "Blogs",
        description: "Crea y optimiza artículos de blog con enfoque SEO.",
        icon: <BookOpen className="w-4 h-4" />,
      },
    ],
  },
  {
    id: "agents",
    slug: "/agents",
    title: "Agentes",
    description:
      "Automatiza la interacción con clientes con asistentes virtuales que responden en tiempo real.",
    icon: <Bot className="w-5 h-5" />,
    color: "bg-purple-50 text-purple-600",
    services: [
      {
        id: "restaurants",
        title: "Restaurantes",
        description:
          "Asistentes virtuales específicos para atención en restaurantes y gestión de reservas.",
        icon: <Store className="w-4 h-4" />,
      },
    ],
  },
  {
    id: "pricing",
    slug: "/pricing",
    title: "Pricing",
    description:
      "Descubre estrategias de precios inteligentes para maximizar tus ingresos y atraer más clientes.",
    icon: <Tag className="w-5 h-5" />,
    color: "bg-amber-50 text-amber-600",
    services: [
      {
        id: "price-comparator",
        title: "Comparador de Precios",
        description:
          "Analiza y compara precios del mercado para optimizar tu estrategia comercial.",
        icon: <LineChart className="w-4 h-4" />,
      },
    ],
  },
];

function DynamicSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const pathname = useLocation().pathname;

  const goToDashboard = () => {
    // setActiveView("dashboard");
    // setActiveCategory(null);
    // setActiveService(null);
  };

  const goToHome = () => {
    // setActiveView("home");
    // setActiveCategory(null);
    // setActiveService(null);
  };

  const goBack = () => {
    // if (activeView === "service") {
    //   setActiveView("category");
    //   setActiveService(null);
    // } else if (activeView === "category") {
    //   setActiveView("dashboard");
    //   setActiveCategory(null);
    // } else {
    //   setActiveView("home");
    // }
  };

  const isPrincipal =
    pathname === "/" ||
    pathname === "/seo" ||
    pathname === "/pricing" ||
    pathname === "/agents";

  return (
    <>
      {isPrincipal && (
        <aside
          className={`fixed inset-0 z-20 h-[calc(100vh-57px)] transform lg:transform-none lg:opacity-100 lg:relative lg:flex transition-all duration-300 ease-in-out ${sidebarOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0 lg:translate-x-0 lg:opacity-100"}`}
        >
          <div
            className="bg-black/20 absolute inset-0 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>

          <div
            className={`relative bg-white h-full overflow-y-auto border-r border-gray-100 flex flex-col transition-all duration-300 ${sidebarCollapsed ? "w-16" : "w-64 max-w-xs"}`}
          >
            <button
              className="hidden lg:flex absolute right-0 top-4 bg-gray-100 hover:bg-gray-200 rounded-l-lg p-1 transform -translate-x-1 z-10"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              {sidebarCollapsed ? (
                <ChevronsRight className="w-4 h-4" />
              ) : (
                <ChevronsLeft className="w-4 h-4" />
              )}
            </button>

            <div
              className={`p-5 border-b border-gray-100 ${sidebarCollapsed ? "items-center" : ""}`}
            >
              <div
                className={`flex items-center justify-between mb-6 ${sidebarCollapsed ? "justify-center" : ""}`}
              >
                {!sidebarCollapsed && (
                  <h2 className="font-medium text-sm text-gray-500 uppercase tracking-wider">
                    Principal
                  </h2>
                )}
              </div>

              <nav className="flex flex-col gap-1">
                <Link
                  to="/"
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${pathname === "/" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
                  onClick={goToDashboard}
                  title="Inicio"
                >
                  <Home className="w-4 h-4" />
                  {!sidebarCollapsed && <span>Inicio</span>}
                </Link>
              </nav>
            </div>

            <div
              className={`p-5 border-b border-gray-100 flex-1 ${sidebarCollapsed ? "items-center" : ""}`}
            >
              <div
                className={`flex items-center justify-between mb-6 ${sidebarCollapsed ? "justify-center" : ""}`}
              >
                {!sidebarCollapsed && (
                  <h2 className="font-medium text-sm text-gray-500 uppercase tracking-wider">
                    Servicios
                  </h2>
                )}
              </div>

              <nav className="flex flex-col gap-1">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${pathname === category.slug ? "bg-indigo-50 text-indigo-600" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
                    title={category.title}
                    to={category.slug}
                  >
                    {cloneElement(category.icon, {
                      className: "w-4 h-4",
                    })}
                    {!sidebarCollapsed && <span>{category.title}</span>}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </aside>
      )}
      {pathname === "/collections" && (
        <CollectionsSidebar sidebarCollapsed={sidebarCollapsed} />
      )}
    </>
  );
}

function RouteComponent() {
  return (
    <>
      <Navbar />
      <main className="flex">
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
    pricing: true,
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

        {/* SEO Category */}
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
              onClick={() => toggleCategory("pricing")}
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50"
            >
              <div className="flex items-center">
                <span className="flex items-center justify-center w-6 h-6 rounded-md bg-amber-50 text-amber-600 mr-2">
                  <Tag className="w-4 h-4" />
                </span>
                <span>Pricing</span>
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

      {/* Pro Badge */}
      {/* <div className="px-4 mt-6">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg p-4 text-white">
          <div className="font-semibold mb-1">NEBULA IA Pro</div>
          <p className="text-xs text-blue-100 mb-3">
            Desbloquea todas las funcionalidades avanzadas
          </p>
          <button className="w-full text-xs font-medium py-1.5 bg-white text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
            Actualizar plan
          </button>
        </div>
      </div> */}
    </aside>
  );
}
