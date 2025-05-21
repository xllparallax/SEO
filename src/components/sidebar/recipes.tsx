import { useLocation } from "@tanstack/react-router";
import { LayoutGrid, Plus } from "lucide-react";
import { SidebarLayout } from "../ui/siderbar-automatation";

export function SidebarRecipes() {
  const currentPath = useLocation().pathname;

  const getContextualActions = () => {
    if (currentPath.startsWith("/recipes")) {
      return [
        {
          label: "Generar receta",
          icon: (
            <Plus
              size={18}
              className="mr-3 group-hover:scale-110 transition-transform"
            />
          ),
          path: "/recipes/generate",
        },
      ];
    }

    return [];
  };

  return (
    <SidebarLayout
      backTo="/seo"
      sectionTitle="Recetas"
      navItems={[
        {
          label: "Dashboard",
          path: "/recipes",
          icon: <LayoutGrid size={18} className="mr-3" />,
        },
      ]}
      contextualActions={getContextualActions()}
    />
  );
}
