import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_admin")({
  component: RouteComponent,
});
import logoNebula from "../../public/logo-ligth.webp";
import { BarChart2, LayoutDashboard, LineChart, User } from "lucide-react";
import { NavItem, Sidebar } from "../components/sidebar";
import { Navbar } from "../components/navbar";

const navItems: NavItem[] = [
  {
    path: "/admin",
    label: "Dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "Tokens",
    icon: <BarChart2 size={20} />,
    path: "/admin/tokens",
  },
  {
    label: "Organizaciones",
    icon: <LineChart size={20} />,
    path: "/admin/organizations",
  },
  {
    label: "Usuarios",
    icon: <User />,
    path: "/admin/users",
  },
];

export const user = {
  id: "1",
  name: "Admin User",
  email: "admin@nebula.ai",
  role: "super_admin",
  avatar:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
};

const organization = {
  name: "Nebula ",
  description: "Purchase account management",
  logoUrl: logoNebula,
};

function RouteComponent() {
  return (
    <main className="flex pt-[4rem]">
      <Navbar />
      {/* <Sidebar navItems={navItems} organization={organization} user={user} /> */}
      <section className="flex-1 overflow-y-auto">
        <Outlet />
      </section>
    </main>
  );
}
