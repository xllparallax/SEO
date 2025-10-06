import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Tag,
  HardDrive,
  Home,
  Network,
  ShoppingCart,
} from "lucide-react";

export default function Sidebar() {
  const navigation = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Contenido", href: "/content", icon: FileText },
    { name: "E-commerce", href: "/ecommerce", icon: ShoppingCart },
    { name: "Plantillas", href: "/templates", icon: LayoutDashboard },
    { name: "Keywords", href: "/keywords", icon: Tag },
    { name: "Assets", href: "/assets", icon: HardDrive },
    { name: "Arquitectura", href: "/architecture", icon: Network },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="mt-6 px-3">
        <div className="space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  isActive
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
