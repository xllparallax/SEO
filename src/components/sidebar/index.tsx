import { Link, useLocation } from "@tanstack/react-router";
import { Logo } from "../ui/logo";
import { SidebarHome } from "./home";
import { SidebarAdmin } from "./admin";
import { SidebarSEO } from "./seo";
import { SidebarRecipes } from "./recipes";
import { SidebarPricing } from "./pricing";

export function Sidebar() {
  const pathname = useLocation().pathname;

  function isPathInSection(automatation: string) {
    return pathname.startsWith(`/${automatation}`);
  }

  const isHome = pathname === "/";
  const isAgents = pathname === "/agents";
  const isRetail = pathname === "/retail";

  const isSidebarHome =
    isHome || isAgents || isRetail || isPathInSection("user");

  return (
    <aside className="h-screen w-60 bg-white border-r border-gray-200">
      <div className="p-2 border-b border-gray-200 h-[3.5rem]">
        <div className="flex items-center">
          <Link
            to="/"
            className="flex items-center gap-2 border-none hover:bg-transparent"
          >
            <Logo />
          </Link>
        </div>
      </div>
      {isSidebarHome && <SidebarHome />}
      {isPathInSection("admin") && <SidebarAdmin />}
      {isPathInSection("recipes") && <SidebarRecipes />}
      {isPathInSection("pricing") && <SidebarPricing />}
      {isPathInSection("seo") && <SidebarSEO />}
    </aside>
  );
}
