import { NavItem } from "..";
import { useTranslation } from "react-i18next";
import { ChevronLeft, Clock, LayoutGrid } from "lucide-react";

export const seoNavItems = (pathname: string): NavItem[] => {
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
      path: "/seo",
      label: t("common:sidebar.contents"),
      icon: <LayoutGrid size={17} />,
      isActive: pathname === "/seo",
      separator: true,
    },
    {
      path: "/seo/content/schedule",
      label: t("common:sidebar.scheduleContents"),
      icon: <Clock size={17} />,
      isActive: pathname === "/seo/content/schedule",
      separator: true,
    },
  ];
};
