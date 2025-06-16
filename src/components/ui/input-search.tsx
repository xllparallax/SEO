import { Search, X } from "lucide-react";
import { InputText } from "./input";
import { Button } from "./button";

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
        className="pl-9 pr-4 py-2 w-64 text-xs font-medium text-gray-600 border-none bg-gray-50"
      />
      <Search size={16} className="absolute left-3 top-2 text-gray-400" />
      {searchQuery && (
        <Button
          onClick={onClear}
          className="absolute right-3 rounded-full top-1 p-1 bg-transparent hover:bg-gray-100"
        >
          <X size={16} className="text-gray-400" />
        </Button>
      )}
    </div>
  );
}
