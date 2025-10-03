import { Link } from "react-router-dom";
import { Tag } from "lucide-react";

interface KeywordTagProps {
  keywordText: string;
  keywordVolume?: number;
  className?: string;
}

const formatNumber = (num: number): string => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

export default function KeywordTag({
  keywordText,
  keywordVolume,
  className = "",
}: KeywordTagProps) {
  return (
    <Link
      to={`/keywords/${keywordText.toLowerCase().replace(/\s+/g, "-")}`}
      className={`inline-flex items-center px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 rounded-md transition-colors cursor-pointer ${className}`}
    >
      <Tag className="h-3 w-3 mr-1" />
      <span className="text-xs font-medium">{keywordText}</span>
      {keywordVolume && (
        <span className="ml-1 text-xs text-gray-500">
          ({formatNumber(keywordVolume)})
        </span>
      )}
    </Link>
  );
}
