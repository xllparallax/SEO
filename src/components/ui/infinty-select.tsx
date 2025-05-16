import { X } from "lucide-react";
import { Button } from "./button";
import { useEffect, useRef, useState } from "react";

export interface Option {
  value: string;
  label: string;
}

export interface InfiniteSelectProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  maxHeight?: string;
  options: Option[];
  isLoading?: boolean;
  onLoadMore: () => void;
}

export function InfiniteSelect({
  value,
  onChange,
  placeholder = "Seleccione una opción",
  className = "",
  maxHeight = "400px",
  options,
  onLoadMore,
}: InfiniteSelectProps) {
  const [open, setOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!listRef.current) return;

    const { scrollHeight, clientHeight } = listRef.current;
    if (scrollHeight <= clientHeight) {
      onLoadMore();
    }
    // eslint-disable-next-line
  }, [options]);

  const handleScroll = () => {
    if (!listRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = listRef.current;

    if (scrollTop + clientHeight >= scrollHeight - 10) {
      onLoadMore();
    }
  };

  const handleOptionClick = (option: Option) => {
    setOpen(false);
    onChange(option.value);
  };

  const handleClearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
  };

  return (
    <div className={className}>
      <div ref={selectRef} className="relative w-full">
        <div
          onClick={() => setOpen((prev) => !prev)}
          className="w-24 p-1.5 flex justify-between items-center cursor-pointer text-xs text-gray-400 line-clamp-1"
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
              className={`w-4 h-4 transition-transform ${
                open ? "rotate-180" : ""
              }`}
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
        </div>

        {open && (
          <div
            ref={listRef}
            onScroll={handleScroll}
            className="absolute z-20 mt-1 w-52 bg-white border border-gray-200 rounded-md shadow-md overflow-y-auto"
            style={{ maxHeight }}
          >
            {options.map((option) => (
              <div
                key={option.value}
                onClick={() => handleOptionClick(option)}
                className={`px-3 py-2 text-xs text-gray-600 cursor-pointer hover:bg-gray-50 capitalize ${
                  value === option.value ? "bg-gray-100" : ""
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
