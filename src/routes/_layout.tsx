/* eslint-disable @typescript-eslint/ban-ts-comment */
import { redirect, useNavigate } from "@tanstack/react-router";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import {
  AlertCircle,
  BarChart,
  Bot,
  ChevronLeft,
  FileText,
  Home,
  LayoutGrid,
  Menu,
  MessagesSquare,
  Plus,
  Search,
  Settings,
  Settings2,
  Store,
  Tag,
  Workflow,
} from "lucide-react";
import { cloneElement, Fragment, useState } from "react";
import { Navbar } from "../components/navbar";
import { Button } from "../components/ui/button";
import { userQueryOptions } from "../lib/api";
import { RiRobot3Line } from "react-icons/ri";
import { Can } from "../components/auth/can";
import { authClient } from "../../lib/auth-client";

export const Route = createFileRoute("/_layout")({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;
    const user = await queryClient.ensureQueryData(userQueryOptions);
    if (!user) {
      throw redirect({ to: "/login" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <Fragment>
      <Navbar />
      <main className="flex h-[calc(100vh-(56px+1rem))] w-full">
        <DynamicSidebar />
        <Outlet />
      </main>
    </Fragment>
  );
}

const categories = [
  {
    slug: "seo",
    id: "seo",
    title: "SEO",
    description:
      "Optimiza tu contenido y mejora el posicionamiento de tu negocio en los buscadores.",
    icon: <Search className="w-5 h-5" />,
    color: "bg-blue-50 text-blue-600",
  },
  {
    slug: "agents",
    id: "agents",
    title: "Agentes",
    description:
      "Automatiza la interacción con clientes con asistentes virtuales que responden en tiempo real.",
    icon: <Bot className="w-5 h-5" />,
    color: "bg-purple-50 text-purple-600",
  },
  {
    slug: "retail",
    id: "retail",
    title: "Retail",
    description:
      "Descubre estrategias de precios inteligentes para maximizar tus ingresos y atraer más clientes.",
    icon: <Tag className="w-5 h-5" />,
    color: "bg-amber-50 text-amber-600",
  },
];

function CollectionsSidebar({
  sidebarCollapsed,
}: {
  sidebarCollapsed: boolean;
}) {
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

function PricingSidebar({
  sidebarCollapsed,
  pathname,
}: {
  sidebarCollapsed: boolean;
  pathname: string;
}) {
  return (
    <div className="flex flex-col h-full">
      <div
        className={`p-4 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
      >
        <Button
          as="link"
          to="/retail"
          className={`flex items-center bg-transparent text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
          icon={<ChevronLeft className="w-4 h-4" />}
        >
          {!sidebarCollapsed && <span className="ml-1">Volver</span>}
        </Button>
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
          <Button
            as="link"
            to="/pricing"
            icon={<LayoutGrid className="w-4 h-4" />}
            className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/pricing" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && <span className="ml-2">Dashboard</span>}
          </Button>

          <Button
            as="link"
            to="/pricing/comparison"
            icon={<BarChart className="w-4 h-4" />}
            className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname.startsWith("/pricing/comparison") ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
          >
            {!sidebarCollapsed && <span className="ml-2">Comparación</span>}
          </Button>
        </nav>
      </div>
    </div>
  );
}

function RestaurantSidebar({
  sidebarCollapsed,
  pathname,
}: {
  sidebarCollapsed: boolean;
  pathname: string;
}) {

  const { data } = authClient.useSession()
  const agentId = data?.user?.agentId;
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full">
      <div
        className={`p-4 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
      >
        <Button
          as="link"
          to="/"
          className={`flex items-center bg-transparent text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm ${sidebarCollapsed ? "justify-center" : ""}`}
          icon={<ChevronLeft className="w-4 h-4" />}
        >
          {!sidebarCollapsed && <span className="ml-1">Volver</span>}
        </Button>
      </div>

      <div
        className={`p-4 border-gray-100 ${sidebarCollapsed ? "items-center" : ""}`}
      >
        <div
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-800 text-lg">Restautantes</h2>
          )}
        </div>

        <nav className="flex flex-col gap-2">

          <Can role="user">
            <Button
              as="link"
              to="/restaurants/restaurants-dashboard"
              icon={<LayoutGrid className="w-4 h-4" />}
              className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/pricing" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
            >
              {!sidebarCollapsed && <span className="ml-2">Dashboard</span>}
            </Button>
          </Can>

          <Can role="super_admin">
            <Button
              as="link"
              to="/restaurants/dashboard"
              icon={<LayoutGrid className="w-4 h-4" />}
              className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/pricing" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
            >
              {!sidebarCollapsed && <span className="ml-2">Dashboard</span>}
            </Button>
          </Can>

          <Can role="user">
            <Button
              as="link"
              to="/restaurants/menu"
              icon={<Menu className="w-4 h-4" />}
              className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/pricing" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
            >
              {!sidebarCollapsed && <span className="ml-2">Menú</span>}
            </Button>
          </Can>

          <Can role="super_admin">
            <Button
              as="link"
              to="/restaurants/restaurants"
              icon={<Store className="w-4 h-4" />}
              className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname.startsWith("/pricing/comparison") ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
            >
              {!sidebarCollapsed && <span className="ml-2">Restaurantes</span>}
            </Button>
          </Can>

          {/* {agentId && ( */}
            <Can role="user">
              <Button
                onClick={() => navigate({ to: `/restaurants/agents/${agentId}/config` })}
                // to={`/restaurants/agents/${agentId}/config`}
                icon={<RiRobot3Line className="w-4 h-4" />}
                className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""
                  } ${pathname.includes("/agents") ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
              >
                {!sidebarCollapsed && <span className="ml-2">Agente</span>}
              </Button>
            </Can>
          {/* // )} */}

          <Can role="super_admin">
            <Button
              as="link"
              to="/restaurants"
              icon={<RiRobot3Line className="w-4 h-4" />}
              className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname.startsWith("/pricing/comparison") ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
            >
              {!sidebarCollapsed && <span className="ml-2">Agentes</span>}
            </Button>
          </Can>
          
          <Can role="super_admin">
            <Button
              as="link"
              to="/restaurants/n8n"
              icon={<Workflow className="w-4 h-4" />}
              className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname.startsWith("/pricing/comparison") ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
            >
              {!sidebarCollapsed && <span className="ml-2">N8N</span>}
            </Button>
          </Can>

          <Can role="user">
            <Button
              as="link"
              to="/restaurants/messages"
              icon={<MessagesSquare className="w-4 h-4" />}
              className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname.startsWith("/pricing/comparison") ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
            >
              {!sidebarCollapsed && <span className="ml-2">Mensajes</span>}
            </Button>
          </Can>

        </nav>
      </div>
    </div>
  );
}

function HomeSidebar({
  sidebarCollapsed,
  pathname,
}: {
  sidebarCollapsed: boolean;
  pathname: string;
}) {
  return (
    <Fragment>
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
          <Button
            as="link"
            to="/"
            className={`flex items-center gap-3 bg-transparent px-3 py-2 hover:bg-transparent rounded-lg text-sm ${pathname === "/" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
            icon={<Home className="w-4 h-4" />}
          >
            {!sidebarCollapsed && <span>Inicio</span>}
          </Button>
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
            <Button
              as="link"
              //@ts-ignore
              to={category.slug}
              key={category.id}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-transparent bg-transparent text-sm ${pathname === `/${category.slug}` ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-700 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
              title={category.title}
              icon={cloneElement(category.icon, { className: "w-4 h-4" })}
            >
              {!sidebarCollapsed && <span>{category.title}</span>}
            </Button>
          ))}
        </nav>
      </div>

      <div className={`p-5 ${sidebarCollapsed ? "items-center" : ""}`}>
        <div
          className={`flex items-center justify-between mb-6 ${sidebarCollapsed ? "justify-center" : ""}`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-medium text-sm text-gray-500 uppercase tracking-wider">
              Cuenta
            </h2>
          )}
        </div>

        <nav className="flex flex-col gap-1">
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Ajustes"
          >
            <Settings2 className="w-4 h-4" />
            {!sidebarCollapsed && <span>Ajustes</span>}
          </button>

          <button
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 ${sidebarCollapsed ? "justify-center" : ""}`}
            title="Ayuda"
          >
            <AlertCircle className="w-4 h-4" />
            {!sidebarCollapsed && <span>Ayuda</span>}
          </button>
        </nav>
      </div>
    </Fragment>
  );
}

function DynamicSidebar() {
  const [sidebarCollapsed] = useState(false);
  const pathname = useLocation().pathname;

  const isHome =
    pathname === "/" ||
    pathname === "/seo" ||
    pathname === "/agents" ||
    pathname === "/retail";

  return (
    <aside className="transition-all duration-300 ease-in-out">
      <div
        className={`bg-white h-full overflow-y-auto border-r border-gray-100 flex flex-col transition-all duration-300 ${sidebarCollapsed ? "w-16" : "w-64"
          }`}
      >
        {isHome && (
          <HomeSidebar
            sidebarCollapsed={sidebarCollapsed}
            pathname={pathname}
          />
        )}
        {pathname.startsWith("/collections") && (
          <CollectionsSidebar sidebarCollapsed={sidebarCollapsed} />
        )}
        {pathname.startsWith("/pricing") && (
          <PricingSidebar
            sidebarCollapsed={sidebarCollapsed}
            pathname={pathname}
          />
        )}
        {pathname.startsWith("/restaurants") && (
          <RestaurantSidebar
            sidebarCollapsed={sidebarCollapsed}
            pathname={pathname}
          />
        )}
      </div>
    </aside>
  );
}
