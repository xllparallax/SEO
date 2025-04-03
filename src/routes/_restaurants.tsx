import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { userQueryOptions } from "../lib/api";
import { Navbar } from "../components/navbar";
import {
  LuLayoutDashboard,
  LuMessagesSquare,
  LuStore,
  LuWorkflow,
  LuDatabase,
  LuBell,
  LuChartColumn,
} from "react-icons/lu";
import { RiRobot3Line } from "react-icons/ri";
import { Sidebar } from "../components/sidebar";
import logoNebula from "../../public/logo-ligth.webp"

export interface NavItem {
  path: string
  label: string
  icon: React.ReactNode
  to?: string
  isActive: boolean
}

const navItems: NavItem[] = [
  {
    path: '/restaurants/dashboard',
    label: 'Dashboard',
    icon: <LuLayoutDashboard size={16} />,
    to: '/restaurants/dashboard',
    isActive: true,
  },
  {
    path: '/restaurants/restaurants',
    label: 'Restaurants',
    icon: <LuStore size={16} />,
    to: '/restaurants/restaurants',
    isActive: true,
  },
  {
    path: '/restaurants',
    label: 'Agents',
    icon: <RiRobot3Line size={16} />,
    to: '/restaurants/config',
    isActive: true,
  },
  {
    path: '/restaurants/messages',
    label: 'Chat',
    icon: <LuMessagesSquare size={16} />,
    to: '/restaurants/messages',
    isActive: true,
  },
  {
    path: '/restaurants/n8n',
    label: 'N8N flow',
    icon: <LuWorkflow size={16} />,
    to: '/restaurants/n8n',
    isActive: true,
  },
  {
    path: '/restaurants/apparta',
    label: 'Appart',
    icon: <LuDatabase size={16} />,
    to: '/restaurants/apparta',
    isActive: true,
  },
  {
    path: '/restaurants/notifications',
    label: 'Notifications',
    icon: <LuBell size={16} />,
    to: '/restaurants/notifications',
    isActive: true,
  },
  {
    path: '/restaurants/metrics',
    label: 'Metrics',
    icon: <LuChartColumn size={16} />,
    to: '/restaurants/metrics',
    isActive: true,
  },
  // {
  //   path: "/agents/analytics",
  //   label: "Analytics",
  //   icon: <LuChartPie size={16} />,
  // },
  // {
  //   path: "/agents/settings",
  //   label: "Settings",
  //   icon: <LuSettings size={16} />,
  // },
];

const organization = {
  name: "Nebula ",
  description: "Purchase account management",
  logoUrl: logoNebula,
};

const user = {
  name: "Jack Sparrow",
  role: "Admin",
  avatarUrl: "https://v0.dev/placeholder.svg?height=40&width=40",
};

export const Route = createFileRoute("/_restaurants")({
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
      <main className="flex h-screen">
        <Navbar />
        {/* <Sidebar navItems={navItems} organization={organization} user={user} /> */}
        <section className="flex-1 overflow-y-auto pt-[3.5rem]">
          <Outlet />
        </section>
      </main>
    );
  },
});