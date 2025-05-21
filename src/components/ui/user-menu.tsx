import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../context/auth";
import { Box, ChevronDown, LogOut, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { apiClient } from "../../http";
import { Link } from "@tanstack/react-router";
import { Can } from "../can";
import { ICON_SIZE } from "../../const";

export function UserMenu() {
  const { data } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { mutate } = useMutation({
    mutationKey: ["logout"],
    mutationFn: async () => {
      await apiClient.post("/auth/logout", {}, { withCredentials: true });
    },
    onSuccess: () => {
      window.location.href = "/";
    },
  });

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleLogout = () => {
    closeMenu();
    mutate();
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-3 p-4 rounded-2xl border-gray-200 hover:border-gray-300 transition-all duration-200 cursor-pointer"
      >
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
              className={` text-gray-400 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
              size={ICON_SIZE}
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
            <div className="border-t border-gray-100 p-2 text-xs">
              <Link
                to="/user/profile"
                className="flex items-center gap-3 p-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <User size={ICON_SIZE} /> Perfil
              </Link>
              <Can role={["admin", "super_admin"]}>
                <Link
                  to="/admin/users"
                  className="flex items-center gap-3 p-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <Box size={ICON_SIZE} />
                  Administración
                </Link>
              </Can>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 p-2.5 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut size={ICON_SIZE} /> Cerrar sesión
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
