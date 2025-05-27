import { Home, Search, Shield, ShoppingBag, User } from "lucide-react";
import { useAuth } from "../../context/auth";
import { ICON_SIZE } from "../../const";
import { MenuSection, Sidebar } from "../ui/sidebar";

export function SidebarHome() {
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
    // {
    //   title: "Administración",
    //   items: [
    //     {
    //       label: "Panel Admin",
    //       path: "/admin",
    //       icon: <Shield className="mr-3" size={ICON_SIZE} />,
    //       roles: ["admin", "super_admin"],
    //     },
    //   ],
    // },
  ];

  return <Sidebar sections={sidebarSections} currentRole={data?.user?.role} />;
}
