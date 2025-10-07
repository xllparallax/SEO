import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Menu, X, Bell, Search, HelpCircle, User } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;

    if (path === "/") return "Panel de Control";
    if (path.includes("/analytics")) return "Analíticas";
    if (path.includes("/categorias")) return "Categorías";
    if (path.includes("/productos")) return "Productos";
    if (path.includes("/posts")) return "Posts";
    if (path.includes("/home-posts")) return "Home Posts";
    if (path.includes("/post-categories")) return "Categorías de Posts";
    if (path.includes("/configuracion")) return "Configuración";

    return "Plataforma";
  };

  return (
    <div className="h-screen bg-gray-light flex overflow-hidden">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        ></div>
      )}

      {/* Mobile sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-200 ease-in-out md:hidden flex flex-col`}
      >
        <div className="flex justify-between items-center p-4 border-b flex-shrink-0">
          <Link to="/" className="text-primary font-bold text-xl">
            PLATAFORMA
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-dark hover:text-gray-800 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <Sidebar />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:w-64 bg-surface border-r border-gray-medium/10 flex-col">
        <div className="p-4 border-b border-gray-medium/10 flex-shrink-0">
          <Link to="/" className="text-primary font-bold text-xl">
            PLATAFORMA
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto">
          <Sidebar />
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-surface border-b border-gray-medium/10 py-3 px-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center">
            <button
              className="md:hidden mr-4 text-gray-600 hover:text-gray-800 focus:outline-none"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            <h1 className="text-lg font-medium text-gray-800">
              {getPageTitle()}
            </h1>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-4">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Buscar..."
                className="py-1.5 pl-9 pr-3 w-40 lg:w-64 rounded-md border border-gray-medium/30 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/30 text-sm transition-all"
              />
              <Search
                size={16}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-dark"
              />
            </div>
            <button className="p-1.5 rounded-md hover:bg-gray-light text-gray-600 relative">
              <Bell size={18} />
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-primary shadow-sm"></span>
            </button>
            <button className="p-1.5 rounded-md hover:bg-gray-light text-gray-600">
              <HelpCircle size={18} />
            </button>
            <button className="ml-2 flex items-center">
              <div className="w-8 h-8 rounded-full border border-gray-medium/30 flex items-center justify-center text-primary">
                <User size={16} />
              </div>
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex flex-col flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
