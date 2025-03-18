import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { userQueryOptions } from "../lib/api";
import { NavItem, Sidebar } from "../components/sidebar";
import {
  BarChart2,
  Bell,
  LayoutDashboard,
  LineChart,
  ShoppingBag,
} from "lucide-react";
import logoNebula from "../../public/logo-ligth.webp";

const navItems: NavItem[] = [
  {
    path: "/pricing",
    label: "Dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "Comparación",
    icon: <BarChart2 size={20} />,
    path: "/pricing/comparison",
  },
  {
    label: "Historial",
    icon: <LineChart size={20} />,
    path: "/pricing/history",
  },
  {
    label: "Alertas",
    icon: <Bell size={20} />,
    path: "/pricing/alerts",
  },
  {
    label: "Sellers",
    icon: <ShoppingBag size={20} />,
    path: "/pricing/sellers",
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

export const Route = createFileRoute("/_pricing")({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;

    try {
      await queryClient.fetchQuery(userQueryOptions);
    } catch (error) {
      console.log("error", { error });
      throw redirect({
        to: "/login",
      });
    }
  },
  component: () => {
    return (
      <main className="flex">
        <Sidebar navItems={navItems} organization={organization} user={user} />
        <section className="flex-1 overflow-y-auto">
          <Outlet />
        </section>
      </main>
    );
  },
});
