import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MoreVertical,
  Edit,
  Eye,
  Package,
  Star,
  Users,
  MousePointer,
  Award,
  TrendingUp,
  TrendingDown,
  Minus,
  DollarSign,
} from "lucide-react";
import KeywordTag from "./KeywordTag";

interface ProductKpis {
  views: number;
  clicks: number;
  ctr: number;
  engagement?: number;
  conversion?: number;
  ranking?: number;
  trend?: string;
}

interface ProductCardProps {
  product: {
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
    kpis: ProductKpis;
  };
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

const generatePrice = (productName: string): string => {
  const prices = [
    "$299",
    "$199",
    "$399",
    "$149",
    "$249",
    "$89",
    "$179",
    "$329",
  ];
  const hash = productName?.split("").reduce((a, b) => a + b.charCodeAt(0), 0);
  return prices[hash % prices.length];
};

const generateRating = (productName: string): number => {
  const hash = productName?.split("").reduce((a, b) => a + b.charCodeAt(0), 0);
  return 3.5 + (hash % 15) / 10; // Between 3.5 and 5.0
};

export default function ProductCard({ product }: ProductCardProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const price = generatePrice(product?.name);
  const rating = generateRating(product?.name);
  const stars = Math.floor(rating);

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200 overflow-hidden group">
      <div className="p-5">
        {/* Header con imagen y menú */}
        <div className="relative mb-4">
          <div className="w-full h-32 bg-gray-50 rounded-lg flex items-center justify-center">
            <Package className="h-8 w-8 text-gray-400" />
          </div>
          <div className="absolute top-2 right-2">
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
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  <div className="py-1">
                    <Link
                      to={product?.route}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Edit className="h-4 w-4 mr-3" />
                      Editar Contenido
                    </Link>
                    <Link
                      to={`/simulation/${product?.id}`}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Eye className="h-4 w-4 mr-3" />
                      Vista Previa
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="absolute top-2 left-2">
            <span className="bg-green-500 text-white text-xs font-medium px-2 py-1 rounded-full">
              Producto
            </span>
          </div>
        </div>

        {/* Información del producto */}
        <div className="mb-3">
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">
            {product?.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < stars ? "text-yellow-400 fill-current" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="ml-1 text-xs text-gray-600">
              ({rating.toFixed(1)})
            </span>
          </div>

          {/* Precio */}
          <div className="text-lg font-bold text-gray-900 mb-2">{price}</div>
        </div>

        {/* Keyword */}
        {product.keywordText && (
          <div className="flex items-center space-x-2 mb-3">
            <KeywordTag
              keywordText={product.keywordText}
              keywordVolume={product.keywordVolume}
            />
          </div>
        )}

        {/* Métricas horizontales */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                {formatNumber(product.kpis.views)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <MousePointer className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{product.kpis.ctr}%</span>
            </div>
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                {product.kpis.conversion || 0}%
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {product.kpis.trend === "up" ? (
              <TrendingUp className="h-4 w-4 text-green-500" />
            ) : product.kpis.trend === "down" ? (
              <TrendingDown className="h-4 w-4 text-red-500" />
            ) : (
              <Minus className="h-4 w-4 text-gray-400" />
            )}
            <span
              className={`text-sm font-medium ${
                product.kpis.trend === "up"
                  ? "text-green-600"
                  : product.kpis.trend === "down"
                  ? "text-red-600"
                  : "text-gray-600"
              }`}
            >
              {product.kpis.trend === "up"
                ? "Subiendo"
                : product.kpis.trend === "down"
                ? "Bajando"
                : "Estable"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
