import { Link } from "@tanstack/react-router";
import { useAuth } from "../../context/auth";
import { apiClient } from "../../http";
import { ICON_SIZE } from "../../const";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { ChevronDown, LogOut, User } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";

export function UserProfileDropdown({
  collapsed,
}: {
  collapsed: boolean | undefined;
}) {
  const { t } = useTranslation(["common", "auth"]);
  const { data } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { mutate } = useMutation({
    mutationKey: ["logout"],
    mutationFn: async () => {
      await apiClient.post("/auth/logout", {}, { withCredentials: true });
    },
    onSuccess: () => {
      window.location.href = "/";
    },
  });

  const handleLogout = useCallback(() => {
    mutate();
  }, [mutate]);

  const toggleDropdown = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setTimeout(() => setIsOpen(false), 0);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleDropdownClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={toggleDropdown} className="w-full cursor-pointer">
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
            <div className="relative flex items-center justify-center h-14 w-8 flex-shrink-0 rounded-full ">
              <div className="bg-white rounded-full w-8 h-8">
                <span className="text-base font-semibold text-purple-700">
                  {data?.user?.name?.charAt(0).toUpperCase()}
                </span>
                <div className="absolute bottom-3 right-0.5 w-2 h-2 bg-green-500 rounded-full" />
              </div>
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
              className={`text-gray-400 flex-shrink-0 transition-transform ml-2 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        )}
      </button>

      {isOpen && !collapsed && (
        <div
          className="absolute left-0 trasition-all duration-600 mt-2 w-56 bg-white rounded-lg shadow-lg py-1 z-10 border border-gray-200"
          onClick={handleDropdownClick}
        >
          <div className="flex flex-col gap-0.5 px-4 py-3 border-b border-gray-100">
            <div className="text-neutral-800 text-xs font-bold truncate">
              {data?.user?.name}
            </div>
            <div className="text-[10px] text-neutral-500 truncate">
              {data?.user?.email}
            </div>
          </div>

          <div className="px-1 rounded border-t text-xs border-gray-100">
            <Link
              to="/user/profile"
              className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 w-full text-left cursor-pointer"
              onClick={closeDropdown}
            >
              <User size={ICON_SIZE} />
              <span className="text-xs">{t("common:navigation.profile")}</span>
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left cursor-pointer"
            >
              <LogOut size={ICON_SIZE} />
              <span className="text-xs">{t("auth:logout.button")}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
