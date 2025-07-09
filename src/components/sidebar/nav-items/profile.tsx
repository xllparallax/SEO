import { NavItem } from "..";
import { ChevronLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

export const profileNavItems = (pathname: string): NavItem[] => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { t } = useTranslation();

  return [
    {
      path: "/",
      label: t("common:navigation.back"),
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
