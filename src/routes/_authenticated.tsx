/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  createFileRoute,
  Outlet,
  redirect,
  useLocation,
} from "@tanstack/react-router";
import {
  BarChart,
  Bell,
  Calendar,
  ChevronLeft,
  ChevronsLeftRight,
  Clock,
  Contact,
  Home,
  Joystick,
  LayoutGrid,
  Megaphone,
  Menu,
  MessagesSquare,
  Search,
  Users,
  ShoppingBag,
  Shield,
  Plus,
  FileCheck2,
  Lock,
  UserRoundXIcon,
} from "lucide-react";
import { Can } from "../components/can";
import { Link } from "../components/ui/link";
import { Logo } from "../components/logo";
import { Button } from "../components/ui/button";
import { ReactNode } from "react";
import { RiRobot3Line, RiWhatsappLine } from "react-icons/ri";
import { useAuth } from "../auth";
import { NewUnifiedMenu } from "../components/user";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context, location }) => {
    const isAdminLocation = location.pathname.startsWith("/admin");

    if (context.auth.status === "PENDING") {
      const data = await context.auth.ensureData();

      if (!data) {
        throw redirect({
          to: "/login",
        });
      }

      const userRole = data?.user?.role;
      const isAdmin = userRole === "admin" || userRole === "super_admin";

      if (isAdminLocation && !isAdmin) {
        throw redirect({
          to: "/",
        });
      }
    }
  },
  component: () => (
    <div className="flex overflow-hidden h-screen">
      <Sidebar />
      <main className="flex flex-col flex-1">
        <Navbar />
        <section className="h-[calc(100vh-3.5rem)] overflow-y-auto overflow-x-hidden">
          <Outlet />
        </section>
      </main>
    </div>
  ),
});

type SidebarLink = {
  label: string;
  to: string;
  icon: ReactNode;
  active: boolean;
};

type Props = {
  backTo: string;
  backLabel?: string;
  title?: string;
  links: SidebarLink[];
};

function Navbar() {
  return (
    <header className="w-full bg-white h-[3.5rem] border-b-2 border-gray-200 p-4 flex justify-between items-center">
      <div className="flex items-center">
        <button className="bg-white p-2 rounded-full hover:shadow-md transition-all mr-2 relative">
          <Bell size={16} className="text-gray-600" />
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <NewUnifiedMenu />
      </div>
    </header>
  );
}

export function SidebarSection({
  backTo,
  backLabel = "Volver",
  title,
  links,
}: Props) {
  return (
    <div className="flex flex-col">
      <div className="p-2 border-b border-gray-100">
        <Button
          as="link"
          to={backTo as any}
          className="w-full font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group"
          icon={<ChevronLeft size={16} />}
        >
          <span className="ml-1">{backLabel}</span>
        </Button>
      </div>
      <div className="p-4 border-gray-100">
        {title && (
          <div className="flex items-center mb-4">
            <h2 className="font-semibold text-gray-600 text-sm">{title}</h2>
          </div>
        )}
        <nav className="flex flex-col gap-2">
          {links.map(({ to, icon, label, active }) => (
            <Button
              key={to}
              as="link"
              to={to as any}
              icon={icon}
              className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${active ? "bg-blue-50 text-blue-600" : ""}`}
            >
              <span>{label}</span>
            </Button>
          ))}
        </nav>
      </div>
    </div>
  );
}

function SidebarHome() {
  const pathname = useLocation().pathname;

  const services = [
    {
      id: "seo",
      path: "/seo",
      icon: Search,
      label: "SEO",
      disabled: true,
    },
    {
      id: "agents",
      path: "/agents",
      icon: Users,
      label: "Agentes",
      disabled: false,
    },
    {
      id: "retail",
      path: "/retail",
      icon: ShoppingBag,
      label: "Retail",
      disabled: true,
    },
  ];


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
          {services.map((service) => {
            const IconComponent = service.icon;

            if (service.disabled) {
              return (
                <div
                  key={service.id}
                  className="flex items-center text-gray-400 py-2.5 px-2 rounded-lg cursor-not-allowed opacity-60 text-sm relative group"
                  title="Servicio no disponible"
                >
                  <IconComponent
                    size={18}
                    className="mr-3"
                  />
                  <span className="font-medium">{service.label}</span>
                  <Lock size={12} className="ml-auto opacity-50" />

                  {/* Tooltip */}
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                    <UserRoundXIcon size={12} className="mr-1" />
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={service.id}
                to={service.path}
                className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${pathname === service.path ? "bg-blue-50 text-blue-600" : ""}`}
              >
                <IconComponent
                  size={18}
                  className="mr-3 group-hover:scale-110 transition-transform"
                />
                <span className="font-medium">{service.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <Can role="super_admin">
        <div className="mb-6">
          <p className="text-xs font-medium text-gray-500 uppercase mb-4 tracking-wider">
            ADMINISTRACIÓN
          </p>
          <Link
            to="/admin/users"
            className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${pathname === "/admin" || pathname.startsWith("/admin") ? "bg-blue-50 text-blue-600" : ""}`}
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
  const isSidebarHome = isHome || isSeo || isAgents || isRetail;

  return (
    <aside className="h-screen w-60 bg-white border-r border-gray-200">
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
        <SidebarSection
          backTo="/retail"
          title="Pricing"
          links={[
            {
              to: "/pricing/dashboard",
              label: "Dashboard",
              icon: (
                <LayoutGrid
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/pricing/dashboard",
            },
            {
              to: "/pricing",
              label: "Inicio",
              icon: (
                <ShoppingBag
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/pricing",
            },
            {
              to: "/pricing/comparison",
              label: "Comparación",
              icon: (
                <ChevronsLeftRight
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/pricing/comparison",
            },
          ]}
        />
      )}

      {pathname.startsWith("/collections") && <ContextualCollectionsSidebar />}

      {pathname.startsWith("/recipes") && <ContextualRecipesSidebar />}

      {pathname.startsWith("/admin") && (
        <SidebarSection
          backTo="/"
          title="Administración"
          links={[
            // {
            //   to: "/admin",
            //   label: "Dashboard",
            //   icon: (
            //     <LayoutGrid
            //       size={18}
            //       className="group-hover:scale-110 transition-transform"
            //     />
            //   ),
            //   active: pathname === "/admin",
            // },
            // {
            //   to: "/admin/organizations",
            //   label: "Organizaciones",
            //   icon: (
            //     <BarChart
            //       size={18}
            //       className="group-hover:scale-110 transition-transform"
            //     />
            //   ),
            //   active: pathname === "/admin/organizations",
            // },
            {
              to: "/admin/users",
              label: "Usuarios",
              icon: (
                <BarChart
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/admin/users",
            },
          ]}
        />
      )}

      {pathname.startsWith("/super_admin") && (
        <SidebarSection
          backTo="/"
          title="Suoer Administración"
          links={[
            {
              to: "/super_admin/dashboard",
              label: "Dashboard",
              icon: (
                <LayoutGrid
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/super_admin/dashboard",
            },
            {
              to: "/super_admin/organizations",
              label: "Organizaciones",
              icon: (
                <BarChart
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/super_admin/organizations",
            },
            {
              to: "/super_admin/automatizations",
              label: "Automatizaciones",
              icon: (
                <Joystick
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/super_admin/automatizations",
            },
          ]}
        />
      )}

      {pathname.startsWith("/restaurants") && (
        <SideBarRestaurants />
        // <div className="flex flex-col">
        //   <div className="p-4 border-b border-gray-100">
        //     <Button
        //       as="link"
        //       to="/agents"
        //       className="flex items-center bg-transparent text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm"
        //       icon={<ChevronLeft className="w-4 h-4" />}
        //     >
        //       <span className="ml-1">Volver</span>
        //     </Button>
        //   </div>

        //   <div className="p-4 border-gray-100">
        //     <div className="flex items-center mb-4">
        //       <h2 className="font-semibold text-gray-800 text-lg">
        //         Restaurantes
        //       </h2>
        //     </div>

        //     <nav className="flex flex-col gap-2">
        //       <Can role="user">
        //         <Button
        //           as="link"
        //           icon={<LayoutGrid className="w-4 h-4" />}
        //           className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${pathname === "/restaurants/restaurants-dashboard" ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
        //         >
        //           <span className="ml-2">Dashboard</span>
        //         </Button>
        //       </Can>

        //       <Can role="super_admin">
        //         <Button
        //           as="link"
        //           to="/restaurants/dashboard"
        //           icon={<LayoutGrid className="w-4 h-4" />}
        //           className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${pathname === "/restaurants/dashboard" ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
        //         >
        //           <span className="ml-2">Dashboard</span>
        //         </Button>
        //       </Can>

        //       <Can role="user">
        //         <Button
        //           as="link"
        //           to="/restaurants/menu"
        //           icon={<Menu className="w-4 h-4" />}
        //           className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${pathname === "/restaurants/menu" ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
        //         >
        //           <span className="ml-2">Menú</span>
        //         </Button>
        //       </Can>

        //       <Can role="super_admin">
        //         <Button
        //           as="link"
        //           to="/restaurants/restaurants"
        //           icon={<Store className="w-4 h-4" />}
        //           className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${pathname === "/restaurants/restaurants" ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
        //         >
        //           <span className="ml-2">Restaurantes</span>
        //         </Button>
        //       </Can>

        //       <Can role="user">
        //         <Button
        //           onClick={() => {
        //             navigate({
        //               to: `/restaurants/agents/${agentId}/config`,
        //             });
        //           }}
        //           icon={<RiRobot3Line className="w-4 h-4" />}
        //           className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${pathname.includes("/agents") ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
        //         >
        //           <span className="ml-2">Agente</span>
        //         </Button>
        //       </Can>

        //       <Can role="super_admin">
        //         <Button
        //           as="link"
        //           to="/restaurants"
        //           icon={<RiRobot3Line className="w-4 h-4" />}
        //           className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${pathname === "/restaurants" ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
        //         >
        //           <span className="ml-2">Agentes</span>
        //         </Button>
        //       </Can>

        //       {/* <Can role="super_admin">
        //         <Button
        //           as="link"
        //           to="/restaurants/n8n"
        //           icon={<Workflow className="w-4 h-4" />}
        //           className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${pathname === "/restaurants/n8n" ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
        //         >
        //           <span className="ml-2">N8N</span>
        //         </Button>
        //       </Can> */}

        //       {/* <Can role="user"> */}
        //       <Button
        //         as="link"
        //         to="/restaurants/messages"
        //         icon={<MessagesSquare className="w-4 h-4" />}
        //         className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${pathname === "/restaurants/messages" ? "bg-indigo-50 text-indigo-600 font-medium" : ""}`}
        //       >
        //         <span className="ml-2">Mensajes</span>
        //       </Button>
        //       {/* </Can> */}
        //     </nav>
        //   </div>
        // </div>
      )}
    </aside>
  );
}

function ContextualRecipesSidebar() {
  const currentPath = useLocation().pathname;

  const getContextualActions = () => {
    if (
      currentPath === "/collections" ||
      currentPath === "/collections/generate" ||
      currentPath === "/collections/schedule"
    ) {
      return [
        {
          label: "Generar colección",
          icon: (
            <Plus
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/collections/generate",
        },
        {
          label: "Programar colección",
          icon: (
            <Clock
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/collections/schedule",
        },
      ];
    }

    if (currentPath.includes("/collections/events")) {
      return [
        {
          label: "Crear nuevo evento",
          icon: (
            <Plus
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/collections/events/create",
        },
      ];
    }

    if (currentPath.includes("/collections/sponsorship")) {
      return [
        {
          label: "Patrocinar banner",
          icon: (
            <Clock
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/collections/sponsorship/banners",
        },
      ];
    }

    return [];
  };

  // Obtener las acciones para la ruta actual
  const contextualActions = getContextualActions();

  return (
    <div>
      <div className="p-2 border-b border-gray-100">
        <Button
          as="link"
          to="/seo"
          className="w-full font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group"
          icon={<ChevronLeft size={16} />}
        >
          <span className="ml-1">Volver</span>
        </Button>
      </div>

      <div className="flex items-center px-4 py-2">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Colecciones
        </h2>
      </div>

      <nav className="p-4 flex flex-col gap-2 border-gray-100">
        <Button
          as="link"
          to="/collections"
          className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/collections" ? "bg-blue-50 text-blue-600" : ""
            }`}
          icon={
            <LayoutGrid
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          }
        >
          <span>Dashboard</span>
        </Button>

        <Button
          as="link"
          to="/collections/events"
          className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/collections/events"
            ? "bg-blue-50 text-blue-600"
            : ""
            }`}
          icon={
            <Calendar
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          }
        >
          <span>Eventos</span>
        </Button>

        <Button
          as="link"
          to="/collections/sponsorship"
          className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/collections/sponsorship"
            ? "bg-blue-50 text-blue-600"
            : ""
            }`}
          icon={
            <Megaphone
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          }
        >
          <span>Patrocinios</span>
        </Button>
      </nav>

      {contextualActions.length > 0 && (
        <div className="mt-auto border-t border-gray-200 pt-2 pb-4">
          <div className="px-4 py-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Acciones para{" "}
              {currentPath.startsWith("/collections/events")
                ? "Eventos"
                : currentPath.startsWith("/collections/banners")
                  ? "Banners"
                  : "Dashboard"}
            </h3>
          </div>

          <div className="flex flex-col gap-2 px-3">
            {contextualActions.map((action, index) => (
              <Button
                as="link"
                key={index}
                //@ts-ignore
                to={action.path}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === action.path ? "bg-blue-50 text-blue-600" : ""
                  }`}
                icon={action.icon}
              >
                <span>{action.label}</span>
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ContextualCollectionsSidebar() {
  const currentPath = useLocation().pathname;

  const getContextualActions = () => {
    if (
      currentPath === "/collections" ||
      currentPath === "/collections/generate" ||
      currentPath === "/collections/schedule"
    ) {
      return [
        {
          label: "Generar colección",
          icon: (
            <Plus
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/collections/generate",
        },
        {
          label: "Programar colección",
          icon: (
            <Clock
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/collections/schedule",
        },
      ];
    }

    if (currentPath.includes("/collections/events")) {
      return [
        {
          label: "Crear nuevo evento",
          icon: (
            <Plus
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/collections/events/create",
        },
      ];
    }

    if (currentPath.includes("/collections/sponsorship")) {
      return [
        {
          label: "Patrocinar banner",
          icon: (
            <Clock
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/collections/sponsorship/banners",
        },
      ];
    }

    return [];
  };

  // Obtener las acciones para la ruta actual
  const contextualActions = getContextualActions();

  return (
    <div>
      <div className="p-2 border-b border-gray-100">
        <Button
          as="link"
          to="/seo"
          className="w-full font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group"
          icon={<ChevronLeft size={16} />}
        >
          <span className="ml-1">Volver</span>
        </Button>
      </div>

      <div className="flex items-center px-4 py-2">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Colecciones
        </h2>
      </div>

      <nav className="p-4 flex flex-col gap-2 border-gray-100">
        <Button
          as="link"
          to="/collections"
          className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/collections" ? "bg-blue-50 text-blue-600" : ""
            }`}
          icon={
            <LayoutGrid
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          }
        >
          <span>Dashboard</span>
        </Button>

        <Button
          as="link"
          to="/collections/events"
          className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/collections/events"
            ? "bg-blue-50 text-blue-600"
            : ""
            }`}
          icon={
            <Calendar
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          }
        >
          <span>Eventos</span>
        </Button>

        <Button
          as="link"
          to="/collections/sponsorship"
          className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/collections/sponsorship"
            ? "bg-blue-50 text-blue-600"
            : ""
            }`}
          icon={
            <Megaphone
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          }
        >
          <span>Patrocinios</span>
        </Button>
      </nav>

      {contextualActions.length > 0 && (
        <div className="mt-auto border-t border-gray-200 pt-2 pb-4">
          <div className="px-4 py-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Acciones para{" "}
              {currentPath.startsWith("/collections/events")
                ? "Eventos"
                : currentPath.startsWith("/collections/banners")
                  ? "Banners"
                  : "Dashboard"}
            </h3>
          </div>

          <div className="flex flex-col gap-2 px-3">
            {contextualActions.map((action, index) => (
              <Button
                as="link"
                key={index}
                //@ts-ignore
                to={action.path}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === action.path ? "bg-blue-50 text-blue-600" : ""
                  }`}
                icon={action.icon}
              >
                <span>{action.label}</span>
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SideBarRestaurants() {
  const currentPath = useLocation().pathname;
  const { data } = useAuth();

  // const agentId = "ee3c08f8-50e3-4c9d-bac7-64014ac65bda";
  const organizationId = data?.session?.activeOrganizationId || undefined
  const agentId = data?.session?.activeAgentId || undefined

  return (
    <div className="flex flex-col">
      <div className="p-2 border-b border-gray-100">
        <Button
          as="link"
          to="/agents"
          className="w-full font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group"
          icon={<ChevronLeft size={16} />}
        >
          <span className="ml-1">Volver</span>
        </Button>
      </div>

      <div className="p-4 border-gray-100">
        <div className="flex items-center mb-4">
          <h2 className="font-semibold text-gray-700 text-sm">Restaurantes</h2>
        </div>
        <nav className="flex flex-col gap-2">
          <Can role="super_admin">
            <Button
              as="link"
              to="/restaurants"
              icon={<RiRobot3Line className="w-4 h-4" />}
              className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/restaurants" ||
                currentPath.startsWith("/restaurants/agents")
                ? "bg-blue-50 text-blue-600"
                : ""
                }`}
            >
              <span>Agentes</span>
            </Button>
          </Can>
          {data?.user?.role !== "super_admin" && (
            <>
              <Button
                as="link"
                //@ts-ignore
                to={`/restaurants/dashboard/${organizationId}/restaurant`}
                icon={<LayoutGrid className="w-4 h-4" />}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/restaurants/dashboard" ||
                  currentPath.startsWith("/restaurants/dashboard")
                  ? "bg-blue-50 text-blue-600"
                  : ""
                  }`}
              >
                <span>Dashboard</span>
              </Button>

              <Button
                as="link"
                to="/restaurants/menu"
                icon={<Menu className="w-4 h-4" />}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/restaurants/menu"
                  ? "bg-blue-50 text-blue-600"
                  : ""
                  }`}
              >
                <span>Menú</span>
              </Button>

              <Button
                as="link"
                //@ts-ignore
                to={`/restaurants/agents/${agentId}/config`}
                icon={<RiRobot3Line className="w-4 h-4" />}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/restaurants" ||
                  currentPath.startsWith("/restaurants/agents")
                  ? "bg-blue-50 text-blue-600"
                  : ""
                  }`}
              >
                <span>Agente</span>
              </Button>

              <Button
                as="link"
                to="/restaurants/messages"
                icon={<MessagesSquare className="w-4 h-4" />}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/restaurants/messages"
                  ? "bg-blue-50 text-blue-600"
                  : ""
                  }`}
              >
                <span>Mensajes</span>
              </Button>

              <Button
                as="link"
                to="/restaurants/contacts"
                icon={<Contact className="w-4 h-4" />}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/restaurants/contacts"
                  ? "bg-blue-50 text-blue-600"
                  : ""
                  }`}
              >
                <span>Contactos</span>
              </Button>

              {/* CAPACITACION  */}
              {/* 
              <Button
                as="link"
                to="/restaurants/training"
                icon={<FileCheck2 className="w-4 h-4" />}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/restaurants/training"
                  ? "bg-blue-50 text-blue-600"
                  : ""
                  }`}
              >
                <span>Capacitación</span>
              </Button>

              <Button
                as="link"
                to="/restaurants/whatsapp"
                icon={<RiWhatsappLine className="w-4 h-4" />}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${currentPath === "/restaurants/whatsapp"
                  ? "bg-blue-50 text-blue-600"
                  : ""
                  }`}
              >
                <span>WhatNebula</span>
              </Button>
                */}
            </>
          )}
        </nav>
      </div>
    </div>
  );
}
