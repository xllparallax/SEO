import { Home } from "lucide-react";
import { NavItem } from "..";

export const homeNavItems = (pathname: string): NavItem[] => [
  {
    path: "/",
    label: "Inicio",
    icon: <Home size={17} />,
    isActive: pathname === "/",
  },
  //   {
  //     path: "/admin",
  //     label: "Panel Admin",
  //     icon: <Shield size={17} />,
  //     isActive: pathname === "/admin",
  //   },
  {
    path: "/agents",
    label: "Agente",
    icon: <div className="w-3 h-3 rounded bg-indigo-300 ml-0.5" />,
    isActive: pathname === "/agents",
    separator: true,
  },
  {
    path: "/seo",
    label: "SEO",
    icon: <div className="w-3 h-3 rounded bg-purple-300 ml-0.5" />,
    isActive: pathname === "/seo",
  },
  {
    path: "/retail",
    label: "Retail",
    icon: <div className="w-3 h-3 rounded bg-green-300 ml-0.5" />,
    isActive: pathname === "/retail",
  },
];
