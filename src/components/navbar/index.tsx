import Logo from "../../../public/logo-ligth.webp";
import { Menu } from "lucide-react";
import UserMenu from "./user-menu";
import { Notifications } from "./notifications";
import { useRouterState } from "@tanstack/react-router";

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
            <img
              src={Logo}
              alt="Logo Nebula"
              className="w-6 h-6 hover:rotate-12 transition-all"
              draggable={false}
            />
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 text-sm hidden md:block">
          <p className="text-gray-600">
            Tu prueba gratuita está por finalizar. Por favor{" "}
            <strong className="relative cursor-pointer bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-orange-500">
              Actualiza
            </strong>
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
