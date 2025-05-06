import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Logo } from "./logo";
import { Button } from "./button";
import { useAuth } from "../../context/auth";
import {
  ChevronLeft,
  Home,
  Search,
  Shield,
  ShoppingBag,
  User,
} from "lucide-react";
import { ICON_SIZE } from "../../const";

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface MenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  roles?: string[];
}

interface SidebarMenuProps {
  sections: MenuSection[];
  currentRole?: string;
  contextualActions?: MenuItem[];
  showBack?: boolean;
  onBack?: () => void;
}

export const SidebarMenu = ({
  sections,
  currentRole,
  contextualActions = [],
  onBack,
  showBack,
}: SidebarMenuProps) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;

  return (
    <div className="flex flex-col p-4 gap-4">
      {sections.map((section, sectionIndex) => {
        let visibleItems: MenuItem[] = [];

        if (currentRole) {
          visibleItems = section.items.filter(
            (item) => !item.roles || item.roles.includes(currentRole)
          );
        }

        if (visibleItems.length === 0) return null;

        return (
          <div key={sectionIndex} className="flex flex-col">
            {showBack && (
              <Button
                variant="ghost"
                onClick={onBack}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group mb-4`}
                icon={<ChevronLeft size={ICON_SIZE} />}
              >
                <span>Volver</span>
              </Button>
            )}

            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
              {section.title}
            </h3>
            <div className="flex flex-col gap-1">
              {visibleItems.map((item, itemIndex) => (
                <Button
                  key={itemIndex}
                  as="link"
                  //@ts-ignore
                  to={item.path}
                  className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${
                    isActive(item.path) ? "bg-blue-50 text-blue-600" : ""
                  }`}
                  icon={item.icon}
                >
                  <span>{item.label}</span>
                </Button>
              ))}
            </div>
          </div>
        );
      })}

      {contextualActions.length > 0 && (
        <div className="mt-auto border-t border-gray-200 pt-3">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
            Acciones
          </h3>
          <div className="flex flex-col gap-1">
            {contextualActions.map((action, index) => (
              <Button
                as="link"
                key={index}
                //@ts-ignore
                to={action.path}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${
                  isActive(action.path) ? "bg-blue-50 text-blue-600" : ""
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
};

export function Sidebar() {
  const pathname = useLocation().pathname;

  function isPathInSection(automatation: string) {
    return pathname.startsWith(`/${automatation}`);
  }

  const isHome = pathname === "/";
  const isSeo = pathname === "/seo";
  const isAgents = pathname === "/agents";
  const isRetail = pathname === "/retail";

  const isSidebarHome =
    isHome || isSeo || isAgents || isRetail || isPathInSection("user");

  return (
    <aside className="h-screen w-60 bg-white border-r border-gray-200">
      <div className="p-2 border-b border-gray-200 h-[3.5rem]">
        <div className="flex items-center">
          <Link
            to="/"
            className="flex items-center gap-2 border-none hover:bg-transparent"
          >
            <Logo />
          </Link>
        </div>
      </div>
      {isSidebarHome && <SidebarHome />}
      {isPathInSection("admin") && <SidebarAdmin />}
    </aside>
  );
}

function SidebarAdmin() {
  const { data } = useAuth();
  const navigate = useNavigate();

  const sidebarSections: MenuSection[] = [
    {
      title: "Administración",
      items: [
        {
          label: "Organizaciones",
          path: "/admin/organizations",
          icon: <User className="mr-3" size={ICON_SIZE} />,
        },
        {
          label: "Usuarios",
          path: "/admin/users",
          icon: <Search className="mr-3" size={ICON_SIZE} />,
        },
      ],
    },
  ];

  return (
    <SidebarMenu
      showBack
      onBack={() => navigate({ to: "/" })}
      sections={sidebarSections}
      currentRole={data?.user?.role}
    />
  );
}

function SidebarHome() {
  const { data } = useAuth();

  const sidebarSections: MenuSection[] = [
    {
      title: "Principal",
      items: [
        {
          label: "Inicio",
          path: "/",
          icon: <Home className="mr-3" size={ICON_SIZE} />,
        },
      ],
    },
    {
      title: "Servicios",
      items: [
        {
          label: "SEO",
          path: "/seo",
          icon: <Search className="mr-3" size={ICON_SIZE} />,
        },
        {
          label: "Agentes",
          path: "/agents",
          icon: <User className="mr-3" size={ICON_SIZE} />,
        },
        {
          label: "Retail",
          path: "/retail",
          icon: <ShoppingBag className="mr-3" size={ICON_SIZE} />,
        },
      ],
    },
    {
      title: "Administración",
      items: [
        {
          label: "Panel Admin",
          path: "/admin",
          icon: <Shield className="mr-3" size={ICON_SIZE} />,
          roles: ["admin", "super_admin"],
        },
      ],
    },
  ];

  return (
    <SidebarMenu sections={sidebarSections} currentRole={data?.user?.role} />
  );
}
