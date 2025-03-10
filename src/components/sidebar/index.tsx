import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { MdMenu, MdClose } from "react-icons/md";

export interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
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
}

export function Sidebar({ navItems, organization, user }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 text-white p-2 rounded-md bg-[#222730]"
      >
        {isOpen ? (
          <MdClose className="w-6 h-6" />
        ) : (
          <MdMenu className="w-6 h-6" />
        )}
      </button>

      {/* Sidebar en escritorio */}
      <aside className="hidden lg:block left-0 w-64 h-screen bg-gray-900 text-white p-6">
        <SidebarContent
          navItems={navItems}
          organization={organization}
          user={user}
        />
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 w-64 h-screen bg-gray-900 text-white p-6 z-50 transform transition-transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >
        <SidebarContent
          navItems={navItems}
          organization={organization}
          user={user}
        />
      </aside>
    </>
  );
}

function SidebarContent({ navItems, organization, user }: SidebarProps) {
  const navigate = useNavigate();

  const goToHome = () => {
    navigate({ to: "/" });
  };

  return (
    <>
      <button
        className="flex items-center gap-2 mb-8 cursor-pointer"
        type="button"
        onClick={goToHome}
      >
        {organization.logoUrl ? (
          <img
            src={organization.logoUrl}
            alt={organization.name}
            className="w-8 h-8 rounded-lg"
          />
        ) : (
          <div className="w-8 h-8 bg-gradient-to-r from-teal-400 to-teal-600 rounded-lg" />
        )}
        <div>
          <h1 className="text-xl font-bold">{organization.name}</h1>
          {organization.description && (
            <p className="text-xs text-gray-400">{organization.description}</p>
          )}
        </div>
      </button>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              location.pathname === item.path
                ? "bg-gray-800 text-white"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {user && (
        <div className="absolute bottom-8 left-6 right-6">
          <div className="flex items-center gap-3 px-4 py-3">
            <img
              src={
                user.avatarUrl ||
                "https://v0.dev/placeholder.svg?height=40&width=40"
              }
              alt="Profile"
              className="w-10 h-10 rounded-lg"
            />
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-gray-400">{user.role}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
