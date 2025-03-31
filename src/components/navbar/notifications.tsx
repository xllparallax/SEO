import { motion, AnimatePresence } from "framer-motion";
// import { Bell, CheckCircle, XCircle } from "lucide-react";
import { Bell } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

// interface Notification {
//   id: number;
//   message: string;
//   type: "success" | "error";
//   read: boolean;
// }

export const Notifications: React.FC = () => {
  const menuRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  // const [notifications, setNotifications] = useState<Notification[]>([]);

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

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex items-center cursor-pointer text-gray-600 hover:text-gray-800 focus:outline-none"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Bell size={20} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
            className="absolute right-0 mt-6 w-72 bg-white border border-gray-200 rounded-lg shadow-md"
          >
            <div className="max-h-64 overflow-y-auto p-2">
              {/* {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`flex items-center gap-3 px-4 py-2 text-sm ${
                      notification.read
                        ? "text-gray-500"
                        : "text-gray-800 font-medium"
                    } hover:bg-gray-100`}
                  >
                    {notification.type === "success" ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <XCircle size={16} className="text-red-500" />
                    )}
                    <span>{notification.message}</span>
                  </div>
                ))
              ) : (
                <p className="px-4 py-2 text-sm text-gray-500">
                  No hay notificaciones
                </p>
              )} */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
