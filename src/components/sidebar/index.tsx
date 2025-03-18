import React from "react";

import { useState } from "react";
import { MdMenu, MdClose, MdLogout } from "react-icons/md";
import { Link, useNavigate, useLocation } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  to?: string;
}

interface OrganizationInfo {
  name: string;
  description?: string;
  logoUrl?: string;
}

interface SidebarProps {
  navItems: NavItem[];
  organization: OrganizationInfo;
  user?: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
  onLogout?: () => void;
}

export function Sidebar({
  navItems,
  organization,
  user,
  onLogout,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-md shadow-md"
        >
          <MdMenu className="w-5 h-5" />
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-black/30"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`hidden lg:flex flex-col h-screen bg-white border-r border-gray-200 transition-all duration-300 ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        <SidebarContent
          navItems={navItems}
          organization={organization}
          user={user}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          onLogout={onLogout}
          isOpen={isOpen} // Pasamos el estado
          setIsOpen={setIsOpen} // Pasamos la función de cambio de estado
        />
      </aside>

      <aside
        className={`fixed top-0 left-0 w-60 h-screen bg-white border-r border-gray-200 shadow-md z-50 transition-transform duration-300 
            ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}
      >
        <SidebarContent
          navItems={navItems}
          organization={organization}
          user={user}
          setCollapsed={() => {}}
          onLogout={onLogout}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </aside>
    </>
  );
}

function SidebarContent({
  navItems,
  organization,
  user,
  collapsed = false,
  setCollapsed,
  onLogout,
  isOpen,
  setIsOpen,
}: SidebarProps & {
  collapsed?: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  onLogout?: () => void;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>; // Definimos setIsOpen
}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      console.log("Logout clicked");
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-gray-200 gap-3">
        {!collapsed && (
          <button
            className="flex items-center gap-3 cursor-pointer w-full"
            onClick={() => navigate({ to: "/agents/dashboard" })}
          >
            {organization.logoUrl ? (
              <img
                src={organization.logoUrl || "/placeholder.svg"}
                alt={organization.name}
                className="w-7 h-7 rounded-lg"
              />
            ) : (
              <div className="w-7 h-7 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg" />
            )}
            <span className="text-sm line-clamp-1 font-semibold text-gray-700 font-secondary">
              {organization.name}
            </span>
          </button>
        )}

        {/* Mostrar MdClose en celulares y MdMenu en escritorio */}

        {/* <button className="hidden lg:flex">
          <ChevronRight size={15} />
        </button> */}

        <button
          onClick={() => {
            if (window.innerWidth < 1024) {
              setIsOpen(false); // Cierra el menú en móviles
            } else {
              setCollapsed(!collapsed); // Colapsa en escritorio
            }
          }}
          className="p-1.5 rounded-md hover:bg-gray-100"
        >
          {window.innerWidth < 1024 ? (
            <MdClose size={18} />
          ) : (
            <MdMenu size={18} />
          )}
        </button>
      </div>

      {/* Ítems de navegación */}
      <nav className="mt-5 px-4 space-y-1 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            icon={item.icon}
            label={item.label}
            collapsed={collapsed}
          />
        ))}
      </nav>

      {/* Usuario en la parte inferior */}
      <div className="border-t border-gray-200 mt-auto p-4">
        {user && (
          <div className="flex items-center gap-2">
            <img
              src={
                user.avatarUrl ||
                "https://v0.dev/placeholder.svg?height=32&width=32"
              }
              alt="Profile"
              className="w-8 h-8 rounded-lg"
            />
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{user.name}</p>
                <p className="text-xs text-gray-400 truncate">{user.role}</p>
              </div>
            )}
            {!collapsed && (
              <button
                onClick={handleLogout}
                className="p-1.5 rounded-md text-gray-400 hover:bg-gray-100 hover:text-red-500"
                title="Cerrar sesión"
              >
                <MdLogout size={18} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function NavLink({
  to,
  icon,
  label,
  collapsed,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  collapsed: boolean;
}) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 ${!collapsed ? "px-3 py-2.5" : "w-8 h-9 justify-center"} rounded-lg transition-colors ${
        isActive
          ? "bg-indigo-500 text-white font-bold"
          : "text-gray-500 hover:bg-gray-100 hover:text-indigo-700"
      }`}
    >
      {React.isValidElement(icon)
        ? React.cloneElement(icon as React.ReactElement, { size: 15 })
        : icon}
      {!collapsed && (
        <span
          className={`text-xs transition-all duration-300 overflow-hidden font-se whitespace-nowrap ${
            collapsed ? "opacity-0 max-w-0" : "opacity-100 max-w-xs"
          }`}
        >
          {label}
        </span>
      )}
    </Link>
  );
}
