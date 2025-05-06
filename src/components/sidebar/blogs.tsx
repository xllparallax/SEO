import { useLocation } from "@tanstack/react-router";
import { Clock, LayoutGrid, Plus } from "lucide-react";
import { SidebarLayout } from "../ui/siderbar-automatation";

export function SidebarBlogs() {
  const currentPath = useLocation().pathname;

  const getContextualActions = () => {
    if (currentPath.startsWith("/blogs")) {
      return [
        {
          label: "Generar blog",
          icon: (
            <Plus
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/blogs/generate",
        },
        {
          label: "Programar blogs",
          icon: (
            <Clock
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/blogs/schedule",
        },
      ];
    }

    return [];
  };

  return (
    <SidebarLayout
      backTo="/seo"
      sectionTitle="Colecciones"
      navItems={[
        {
          label: "Dashboard",
          path: "/blogs",
          icon: <LayoutGrid size={18} className="mr-3" />,
        },
      ]}
      contextualActions={getContextualActions()}
    />
  );
}
