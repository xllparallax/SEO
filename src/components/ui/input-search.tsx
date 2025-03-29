import { Search, X } from "lucide-react";
import { InputText } from "./input";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  searchQuery: string;
  onClear?: () => void;
}

export function InputSearch({ searchQuery, onClear, ...props }: InputProps) {
  return (
    <div className="relative">
      <InputText
        {...props}
        value={searchQuery}
        className="pl-9 pr-4 py-1.5 w-64 text-xs"
      />
      <Search size={16} className="absolute left-3 top-2 text-gray-400" />
      {searchQuery && (
        <button
          onClick={onClear}
          className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
