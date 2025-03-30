import { Avatar } from "../ui/avatar";
import { authClient } from "../../../lib/auth-client";
import { SuccessNotification } from "../alerts";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";
import { LogOut, Settings, User, ChevronDown } from "lucide-react";

const UserMenu: React.FC = () => {
  const { data: session, isPending } = authClient.useSession();
  console.log("session: ", session)
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          SuccessNotification({ message: "Has cerrado sesión correctamente." });
          setTimeout(() => {
            window.location.href = "/login";
          }, 700);
        },
      },
    });
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-3 focus:outline-none cursor-pointer"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {isPending ? (
          <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
        ) : (
          <Avatar image={session?.user.image} size={8} />
        )}

        <div className="flex items-center justify-center gap-2">
          {isPending ? (
            <div className="hidden md:inline-block w-20 h-4 bg-gray-200 animate-pulse rounded" />
          ) : (
            <span className="hidden  text-gray-700 md:inline-block text-sm">
              {session?.user?.name}
            </span>
          )}
          <ChevronDown
            size={16}
            className={`${isOpen ? "rotate-180" : ""} transition-all`}
          />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
            className="absolute right-0 mt-5 p-2 w-48 text-sm bg-white border border-gray-200 rounded-lg shadow-md"
          >
            <a
              href="#"
              className="flex items-center gap-3 rounded-sm px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              <User size={16} /> Perfil
            </a>
            <a
              href="#"
              className="flex items-center gap-3 rounded-sm px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              <Settings size={16} /> Configuración
            </a>
            <button
              className="w-full flex items-center gap-3 rounded-sm text-left px-4 py-2 cursor-pointer text-red-600 hover:bg-red-100"
              onClick={handleLogout}
            >
              <LogOut size={16} /> Cerrar sesión
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserMenu;
