/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Navbar } from "../components/navbar";
import { Button } from "../components/ui/button";
import { redirect } from "@tanstack/react-router";
import {
  Bot,
  Tag,
  Home,
  Plus,
  Search,
  Settings,
  Settings2,
  FileText,
  BarChart,
  LayoutGrid,
  AlertCircle,
  ChevronLeft,
} from "lucide-react";
import { useSidebarStore } from "../components/navbar/store";
import { userQueryOptions } from "../lib/api";
import { cloneElement, Fragment } from "react";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout")({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;
    try {
      await queryClient.fetchQuery(userQueryOptions);
    } catch (error) {
      console.log({ error });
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
  pathname,
}: {
  sidebarCollapsed: boolean;
  pathname: string;
}) {
  return (
    <div className="flex flex-col h-full">
      <div
        className={`p-2 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
      >
        <Button
          as="link"
          to="/"
          className={`flex items-center bg-transparent text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg ${sidebarCollapsed ? "justify-center" : ""}`}
          icon={<ChevronLeft size={16} />}
        >
          {!sidebarCollapsed && <span className="ml-1 text-xs">Volver</span>}
        </Button>
      </div>

      <div
        className={`p-4 border-b border-gray-100 ${sidebarCollapsed ? "items-center" : ""}`}
      >
        <div
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-700 text-sm">Colecciones</h2>
          )}
        </div>

        <nav className="flex flex-col gap-2">
          <Button
            as="link"
            to="/collections"
            icon={<LayoutGrid size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/collections" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && <span className="ml-2">Dashboard</span>}
          </Button>

          <Button
            // as="link"
            // to="/#"
            icon={<BarChart size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/analitics" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && <span className="ml-2">Analíticas</span>}
          </Button>

          <Button
            // as="link"
            // to="/#"
            icon={<Settings size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/settings" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && <span className="ml-2">Configuración</span>}
          </Button>
        </nav>
      </div>

      <div className={`p-4 flex-1 ${sidebarCollapsed ? "items-center" : ""}`}>
        <div
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-700 text-sm">Acciones</h2>
          )}
        </div>

        <nav className="flex flex-col gap-2">
          <Button
            // as="link"
            // to="/#"
            icon={<Plus size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/collections/generate" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && (
              <span className="ml-2">Generar colección</span>
            )}
          </Button>

          <Button
            // as="link"
            // to="/#"
            icon={<FileText size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/collections/import" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && <span className="ml-2">Importar datos</span>}
          </Button>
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
        className={`p-2 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
      >
        <Button
          as="link"
          to="/retail"
          className={`flex items-center bg-transparent text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg ${sidebarCollapsed ? "justify-center" : ""}`}
          icon={<ChevronLeft size={16} />}
        >
          {!sidebarCollapsed && <span className="ml-1 text-xs">Volver</span>}
        </Button>
      </div>

      <div
        className={`p-4 border-gray-100 ${sidebarCollapsed ? "items-center" : ""}`}
      >
        <div
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-700 text-sm">Pricing</h2>
          )}
        </div>

        <nav className="flex flex-col gap-2">
          <Button
            as="link"
            to="/pricing"
            icon={<LayoutGrid size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center gap-0" : "gap-2"} ${pathname === "/pricing" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && <span>Dashboard</span>}
          </Button>

          <Button
            as="link"
            to="/pricing/comparison"
            icon={<BarChart size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center gap-0" : "gap-2"} ${pathname.startsWith("/pricing/comparison") ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
          >
            {!sidebarCollapsed && <span>Comparación</span>}
          </Button>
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
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-700 text-sm">Principal</h2>
          )}
        </div>

        <nav className="flex flex-col gap-1">
          <Button
            as="link"
            to="/"
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center gap-0" : "gap-2"} ${pathname === "/" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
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
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-700 text-sm">Servicio</h2>
          )}
        </div>

        <nav className="flex flex-col gap-1">
          {categories.map((category) => (
            <Button
              as="link"
              //@ts-ignore
              to={category.slug}
              key={category.id}
              className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center gap-0" : "gap-2"} ${pathname === `/${category.slug}` ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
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
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-700 text-sm">Cuenta</h2>
          )}
        </div>

        <nav className="flex flex-col gap-1">
          <Button
            as="link"
            // to="/help"
            icon={<Settings2 size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center gap-0" : "gap-2"} ${pathname.startsWith("/settings") ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
          >
            {!sidebarCollapsed && <span>Ajuste</span>}
          </Button>

          <Button
            as="link"
            // to="/help"
            icon={<AlertCircle size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center gap-0" : "gap-2"} ${pathname.startsWith("/help") ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""}`}
          >
            {!sidebarCollapsed && <span>Ayuda</span>}
          </Button>
        </nav>
      </div>
    </Fragment>
  );
}

function BlogsSidebar({
  sidebarCollapsed,
  pathname,
}: {
  sidebarCollapsed: boolean;
  pathname: string;
}) {
  return (
    <Fragment>
      <div className="flex flex-col h-full">
        <div
          className={`p-2 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
        >
          <Button
            as="link"
            to="/"
            className={`flex items-center bg-transparent text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg ${sidebarCollapsed ? "justify-center" : ""}`}
            icon={<ChevronLeft size={16} />}
          >
            {!sidebarCollapsed && <span className="ml-1 text-xs">Volver</span>}
          </Button>
        </div>

        <div
          className={`p-4 border-b border-gray-100 ${sidebarCollapsed ? "items-center" : ""}`}
        >
          <div
            className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
          >
            {!sidebarCollapsed && (
              <h2 className="font-semibold text-gray-700 text-sm">Blogs</h2>
            )}
          </div>

          <nav className="flex flex-col gap-2">
            <Button
              as="link"
              to="/blogs"
              icon={<LayoutGrid size={15} />}
              className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/blogs" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
            >
              {!sidebarCollapsed && <span className="ml-2">Dashboard</span>}
            </Button>

            {/* <Button
              // as="link"
              // to="/#"
              icon={<BarChart size={15} />}
              className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/analitics" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
            >
              {!sidebarCollapsed && <span className="ml-2">Analíticas</span>}
            </Button> */}

            {/* <Button
              // as="link"
              // to="/#"
              icon={<Settings size={15} />}
              className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/settings" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
            >
              {!sidebarCollapsed && <span className="ml-2">Configuración</span>}
            </Button> */}
          </nav>
        </div>

        <div className={`p-4 flex-1 ${sidebarCollapsed ? "items-center" : ""}`}>
          <div
            className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
          >
            {!sidebarCollapsed && (
              <h2 className="font-semibold text-gray-700 text-sm">Acciones</h2>
            )}
          </div>

          <nav className="flex flex-col gap-2">
            <Button
              as="link"
              to="/blogs/generate"
              icon={<Plus size={15} />}
              className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/blogs/generate" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
            >
              {!sidebarCollapsed && <span className="ml-2">Generar blogs</span>}
            </Button>
            {/* 
            <Button
              // as="link"
              // to="/#"
              icon={<FileText size={15} />}
              className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center" : ""} ${pathname === "/collections/import" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
            >
              {!sidebarCollapsed && (
                <span className="ml-2">Importar datos</span>
              )}
            </Button> */}
          </nav>
        </div>
      </div>
    </Fragment>
  );
}

function UserSidebar({
  sidebarCollapsed,
  pathname,
}: {
  sidebarCollapsed: boolean;
  pathname: string;
}) {
  return (
    <div className="flex flex-col h-full">
      <div
        className={`p-2 border-b border-gray-100 ${sidebarCollapsed ? "flex justify-center" : ""}`}
      >
        <Button
          as="link"
          to="/"
          className={`flex items-center bg-transparent text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg ${sidebarCollapsed ? "justify-center" : ""}`}
          icon={<ChevronLeft size={16} />}
        >
          {!sidebarCollapsed && <span className="ml-1 text-xs">Volver</span>}
        </Button>
      </div>

      <div
        className={`p-4 border-gray-100 ${sidebarCollapsed ? "items-center" : ""}`}
      >
        <div
          className={`flex items-center ${sidebarCollapsed ? "justify-center" : ""} mb-4`}
        >
          {!sidebarCollapsed && (
            <h2 className="font-semibold text-gray-700 text-sm">Usuario</h2>
          )}
        </div>

        <nav className="flex flex-col gap-2">
          <Button
            as="link"
            to="/user/profile"
            icon={<Settings2 size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center gap-0" : "gap-2"} ${pathname === "/user/profile" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && <span>Perfil</span>}
          </Button>

          {/* <Button
            as="link"
            to="/user/settings"
            icon={<Settings size={15} />}
            className={`flex items-center text-gray-500 px-3 py-2 hover:bg-gray-50 rounded-lg text-xs bg-transparent ${sidebarCollapsed ? "justify-center gap-0" : "gap-2"} ${pathname === "/user/settings" ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-500 hover:bg-gray-50"} ${sidebarCollapsed ? "justify-center" : ""} `}
          >
            {!sidebarCollapsed && <span>Configuración</span>}
          </Button> */}
        </nav>
      </div>
    </div>
  );
}

function DynamicSidebar() {
  const pathname = useLocation().pathname;
  const isOpen = useSidebarStore((state) => state.isOpen);

  const isHome =
    pathname === "/" ||
    pathname === "/seo" ||
    pathname === "/agents" ||
    pathname === "/retail";

  return (
    <aside className="transition-all duration-300 ease-in-out">
      <div
        className={`bg-white h-full overflow-y-auto flex flex-col transition-all duration-300 ${
          isOpen ? "w-16" : "w-52"
        }`}
      >
        {isHome && (
          <HomeSidebar sidebarCollapsed={isOpen} pathname={pathname} />
        )}
        {pathname.startsWith("/collections") && (
          <CollectionsSidebar sidebarCollapsed={isOpen} pathname={pathname} />
        )}
        {pathname.startsWith("/pricing") && (
          <PricingSidebar sidebarCollapsed={isOpen} pathname={pathname} />
        )}
        {pathname.startsWith("/blogs") && (
          <BlogsSidebar sidebarCollapsed={isOpen} pathname={pathname} />
        )}
        {pathname.startsWith("/user") && (
          <UserSidebar sidebarCollapsed={isOpen} pathname={pathname} />
        )}
      </div>
    </aside>
  );
}
