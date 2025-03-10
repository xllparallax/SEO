import {
  createFileRoute,
  Link,
  Outlet,
  useLocation,
} from "@tanstack/react-router";

export const Route = createFileRoute("/_seo/(collections)/_collections")({
  component: RouteComponent,
});

function RouteComponent() {
  const activeTab = useLocation();

  return (
    <div className="w-full">
      <div className="border-b border-gray-200">
        <nav className="flex h-16 bg-white">
          <Link
            to="/seo/collections"
            className={`py-4 px-6 border-b-2 font-medium text-sm flex items-center ${
              activeTab.pathname === "/seo/collections"
                ? "border-indigo-500 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/seo/collections/events"
            className={`py-4 px-6 border-b-2 font-medium text-sm flex items-center ${
              activeTab.pathname.startsWith("/seo/collections/events")
                ? "border-indigo-500 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Eventos
          </Link>
          <Link
            to="/seo/collections/banners"
            className={`py-4 px-6 border-b-2 font-medium text-sm flex items-center ${
              activeTab.pathname === "/seo/collections/banners"
                ? "border-indigo-500 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Banners
          </Link>
        </nav>
      </div>
      <Outlet />
    </div>
  );
}
