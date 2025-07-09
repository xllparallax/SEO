import { Home } from "lucide-react";
import { NavItem } from "..";
import { useTranslation } from "react-i18next";

export const homeNavItems = (pathname: string): NavItem[] => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { t } = useTranslation();

  return [
    {
      path: "/",
      label: t("common:sidebar.home"),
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
      label: t("common:sidebar.agent"),
      icon: <div className="w-3 h-3 rounded bg-indigo-300 ml-0.5" />,
      isActive: pathname === "/agents",
      separator: true,
    },
    {
      path: "/seo",
      label: t("common:sidebar.seo"),
      icon: <div className="w-3 h-3 rounded bg-purple-300 ml-0.5" />,
      isActive: pathname === "/seo",
    },
    {
      path: "/pricing",
      label: t("common:sidebar.retail"),
      icon: <div className="w-3 h-3 rounded bg-green-300 ml-0.5" />,
      isActive: pathname === "/pricing",
    },
  ];
};
