import { Tab } from "../../../components/ui/tab";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";

export const Route = createFileRoute("/_seo/(collections)/_collections")({
  component: RouteComponent,
});

function RouteComponent() {
  const activeTab = useLocation();

  return (
    <div className="w-full">
      <div className="border-b border-gray-200">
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
      </div>
      <Outlet />
    </div>
  );
}
