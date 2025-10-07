import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MoreVertical,
  Edit,
  Eye,
  BarChart3,
  FileText,
  MousePointer,
  Target,
  TrendingUp,
  Crown,
  Flame,
  Users,
  Award,
} from "lucide-react";
import KeywordTag from "./KeywordTag";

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

interface PostCardProps {
  page: ContentPage;
  navigationParams?: {
    from?: string;
    homeId?: string;
    categoryId?: string;
  };
}

const formatNumber = (num: number): string => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

export default function PostCard({ page, navigationParams }: PostCardProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const getEditorUrl = () => {
    const baseUrl = `/posts/edit/${page.id}`;
    if (!navigationParams) return baseUrl;

    const params = new URLSearchParams();
    if (navigationParams.from) {
      params.set("from", navigationParams.from);
    }
    if (navigationParams.homeId) {
      params.set("homeId", navigationParams.homeId);
    }
    if (navigationParams.categoryId) {
      params.set("categoryId", navigationParams.categoryId);
    }

    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  };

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

  // Mock data para engagement
  const timeAgo = Math.floor(Math.random() * 7) + 1; // 1-7 días

  // Función para generar badges basados en métricas
  const getPerformanceBadges = () => {
    const badges = [];
    const { views, clicks, ctr, trend } = page.kpis;

    // Badge por CTR alto
    if (ctr > 15) {
      badges.push({
        text: "Top CTR",
        color: "bg-red-100 text-red-800 border-red-200",
        icon: <Crown size={12} className="mr-1" />,
      });
    } else if (ctr > 10) {
      badges.push({
        text: "High CTR",
        color: "bg-orange-100 text-orange-800 border-orange-200",
        icon: <Target size={12} className="mr-1" />,
      });
    }

    // Badge por clicks altos
    if (clicks > 1000) {
      badges.push({
        text: "Viral",
        color: "bg-purple-100 text-purple-800 border-purple-200",
        icon: <Flame size={12} className="mr-1" />,
      });
    } else if (clicks > 500) {
      badges.push({
        text: "Popular",
        color: "bg-blue-100 text-blue-800 border-blue-200",
        icon: <Users size={12} className="mr-1" />,
      });
    }

    // Badge por impresiones altas
    if (views > 5000) {
      badges.push({
        text: "High Reach",
        color: "bg-green-100 text-green-800 border-green-200",
        icon: <Eye size={12} className="mr-1" />,
      });
    }

    // Badge por tendencia
    if (trend === "up") {
      badges.push({
        text: "Growing",
        color: "bg-emerald-100 text-emerald-800 border-emerald-200",
        icon: <TrendingUp size={12} className="mr-1" />,
      });
    }

    // Badge por performance general
    if (ctr > 15 && clicks > 500) {
      badges.push({
        text: "Top Performer",
        color: "bg-yellow-100 text-yellow-800 border-yellow-200",
        icon: <Award size={12} className="mr-1" />,
      });
    }

    return badges.slice(0, 2); // Máximo 2 badges para no saturar
  };

  const performanceBadges = getPerformanceBadges();

  return (
    <Link to={page.route} className="block">
      <div className="bg-white rounded-lg border border-gray-200 hover:shadow-lg hover:border-green-300 transition-all duration-200 cursor-pointer group overflow-hidden">
        {/* Imagen del post */}
        <div className="relative h-40 bg-gradient-to-br from-green-50 to-emerald-100 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <FileText className="h-12 w-12 text-green-400 opacity-60" />
          </div>

          {/* Badge Post en esquina superior izquierda */}
          <div className="absolute top-3 left-3">
            <span className="bg-green-600 text-white text-xs font-medium px-2 py-1 rounded-full">
              Post
            </span>
          </div>

          {/* Menú de tres puntos en esquina superior derecha */}
          <div className="absolute top-3 right-3">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowDropdown(!showDropdown);
                }}
                className="p-2 bg-white/90 backdrop-blur-sm text-gray-600 hover:text-gray-800 rounded-full shadow-sm hover:bg-white transition-all"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
              {showDropdown && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  <div className="py-1">
                    <Link
                      to={getEditorUrl()}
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

          {/* Badges de performance en esquina inferior derecha */}
          {performanceBadges.length > 0 && (
            <div className="absolute bottom-3 right-3 flex flex-row justify-end items-center gap-1">
              {performanceBadges.map((badge, index) => (
                <span
                  key={index}
                  className={`text-xs font-medium px-2 py-1 rounded-full border ${badge.color} whitespace-nowrap shadow-sm flex items-center`}
                >
                  {badge.icon}
                  {badge.text}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="p-5">
          {/* Header con icono */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                <FileText className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900 truncate">
                  {page.name}
                </h3>
                <p className="text-xs text-gray-500 truncate">{page.type}</p>
              </div>
            </div>
          </div>

          {/* Descripción */}
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 mb-4">
            {page.description}
          </p>

          {/* Métricas */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <MousePointer size={12} className="text-green-600 mr-1" />
                <span className="text-xs font-medium text-gray-700">
                  Clicks
                </span>
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {formatNumber(page.kpis.clicks)}
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Eye size={12} className="text-blue-600 mr-1" />
                <span className="text-xs font-medium text-gray-700">Views</span>
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {formatNumber(page.kpis.views)}
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Target size={12} className="text-purple-600 mr-1" />
                <span className="text-xs font-medium text-gray-700">CTR</span>
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {page.kpis.ctr}%
              </div>
            </div>
          </div>

          {/* Keyword y tiempo */}
          <div className="flex items-center justify-between">
            {page.keywordText && (
              <KeywordTag
                keywordText={page.keywordText}
                keywordVolume={page.keywordVolume}
              />
            )}
            <div className="text-xs text-gray-400">
              {timeAgo} {timeAgo === 1 ? "día" : "días"}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
