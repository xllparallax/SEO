import { Layers } from "lucide-react";
import { Tab } from "../../../components/ui/tab";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";

export const Route = createFileRoute("/_seo/(collections)/_collections")({
  component: RouteComponent,
});

function RouteComponent() {
  const activeTab = useLocation();

  return (
    <div className="w-full">
      <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">Colecciones</p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Gestiona y optimiza tus colecciones de productos para un mejor SEO.
        </span>
        <Layers className="absolute -right-7 text-indigo-500" size={170} />
      </div>
      <nav className="flex h-14 bg-white">
        <Tab
          as="link"
          to="/seo/collections"
          active={activeTab.pathname === "/seo/collections"}
        >
          Dashboard
        </Tab>
        <Tab
          as="link"
          to="/seo/collections/events"
          active={activeTab.pathname.startsWith("/seo/collections/events")}
        >
          Eventos
        </Tab>

        <Tab
          as="link"
          to="/seo/collections/banners"
          active={activeTab.pathname === "/seo/collections/banners"}
        >
          Banners
        </Tab>
      </nav>
      <Outlet />
    </div>
  );
}
