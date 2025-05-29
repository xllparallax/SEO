import { NavItem } from "..";
import { ChevronLeft, Clock, LayoutGrid } from "lucide-react";

export const seoNavItems = (pathname: string): NavItem[] => [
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
    path: "/seo",
    label: "Contenidos",
    icon: <LayoutGrid size={17} />,
    isActive: pathname === "/seo",
    separator: true,
  },
  {
    path: "/seo/content/schedule",
    label: "Programar Contenidos",
    icon: <Clock size={17} />,
    isActive: pathname === "/seo/content/schedule",
    separator: true,
  },
];
