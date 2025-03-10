import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { userQueryOptions } from "../lib/api";
import {
  LuLayoutDashboard,
  LuFileChartColumn,
  LuChartPie,
  LuSettings,
  LuMessagesSquare,
} from "react-icons/lu";
import { RiRobot3Line } from "react-icons/ri";
import { NavItem, Sidebar } from "../components/sidebar";

const navItems: NavItem[] = [
  {
    path: "/agents/dashboard",
    label: "Dashboard",
    icon: <LuLayoutDashboard className="w-5 h-5" />,
  },
  {
    path: "/agents",
    label: "Agents",
    icon: <RiRobot3Line className="w-5 h-5" />,
  },
  {
    path: "/agents/messages",
    label: "Chat",
    icon: <LuMessagesSquare className="w-5 h-5" />,
  },
  {
    path: "/agents/reports",
    label: "Reports",
    icon: <LuFileChartColumn className="w-5 h-5" />,
  },
  {
    path: "/agents/analytics",
    label: "Analytics",
    icon: <LuChartPie className="w-5 h-5" />,
  },
  {
    path: "/agents/settings",
    label: "Settings",
    icon: <LuSettings className="w-5 h-5" />,
  },
];

const organization = {
  name: "RESTO GOD",
  description: "Purchase account management",
  logoUrl: "https://example.com/logo.png",
};

const user = {
  name: "Erfan Rezaii",
  role: "Admin",
  avatarUrl: "https://v0.dev/placeholder.svg?height=40&width=40",
};

export const Route = createFileRoute("/_agents")({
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
        <Sidebar navItems={navItems} organization={organization} user={user} />;
        <section>
          <Outlet />
        </section>
      </main>
    );
  },
});
