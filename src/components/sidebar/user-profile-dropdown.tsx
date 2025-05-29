import { Link } from "@tanstack/react-router";
import { useAuth } from "../../context/auth";
import { apiClient } from "../../http";
import { ICON_SIZE } from "../../const";
import { useMutation } from "@tanstack/react-query";
import { ChevronDown, LogOut, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function UserProfileDropdown({
  collapsed,
}: {
  collapsed: boolean | undefined;
}) {
  const { data } = useAuth();

  const { mutate } = useMutation({
    mutationKey: ["logout"],
    mutationFn: async () => {
      await apiClient.post("/auth/logout", {}, { withCredentials: true });
    },
    onSuccess: () => {
      window.location.href = "/";
    },
  });

  const handleLogout = () => {
    mutate();
  };

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full cursor-pointer"
      >
        {collapsed ? (
          data?.user?.image ? (
            <img
              src={data?.user?.image}
              alt={data?.user?.name}
              loading="lazy"
              draggable="false"
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="relative flex items-center justify-center h-8 w-8 flex-shrink-0 rounded-full bg-white">
              <span className="text-base font-semibold text-purple-700">
                {data?.user?.name?.charAt(0).toUpperCase()}
              </span>
              <div className="absolute bottom-0.5 right-0.5 w-2 h-2 bg-green-500 rounded-full" />
            </div>
          )
        ) : (
          <div className="flex items-center justify-between gap-2.5 h-14 p-3 w-full border rounded-xl border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              {data?.user?.image ? (
                <img
                  src={data?.user?.image}
                  alt={data?.user?.name}
                  loading="lazy"
                  draggable="false"
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="relative flex items-center justify-center h-8 w-8 flex-shrink-0 rounded-full bg-white">
                  <span className="text-base font-semibold text-purple-700">
                    {data?.user?.name?.charAt(0).toUpperCase()}
                  </span>
                  <div className="absolute bottom-0.5 right-0.5 w-2 h-2 bg-green-500 rounded-full" />
                </div>
              )}
              <div className="flex flex-col gap-0.5 items-start min-w-0 overflow-hidden">
                <div className="text-neutral-800 dark:text-gray-300 text-xs font-bold w-full truncate">
                  {data?.user?.name}
                </div>
                <div className="text-[10px] text-neutral-400 dark:text-gray-300 w-full truncate">
                  {data?.user?.email}
                </div>
              </div>
            </div>
            <ChevronDown
              size={16}
              className={`text-gray-400 flex-shrink-0 transition-transform ml-2 ${isOpen ? "rotate-180" : ""}`}
            />
          </div>
        )}
      </button>

      {isOpen && !collapsed && (
        <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-1 z-10 border border-gray-200">
          <div className="flex flex-col gap-0.5 px-4 py-3 border-b border-gray-100">
            <div className="text-neutral-800 text-xs font-bold truncate">
              {data?.user?.name}
            </div>
            <div className="text-[10px] text-neutral-500 truncate">
              {data?.user?.email}
            </div>
          </div>

          {/* <div className="py-1">
            {organizations.map((org) => (
              <button
                key={org.id}
                onClick={() => handleSwitchOrg(org.id)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left"
              >
                <div className="w-5 h-5 rounded-full bg-gray-100"></div>
                <span className="text-neutral-800 text-xs truncate">
                  {org.name}
                </span>
                {org.name === user.organization && (
                  <span className="ml-auto w-2 h-2 bg-green-500 rounded-full"></span>
                )}
              </button>
            ))}
          </div> */}

          <div className="px-1 rounded border-t text-xs border-gray-100">
            {/* <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left">
              <Settings size={15} className="text-gray-500" />
              <span className="text-xs">Configuración</span>
            </button> */}

            <Link
              to="/user/profile"
              className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 w-full text-left cursor-pointer"
            >
              <User size={ICON_SIZE} />
              <span className="text-xs">Perfil</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left cursor-pointer"
            >
              <LogOut size={ICON_SIZE} />
              <span className="text-xs">Cerrar sesión</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
