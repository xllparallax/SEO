import { useState } from "react";
import { Plus, Hash, X } from "lucide-react";
import { InputText, Label } from "./input";

interface KeywordInputProps {
  label?: string;
  keywords: string[];
  onAddKeyword: (keyword: string) => void;
  onRemoveKeyword: (keyword: string) => void;
  placeholder?: string;
}

export function KeywordInput({
  keywords,
  onAddKeyword,
  onRemoveKeyword,
  placeholder = "Agregar keyword",
  label,
}: KeywordInputProps) {
  const [customKeyword, setCustomKeyword] = useState<string>("");

  const handleAddKeyword = () => {
    const trimmedKeyword = customKeyword.trim();
    if (trimmedKeyword && !keywords.includes(trimmedKeyword)) {
      onAddKeyword(trimmedKeyword);
      setCustomKeyword("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddKeyword();
    }
  };

  console.log({ keywords });

  return (
    <div>
      <Label>{label ?? "Keywords"}</Label>
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="flex-1">
            <InputText
              value={customKeyword}
              onChange={(e) => setCustomKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
            />
          </div>
          <button
            onClick={handleAddKeyword}
            className="px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 cursor-pointer"
            aria-label="Agregar keyword"
          >
            <Plus className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        {keywords.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm"
              >
                <Hash className="w-4 h-4" />
                {keyword}
                <button
                  onClick={() => onRemoveKeyword(keyword)}
                  className="ml-1 text-indigo-400 hover:text-indigo-600 cursor-pointer"
                  aria-label={`Eliminar keyword ${keyword}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
