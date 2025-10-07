import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MoreVertical,
  Edit,
  Eye,
  BarChart3,
  MousePointer,
  Target,
  Calendar,
} from "lucide-react";

interface HomePost {
  id: string;
  name: string;
  description: string;
  slug: string;
  status: "draft" | "published";
  updatedAt: string;
  metrics: {
    totalClicks: number;
    totalImpressions: number;
    averageCtr: number;
    averagePosition: number;
  };
}

interface HomePostCardProps {
  homePost: HomePost;
}

const formatNumber = (num: number): string => {
  return num.toLocaleString();
};

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export default function HomePostCard({ homePost }: HomePostCardProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <Link to={`/posts?home=${homePost.slug}`} className="block">
      <div className="group bg-white rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all duration-200 cursor-pointer">
        {/* Header con más espacio */}
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-semibold text-gray-900 truncate">
                {homePost.name}
              </h3>
              <span className="text-xs text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded text-[10px] font-medium">
                Home
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShowDropdown(!showDropdown);
                  }}
                  className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <MoreVertical size={16} />
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    <div className="py-1">
                      <Link
                        to={`/posts/home/${homePost.slug}/edit`}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowDropdown(false)}
                      >
                        <Edit className="h-4 w-4 mr-3" />
                        Editar
                      </Link>
                      <Link
                        to={`/posts/home/${homePost.slug}/preview`}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowDropdown(false)}
                      >
                        <Eye className="h-4 w-4 mr-3" />
                        Vista Previa
                      </Link>
                      <Link
                        to="/analytics"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowDropdown(false)}
                      >
                        <BarChart3 className="h-4 w-4 mr-3" />
                        Analíticas
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Fecha y estado en la misma línea con más espacio */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center text-xs text-gray-500">
              <Calendar size={12} className="mr-1" />
              {formatDate(homePost.updatedAt)}
            </div>
            <div className="flex items-center space-x-1">
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  homePost.status === "published"
                    ? "bg-green-500"
                    : "bg-yellow-500"
                }`}
              ></div>
              <span className="text-xs text-gray-500 capitalize">
                {homePost.status}
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
            {homePost.description}
          </p>
        </div>

        {/* Métricas */}
        <div className="px-4 pb-3">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-gray-50 rounded-lg p-2">
              <div className="flex items-center justify-center mb-1">
                <MousePointer size={12} className="text-green-600 mr-1" />
                <span className="text-xs font-medium text-gray-700">
                  Clicks
                </span>
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {formatNumber(homePost.metrics.totalClicks)}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2">
              <div className="flex items-center justify-center mb-1">
                <Eye size={12} className="text-blue-600 mr-1" />
                <span className="text-xs font-medium text-gray-700">Views</span>
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {formatNumber(homePost.metrics.totalImpressions)}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2">
              <div className="flex items-center justify-center mb-1">
                <Target size={12} className="text-purple-600 mr-1" />
                <span className="text-xs font-medium text-gray-700">CTR</span>
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {homePost.metrics.averageCtr.toFixed(1)}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
