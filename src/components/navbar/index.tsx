import { Bell, Menu } from "lucide-react";
import UserMenu from "./user-menu";
import { Notifications } from "./notifications";
import { useRouterState } from "@tanstack/react-router";
import { Logo } from "../logo";
import { Link } from "@tanstack/react-router";

export const Navbar = () => {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <nav className="fixed top-0 w-full bg-white p-5 z-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        <div className="flex items-center gap-5 min-w-0 flex-1">
          {currentPath !== "/" && (
            <button
              className="text-gray-400 cursor-pointer"
              aria-label="Abrir menú"
            >
              <Menu size={20} />
            </button>
          )}
          <div className="flex items-center gap-2">
            <Logo />
          </div>
        </div>

        <div className="w-full max-w-4xl border-yellow-300 rounded-lg flex justify-center items-center">
          <Bell className="text-yellow-600 w-6 h-6 mr-3" />
          <p className="text-sm text-yellow-800 font-medium">
            Tu prueba gratuita está por finalizar.{" "}
            <Link to="/pricing" className="underline text-yellow-700">
              Actualiza ahora
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-10 min-w-0 flex-1 justify-end">
          <Notifications />
          <UserMenu />
        </div>
      </div>
    </nav>
  );
};
