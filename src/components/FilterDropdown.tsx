import { useState } from "react";
import {
  MoreVertical,
  ShoppingCart,
  TrendingUp,
  Search,
  Heart,
  Star,
  Tag,
} from "lucide-react";

interface FilterDropdownProps {
  currentFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function FilterDropdown({
  currentFilter,
  onFilterChange,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const filters = [
    {
      value: "manual",
      label: "Manual",
      icon: <ShoppingCart className="h-3 w-3" />,
    },
    {
      value: "most_recent",
      label: "Recientes",
      icon: <TrendingUp className="h-3 w-3" />,
    },
    {
      value: "most_viewed",
      label: "Vistos",
      icon: <Search className="h-3 w-3" />,
    },
    {
      value: "most_liked",
      label: "Gustados",
      icon: <Heart className="h-3 w-3" />,
    },
    {
      value: "most_searched",
      label: "Buscados",
      icon: <Search className="h-3 w-3" />,
    },
    {
      value: "best_sellers",
      label: "Vendidos",
      icon: <Star className="h-3 w-3" />,
    },
    {
      value: "promotional",
      label: "Promos",
      icon: <Tag className="h-3 w-3" />,
    },
  ];

  const currentFilterData =
    filters.find((f) => f.value === currentFilter) || filters[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xs text-gray-600 transition-colors"
      >
        {currentFilterData.icon}
        <span className="font-medium">{currentFilterData.label}</span>
        <MoreVertical className="h-3 w-3" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
            <div className="py-1">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => {
                    onFilterChange(filter.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center space-x-2 px-3 py-2 text-xs hover:bg-gray-50 ${
                    currentFilter === filter.value
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700"
                  }`}
                >
                  {filter.icon}
                  <span className="font-medium">{filter.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
