import { NavItem } from "..";
import { useTranslation } from "react-i18next";
import {
  Bot,
  ChefHat,
  Contact,
  SquareMenu,
  LayoutGrid,
  ChevronLeft,
  MessageCircleMore,
} from "lucide-react";

export const restaurantNavItems = (pathname: string): NavItem[] => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { t } = useTranslation();

  return [
    {
      path: "/",
      label: t("common:navigation.back"),
      icon: <ChevronLeft size={17} />,
      isActive: pathname === "/",
    },
    {
      path: "/restaurant",
      label: t("restaurant:sidebar.restaurants"),
      icon: <ChefHat size={17} />,
      isActive: pathname === "/restaurant",
      can: "super_admin",
    },
    {
      path: "/restaurant/dashboard",
      label: t("restaurant:sidebar.dashboard"),
      icon: <LayoutGrid size={17} />,
      isActive: pathname === "/restaurant/dashboard",
      separator: true,
      can: ["admin", "user"],
    },
    {
      path: "/restaurant/menu",
      label: t("restaurant:sidebar.menu"),
      icon: <SquareMenu size={17} />,
      isActive: pathname === "/restaurant/menu",
      can: ["admin", "user"],
    },
    {
      path: "/restaurant/agent",
      label: t("restaurant:sidebar.agent"),
      icon: <Bot size={17} />,
      isActive: pathname === "/restaurant/agent",
      can: ["admin", "user"],
    },
    {
      path: "/restaurant/messages",
      label: t("restaurant:sidebar.messages"),
      icon: <MessageCircleMore size={17} />,
      isActive: pathname === "/restaurant/messages",
      can: ["admin", "user"],
    },
    {
      path: "/restaurant/contacts",
      label: t("restaurant:sidebar.contacts"),
      icon: <Contact size={17} />,
      isActive: pathname === "/restaurant/contacts",
      can: ["admin", "user"],
    },
  ];
};
