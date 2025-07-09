import themeDark from "../../../public/imgs/dark.webp";
import themeLigth from "../../../public/imgs/ligth.webp";
import LogoNebula from "../../../public/imgs/logo-ligth.webp";
import { seoNavItems } from "./nav-items/seo";
import { homeNavItems } from "./nav-items/home";
import { usePermissions } from "../can";
import { useTranslation } from "react-i18next";
import { profileNavItems } from "./nav-items/profile";
import { pricingNavItems } from "./nav-items/pricing";
import { LanguageSelector } from "./language-selector";
import { useLocation, Link } from "@tanstack/react-router";
import { restaurantNavItems } from "./nav-items/restaurant";
import { UserProfileDropdown } from "./user-profile-dropdown";
import { Bell, Menu, Monitor, Moon, Settings, Sun } from "lucide-react";
import React, { useState, useEffect, useCallback, useMemo } from "react";

export interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  separator?: boolean;
  can?: string | string[];
  onClick?: () => void;
}

interface SidebarContentProps {
  navItems: NavItem[];
  collapsed?: boolean;
  setCollapsed: (value: boolean) => void;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

const useTheme = () => {
  const getInitialTheme = (): "light" | "dark" | "system" => {
    if (typeof window === "undefined") return "system";

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme as "light" | "dark";
    }
    return "system";
  };

  const [currentTheme, setCurrentTheme] = useState<"light" | "dark" | "system">(
    getInitialTheme
  );

  const applyTheme = useCallback((theme: "light" | "dark" | "system") => {
    const root = document.documentElement;

    if (theme === "light") {
      localStorage.setItem("theme", "light");
      root.classList.remove("dark");
    } else if (theme === "dark") {
      localStorage.setItem("theme", "dark");
      root.classList.add("dark");
    } else {
      localStorage.removeItem("theme");
      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      root.classList.toggle("dark", systemPrefersDark);
    }
  }, []);

  const setTheme = useCallback(
    (theme: "light" | "dark" | "system") => {
      setCurrentTheme(theme);
      applyTheme(theme);
    },
    [applyTheme]
  );

  useEffect(() => {
    applyTheme(currentTheme);

    if (currentTheme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

      const handleChange = (e: MediaQueryListEvent) => {
        if (!localStorage.getItem("theme")) {
          document.documentElement.classList.toggle("dark", e.matches);
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [currentTheme, applyTheme]);

  return { currentTheme, setTheme };
};

const SidebarContent: React.FC<SidebarContentProps> = ({
  navItems,
  collapsed,
}) => {
  const { t } = useTranslation();
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const { currentTheme, setTheme } = useTheme();
  const { canAccess } = usePermissions();

  useEffect(() => {
    if (collapsed) {
      setThemeMenuOpen(false);
    }
  }, [collapsed]);

  const filteredNavItems = useMemo(() => {
    return navItems.filter((item) => canAccess(item.can));
  }, [navItems, canAccess]);

  const themeConfig = useMemo(() => {
    const configs = {
      light: {
        icon: <Sun size={17} />,
        text: t("common:theme.light"),
      },
      dark: {
        icon: <Moon size={17} />,
        text: t("common:theme.dark"),
      },
      system: {
        icon: <Monitor size={17} />,
        text: t("common:theme.system"),
      },
    };
    return configs[currentTheme] || configs.system;
  }, [currentTheme, t]);

  const handleThemeMenuToggle = useCallback(() => {
    setThemeMenuOpen((prev) => !prev);
  }, []);

  const handleThemeChange = useCallback(
    (theme: "light" | "dark" | "system") => {
      setTheme(theme);
      setThemeMenuOpen(false);
    },
    [setTheme]
  );

  return (
    <div className="flex flex-col h-full p-5 dark:bg-gray-800">
      <div className="flex flex-col gap-4 flex-1">
        <img
          src={LogoNebula}
          alt="Nebula Logo"
          className="transition-all duration-300 w-6 mb-4"
          loading="eager"
        />
        <UserProfileDropdown collapsed={collapsed} />
        <div className="flex flex-col gap-2 flex-1">
          {filteredNavItems.map((item) => (
            <React.Fragment key={item.path}>
              {item.separator && (
                <div>
                  <div className="h-[1px] bg-gray-200 dark:bg-gray-700" />
                  {!collapsed && (
                    <span className="text-xs text-gray-500 dark:text-gray-400 block"></span>
                  )}
                </div>
              )}
<<<<<<< HEAD

              {item.onClick ? (
                <button
                  onClick={item.onClick}
                  className={`w-full flex items-center ${
                    collapsed ? "py-2 ml-1" : "p-2"
                  } rounded-lg transition-all duration-200 ${
                    item.isActive
                      ? "bg-[#fbfbff] text-neutral-700 dark:bg-gray-800 dark:text-gray-200"
                      : "text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                  }`}
                >
                  <div
                    className={`${
                      item.isActive
                        ? "text-indigo-400"
                        : "text-neutral-700 dark:text-gray-300"
                    }`}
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
                </button>
              ) : (
                // 🧭 Caso con Link (comportamiento normal)
                <Link
                  to={item.path}
                  className={`flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} rounded-lg transition-all duration-200
        ${
          item.isActive
            ? "bg-[#fbfbff] text-neutral-700 dark:bg-gray-800 dark:text-gray-200"
            : "text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
        }`}
=======
              <Link
                to={item.path}
                className={`flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} rounded-lg transition-all duration-200
                ${item.isActive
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
                  className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${collapsed ? "opacity-0 w-0" : "opacity-100"
                    } ${item.isActive ? "text-indigo-400" : ""}`}
>>>>>>> 4ca43bdf4ab93bbf3a52aa1dcbddb916d42a8f3c
                >
                  <div
                    className={`${
                      item.isActive
                        ? "text-indigo-400"
                        : "text-neutral-700 dark:text-gray-300"
                    }`}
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
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <LanguageSelector collapsed={collapsed} />

        <button
          className={`w-full flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} cursor-pointer rounded-lg transition-all duration-200 text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800`}
        >
          <div className="text-neutral-700 dark:text-gray-300">
            <Bell size={17} />
          </div>
          <span
            className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${collapsed ? "opacity-0 w-0" : "opacity-100"
              }`}
          >
            {t("common:navigation.notifications")}
          </span>
        </button>

        <div className="relative">
          <button
            onClick={handleThemeMenuToggle}
            className={`w-full flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} cursor-pointer rounded-lg transition-all duration-200 text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800`}
          >
            <div className="text-neutral-700 dark:text-gray-300">
              {themeConfig.icon}
            </div>
            <span
              className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${collapsed ? "opacity-0 w-0" : "opacity-100"
                }`}
            >
              {!collapsed && themeConfig.text}
            </span>
          </button>

          {themeMenuOpen && (
            <div className="absolute flex flex-col md:flex-row bottom-12 left-0 w-auto bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md z-40">
              <ThemeOption
                theme="light"
                currentTheme={currentTheme}
                onClick={handleThemeChange}
                image={themeLigth}
                alt={t("common:theme.lightAlt")}
              />
              <ThemeOption
                theme="dark"
                currentTheme={currentTheme}
                onClick={handleThemeChange}
                image={themeDark}
                alt={t("common:theme.darkAlt")}
              />
              <ThemeOption
                theme="system"
                currentTheme={currentTheme}
                onClick={handleThemeChange}
              />
            </div>
          )}
        </div>

        <Link
          // @ts-expect-error Allow
          to="/settings"
          className={`flex items-center ${collapsed ? "py-2 ml-1" : "p-2"} rounded-lg transition-all duration-200 text-neutral-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800`}
        >
          <div className="text-neutral-700 dark:text-gray-300">
            <Settings size={17} />
          </div>
          <span
            className={`text-xs font-semibold ml-3 transition-all duration-300 line-clamp-1 ${collapsed ? "opacity-0 w-0" : "opacity-100"
              }`}
          >
            {t("common:navigation.settings")}
          </span>
        </Link>
      </div>
    </div>
  );
};

const ThemeOption: React.FC<{
  theme: "light" | "dark" | "system";
  currentTheme: string;
  onClick: (theme: "light" | "dark" | "system") => void;
  image?: string;
  alt?: string;
}> = React.memo(({ theme, currentTheme, onClick, image, alt }) => {
  const handleClick = useCallback(() => {
    onClick(theme);
  }, [onClick, theme]);

  const isActive = currentTheme === theme;

  return (
    <div
      className={`flex flex-col gap-3 w-54 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer ${isActive ? "bg-gray-100 dark:bg-gray-700" : ""
        }`}
      onClick={handleClick}
    >
      {image ? (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          draggable="false"
          className="w-full h-32 rounded-lg object-cover"
        />
      ) : (
        <div className="w-full h-32 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700">
          <Monitor size={28} className="text-gray-500 dark:text-gray-400" />
        </div>
      )}
    </div>
  );
});

ThemeOption.displayName = "ThemeOption";

export function Sidebar() {
  const pathname = useLocation().pathname;
  const [isOpen, setIsOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(true);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const isPathInSection = useCallback(
    (section: string) => {
      return pathname.startsWith(`/${section}`);
    },
    [pathname]
  );

  const navigationState = useMemo(() => {
    const isHome = pathname === "/";
    const isAgents = pathname === "/agents";
    const isRetail = pathname === "/retail";
    const isAgent = pathname === "/agents";
    const isProfile = pathname === "/user/profile";
    const isSidebarHome =
      isHome || isAgents || isRetail || isPathInSection("user");

    return {
      isHome,
      isAgents,
      isRetail,
      isSidebarHome,
      isAgent,
      isProfile,
      isPricing: isPathInSection("pricing"),
      isSeo: isPathInSection("seo"),
      isRestaurant: isPathInSection("restaurant"),
    };
  }, [pathname, isPathInSection]);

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
        className={`hidden md:flex flex-col justify-between h-screen bg-white transition-all duration-300 ease-in-out ${collapsed ? "w-16" : "w-64"
          }`}
        onMouseEnter={() => setCollapsed(false)}
        onMouseLeave={() => setCollapsed(true)}
      >
        {navigationState.isProfile && (
          <SidebarContent
            navItems={profileNavItems(pathname)}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {navigationState.isSidebarHome && (
          <SidebarContent
            navItems={homeNavItems(pathname)}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {navigationState.isPricing && (
          <SidebarContent
            navItems={pricingNavItems(pathname)}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {navigationState.isSeo && (
          <SidebarContent
            navItems={seoNavItems(pathname)}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {navigationState.isRestaurant && (
          <SidebarContent
            navItems={restaurantNavItems(pathname)}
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
        {navigationState.isSidebarHome && (
          <SidebarContent
            navItems={homeNavItems(pathname)}
            setCollapsed={() => { }}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {navigationState.isPricing && (
          <SidebarContent
            navItems={pricingNavItems(pathname)}
            setCollapsed={() => { }}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {navigationState.isSeo && (
          <SidebarContent
            navItems={seoNavItems(pathname)}
            setCollapsed={() => { }}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
        {navigationState.isRestaurant && (
          <SidebarContent
            navItems={restaurantNavItems(pathname)}
            setCollapsed={() => { }}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />
        )}
      </aside>
    </>
  );
}
