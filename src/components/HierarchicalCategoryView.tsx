import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  ChevronDown,
  Tag,
  Package,
  Eye,
  MousePointer,
  TrendingUp,
  TrendingDown,
  Minus,
  Edit,
  MoreVertical,
} from "lucide-react";

interface SubCategory {
  id: string;
  name: string;
  description: string;
  slug: string;
  level: number;
  parentId: string;
  kpis: {
    views: number;
    clicks: number;
    ctr: number;
    engagement?: number;
    conversion?: number;
    ranking?: number;
    trend?: "up" | "down" | "stable";
  };
  children?: SubCategory[];
  products?: CategoryProduct[];
}

interface CategoryProduct {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  kpis: {
    views: number;
    clicks: number;
    ctr: number;
    engagement?: number;
    conversion?: number;
    ranking?: number;
    trend?: "up" | "down" | "stable";
  };
}

interface HierarchicalCategoryViewProps {
  categories: SubCategory[];
  level?: number;
  parentPath?: string;
  onCategoryClick?: (category: SubCategory) => void;
}

const KpiDisplay: React.FC<{ kpis: SubCategory["kpis"] }> = ({ kpis }) => {
  const getTrendIcon = () => {
    switch (kpis.trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-500" />;
      case "down":
        return <TrendingDown className="h-3 w-3 text-red-500" />;
      default:
        return <Minus className="h-3 w-3 text-gray-400" />;
    }
  };

  return (
    <div className="flex items-center space-x-2 text-xs text-gray-500">
      <div className="flex items-center space-x-1">
        <Eye className="h-3 w-3" />
        <span>{kpis.views}</span>
      </div>
      <div className="flex items-center space-x-1">
        <MousePointer className="h-3 w-3" />
        <span>{kpis.clicks}</span>
      </div>
      {getTrendIcon()}
    </div>
  );
};

const CategoryCard: React.FC<{
  category: SubCategory;
  level: number;
  parentPath?: string;
  onCategoryClick?: (category: SubCategory) => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
}> = ({
  category,
  level,
  parentPath = "",
  onCategoryClick,
  isExpanded = false,
  onToggleExpand,
}) => {
  const hasChildren = category.children && category.children.length > 0;

  const getLevelColors = (level: number) => {
    const colors = {
      1: "bg-blue-50 border-blue-200",
      2: "bg-purple-50 border-purple-200",
      3: "bg-green-50 border-green-200",
      4: "bg-orange-50 border-orange-200",
      5: "bg-red-50 border-red-200",
      6: "bg-indigo-50 border-indigo-200",
      7: "bg-pink-50 border-pink-200",
      8: "bg-yellow-50 border-yellow-200",
      9: "bg-cyan-50 border-cyan-200",
      10: "bg-emerald-50 border-emerald-200",
      11: "bg-rose-50 border-rose-200",
      12: "bg-violet-50 border-violet-200",
      13: "bg-teal-50 border-teal-200",
      14: "bg-lime-50 border-lime-200",
      15: "bg-amber-50 border-amber-200",
    };
    // Si el nivel es mayor a 15, usar colores cíclicos
    const cycleLevel = ((level - 1) % 15) + 1;
    return colors[cycleLevel as keyof typeof colors] || colors[1];
  };

  const getLevelTextColors = (level: number) => {
    const colors = {
      1: "text-blue-700",
      2: "text-purple-700",
      3: "text-green-700",
      4: "text-orange-700",
      5: "text-red-700",
      6: "text-indigo-700",
      7: "text-pink-700",
      8: "text-yellow-700",
      9: "text-cyan-700",
      10: "text-emerald-700",
      11: "text-rose-700",
      12: "text-violet-700",
      13: "text-teal-700",
      14: "text-lime-700",
      15: "text-amber-700",
    };
    // Si el nivel es mayor a 15, usar colores cíclicos
    const cycleLevel = ((level - 1) % 15) + 1;
    return colors[cycleLevel as keyof typeof colors] || colors[1];
  };

  const levelColors = getLevelColors(level);
  const levelTextColors = getLevelTextColors(level);

  return (
    <div className="mb-4">
      <div
        className={`${levelColors} border rounded-lg p-4 hover:shadow-md transition-all duration-200`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            {hasChildren && (
              <button
                onClick={onToggleExpand}
                className="p-1 hover:bg-white rounded-md transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-gray-600" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-600" />
                )}
              </button>
            )}

            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="text-base font-semibold text-gray-900">
                  {category.name}
                </h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${levelTextColors}`}
                >
                  Nivel {level}
                </span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2">
                {category.description}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <KpiDisplay kpis={category.kpis} />

            <div className="flex items-center space-x-2">
              <Link
                to={`/category-view/${category.id}`}
                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-white rounded-md transition-colors"
                title="Ver detalles"
              >
                <Eye className="h-4 w-4" />
              </Link>

              <Link
                to={`/content/subcategory/${category.id}`}
                className="p-1 text-gray-400 hover:text-green-600 hover:bg-white rounded-md transition-colors"
                title="Editar"
              >
                <Edit className="h-4 w-4" />
              </Link>

              <button
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-white rounded-md transition-colors"
                title="Más opciones"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Productos directos de esta categoría */}
        {category.products && category.products.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="flex items-center space-x-2 mb-2">
              <Package className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">
                Productos Directos ({category.products.length})
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {category.products.slice(0, 3).map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-md p-2 border border-gray-100"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {product.description}
                      </p>
                    </div>
                    <KpiDisplay kpis={product.kpis} />
                  </div>
                </div>
              ))}
              {category.products.length > 3 && (
                <p className="text-xs text-gray-500 text-center py-1">
                  +{category.products.length - 3} productos más
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Renderizar subcategorías expandidas */}
      {hasChildren && isExpanded && (
        <div className="mt-4 ml-4">
          <HierarchicalCategoryView
            categories={category.children!}
            level={level + 1}
            parentPath={`${parentPath}/${category.slug}`}
            onCategoryClick={onCategoryClick}
          />
        </div>
      )}
    </div>
  );
};

const HierarchicalCategoryView: React.FC<HierarchicalCategoryViewProps> = ({
  categories,
  level = 1,
  parentPath = "",
  onCategoryClick,
}) => {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set()
  );

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  // Determinar el número de columnas basado en el nivel
  const getGridCols = (level: number) => {
    if (level === 1)
      return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
    if (level === 2) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
    if (level === 3) return "grid-cols-1 md:grid-cols-2";
    return "grid-cols-1";
  };

  return (
    <div className="space-y-4">
      <div className={`grid ${getGridCols(level)} gap-4`}>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            level={level}
            parentPath={parentPath}
            onCategoryClick={onCategoryClick}
            isExpanded={expandedCategories.has(category.id)}
            onToggleExpand={() => toggleCategory(category.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default HierarchicalCategoryView;
