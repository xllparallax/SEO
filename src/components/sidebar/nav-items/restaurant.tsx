/* eslint-disable react-hooks/rules-of-hooks */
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
  FileCheck2,
} from "lucide-react";
import { useAuth } from "../../../context/auth";
import { RiWhatsappLine } from "react-icons/ri";

export const restaurantNavItems = (pathname: string): NavItem[] => {
  const { data } = useAuth();
  const { t } = useTranslation();

  const organizationId = data?.session?.activeOrganizationId || null;
  const agentId = data?.session?.activeAgentId || null;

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
      path: `/restaurants/dashboard/${organizationId}/restaurant`,
      label: t("restaurant:sidebar.dashboard"),
      icon: <LayoutGrid size={17} />,
      isActive:
        pathname === `/restaurants/dashboard/${organizationId}/restaurant`,
      separator: true,
      can: ["admin", "user"],
    },
    {
      path: "/restaurants/menu",
      label: t("restaurant:sidebar.menu"),
      icon: <SquareMenu size={17} />,
      isActive: pathname === "/restaurants/menu",
      can: ["admin", "user"],
    },
    {
      path: `/restaurants/agents/${agentId}/config`,
      label: t("restaurant:sidebar.agent"),
      icon: <Bot size={17} />,
      isActive: pathname === `/restaurants/agents/${agentId}/config`,
      can: ["admin", "user"],
    },
    {
      path: "/restaurants/messages",
      label: t("restaurant:sidebar.messages"),
      icon: <MessageCircleMore size={17} />,
      isActive: pathname === "/restaurants/messages",
      can: ["admin", "user"],
    },
    {
      path: "/restaurants/contacts",
      label: t("restaurant:sidebar.contacts"),
      icon: <Contact size={17} />,
      isActive: pathname === "/restaurants/contacts",
      can: ["admin", "user"],
    },
    {
      path: "/restaurants/training",
      label: t("restaurant:sidebar.training"),
      icon: <FileCheck2 size={17} />,
      isActive: pathname === "/restaurants/training",
      can: ["admin", "user"],
    },
    {
      path: "/restaurants/whatsapp",
      label: "WhatsTrigger",
      icon: <RiWhatsappLine size={17} />,
      isActive: pathname === "/restaurants/whatsapp",
      can: ["admin", "user"],
    },
  ];
};
