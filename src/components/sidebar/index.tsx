import React from "react";

import { useState } from "react";
import { MdMenu, MdClose } from "react-icons/md";
import { Link } from "@tanstack/react-router";
import { Span } from "../ui/span";

export interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
}

interface SidebarProps {
  navItems: NavItem[];
}

<<<<<<< HEAD
export function Sidebar({ navItems, organization, user, onLogout }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
=======
export function Sidebar({ navItems }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
>>>>>>> 7c565e624f921cb0712ce0eb4da83203680c66c4

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-md shadow-md cursor-pointer"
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
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </aside>

      <aside
        className={`fixed top-0 left-0 w-60 h-screen bg-white border-r border-gray-200 shadow-md z-50 transition-transform duration-300 
            ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}
      >
        <SidebarContent
          navItems={navItems}
          setCollapsed={() => {}}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </aside>
    </>
  );
}

function SidebarContent({
  navItems,
  collapsed = false,
  setCollapsed,
  // isOpen,
  setIsOpen,
}: SidebarProps & {
  collapsed?: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="flex flex-col h-full">
<<<<<<< HEAD
      <div className="flex items-center justify-between p-3 border-b border-gray-200">
        {!collapsed && (
          <button className="flex items-center gap-2" onClick={() => navigate({ to: "/restaurants/dashboard" })}>
            {organization.logoUrl ? (
              <img
                src={organization.logoUrl || "/placeholder.svg"}
                alt={organization.name}
                className="w-7 h-7 rounded-lg"
              />
            ) : (
              <div className="w-7 h-7 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg" />
            )}
            <span className="text-base font-semibold text-gray-700">{organization.name}</span>
          </button>
        )}

        {/* Mostrar MdClose en celulares y MdMenu en escritorio */}
=======
      <div className="flex items-center justify-between p-4 border-gray-200 gap-3">
>>>>>>> 7c565e624f921cb0712ce0eb4da83203680c66c4
        <button
          onClick={() => {
            if (window.innerWidth < 1024) {
              setIsOpen(false); // Cierra el menú en móviles
            } else {
              setCollapsed(!collapsed); // Colapsa en escritorio
            }
          }}
          className="p-1.5 rounded-md hover:bg-gray-100 cursor-pointer"
        >
          {window.innerWidth < 1024 ? (
            <MdClose size={18} />
          ) : (
            <MdMenu size={18} />
          )}
        </button>
      </div>

      <nav className="px-4 space-y-1 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            icon={item.icon}
            label={item.label}
            collapsed={collapsed}
            isActive={item.isActive}
          />
        ))}
      </nav>
    </div>
  );
}

function NavLink({
  to,
  icon,
  label,
  collapsed,
  isActive,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  collapsed: boolean;
  isActive: boolean;
}) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 ${!collapsed ? "px-3 py-2.5" : "w-8 h-9 justify-center"} rounded-lg transition-colors ${
        isActive
          ? "bg-indigo-500 text-white font-bold"
          : "text-gray-700 hover:bg-gray-100 hover:text-indigo-700"
      }`}
    >
      {React.isValidElement(icon)
        ? React.cloneElement(icon as React.ReactElement, { size: 15 })
        : icon}
      {!collapsed && (
        <Span
          className={`text-xs transition-all duration-300 overflow-hidden whitespace-nowrap ${
            collapsed ? "opacity-0 max-w-0" : "opacity-100 max-w-xs"
          }`}
        >
          {label}
        </Span>
      )}
    </Link>
  );
}
