import { ChevronsLeftRight, LayoutGrid, ShoppingBag } from "lucide-react";
import { SidebarLayout } from "../ui/siderbar-automatation";

export function SidebarPricing() {
  return (
    <SidebarLayout
      backTo="/seo"
      sectionTitle="Recetas"
      navItems={[
        {
          label: "Inicio",
          path: "/pricing",
          icon: (
            <ShoppingBag
              size={18}
              className="group-hover:scale-110 transition-transform"
            />
          ),
        },
        {
          label: "Dashboard",
          path: "/pricing/dashboard",
          icon: (
            <LayoutGrid
              size={18}
              className="group-hover:scale-110 transition-transform"
            />
          ),
        },
        {
          label: "Comparación",
          path: "/pricing/comparison",
          icon: (
            <ChevronsLeftRight
              size={18}
              className="group-hover:scale-110 transition-transform"
            />
          ),
        },
      ]}
    />
  );
}
