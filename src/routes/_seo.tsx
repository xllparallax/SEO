import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { userQueryOptions } from "../lib/api";
import {
  BookOpen,
  Code,
  FileText,
  Layers,
  LayoutDashboard,
  LogOutIcon,
  Search,
  Settings2,
} from "lucide-react";
import { NavItem, Sidebar } from "../components/sidebar";
import logoNebula from "../../public/logo-ligth.webp";

const navItems: NavItem[] = [
  {
    path: "/seo",
    label: "Dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "Colecciones",
    icon: <Layers size={20} />,
    path: "/seo/collections",
  },
  {
    label: "Recetas",
    icon: <BookOpen size={20} />,
    path: "/seo/recipes",
  },
  {
    label: "Contenido Enriquecido",
    icon: <Code size={20} />,
    path: "/seo/enriched-content",
  },
  {
    label: "SEO On Page",
    icon: <Search size={20} />,
    path: "/seo/on-page",
  },
  {
    label: "Blogs",
    icon: <FileText size={20} />,
    path: "/seo/blogs",
  },
  {
    label: "Conexiones",
    icon: <Settings2 size={20} />,
    path: "/seo/connections",
  },
];

export const Route = createFileRoute("/_seo")({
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
  component: SEO,
});

export default function UserProfileCard() {
  return (
    <div className="w-full flex justify-between items-center border-t border-gray-100 p-3 ">
      <div className="flex">
        <div className="w-10 h-10 bg-gray-500 rounded-full"></div>

        <div className="ml-3">
          <p className="text-sm font-semibold">Coach Smith</p>
          <p className="text-xs text-gray-400">Lakers</p>
        </div>
      </div>

      <LogOutIcon size={16} className="cursor-pointer" />
    </div>
  );
}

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

function SEO() {
  return (
    <main className="flex h-screen">
      <Sidebar navItems={navItems} organization={organization} user={user} />
      <section className="flex-1 overflow-y-auto">
        <Outlet />
      </section>
    </main>
  );
}
