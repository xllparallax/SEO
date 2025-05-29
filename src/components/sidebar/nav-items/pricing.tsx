import { NavItem } from "..";
import {
  ChevronLeft,
  ChevronsLeftRight,
  LayoutGrid,
  ShoppingBag,
} from "lucide-react";

export const pricingNavItems = (pathname: string): NavItem[] => [
  {
    path: "/",
    label: "Volver",
    icon: <ChevronLeft size={17} />,
    isActive: pathname === "/",
  },
  //   {
  //     path: "/admin",
  //     label: "Panel Admin",
  //     icon: <Shield size={17} />,
  //     isActive: pathname === "/admin",
  //   },
  {
    path: "/pricing",
    label: "Inicio",
    icon: <ShoppingBag size={17} />,
    isActive: pathname === "/pricing",
    separator: true,
  },
  {
    path: "/pricing/dashboard",
    label: "Dashboard",
    icon: <LayoutGrid size={17} />,
    isActive: pathname === "/pricing/dashboard",
  },
  {
    path: "/pricing/comparison",
    label: "Comparación",
    icon: <ChevronsLeftRight size={17} />,
    isActive: pathname === "/pricing/comparison",
  },
];
