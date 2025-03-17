import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
  useLocation,
} from "@tanstack/react-router";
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
import { Logo } from "../components/logo";

// const navItems: NavItem[] = [
//   {
//     path: "/seo/collections",
//     label: "Colecciones",
//     icon: <RiGalleryLine className="w-5 h-5" />,
//   },
//   {
//     path: "/seo/on-page",
//     label: "On Page",
//     icon: <RiLayoutLine className="w-5 h-5" />,
//   },
//   {
//     path: "/seo/blogs",
//     label: "Blogs",
//     icon: <RiArticleLine className="w-5 h-5" />,
//   },
//   {
//     path: "/seo/recipes",
//     label: "Recetas",
//     icon: <RiRestaurantLine className="w-5 h-5" />,
//   },
//   {
//     path: "/seo/content-enrich",
//     label: "Contenido Enriquecido",
//     icon: <RiPaletteLine className="w-5 h-5" />,
//   },
// ];

// const organization = {
//   name: "RESTO GOD",
//   description: "Purchase account management",
//   logoUrl: "https://example.com/logo.png",
// };

// const user = {
//   name: "Erfan Rezaii",
//   role: "Admin",
//   avatarUrl: "https://v0.dev/placeholder.svg?height=40&width=40",
// };

const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard size={20} />,
    to: "/seo",
  },
  {
    id: "collections",
    label: "Colecciones",
    icon: <Layers size={20} />,
    to: "/seo/collections",
  },
  {
    id: "recipes",
    label: "Recetas",
    icon: <BookOpen size={20} />,
    to: "/seo/recipes",
  },
  {
    id: "enriched-content",
    label: "Contenido Enriquecido",
    icon: <Code size={20} />,
    to: "/seo/enriched-content",
  },
  {
    id: "seo-on-page",
    label: "SEO On Page",
    icon: <Search size={20} />,
    to: "/seo/on-page",
  },
  {
    id: "blogs",
    label: "Blogs",
    icon: <FileText size={20} />,
    to: "/seo/blogs",
  },
  {
    id: "connections",
    label: "Conexiones",
    icon: <Settings2 size={20} />,
    to: "/seo/connections",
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

function SEO() {
  const location = useLocation();

  return (
    <div className="w-full flex">
      <aside className="w-64 fixed h-screen bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 border-gray-200">
          <Link to="/" className="h-full flex items-center space-x-2 px-4">
            <div>
              <Logo />
            </div>
            <h1 className="text-lg font-semibold text-text-dark">ebula</h1>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <nav className="px-2 space-y-1">
            {menuItems.map((item) => (
              <Link
                to={item.to}
                key={item.id}
                className={`flex text-[#6B7280] items-center w-full px-4 py-3 text-left rounded-lg transition-colors text-sm ${
                  location.pathname === item.to ||
                  (item.id !== "dashboard" &&
                    location.pathname.startsWith(item.to))
                    ? "bg-indigo-50 text-indigo-700"
                    : "hover:bg-gray-100"
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <UserProfileCard />
      </aside>

      <section className="flex w-full ml-64">
        <Outlet />
      </section>
    </div>
  );
}
