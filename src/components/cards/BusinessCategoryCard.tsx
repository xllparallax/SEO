import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MoreVertical,
  Edit,
  Eye,
  BarChart3,
  Building2,
  Package,
  TrendingUp,
  TrendingDown,
  Users,
  MousePointer,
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

interface BusinessCategoryCardProps {
  page: ContentPage;
}

export default function BusinessCategoryCard({
  page,
}: BusinessCategoryCardProps) {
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

  // Mock data para métricas de negocio
  const mockMetrics = {
    products: Math.floor(Math.random() * 20) + 10,
    sales: Math.floor(Math.random() * 100000) + 20000,
    growth: Math.floor(Math.random() * 30) - 10, // -10% a +20%
    subcategories: Math.floor(Math.random() * 8) + 3,
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer group overflow-hidden">
      <div className="p-5">
        {/* Header con label y menú */}
        <div className="flex items-start justify-between mb-4">
          <span className="bg-purple-600 text-white text-xs font-medium px-2 py-1 rounded-full">
            Categoría de Negocio
          </span>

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

        {/* Información principal */}
        <div className="flex items-start space-x-3 mb-4">
          <div className="flex-shrink-0 w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
            <Building2 className="h-5 w-5 text-purple-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate group-hover:text-purple-700 transition-colors">
              {page.name}
            </h3>
            <p className="text-sm text-gray-500 truncate mt-1">
              {page.description || "Categoría de productos y servicios"}
            </p>
          </div>
        </div>

        {/* Métricas principales */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Package className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    {mockMetrics.products}
                  </div>
                  <div className="text-xs text-gray-500">Productos</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    {mockMetrics.subcategories}
                  </div>
                  <div className="text-xs text-gray-500">Subcategorías</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <MousePointer className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    {page.kpis.ctr}%
                  </div>
                  <div className="text-xs text-gray-500">CTR</div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {mockMetrics.growth >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <span
                className={`text-sm font-medium ${
                  mockMetrics.growth >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {mockMetrics.growth >= 0 ? "Subiendo" : "Bajando"}
              </span>
            </div>
          </div>
        </div>

        {/* Subcategorías */}
        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-3 font-medium">
            Subcategorías
          </div>
          <div className="flex flex-wrap gap-2">
            {["Cocina", "Limpieza", "Hogar", "Jardín", "Dormitorio"]
              .slice(0, Math.min(5, mockMetrics.subcategories))
              .map((subcategory, index) => (
                <div
                  key={index}
                  className="px-3 py-1.5 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-full hover:from-purple-100 hover:to-blue-100 transition-all duration-200 group"
                >
                  <span className="text-xs font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                    {subcategory}
                  </span>
                </div>
              ))}
            {mockMetrics.subcategories > 5 && (
              <div className="px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-full hover:bg-gray-200 transition-colors">
                <span className="text-xs font-medium text-gray-600">
                  +{mockMetrics.subcategories - 5} más
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Footer con keyword */}
        {page.keywordText && (
          <div className="pt-3 border-t border-gray-100">
            <KeywordTag
              keywordText={page.keywordText}
              keywordVolume={page.keywordVolume}
            />
          </div>
        )}
      </div>
    </div>
  );
}
