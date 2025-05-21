import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "../../context/auth";
import { ICON_SIZE } from "../../const";
import { Search, User } from "lucide-react";
import { MenuSection, Sidebar } from "../ui/sidebar";

export function SidebarAdmin() {
  const { data } = useAuth();
  const navigate = useNavigate();

  const sidebarSections: MenuSection[] = [
    {
      title: "Administración",
      items: [
        {
          label: "Organizaciones",
          path: "/admin/organizations",
          icon: <User className="mr-3" size={ICON_SIZE} />,
        },
        {
          label: "Usuarios",
          path: "/admin/users",
          icon: <Search className="mr-3" size={ICON_SIZE} />,
        },
      ],
    },
  ];

  return (
    <Sidebar
      showBack
      onBack={() => navigate({ to: "/" })}
      sections={sidebarSections}
      currentRole={data?.user?.role}
    />
  );
}
