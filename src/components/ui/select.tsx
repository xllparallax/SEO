import { X, ChevronDown } from "lucide-react";
import { Button } from "./button";
import { useState, useRef, useEffect } from "react";

export interface Option {
  value: string;
  label: string;
}

export interface SelectProps {
  absolute?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  maxHeight?: string;
  placement?: "bottom" | "top" | "left" | "right";
  width?: string;
  disabled?: boolean;
  searchable?: boolean;
  closeOnSelect?: boolean;
  showClearButton?: boolean;
}

export function Select({
  absolute = "",
  options,
  value,
  onChange,
  placeholder = "Seleccione una opción",
  className = "",
  maxHeight = "400px",
  placement = "bottom",
  width = "w-52",
  disabled = false,
  searchable = false,
  closeOnSelect = true,
  showClearButton = true,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const selectRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedOption = options.find((opt) => opt.value === value);

  const filteredOptions = searchable
    ? options.filter((option) =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (open && searchable && inputRef.current) {
      inputRef.current.focus();
    }

    if (!open) {
      setSearchTerm("");
    }
  }, [open, searchable]);

  const handleOptionClick = (option: Option) => {
    if (closeOnSelect) {
      setOpen(false);
    }
    return onChange(option.value);
  };

  const handleClearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
  };

  const getDropdownPositionClasses = () => {
    switch (placement) {
      case "top":
        return "bottom-full mb-1";
      case "left":
        return "right-full mr-1 top-0";
      case "right":
        return "left-full ml-1 top-0";
      case "bottom":
      default:
        return "top-full mt-2";
    }
  };

  return (
    <div className={`${absolute !== "" ? absolute : ""} text-xs`}>
      <div
        ref={selectRef}
        className={`relative rounded-lg inline-block border border-gray-200 dark:border-none bg-[#fbfbff] dark:bg-gray-900 px-1.5 py-1 ${className} ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <div
          onClick={() => !disabled && setOpen(!open)}
          className={`rounded p-1.5 flex justify-between items-center text-gray-400 line-clamp-1 ${
            disabled ? "cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          <span className="line-clamp-1 text-gray-500 dark:text-gray-200">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <div className="flex items-center space-x-1">
            {selectedOption && showClearButton && !disabled && (
              <Button
                onClick={handleClearSelection}
                className="p-1 text-gray-400 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 leading-none cursor-pointer rounded-full"
                aria-label="Remover producto"
              >
                <X size={13} />
              </Button>
            )}
            <ChevronDown
              size={16}
              className={`transition-transform text-gray-400 duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>

        {open && (
          <div
            className={`absolute z-20 ${width} bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm ${getDropdownPositionClasses()}`}
            style={{ maxHeight, overflowY: "auto" }}
          >
            {searchable && (
              <div className="p-2 border-b border-gray-100 dark:border-gray-700">
                <input
                  ref={inputRef}
                  type="text"
                  className="w-full p-1 text-sm border border-gray-200 rounded"
                  placeholder="Buscar..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}

            {filteredOptions.length === 0 ? (
              <div className="p-3 text-xs text-gray-500 dark:text-gray-200 text-center">
                No hay opciones disponibles
              </div>
            ) : (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  onClick={() => handleOptionClick(option)}
                  className={`p-3 text-xs cursor-pointer capitalize ${
                    option.value === value
                      ? "bg-indigo-50 text-indigo-500 font-semibold dark:bg-indigo-900 dark:text-indigo-500"
                      : "bg-white text-gray-500 hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
                  }`}
                >
                  {option.label}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
