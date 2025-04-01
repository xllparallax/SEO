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
}

export function Select({
  absolute = "",
  options,
  value,
  onChange,
  placeholder = "Seleccione una opción",
  className = "",
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className={`w-full ${absolute !== "" ? absolute : ""}`}>
      <div
        ref={selectRef}
        className={`w-full relative rounded-md inline-block border-none ${className}`}
      >
        <div
          onClick={() => setOpen(!open)}
          className="rounded p-1 cursor-pointer flex justify-between items-center"
        >
          <span className="text-[11px] font-semibold text-gray-600 line-clamp-1">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <svg
            className={`w-4 h-4 transition-transform text-gray-400 duration-200 ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
        {open && (
          <div className="absolute left-0 right-0 mt-3 rounded-md bg-white border border-gray-200 z-10">
            {options.map((option) => (
              <div
                key={option.value}
                onClick={() => handleOptionClick(option)}
                className={`p-2 text-xs text-gray-600 cursor-pointer hover:bg-gray-100 ${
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
