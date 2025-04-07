import { X } from "lucide-react";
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
}

export function Select({
  absolute = "",
  options,
  value,
  onChange,
  placeholder = "Seleccione una opción",
  className = "",
  maxHeight = "400px",
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const selectRef = useRef(null);
  const selectedOption = options.find((opt) => opt.value === value);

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

  const handleOptionClick = (option: Option) => {
    setOpen(false);
    return onChange(option.value);
  };

  const handleClearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
  };

  return (
    <div className={`${absolute !== "" ? absolute : ""}`}>
      <div
        ref={selectRef}
        className={`relative rounded-md inline-block border-none ${className}`}
      >
        <div
          onClick={() => setOpen(!open)}
          className="rounded p-1.5 cursor-pointer flex justify-between items-center text-gray-400 line-clamp-1"
        >
          <span className="line-clamp-1">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <div className="flex items-center space-x-1">
            {selectedOption && (
              <Button
                onClick={handleClearSelection}
                className="p-1 text-gray-400 bg-transparent hover:bg-gray-100 leading-none cursor-pointer rounded-full"
                aria-label="Remover producto"
              >
                <X size={16} />
              </Button>
            )}
            <svg
              className={`w-4 h-4 transition-transform text-gray-400 duration-200 ${
                open ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        {open && (
          <div
            className="absolute z-20 w-52 mt-1 bg-white border border-gray-200 rounded-md shadow-lg"
            style={{ maxHeight, overflowY: "auto", scrollbarWidth: "none" }}
          >
            {options.map((option) => (
              <div
                key={option.value}
                onClick={() => handleOptionClick(option)}
                className={`p-2 text-xs text-gray-500 cursor-pointer capitalize hover:bg-gray-50 ${
                  option.value === value ? "bg-gray-100" : ""
                }`}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
