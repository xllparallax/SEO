import logoNebula from "../../public/logo-ligth.webp";
import { NavItem, Sidebar } from "../components/sidebar";
import { userQueryOptions } from "../lib/api";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { ArrowRightLeft, History, LayoutDashboard, Store } from "lucide-react";

const navItems: NavItem[] = [
  {
    path: "/pricing",
    label: "Dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    path: "/pricing/comparison",
    label: "Comparación de Productos",
    icon: <ArrowRightLeft size={20} />,
  },
  {
    path: "/pricing/price-history",
    label: "Historial",
    icon: <History size={20} />,
  },
  {
    path: "/pricing/sellers",
    label: "Sellers",
    icon: <Store size={20} />,
  },
];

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
  component: Pricing,
});

const user = {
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

function Pricing() {
  return (
    <main className="flex h-screen">
      <Sidebar navItems={navItems} organization={organization} user={user} />
      <section className="flex-1 overflow-y-auto">
        <Outlet />
      </section>
    </main>
  );
}
