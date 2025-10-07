import { Search, Filter, SortAsc, SortDesc } from "lucide-react";

interface Tab {
  id: string;
  label: string;
  count: number;
}

interface PostsFiltersProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  sortOptions: { value: string; label: string }[];
  showFilters?: boolean;
}

export function PostsFilters({
  tabs,
  activeTab,
  onTabChange,
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  sortOptions,
  showFilters = true,
}: PostsFiltersProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm"
            }`}
          >
            {tab.label}
            <span
              className={`ml-3 px-2.5 py-1 rounded-full text-xs font-semibold ${
                activeTab === tab.id
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Filtros y búsqueda */}
      {showFilters && (
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Búsqueda */}
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Buscar posts..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 focus:bg-white"
            />
          </div>

          {/* Ordenamiento */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Filter size={18} className="text-gray-400" />
            </div>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="appearance-none pl-12 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 focus:bg-white cursor-pointer min-w-[180px]"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              {sortBy.includes("asc") ? (
                <SortAsc size={18} className="text-gray-400" />
              ) : (
                <SortDesc size={18} className="text-gray-400" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
