import themeDark from "../../../public/dark.webp";
import themeLigth from "../../../public/ligth.webp";
import LogoNebula from "../../../public/logo-ligth.webp";
import { seoNavItems } from "./nav-items/seo";
import { homeNavItems } from "./nav-items/home";
import { pricingNavItems } from "./nav-items/pricing";
import { useLocation, Link } from "@tanstack/react-router";
import { UserProfileDropdown } from "./user-profile-dropdown";
import React, { useState, useEffect } from "react";
import { Bell, Menu, Monitor, Moon, Settings, Sun } from "lucide-react";

export interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  separator?: boolean;
}

interface SidebarContentProps {
  navItems: NavItem[];
  collapsed?: boolean;
  setCollapsed: (value: boolean) => void;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({
  navItems,
  collapsed,
}) => {
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  const [currentTheme, setCurrentTheme] = useState<"light" | "dark" | "system">(
    () => {
      if (localStorage.theme === "dark" || localStorage.theme === "light") {
        return localStorage.theme;
      }
      return "system";
    }
  );

  const setTheme = (theme: "light" | "dark" | "system") => {
    setCurrentTheme(theme);

    if (theme === "light") {
      localStorage.theme = "light";
      document.documentElement.classList.remove("dark");
    } else if (theme === "dark") {
      localStorage.theme = "dark";
      document.documentElement.classList.add("dark");
    } else {
      localStorage.removeItem("theme");

      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      document.documentElement.classList.toggle("dark", systemPrefersDark);
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      localStorage.theme === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
    );

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = () => {
      if (!("theme" in localStorage)) {
        document.documentElement.classList.toggle("dark", mediaQuery.matches);
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  useEffect(() => {
    if (collapsed) {
      setThemeMenuOpen(false);
    }
  }, [collapsed]);

  const getThemeIcon = () => {
    switch (currentTheme) {
      case "light":
        return <Sun size={17} />;
      case "dark":
        return <Moon size={17} />;
      case "system":
        return <Monitor size={17} />;
      default:
        return <Monitor size={17} />;
    }
  };

  const getThemeText = () => {
    switch (currentTheme) {
      case "light":
        return "Modo Claro";
      case "dark":
        return "Modo Oscuro";
      case "system":
        return "Modo Sistema";
      default:
        return "Modo Sistema";
    }
  };

  return (
    <div className="flex flex-col h-full p-5 dark:bg-gray-800">
      <div className="flex flex-col gap-4 flex-1">
        <img
          src={LogoNebula}
          alt="Nebula Logo"
          className="transition-all duration-300 w-6 mb-4"
        />
        <UserProfileDropdown collapsed={collapsed} />
        <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
          {navItems.map((item) => (
            <React.Fragment key={item.path}>
              {item.separator && (
                <div>
                  <div className="h-[1px] bg-gray-200 dark:bg-gray-700" />
                  {!collapsed && (
                    <span className="text-xs text-gray-500 dark:text-gray-400 block"></span>
                  )}
                </div>
              )}
              <Link
                to={item.path}
                className={`flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} rounded-lg transition-all duration-200
                ${
                  item.isActive
                    ? "bg-[#fbfbff] text-neutral-700 dark:bg-gray-800 dark:text-gray-200"
                    : "text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                <div
                  className={`${item.isActive ? "text-indigo-400" : "text-neutral-700 dark:text-gray-300"}`}
                >
                  {item.icon}
                </div>
                <span
                  className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${
                    collapsed ? "opacity-0 w-0" : "opacity-100"
                  } ${item.isActive ? "text-indigo-400" : ""}`}
                >
                  {item.label}
                </span>
              </Link>
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <button
          className={`w-full flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} cursor-pointer rounded-lg transition-all duration-200 text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800`}
        >
          <div className="text-neutral-700 dark:text-gray-300">
            <Bell size={17} />
          </div>
          <span
            className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${
              collapsed ? "opacity-0 w-0" : "opacity-100"
            }`}
          >
            Notificaciones
          </span>
        </button>
        <div className="relative">
          <button
            onClick={() => setThemeMenuOpen(!themeMenuOpen)}
            className={`w-full flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} cursor-pointer rounded-lg transition-all duration-200 text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800`}
          >
            <div className="text-neutral-700 dark:text-gray-300">
              {getThemeIcon()}
            </div>
            <span
              className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${
                collapsed ? "opacity-0 w-0" : "opacity-100"
              }`}
            >
              {!collapsed && getThemeText()}
            </span>
          </button>

          {themeMenuOpen && (
            <div className="absolute flex flex-col md:flex-row bottom-12 left-0 w-auto bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md z-40">
              <div
                className={`flex flex-col gap-3 w-54 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer ${currentTheme === "light" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
                onClick={() => setTheme("light")}
              >
                <img
                  src={themeLigth}
                  alt="Modo claro"
                  loading="lazy"
                  draggable="false"
                  className="w-full h-32 rounded-lg object-cover"
                />
              </div>

              <div
                className={`flex flex-col gap-3 w-54 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer ${currentTheme === "dark" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
                onClick={() => setTheme("dark")}
              >
                <img
                  src={themeDark}
                  alt="Modo oscuro"
                  loading="lazy"
                  draggable="false"
                  className="w-full h-32 rounded-lg object-cover"
                />
              </div>

              <div
                className={`flex flex-col gap-3 w-54 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer ${currentTheme === "system" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
                onClick={() => setTheme("system")}
              >
                <div className="w-full h-32 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700">
                  <Monitor
                    size={28}
                    className="text-gray-500 dark:text-gray-400"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <Link
          // @ts-expect-error All
          to="/settings"
          className={`flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} rounded-lg transition-all duration-200 text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800`}
        >
          <div className="text-neutral-700 dark:text-gray-300">
            <Settings size={17} />
          </div>
          <span
            className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${
              collapsed ? "opacity-0 w-0" : "opacity-100"
            }`}
          >
            Configuración
          </span>
        </Link>
      </div>
    </div>
  );
};

export function Sidebar() {
  const pathname = useLocation().pathname;
  const [isOpen, setIsOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(true);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  function isPathInSection(automatation: string) {
    return pathname.startsWith(`/${automatation}`);
  }

  const isHome = pathname === "/";
  const isAgents = pathname === "/agents";
  const isRetail = pathname === "/retail";

  const isSidebarHome =
    isHome || isAgents || isRetail || isPathInSection("user");

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 md:hidden z-30">
        <div className="flex items-center justify-start">
          <button
            onClick={toggleMenu}
            className="p-2 rounded-md hover:bg-gray-100 cursor-pointer"
            aria-label="Toggle menu"
          >
            <Menu size={20} className="text-neutral-600 dark:text-white" />
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden bg-black/30 backdrop-blur-sm"
          onClick={toggleMenu}
        />
      )}

      <aside
        className={`hidden md:flex flex-col justify-between h-screen bg-white transition-all duration-300 ease-in-out ${
          collapsed ? "w-16" : "w-64"
        }`}
        onMouseEnter={() => setCollapsed(false)}
        onMouseLeave={() => setCollapsed(true)}
      >
        {isSidebarHome && (
          <SidebarContent
            navItems={homeNavItems(pathname)}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {isPathInSection("pricing") && (
          <SidebarContent
            navItems={pricingNavItems(pathname)}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {isPathInSection("seo") && (
          <SidebarContent
            navItems={seoNavItems(pathname)}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
      </aside>

      {/* Mobile/Tablet Sidebar */}
      <aside
        className={`fixed top-0 left-0 w-64 h-screen bg-white border-r border-gray-200 shadow-lg z-50 
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:hidden`}
      >
        {isSidebarHome && (
          <SidebarContent
            navItems={homeNavItems(pathname)}
            setCollapsed={() => {}}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {isPathInSection("pricing") && (
          <SidebarContent
            navItems={pricingNavItems(pathname)}
            setCollapsed={() => {}}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {isPathInSection("seo") && (
          <SidebarContent
            navItems={seoNavItems(pathname)}
            setCollapsed={() => {}}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
      </aside>
    </>
  );
}
