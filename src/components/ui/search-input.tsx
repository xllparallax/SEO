import { Search, X } from "lucide-react";
import { Button } from "./button";
import { InputText } from "./input-text";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  searchQuery: string;
  onClear?: () => void;
  bgInput?: string;
}

export function InputSearch({
  searchQuery,
  onClear,
  bgInput,
  ...props
}: InputProps) {
  return (
    <div className="relative">
      <InputText
        {...props}
        value={searchQuery}
        className={`pl-9 pr-4 py-2 w-64 text-xs border-none bg-gray-50 ${bgInput}`}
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
