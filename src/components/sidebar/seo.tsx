import { useLocation } from "@tanstack/react-router";
import { Clock, LayoutGrid } from "lucide-react";
import { SidebarLayout } from "../ui/siderbar-automatation";

export function SidebarSEO() {
  const currentPath = useLocation().pathname;

  const getContextualActions = () => {
    if (currentPath.startsWith("/seo")) {
      return [
        // {
        //   label: "Generar contenidos",
        //   icon: (
        //     <Plus
        //       size={18}
        //       className="mr-3 group-hover:scale-110 transition-transform"
        //     />
        //   ),
        //   path: "/seo/content/generate",
        // },
        {
          label: "Programar contenidos",
          icon: (
            <Clock
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/seo/content/schedule",
        },
      ];
    }

    return [];
  };

  return (
    <SidebarLayout
      backTo="/"
      sectionTitle="SEO"
      navItems={[
        {
          label: "Contenidos",
          path: "/seo",
          icon: <LayoutGrid size={18} className="mr-3" />,
        },
      ]}
      contextualActions={getContextualActions()}
    />
  );
}
