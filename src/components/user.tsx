import { authClient } from "../../lib/auth-client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Box, ChevronDown, LogOut, Settings, User } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function NewUnifiedMenu() {
  const { data } = authClient.useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-3 p-4 rounded-2xl border-gray-200 hover:border-gray-300 transition-all duration-200 cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-6 h-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 group-hover:from-blue-100 group-hover:to-indigo-100 transition-colors">
            <img
              src="https://storage.googleapis.com/banners_collections/olimpica.lgoo.png"
              alt=""
              className="rounded-full"
            />
          </div>
          <span className="text-xs font-medium text-gray-700">
            {/* {data?.user?.organizations?.[0].name} */}
          </span>
        </div>

        <div className="h-6 w-px bg-gray-200" />

        <div className="flex items-center gap-3">
          <div className="w-6 h-6 overflow-hidden">
            {data?.user?.image ? (
              <img
                src={data?.user?.image}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-base font-semibold text-purple-700">
                  {data?.user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-700">
              {data?.user?.name}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 w-64 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-10"
          >
            <div className="p-3 border-b border-gray-100">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar organización..."
                className="w-full px-3 py-2 text-xs bg-gray-50 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
              />
            </div>

            <div className="max-h-64 overflow-y-auto">
              {/* {data?.user?.organizations?.map((organization: any) => (
                <button
                  key={organization.id}
                  onClick={() => {}}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    currentOrganization?.id === organization.id
                      ? "bg-indigo-50 text-indigo-700"
                      : "hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  <div
                    className={`flex items-center justify-center w-6 h-6 rounded-lg ${
                      currentOrganization?.id === organization.id
                        ? "bg-indigo-100"
                        : "bg-gray-100"
                    }`}
                  >
                    <span className="text-xs font-medium">
                      {organization.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs font-medium">
                    {organization.name}
                  </span>
                </button>
              ))} */}
            </div>

            <div className="border-t border-gray-100 p-2 text-xs">
              <Link
                to="/user/profile"
                className="flex items-center gap-3 p-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <User size={14} /> Perfil
              </Link>
              {data?.user?.role === "super_admin" && (
                <Link
                  to="/super_admin/dashboard"
                  className="flex items-center gap-3 p-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Box size={14} />
                  Administración Global
                </Link>
              )}
              {/* <a
                href="#"
                className="flex items-center gap-3 p-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
              </a> */}

              {/* <a
                href="#"
                className="flex items-center gap-3 p-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Settings size={14} /> Administrador
              </a> */}
              {data?.user?.role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  className="flex items-center gap-3 p-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Box size={14} />
                  Administración
                </Link>
              )}
              <button
                onClick={() => {
                  authClient.signOut().then(() => {
                    window.location.reload();
                  });
                }}
                className="w-full flex items-center gap-3 p-2.5 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut size={14} /> Cerrar sesión
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
