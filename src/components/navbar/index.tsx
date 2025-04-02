import { Menu } from "lucide-react";
import { Logo } from "../logo";
import { Button } from "../ui/button";
import { NewUnifiedMenu } from "../user";
import { useSidebarStore } from "./store";

export function Navbar() {
  const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);

  return (
    <header className="w-full bg-white px-6">
      <nav className="mx-auto flex items-center justify-between relative">
        <div className="flex items-center gap-5 min-w-0 flex-1">
          <button
            onClick={toggleSidebar}
            className="text-gray-400 cursor-pointer"
            aria-label="Abrir menú"
          >
            <Menu size={20} />
          </button>

          <Button
            as="link"
            to="/"
            variant="outline"
            className="flex items-center gap-2 border-none hover:bg-transparent"
          >
            <Logo />
          </Button>
        </div>

        <div className="flex items-center gap-5 min-w-0 flex-1 justify-end">
          <div className="flex items-center bg-gray-50 rounded-full px-3 py-1.5 border border-gray-100">
            <span className="text-amber-600 mr-1.5 text-xs">🪙</span>
            <span className="text-gray-700 text-xs font-medium">120</span>
            <span className="text-blue-500 text-xs font-medium ml-2 hover:underline cursor-pointer">
              + Recargar
            </span>
          </div>

          <NewUnifiedMenu />
        </div>
      </nav>
    </header>
  );
}
