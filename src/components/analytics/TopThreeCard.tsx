import { TrendingUp, Award, Medal } from "lucide-react";
import type { PagePerformance, QueryAnalysis } from "../../types";

interface TopThreeCardProps {
  title: string;
  type: "pages" | "queries";
  data: PagePerformance[] | QueryAnalysis[];
}

export default function TopThreeCard({ title, type, data }: TopThreeCardProps) {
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
    return `${ctr.toFixed(1)}%`;
  };

  const formatPosition = (position: number): string => {
    return position.toFixed(1);
  };

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Award className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <TrendingUp className="h-5 w-5 text-blue-500" />;
    }
  };

  const getRankColor = (position: number) => {
    switch (position) {
      case 1:
        return "bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200";
      case 2:
        return "bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200";
      case 3:
        return "bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200";
      default:
        return "bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200";
    }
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

  const getIntentLabel = (intent?: string) => {
    switch (intent) {
      case "informational":
        return "Informativo";
      case "transactional":
        return "Transaccional";
      case "navigational":
        return "Navegacional";
      default:
        return "-";
    }
  };

  const getIntentColor = (intent?: string) => {
    switch (intent) {
      case "informational":
        return "bg-blue-100 text-blue-800";
      case "transactional":
        return "bg-green-100 text-green-800";
      case "navigational":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const topThree = data.slice(0, 3);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>

      <div className="space-y-4">
        {topThree.map((item, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-2 ${getRankColor(
              index + 1
            )} transition-all duration-200 hover:shadow-md`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-white rounded-full border-2 border-current">
                  {getRankIcon(index + 1)}
                </div>

                <div className="flex-1">
                  {type === "pages" ? (
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="text-sm font-semibold text-gray-900">
                          {(item as PagePerformance).name}
                        </p>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getPageTypeColor(
                            (item as PagePerformance).pageType
                          )}`}
                        >
                          {getPageTypeLabel((item as PagePerformance).pageType)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate max-w-xs">
                        {(item as PagePerformance).url}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="text-sm font-semibold text-gray-900">
                          {(item as QueryAnalysis).query}
                        </p>
                        {(item as QueryAnalysis).intent && (
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getIntentColor(
                              (item as QueryAnalysis).intent
                            )}`}
                          >
                            {getIntentLabel((item as QueryAnalysis).intent)}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="text-center">
                    <p className="font-semibold text-gray-900">
                      {formatNumber(item.clicks)}
                    </p>
                    <p className="text-xs text-gray-500">clicks</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-gray-900">
                      {formatCtr(item.ctr)}
                    </p>
                    <p className="text-xs text-gray-500">CTR</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-gray-900">
                      #{formatPosition(item.position)}
                    </p>
                    <p className="text-xs text-gray-500">posición</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
