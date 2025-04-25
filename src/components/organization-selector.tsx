/* eslint-disable @typescript-eslint/no-explicit-any */
import { Building, Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Span } from "./ui/span";

interface OrganizationSelectorProps {
  organizations: any[];
  currentOrganization: any | null;
  onSelect: (org: any) => void;
}

export function OrganizationSelector({
  organizations,
  currentOrganization,
  onSelect,
}: OrganizationSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const filteredOrganizations = organizations.filter((org) =>
    org.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-2 w-full p-1 px-4 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-all duration-200 group cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-50 group-hover:bg-gray-100 transition-colors">
            <Building className="w-4 h-4 text-gray-600" />
          </div>
          <div className="flex flex-col items-start">
            <Span className="text-sm">Organización</Span>
            <Span className="text-sm">
              {currentOrganization?.name || "Seleccionar organización"}
            </Span>
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
            isOpen ? "transform rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-2">
            <div className="relative">
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar organización..."
                className="w-full px-3 py-2 text-sm bg-gray-50 border-0 rounded-lg focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
              />
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto">
            {filteredOrganizations.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500">
                No se encontraron organizaciones
              </div>
            ) : (
              <div className="py-1">
                {filteredOrganizations.map((org) => (
                  <button
                    key={org.id}
                    onClick={() => {
                      onSelect(org);
                      setIsOpen(false);
                      setSearchTerm("");
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-gray-50 transition-colors ${
                      currentOrganization?.id === org.id ? "bg-blue-50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex items-center justify-center w-8 h-8 rounded-lg ${
                          currentOrganization?.id === org.id
                            ? "bg-blue-100"
                            : "bg-gray-50"
                        }`}
                      >
                        <span className="text-sm font-medium">
                          {org.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span
                        className={`font-medium ${
                          currentOrganization?.id === org.id
                            ? "text-blue-600"
                            : "text-gray-700"
                        }`}
                      >
                        {org.name}
                      </span>
                    </div>
                    {currentOrganization?.id === org.id && (
                      <Check className="w-4 h-4 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
