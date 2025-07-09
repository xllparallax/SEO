/* eslint-disable react-hooks/rules-of-hooks */
import { NavItem } from "..";
import { useTranslation } from "react-i18next";
import {
  LayoutGrid,
  ShoppingBag,
  ChevronLeft,
  ChevronsLeftRight,
} from "lucide-react";

export const pricingNavItems = (pathname: string): NavItem[] => {
  const { t } = useTranslation();

  return [
    {
      path: "/",
      label: t("common:navigation.back"),
      icon: <ChevronLeft size={17} />,
      isActive: pathname === "/",
      onClick: () => window.history.back(),
    },
    //   {
    //     path: "/admin",
    //     label: "Panel Admin",
    //     icon: <Shield size={17} />,
    //     isActive: pathname === "/admin",
    //   },
    {
      path: "/pricing",
      label: t("common:sidebar.home"),
      icon: <ShoppingBag size={17} />,
      isActive: pathname === "/pricing",
      separator: true,
    },
    {
      path: "/pricing/dashboard",
      label: t("common:navigation.dashboard"),
      icon: <LayoutGrid size={17} />,
      isActive: pathname === "/pricing/dashboard",
    },
    {
      path: "/pricing/comparison",
      label: t("common:sidebar.comparison"),
      icon: <ChevronsLeftRight size={17} />,
      isActive: pathname === "/pricing/comparison",
    },
  ];
};
