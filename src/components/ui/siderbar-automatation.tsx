import { useLocation } from "@tanstack/react-router";
import { ReactNode } from "react";
import { Button } from "./button";
import { ChevronLeft } from "lucide-react";
import { cn } from "../../../lib";

type NavItem = {
  label: string;
  path: string;
  icon: ReactNode;
};

type SidebarLayoutProps = {
  backTo: string;
  backLabel?: string;
  sectionTitle: string;
  navItems: NavItem[];
  contextualActions?: NavItem[];
};

export function SidebarLayout({
  backTo,
  backLabel = "Volver",
  sectionTitle,
  navItems,
  contextualActions = [],
}: SidebarLayoutProps) {
  const currentPath = useLocation().pathname;

  return (
    <div className="flex flex-col">
      <div className="p-2 border-b border-gray-100">
        <Button
          as="link"
          //@ts-ignore
          to={backTo}
          className="w-full font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group"
          icon={<ChevronLeft size={16} />}
        >
          <span className="ml-1">{backLabel}</span>
        </Button>
      </div>

      {/* Título */}
      <div className="flex items-center px-4 py-2">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {sectionTitle}
        </h2>
      </div>

      {/* Navegación */}
      <nav className="p-4 flex flex-col gap-2 border-gray-100">
        {navItems.map((item) => (
          <Button
            key={item.path}
            as="link"
            //@ts-ignore
            to={item.path}
            className={cn(
              "font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group",
              currentPath === item.path && "bg-blue-50 text-blue-600"
            )}
            icon={item.icon}
          >
            {item.label}
          </Button>
        ))}
      </nav>

      {/* Acciones contextuales (si existen) */}
      {contextualActions.length > 0 && (
        <div className="mt-auto border-t border-gray-200 pt-2 pb-4">
          <div className="px-4 py-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Acciones
            </h3>
          </div>
          <div className="flex flex-col gap-2 px-3">
            {contextualActions.map((action) => (
              <Button
                key={action.path}
                as="link"
                //@ts-ignore
                to={action.path}
                className={cn(
                  "font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group",
                  currentPath === action.path && "bg-blue-50 text-blue-600"
                )}
                icon={action.icon}
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
