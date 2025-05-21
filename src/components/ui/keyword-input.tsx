import { useState } from "react";
import { Plus, Hash, X } from "lucide-react";
import { Label } from "./label";
import { InputText } from "./input-text";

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
  placeholder = "Agregar keywords (opcional)...",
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

  return (
    <div>
      <Label>{label ?? "Keywords"}</Label>
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="flex-1 transition-all duration-300 ease-in-out hover:shadow-sm">
            <InputText
              value={customKeyword}
              className="border-none text-xs bg-gray-50 transition-all duration-300 ease-in-out focus:bg-gray-100"
              onChange={(e) => setCustomKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
            />
          </div>
          <button
            onClick={handleAddKeyword}
            className="px-2 py-2 bg-gray-50 hover:bg-gray-100 rounded-full cursor-pointer transition-all duration-300 ease-in-out transform"
            aria-label="Agregar keyword"
          >
            <Plus
              size={17}
              className="text-gray-400 hover:text-indigo-500 transition-colors duration-300 ease-in-out"
            />
          </button>
        </div>

        {keywords.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {keywords.map((keyword, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-500 rounded-full text-xs font-medium border border-indigo-50 transition-all duration-300 ease-in-out"
              >
                <Hash
                  size={11}
                  className="text-indigo-300 transition-colors duration-300 ease-in-out group-hover:text-indigo-400"
                />
                {keyword}
                <button
                  onClick={() => onRemoveKeyword(keyword)}
                  className="ml-1 flex items-center justify-center w-3 h-3 rounded-full bg-indigo-100 text-indigo-500 transition-all duration-300 ease-in-out  hover:text-indigo-700 hover:shadow-inner transform hover:scale-110"
                  aria-label={`Eliminar keyword ${keyword}`}
                >
                  <X size={10} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeOut {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(5px);
          }
        }

        .flex-wrap > span {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
