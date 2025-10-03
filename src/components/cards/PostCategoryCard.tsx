import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MoreVertical,
  Edit,
  Eye,
  BarChart3,
  Folder,
  FileText,
  Users,
  MousePointer,
  Award,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import KeywordTag from "../KeywordTag";

interface ContentPage {
  id: string;
  name: string;
  type: string;
  description: string;
  icon: React.ReactNode;
  route: string;
  lastModified?: string;
  componentCount?: number;
  parentCategory?: string;
  keywordText?: string;
  keywordVolume?: number;
  kpis: {
    views: number;
    clicks: number;
    ctr: number;
    engagement?: number;
    conversion?: number;
    ranking?: number;
    trend?: string;
  };
}

interface PostCategoryCardProps {
  page: ContentPage;
}

const formatNumber = (num: number): string => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

export default function PostCategoryCard({ page }: PostCategoryCardProps) {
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

  // Mock data para posts
  const mockPosts = Math.floor(Math.random() * 15) + 5;

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer group">
      <div className="p-5">
        {/* Header con icono */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
              <Folder className="h-4 w-4 text-orange-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {page.name}
              </h3>
              <p className="text-xs text-gray-500 truncate">
                {page.description}
              </p>
            </div>
          </div>

          {/* Menu de tres puntos */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowDropdown(!showDropdown);
              }}
              className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
            {showDropdown && (
              <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <div className="py-1">
                  <Link
                    to={page.route}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowDropdown(false)}
                  >
                    <Edit className="h-4 w-4 mr-3" />
                    Editar Contenido
                  </Link>
                  <Link
                    to={`/simulation/${page.id}`}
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

        {/* Métricas horizontales */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{mockPosts}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                {formatNumber(page.kpis.views)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <MousePointer className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{page.kpis.ctr}%</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {page.kpis.trend === "up" ? (
              <TrendingUp className="h-4 w-4 text-green-500" />
            ) : page.kpis.trend === "down" ? (
              <TrendingDown className="h-4 w-4 text-red-500" />
            ) : (
              <Minus className="h-4 w-4 text-gray-400" />
            )}
            <span
              className={`text-sm font-medium ${
                page.kpis.trend === "up"
                  ? "text-green-600"
                  : page.kpis.trend === "down"
                  ? "text-red-600"
                  : "text-gray-600"
              }`}
            >
              {page.kpis.trend === "up"
                ? "Subiendo"
                : page.kpis.trend === "down"
                ? "Bajando"
                : "Estable"}
            </span>
          </div>
        </div>

        {/* Keyword y ranking */}
        <div className="flex items-center justify-between">
          {page.keywordText && (
            <KeywordTag
              keywordText={page.keywordText}
              keywordVolume={page.keywordVolume}
            />
          )}
          <div className="text-xs text-gray-500">Rank #{page.kpis.ranking}</div>
        </div>
      </div>
    </div>
  );
}
