import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated")({
  // beforeLoad: async ({ context }) => {
  //   const queryClient = context.queryClient;
  //   try {
  //     const user = await queryClient.fetchQuery(userQueryOptions);
  //     if (!user) {
  //       throw new Error("Not credentials");
  //     }
  //   } catch (error) {
  //     console.log({ error });
  //     throw redirect({ to: "/login" });
  //   }
  // },
  component: () => (
    <div className="flex">
      <Sidebar />
      <main className="flex flex-col flex-1">
        <Navbar />
        <section className="h-[calc(100vh-3.5rem)] overflow-y-auto">
          <Outlet />
        </section>
      </main>
    </div>
  ),
});

function Navbar() {
  return (
    <header className="w-full bg-white h-[3.5rem] p-4 flex justify-between items-center">
      <div className="flex items-center">
        <button className="bg-white p-2 rounded-full hover:shadow-md transition-all mr-2 relative">
          <Bell size={20} className="text-gray-600" />
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <NewUnifiedMenu />
      </div>
    </header>
  );
}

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
              className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${
                active ? "bg-blue-50 text-blue-600" : ""
              }`}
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

  return (
    <nav className="p-4">
      <div className="mb-6">
        <p className="text-xs font-medium text-gray-500 uppercase mb-4 tracking-wider">
          PRINCIPAL
        </p>
        <Link
          to="/"
          className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${
            pathname === "/" ? "bg-blue-50 text-blue-600" : ""
          }`}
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
            className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 text-sm transition-all group ${
              pathname === "/seo" ? "bg-blue-50 text-blue-600" : ""
            }`}
          >
            <Search
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
            <span className="font-medium">SEO</span>
          </Link>
          <Link
            to="/agents"
            className={`bg-transparent  flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${
              pathname === "/agents" ? "bg-blue-50 text-blue-600" : ""
            }`}
          >
            <Users
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
            <span className="font-medium">Agentes</span>
          </Link>
          <Link
            to="/retail"
            className={`bg-transparent  flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${
              pathname === "/retail" ? "bg-blue-50 text-blue-600" : ""
            }`}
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
            className={`bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all group text-sm ${
              pathname === "/admin" ? "bg-blue-50 text-blue-600" : ""
            }`}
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
  const navigate = useNavigate();
  const { data } = authClient.useSession();
  const agentId = data?.user?.agentId;

  const isHome = pathname === "/";
  const isSeo = pathname === "/seo";
  const isAgents = pathname === "/agents";
  const isRetail = pathname === "/retail";
  const isSidebarHome = isHome || isSeo || isAgents || isRetail;

  return (
    <aside className="h-screen w-48 bg-white">
      <div className="p-2 h-[3.5rem]">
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

      {pathname.startsWith("/collections") && (
        <SidebarSection
          backTo="/seo"
          title="Colecciones"
          links={[
            {
              to: "/collections",
              label: "Dashboard",
              icon: (
                <LayoutGrid
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/collections",
            },
            {
              to: "/collections/events",
              label: "Eventos",
              icon: (
                <Calendar
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/collections/events",
            },
            {
              to: "/collections/banners",
              label: "Banners",
              icon: (
                <Image
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/collections/banners",
            },
          ]}
        />
      )}

      {pathname.startsWith("/user") && (
        <SidebarSection
          backTo="/"
          title="Principal"
          links={[
            {
              to: "/user/profile",
              label: "Perfil",
              icon: (
                <Users2
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/user/profile",
            },
            {
              to: "/user/dashboard",
              label: "Dashboard",
              icon: (
                <LayoutGrid
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/user/dashboard",
            },
          ]}
        />
      )}

      {pathname.startsWith("/admin") && (
        <SidebarSection
          backTo="/"
          title="Administración"
          links={[
            {
              to: "/admin",
              label: "Dashboard",
              icon: (
                <LayoutGrid
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/admin",
            },
            {
              to: "/admin/organizations",
              label: "Organizaciones",
              icon: (
                <BarChart
                  size={18}
                  className="group-hover:scale-110 transition-transform"
                />
              ),
              active: pathname === "/admin/organizations",
            },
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
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-100">
            <Button
              as="link"
              to="/agents"
              className="flex items-center bg-transparent text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm"
              icon={<ChevronLeft className="w-4 h-4" />}
            >
              <span className="ml-1">Volver</span>
            </Button>
          </div>

          <div className="p-4 border-gray-100">
            <div className="flex items-center mb-4">
              <h2 className="font-semibold text-gray-800 text-lg">
                Restaurantes
              </h2>
            </div>

            <nav className="flex flex-col gap-2">
              <Can role="user">
                <Button
                  as="link"
                  // to="/restaurants/restaurants-dashboard"
                  icon={<LayoutGrid className="w-4 h-4" />}
                  className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${
                    pathname === "/restaurants/restaurants-dashboard"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : ""
                  }`}
                >
                  <span className="ml-2">Dashboard</span>
                </Button>
              </Can>

              <Can role="super_admin">
                <Button
                  as="link"
                  to="/restaurants/dashboard"
                  icon={<LayoutGrid className="w-4 h-4" />}
                  className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${
                    pathname === "/restaurants/dashboard"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : ""
                  }`}
                >
                  <span className="ml-2">Dashboard</span>
                </Button>
              </Can>

              <Can role="user">
                <Button
                  as="link"
                  to="/restaurants/menu"
                  icon={<Menu className="w-4 h-4" />}
                  className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${
                    pathname === "/restaurants/menu"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : ""
                  }`}
                >
                  <span className="ml-2">Menú</span>
                </Button>
              </Can>

              <Can role="super_admin">
                <Button
                  as="link"
                  to="/restaurants/restaurants"
                  icon={<Store className="w-4 h-4" />}
                  className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${
                    pathname === "/restaurants/restaurants"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : ""
                  }`}
                >
                  <span className="ml-2">Restaurantes</span>
                </Button>
              </Can>

              <Can role="user">
                <Button
                  onClick={() => {
                    navigate({
                      to: `/restaurants/agents/${agentId}/config`,
                    });
                  }}
                  icon={<RiRobot3Line className="w-4 h-4" />}
                  className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${
                    pathname.includes("/agents")
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : ""
                  }`}
                >
                  <span className="ml-2">Agente</span>
                </Button>
              </Can>

              <Can role="super_admin">
                <Button
                  as="link"
                  to="/restaurants"
                  icon={<RiRobot3Line className="w-4 h-4" />}
                  className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${
                    pathname === "/restaurants"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : ""
                  }`}
                >
                  <span className="ml-2">Agentes</span>
                </Button>
              </Can>

              <Can role="super_admin">
                <Button
                  as="link"
                  // to="/restaurants/n8n"
                  icon={<Workflow className="w-4 h-4" />}
                  className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${
                    pathname === "/restaurants/n8n"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : ""
                  }`}
                >
                  <span className="ml-2">N8N</span>
                </Button>
              </Can>

              <Can role="user">
                <Button
                  as="link"
                  to="/restaurants/messages"
                  icon={<MessagesSquare className="w-4 h-4" />}
                  className={`flex items-center text-gray-700 px-3 py-2 hover:bg-gray-50 rounded-lg text-sm bg-transparent ${
                    pathname === "/restaurants/messages"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : ""
                  }`}
                >
                  <span className="ml-2">Mensajes</span>
                </Button>
              </Can>
            </nav>
          </div>
        </div>
      )}
    </aside>
  );
}
