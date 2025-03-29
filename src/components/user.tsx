import { Building, ChevronDown, LogOut, Settings, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NewUnifiedMenuProps {
  organizations: any[];
  currentOrganization: any | null;
  onSelectOrganization: (org: any) => void;
  user: {
    name: string;
    image?: string;
  };
  onLogout: () => void;
}

export function NewUnifiedMenu({
  organizations,
  currentOrganization,
  onSelectOrganization,
  user,
  onLogout,
}: NewUnifiedMenuProps) {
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

  const filteredOrganizations = organizations.filter((org) =>
    org.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-3 px-4 py-2 bg-white rounded-2xlborder-gray-200 hover:border-gray-300 transition-all duration-200 cursor-pointer"
      >
        {/* Organization Section */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 group-hover:from-blue-100 group-hover:to-indigo-100 transition-colors">
            <img
              src="https://storage.googleapis.com/banners_collections/olimpica.lgoo.png"
              alt=""
              className="rounded-xl"
            />
            {/* {currentOrganization ? (
              <span className="text-base font-semibold text-indigo-700">
                {currentOrganization.name.charAt(0).toUpperCase()}
              </span>
            ) : (
              <Building className="w-5 h-5 text-indigo-600" />
            )} */}
          </div>
          <span className="text-sm font-medium text-gray-700">
            {currentOrganization?.name || "Seleccionar"}
          </span>
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-gray-200" />

        {/* User Section */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-gray-200">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-base font-semibold text-purple-700">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">
              {user.name}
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
            className="absolute right-0 w-80 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
          >
            {/* Search Organizations */}
            <div className="p-3 border-b border-gray-100">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar organización..."
                className="w-full px-3 py-2 text-sm bg-gray-50 rounded-lg border-0 focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
              />
            </div>

            {/* Organizations List */}
            <div className="max-h-64 overflow-y-auto">
              {filteredOrganizations.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500">
                  No se encontraron organizaciones
                </div>
              ) : (
                <div className="p-2">
                  {filteredOrganizations.map((org) => (
                    <button
                      key={org.id}
                      onClick={() => {
                        onSelectOrganization(org);
                        setIsOpen(false);
                        setSearchTerm("");
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        currentOrganization?.id === org.id
                          ? "bg-indigo-50 text-indigo-700"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <div
                        className={`flex items-center justify-center w-8 h-8 rounded-lg ${
                          currentOrganization?.id === org.id
                            ? "bg-indigo-100"
                            : "bg-gray-100"
                        }`}
                      >
                        <span className="text-sm font-medium">
                          {org.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="font-medium">{org.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Menu Options */}
            <div className="border-t border-gray-100 p-2">
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <User size={16} /> Perfil
              </a>
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Settings size={16} /> Configuración
              </a>
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={16} /> Cerrar sesión
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
