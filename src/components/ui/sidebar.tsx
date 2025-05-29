import { useLocation } from "@tanstack/react-router";
import { Button } from "./button";
import { ChevronLeft } from "lucide-react";
import { ICON_SIZE } from "../../const";

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export interface MenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
  roles?: string[];
}

export interface SidebaProps {
  sections: MenuSection[];
  currentRole?: string;
  contextualActions?: MenuItem[];
  showBack?: boolean;
  onBack?: () => void;
}

export const Sidebar = ({
  sections,
  currentRole,
  contextualActions = [],
  onBack,
  showBack,
}: SidebaProps) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;

  return (
    <div className="flex flex-col p-4 gap-4">
      {sections.map((section, sectionIndex) => {
        let visibleItems: MenuItem[] = [];

        if (currentRole) {
          visibleItems = section.items.filter(
            (item) => !item.roles || item.roles.includes(currentRole)
          );
        }

        if (visibleItems.length === 0) return null;

        return (
          <div key={sectionIndex} className="flex flex-col">
            {showBack && (
              <Button
                variant="ghost"
                onClick={onBack}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group mb-4`}
                icon={<ChevronLeft size={ICON_SIZE} />}
              >
                <span>Volver</span>
              </Button>
            )}

            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
              {section.title}
            </h3>
            <div className="flex flex-col gap-1">
              {visibleItems.map((item, itemIndex) => (
                <Button
                  key={itemIndex}
                  as="link"
                  //@ts-ignore
                  to={item.path}
                  className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${
                    isActive(item.path) ? "bg-blue-50 text-blue-600" : ""
                  }`}
                  icon={item.icon}
                >
                  <span>{item.label}</span>
                </Button>
              ))}
            </div>
          </div>
        );
      })}

      {contextualActions.length > 0 && (
        <div className="mt-auto border-t border-gray-200 pt-3">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
            Acciones
          </h3>
          <div className="flex flex-col gap-1">
            {contextualActions.map((action, index) => (
              <Button
                as="link"
                key={index}
                //@ts-ignore
                to={action.path}
                className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group ${
                  isActive(action.path) ? "bg-blue-50 text-blue-600" : ""
                }`}
                icon={action.icon}
              >
                <span>{action.label}</span>
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
