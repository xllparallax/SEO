import { ArrowUpDown, TrendingUp, TrendingDown } from "lucide-react";
import type { PagePerformance } from "../../types/analytics";

interface TopPagesTableProps {
  pages: PagePerformance[];
  title: string;
  sortBy: "clicks" | "impressions" | "ctr" | "position";
  sortOrder: "asc" | "desc";
  onSort: (field: "clicks" | "impressions" | "ctr" | "position") => void;
}

export default function TopPagesTable({
  pages,
  title,
  sortBy,
  sortOrder,
  onSort,
}: TopPagesTableProps) {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const formatCtr = (ctr: number): string => {
    return `${Number(ctr).toFixed(1)}%`;
  };

  const formatPosition = (position: number): string => {
    return Number(position).toFixed(1);
  };

  const getSortIcon = (field: string) => {
    if (sortBy !== field) return <ArrowUpDown className="h-3 w-3" />;
    return sortOrder === "asc" ? (
      <TrendingUp className="h-3 w-3" />
    ) : (
      <TrendingDown className="h-3 w-3" />
    );
  };

  const getPageTypeLabel = (pageType: string) => {
    switch (pageType) {
      case "home_post":
        return "Home Post";
      case "post_category":
        return "Categoría de Posts";
      case "post":
        return "Post";
      case "business_category":
        return "Categoría de Negocio";
      case "product":
        return "Producto";
      default:
        return "Desconocido";
    }
  };

  const getPageTypeColor = (pageType: string) => {
    switch (pageType) {
      case "home_post":
        return "bg-blue-100 text-blue-800";
      case "post_category":
        return "bg-indigo-100 text-indigo-800";
      case "post":
        return "bg-purple-100 text-purple-800";
      case "business_category":
        return "bg-green-100 text-green-800";
      case "product":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Página
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <button
                  onClick={() => onSort("clicks")}
                  className="flex items-center space-x-1 hover:text-gray-700"
                >
                  <span>Clicks</span>
                  {getSortIcon("clicks")}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <button
                  onClick={() => onSort("impressions")}
                  className="flex items-center space-x-1 hover:text-gray-700"
                >
                  <span>Impresiones</span>
                  {getSortIcon("impressions")}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <button
                  onClick={() => onSort("ctr")}
                  className="flex items-center space-x-1 hover:text-gray-700"
                >
                  <span>CTR</span>
                  {getSortIcon("ctr")}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <button
                  onClick={() => onSort("position")}
                  className="flex items-center space-x-1 hover:text-gray-700"
                >
                  <span>Posición</span>
                  {getSortIcon("position")}
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {pages.map((page) => (
              <tr key={page.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-gray-900">
                        {page.name}
                      </p>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getPageTypeColor(
                          page.pageType
                        )}`}
                      >
                        {getPageTypeLabel(page.pageType)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 truncate max-w-xs">
                      {page.url}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">
                      {formatNumber(page.clicks)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">
                      {formatNumber(page.impressions)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">
                      {formatCtr(page.ctr)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">
                      #{formatPosition(page.position)}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No hay datos disponibles</p>
        </div>
      )}
    </div>
  );
}
