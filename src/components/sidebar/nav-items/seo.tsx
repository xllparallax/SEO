import { NavItem } from "..";
import { useTranslation } from "react-i18next";
import {
  Plus,
  Clock,
  Images,
  Settings,
  LayoutGrid,
  ChevronLeft,
} from "lucide-react";

export const seoNavItems = (pathname: string): NavItem[] => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { t } = useTranslation();

  return [
    {
      path: "/",
      label: t("common:navigation.back"),
      icon: <ChevronLeft size={17} />,
      isActive: pathname === "/",
      can: ["user", "admin", "super_admin"],
    },
    //   {
    //     path: "/admin",
    //     label: "Panel Admin",
    //     icon: <Shield size={17} />,
    //     isActive: pathname === "/admin",
    //   },
    {
      path: "/seo",
      label: t("seo:sidebar.contents"),
      icon: <LayoutGrid size={17} />,
      isActive: pathname === "/seo",
      separator: true,
    },
    {
      path: "/seo/content/generate",
      label: t("seo:sidebar.generateContents"),
      icon: <Plus size={17} />,
      isActive:
        pathname === "/seo/content/generate" ||
        pathname === "/seo/content/generate/collections",
      separator: true,
      can: ["user", "admin", "super_admin"],
    },
    {
      path: "/seo/content/schedule",
      label: t("seo:sidebar.scheduleContents"),
      icon: <Clock size={17} />,
      isActive: pathname === "/seo/content/schedule",
      can: ["user", "admin", "super_admin"],
    },
    {
      path: "/seo/content/file-manager",
      label: t("seo:sidebar.gallery"),
      icon: <Images size={17} />,
      isActive: pathname === "/seo/content/file-manager",
      separator: true,
      can: ["user", "admin", "super_admin"],
    },
    {
      path: "/seo/content/sync",
      label: t("seo:sidebar.syncContents"),
      icon: <Settings size={17} />,
      isActive: pathname === "/seo/content/sync",
      can: ["admin", "super_admin"],
    },
  ];
};
