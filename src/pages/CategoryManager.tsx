import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Eye,
  Plus,
  Tag,
  FileText,
  Calendar,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Minus,
  Users,
  MousePointer,
  Target,
  BarChart3,
  Award,
  Package,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { ContentService } from "../services/content";

interface ContentPage {
  id: string;
  name: string;
  type:
    | "product"
    | "post"
    | "home_post"
    | "post_category"
    | "business_category";
  description: string;
  icon: React.ReactNode;
  route: string;
  lastModified?: string;
  componentCount?: number;
  parentCategory?: string;
  itemCount?: number;
  // KPIs esenciales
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

interface CategoryData {
  id: string;
  name: string;
  description: string;
  subcategories: ContentPage[];
  posts: ContentPage[];
  products: ContentPage[];
  stats: {
    totalPosts: number;
    totalSubcategories: number;
    totalProducts: number;
    lastModified: string;
  };
}

// Función para formatear números
const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

// Componente para mostrar KPIs
const KpiDisplay = ({
  kpis,
  type,
}: {
  kpis: ContentPage["kpis"];
  type: string;
}) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-500" />;
      case "down":
        return <TrendingDown className="h-3 w-3 text-red-500" />;
      default:
        return <Minus className="h-3 w-3 text-gray-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-600";
      case "down":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="mt-3 space-y-2">
      {/* KPIs principales */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-1">
          <Users className="h-3 w-3 text-blue-500" />
          <span className="text-gray-600">Views:</span>
          <span className="font-medium">{formatNumber(kpis.views)}</span>
        </div>
        <div className="flex items-center space-x-1">
          <MousePointer className="h-3 w-3 text-purple-500" />
          <span className="text-gray-600">CTR:</span>
          <span className="font-medium">{kpis.ctr}%</span>
        </div>
      </div>

      {/* KPIs específicos por tipo */}
      {type === "post" && kpis.engagement && (
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1">
            <Target className="h-3 w-3 text-green-500" />
            <span className="text-gray-600">Engagement:</span>
            <span className="font-medium">{kpis.engagement.toFixed(1)}%</span>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="h-3 w-3 text-yellow-500" />
            <span className="text-gray-600">Ranking:</span>
            <span className="font-medium">#{kpis.ranking}</span>
          </div>
        </div>
      )}

      {type === "product" && kpis.conversion && (
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1">
            <BarChart3 className="h-3 w-3 text-green-500" />
            <span className="text-gray-600">Conversion:</span>
            <span className="font-medium">{kpis.conversion.toFixed(1)}%</span>
          </div>
          <div className="flex items-center space-x-1">
            <Award className="h-3 w-3 text-yellow-500" />
            <span className="text-gray-600">Ranking:</span>
            <span className="font-medium">#{kpis.ranking}</span>
          </div>
        </div>
      )}

      {/* Tendencia */}
      <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-100">
        <div className="flex items-center space-x-1">
          {getTrendIcon(kpis.trend || "stable")}
          <span
            className={`font-medium ${getTrendColor(kpis.trend || "stable")}`}
          >
            {kpis.trend === "up"
              ? "Subiendo"
              : kpis.trend === "down"
              ? "Bajando"
              : "Estable"}
          </span>
        </div>
        <span className="text-gray-500">Últimos 7 días</span>
      </div>
    </div>
  );
};

// Componente para tarjetas con menú de tres puntos
function CategoryCard({
  item,
  type,
}: {
  item: ContentPage;
  type: "subcategory" | "post";
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cerrar dropdown al hacer clic fuera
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
    <Link to={`/simulation/${item.id}`} className="block">
      <div className="bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-50 rounded-md">{item.icon}</div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  {item.name}
                </h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    type === "subcategory"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {type === "subcategory" ? "Cateogría" : "Post"}
                </span>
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
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              >
                <MoreVertical className="h-4 w-4" />
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  <div className="py-1">
                    <Link
                      to={item.route}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Edit className="h-4 w-4 mr-3" />
                      Editar
                    </Link>

                    <Link
                      to={`/simulation/${item.id}`}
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

          {/* Description */}
          <p className="text-gray-600 text-xs mb-3 line-clamp-2">
            {item.description}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            {item.lastModified && <span>{item.lastModified}</span>}
          </div>

          {/* KPIs Display */}
          <KpiDisplay
            kpis={item.kpis}
            type={type === "subcategory" ? "post_category" : "post"}
          />
        </div>
      </div>
    </Link>
  );
}

export default function CategoryManager() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (categoryId) {
      loadCategoryData(categoryId);
    }
  }, [categoryId]);

  const loadCategoryData = async (categoryId: string) => {
    try {
      setLoading(true);

      // Verificar si es una business category
      const isBusinessCategory = categoryId.startsWith("categoria-");

      let products: ContentPage[] = [];
      if (isBusinessCategory) {
        // Cargar productos relacionados desde ContentService
        const relatedProducts = await ContentService.getProductsByCategory(
          categoryId
        );
        products = relatedProducts.map((product) => ({
          id: product.pageId,
          name: product.metadata?.name || "Producto",
          type: "product" as const,
          description:
            product.metadata?.description || "Descripción del producto",
          icon: <Package className="h-5 w-5" />,
          route: `/content/${product.pageId}`,
          lastModified: "2024-01-15",
          componentCount: 4,
          parentCategory: categoryId.replace("categoria-", ""),
          kpis: {
            views: product.metadata?.views || 0,
            clicks: product.metadata?.clicks || 0,
            ctr:
              product.metadata?.views && product.metadata?.clicks
                ? Math.round(
                    (product.metadata.clicks / product.metadata.views) * 100
                  )
                : 0,
            conversion: Math.random() * 10 + 2, // Mock conversion rate
            ranking: Math.floor(Math.random() * 50) + 1, // Mock ranking
            trend:
              Math.random() > 0.5
                ? "up"
                : Math.random() > 0.5
                ? "down"
                : ("stable" as const),
          },
        }));
      } else {
        // Usar datos mock para categorías de contenido
        products = getProducts(categoryId);
      }

      const mockCategoryData: CategoryData = {
        id: categoryId,
        name: getCategoryName(categoryId),
        description: getCategoryDescription(categoryId),
        subcategories: getSubcategories(categoryId),
        posts: getPosts(categoryId),
        products: products,
        stats: {
          totalPosts: getPosts(categoryId).length,
          totalSubcategories: getSubcategories(categoryId).length,
          totalProducts: products.length,
          lastModified: "2024-01-15",
        },
      };

      setCategoryData(mockCategoryData);
    } catch (error) {
      console.error("Error loading category data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryName = (categoryId: string) => {
    const names: Record<string, string> = {
      // Homes de Contenido
      "recetas-home": "Mundo de Recetas",
      "moda-home": "Mundo de Moda",
      "tecnologia-home": "Mundo de Tecnología",
      // Homes de E-commerce
      "cocina-home": "Mundo de Cocina",
      "deportes-home": "Mundo de Deportes",
      "tecnologia-home-ecommerce": "Mundo de Tecnología",
      // Subcategorías de Contenido
      "recetas-saludables": "Recetas Saludables",
      "recetas-desayunos": "Recetas de Desayunos",
      "recetas-platos-fuertes": "Platos Fuertes",
      "recetas-bebidas": "Recetas de Bebidas",
      // Business Categories
      "categoria-electrodomesticos": "Electrodomésticos",
      "categoria-utensilios-cocina": "Utensilios de Cocina",
      "categoria-ingredientes-premium": "Ingredientes Premium",
      "categoria-fitness": "Fitness",
      "categoria-running": "Running",
      "categoria-smartphones": "Smartphones",
      "categoria-laptops": "Laptops",
    };
    return names[categoryId] || "Categoría";
  };

  const getCategoryDescription = (categoryId: string) => {
    const descriptions: Record<string, string> = {
      // Homes de Contenido
      "recetas-home":
        "Página principal con hero, categorías de recetas y recetas destacadas",
      "moda-home":
        "Página principal de moda con tendencias y categorías de ropa",
      "tecnologia-home":
        "Página principal de tecnología con reviews y categorías de gadgets",
      // Homes de E-commerce
      "cocina-home": "Página principal de productos de cocina y gastronomía",
      "deportes-home": "Página principal de productos deportivos y fitness",
      "tecnologia-home-ecommerce":
        "Página principal de productos tecnológicos y electrónicos",
      // Subcategorías de Contenido
      "recetas-saludables": "Categoría de recetas saludables y nutritivas",
      "recetas-desayunos": "Categoría de recetas para el desayuno",
      "recetas-platos-fuertes": "Categoría de platos principales y fuertes",
      "recetas-bebidas": "Categoría de bebidas y cócteles",
      // Business Categories
      "categoria-electrodomesticos":
        "Los mejores electrodomésticos para tu cocina",
      "categoria-utensilios-cocina":
        "Utensilios profesionales para cocinar como un chef",
      "categoria-ingredientes-premium":
        "Ingredientes de la más alta calidad para tus recetas",
      "categoria-fitness": "Todo lo necesario para tu rutina de ejercicios",
      "categoria-running": "Ropa y accesorios para corredores",
      "categoria-smartphones": "Los últimos smartphones del mercado",
      "categoria-laptops": "Laptops para trabajo y entretenimiento",
    };
    return descriptions[categoryId] || "Descripción de la categoría";
  };

  // Función helper para generar KPIs
  const generateKpis = (type: string) => {
    const views = Math.floor(Math.random() * 10000) + 1000;
    const clicks = Math.floor(views * (Math.random() * 0.1 + 0.02)); // 2-12% CTR
    const ctr = (clicks / views) * 100;
    const trends: ("up" | "down" | "stable")[] = ["up", "down", "stable"];
    const trend = trends[Math.floor(Math.random() * trends.length)];
    const ranking = Math.floor(Math.random() * 50) + 1;

    let additionalKpis: any = {};
    if (type === "post") {
      additionalKpis.engagement = Math.random() * 15 + 5; // 5-20% engagement
    } else if (type === "product") {
      additionalKpis.conversion = Math.random() * 8 + 2; // 2-10% conversion
    }

    return {
      views,
      clicks,
      ctr: Math.round(ctr * 100) / 100,
      ranking,
      trend,
      ...additionalKpis,
    };
  };

  const getSubcategories = (categoryId: string): ContentPage[] => {
    const subcategoriesMap: Record<string, ContentPage[]> = {
      "recetas-home": [
        {
          id: "recetas-saludables",
          name: "Recetas Saludables",
          type: "post_category",
          description: "Categoría de recetas saludables y nutritivas",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/recetas-saludables",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 8,
          kpis: generateKpis("post_category"),
        },
        {
          id: "recetas-desayunos",
          name: "Recetas de Desayunos",
          type: "post_category",
          description: "Categoría de recetas para el desayuno",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/recetas-desayunos",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 6,
          kpis: generateKpis("post_category"),
        },
        {
          id: "recetas-platos-fuertes",
          name: "Platos Fuertes",
          type: "post_category",
          description: "Categoría de platos principales y fuertes",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/recetas-platos-fuertes",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 10,
          kpis: generateKpis("post_category"),
        },
        {
          id: "recetas-bebidas",
          name: "Recetas de Bebidas",
          type: "post_category",
          description: "Categoría de bebidas y cócteles",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/recetas-bebidas",
          lastModified: "2024-01-11",
          componentCount: 4,
          itemCount: 5,
          kpis: generateKpis("post_category"),
        },
      ],
      "moda-home": [
        {
          id: "moda-mujer",
          name: "Moda Mujer",
          type: "post_category",
          description: "Categoría de moda para mujer",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/moda-mujer",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 12,
          kpis: generateKpis("business_category"),
        },
        {
          id: "moda-hombre",
          name: "Moda Hombre",
          type: "post_category",
          description: "Categoría de moda para hombre",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/moda-hombre",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 8,
          kpis: generateKpis("business_category"),
        },
        {
          id: "moda-accesorios",
          name: "Accesorios",
          type: "post_category",
          description: "Categoría de accesorios de moda",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/moda-accesorios",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 4,
          kpis: generateKpis("business_category"),
        },
      ],
      "tecnologia-home": [
        {
          id: "tecnologia-smartphones",
          name: "Smartphones",
          type: "post_category",
          description: "Categoría de teléfonos inteligentes",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/tecnologia-smartphones",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 6,
          kpis: generateKpis("post_category"),
        },
        {
          id: "tecnologia-laptops",
          name: "Laptops",
          type: "post_category",
          description: "Categoría de computadoras portátiles",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/tecnologia-laptops",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 8,
          kpis: generateKpis("business_category"),
        },
        {
          id: "tecnologia-gadgets",
          name: "Gadgets",
          type: "post_category",
          description: "Categoría de gadgets tecnológicos",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/tecnologia-gadgets",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 4,
          kpis: generateKpis("business_category"),
        },
      ],
      // Homes de E-commerce
      "cocina-home": [
        {
          id: "electrodomesticos",
          name: "Electrodomésticos",
          type: "business_category",
          description: "Categoría de electrodomésticos de cocina",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/electrodomesticos",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 15,
          kpis: generateKpis("business_category"),
        },
        {
          id: "utensilios-cocina",
          name: "Utensilios de Cocina",
          type: "business_category",
          description: "Categoría de utensilios y herramientas de cocina",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/utensilios-cocina",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 12,
          kpis: generateKpis("business_category"),
        },
        {
          id: "ingredientes-premium",
          name: "Ingredientes Premium",
          type: "business_category",
          description: "Categoría de ingredientes gourmet y premium",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/ingredientes-premium",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 8,
          kpis: generateKpis("business_category"),
        },
      ],
      "deportes-home": [
        {
          id: "fitness",
          name: "Fitness",
          type: "business_category",
          description: "Categoría de productos de fitness y gimnasio",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/fitness",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 10,
          kpis: generateKpis("post_category"),
        },
        {
          id: "running",
          name: "Running",
          type: "business_category",
          description: "Categoría de productos para correr",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/running",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 8,
          kpis: generateKpis("business_category"),
        },
        {
          id: "deportes-acuaticos",
          name: "Deportes Acuáticos",
          type: "business_category",
          description: "Categoría de productos para deportes acuáticos",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/deportes-acuaticos",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 10,
          kpis: generateKpis("post_category"),
        },
      ],
      "tecnologia-home-ecommerce": [
        {
          id: "smartphones",
          name: "Smartphones",
          type: "business_category",
          description: "Categoría de teléfonos inteligentes",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/smartphones",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 12,
          kpis: generateKpis("business_category"),
        },
        {
          id: "laptops",
          name: "Laptops",
          type: "business_category",
          description: "Categoría de computadoras portátiles",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/laptops",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 15,
          kpis: generateKpis("business_category"),
        },
        {
          id: "gadgets",
          name: "Gadgets",
          type: "business_category",
          description: "Categoría de gadgets tecnológicos",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/gadgets",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 15,
          kpis: generateKpis("business_category"),
        },
      ],
    };

    return subcategoriesMap[categoryId] || [];
  };

  const getPosts = (categoryId: string): ContentPage[] => {
    const allPosts: Record<string, ContentPage[]> = {
      "recetas-home": [
        {
          id: "post-pasta-carbonara",
          name: "Pasta Carbonara Tradicional",
          type: "post",
          description: "Receta tradicional italiana de pasta carbonara",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-pasta-carbonara",
          lastModified: "2024-01-10",
          componentCount: 3,
          parentCategory: "recetas-platos-fuertes",
          kpis: generateKpis("post"),
        },
        {
          id: "post-smoothie-verde",
          name: "Smoothie Verde Energético",
          type: "post",
          description: "Smoothie saludable con espinacas y frutas",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-smoothie-verde",
          lastModified: "2024-01-09",
          componentCount: 3,
          parentCategory: "recetas-saludables",
          kpis: generateKpis("post"),
        },
        {
          id: "post-pancakes-americanos",
          name: "Pancakes Americanos Perfectos",
          type: "post",
          description: "Cómo hacer pancakes esponjosos estilo americano",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-pancakes-americanos",
          lastModified: "2024-01-08",
          componentCount: 3,
          parentCategory: "recetas-desayunos",
          kpis: generateKpis("post"),
        },
      ],
      "recetas-saludables": [
        {
          id: "post-smoothie-verde",
          name: "Smoothie Verde Energético",
          type: "post",
          description: "Smoothie saludable con espinacas y frutas",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-smoothie-verde",
          lastModified: "2024-01-09",
          componentCount: 3,
          parentCategory: "recetas-saludables",
          kpis: generateKpis("post"),
        },
        {
          id: "post-ensalada-quinoa",
          name: "Ensalada de Quinoa y Vegetales",
          type: "post",
          description: "Ensalada nutritiva y balanceada con quinoa",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-ensalada-quinoa",
          lastModified: "2024-01-07",
          componentCount: 3,
          parentCategory: "recetas-saludables",
          kpis: generateKpis("post"),
        },
      ],
      "recetas-desayunos": [
        {
          id: "post-pancakes-americanos",
          name: "Pancakes Americanos Perfectos",
          type: "post",
          description: "Cómo hacer pancakes esponjosos estilo americano",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-pancakes-americanos",
          lastModified: "2024-01-08",
          componentCount: 3,
          parentCategory: "recetas-desayunos",
          kpis: generateKpis("post"),
        },
        {
          id: "post-avocado-toast",
          name: "Avocado Toast Gourmet",
          type: "post",
          description: "Toast de aguacate con ingredientes premium",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-avocado-toast",
          lastModified: "2024-01-06",
          componentCount: 3,
          parentCategory: "recetas-desayunos",
          kpis: generateKpis("post"),
        },
      ],
      "recetas-platos-fuertes": [
        {
          id: "post-pasta-carbonara",
          name: "Pasta Carbonara Tradicional",
          type: "post",
          description: "Receta tradicional italiana de pasta carbonara",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-pasta-carbonara",
          lastModified: "2024-01-10",
          componentCount: 3,
          parentCategory: "recetas-platos-fuertes",
          kpis: generateKpis("post"),
        },
        {
          id: "post-pollo-teriyaki",
          name: "Pollo Teriyaki Asiático",
          type: "post",
          description: "Pollo marinado con salsa teriyaki casera",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-pollo-teriyaki",
          lastModified: "2024-01-05",
          componentCount: 3,
          parentCategory: "recetas-platos-fuertes",
          kpis: generateKpis("post"),
        },
      ],
      "recetas-bebidas": [
        {
          id: "post-smoothie-frutas",
          name: "Smoothie de Frutas Tropicales",
          type: "post",
          description: "Smoothie refrescante con frutas tropicales",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-smoothie-frutas",
          lastModified: "2024-01-04",
          componentCount: 3,
          parentCategory: "recetas-bebidas",
          kpis: generateKpis("post"),
        },
        {
          id: "post-limonada-jengibre",
          name: "Limonada de Jengibre",
          type: "post",
          description: "Limonada refrescante con jengibre y menta",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-limonada-jengibre",
          lastModified: "2024-01-03",
          componentCount: 3,
          parentCategory: "recetas-bebidas",
          kpis: generateKpis("post"),
        },
      ],
      // Homes de E-commerce - Productos
      "cocina-home": [
        {
          id: "producto-licuadora-vitamix",
          name: "Licuadora Vitamix Pro 750",
          type: "product",
          description: "Licuadora profesional de alta velocidad",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-licuadora-vitamix",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "electrodomesticos",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-sarten-antiadherente",
          name: "Sartén Antiadherente Cerámica",
          type: "product",
          description: "Sartén de cerámica antiadherente de 24cm",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-sarten-antiadherente",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "utensilios-cocina",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-aceite-oliva",
          name: "Aceite de Oliva Extra Virgen",
          type: "product",
          description: "Aceite de oliva premium de primera presión",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-aceite-oliva",
          lastModified: "2024-01-08",
          componentCount: 4,
          parentCategory: "ingredientes-premium",
          kpis: generateKpis("product"),
        },
      ],
      "deportes-home": [
        {
          id: "producto-mancuernas",
          name: "Mancuernas Ajustables",
          type: "product",
          description: "Mancuernas ajustables de 5-25kg",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-mancuernas",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "fitness",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-tenis-running",
          name: "Tenis Running Nike Air Max",
          type: "product",
          description: "Tenis para running con tecnología Air Max",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-tenis-running",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "running",
          kpis: generateKpis("product"),
        },
      ],
      "tecnologia-home-ecommerce": [
        {
          id: "producto-iphone-15",
          name: "iPhone 15 Pro Max",
          type: "product",
          description: "Smartphone Apple con chip A17 Pro",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-iphone-15",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "smartphones",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-macbook-pro",
          name: "MacBook Pro M3",
          type: "product",
          description: "Laptop Apple con chip M3 Pro",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-macbook-pro",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "laptops",
          kpis: generateKpis("product"),
        },
      ],
    };
    return allPosts[categoryId] || [];
  };

  const getProducts = (categoryId: string): ContentPage[] => {
    const productsMap: Record<string, ContentPage[]> = {
      // Business categories - Cocina
      electrodomesticos: [
        {
          id: "producto-licuadora-vitamix",
          name: "Licuadora Vitamix Pro 750",
          type: "product",
          description:
            "Licuadora profesional de alta velocidad para smoothies y preparaciones gourmet",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-licuadora-vitamix",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "electrodomesticos",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-horno-conveccion",
          name: "Horno de Convección Digital",
          type: "product",
          description:
            "Horno de convección con tecnología digital para cocción uniforme",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-horno-conveccion",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "electrodomesticos",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-batidora-kitchenaid",
          name: "Batidora KitchenAid Artisan",
          type: "product",
          description: "Batidora de pie profesional con múltiples accesorios",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-batidora-kitchenaid",
          lastModified: "2024-01-08",
          componentCount: 4,
          parentCategory: "electrodomesticos",
          kpis: generateKpis("product"),
        },
      ],
      "utensilios-cocina": [
        {
          id: "producto-sarten-antiadherente",
          name: "Sartén Antiadherente Cerámica",
          type: "product",
          description:
            "Sartén de cerámica antiadherente de 24cm para cocina saludable",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-sarten-antiadherente",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "utensilios-cocina",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-cuchillo-chef",
          name: "Set de Cuchillos Profesionales",
          type: "product",
          description:
            "Set completo de cuchillos de acero inoxidable para chef",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-cuchillo-chef",
          lastModified: "2024-01-08",
          componentCount: 4,
          parentCategory: "utensilios-cocina",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-tabla-cortar",
          name: "Tabla de Cortar de Bambú",
          type: "product",
          description:
            "Tabla de cortar ecológica de bambú con diseño ergonómico",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-tabla-cortar",
          lastModified: "2024-01-07",
          componentCount: 4,
          parentCategory: "utensilios-cocina",
          kpis: generateKpis("product"),
        },
      ],
      "ingredientes-premium": [
        {
          id: "producto-aceite-oliva",
          name: "Aceite de Oliva Extra Virgen",
          type: "product",
          description: "Aceite de oliva premium de primera prensada en frío",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-aceite-oliva",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "ingredientes-premium",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-especias-gourmet",
          name: "Set de Especias Gourmet",
          type: "product",
          description: "Colección de especias premium para cocina gourmet",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-especias-gourmet",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "ingredientes-premium",
          kpis: generateKpis("product"),
        },
      ],
      // Business categories - Deportes
      fitness: [
        {
          id: "producto-mancuernas",
          name: "Mancuernas Ajustables",
          type: "product",
          description:
            "Mancuernas ajustables de 5-25kg con sistema de cambio rápido",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-mancuernas",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "fitness",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-banco-pesas",
          name: "Banco de Pesas Multifuncional",
          type: "product",
          description: "Banco de pesas ajustable para ejercicios completos",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-banco-pesas",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "fitness",
          kpis: generateKpis("product"),
        },
      ],
      running: [
        {
          id: "producto-tenis-running",
          name: "Tenis Running Nike Air Max",
          type: "product",
          description:
            "Tenis para running con tecnología Air Max y amortiguación premium",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-tenis-running",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "running",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-reloj-gps",
          name: "Reloj GPS Deportivo",
          type: "product",
          description:
            "Reloj GPS con monitoreo cardíaco y análisis de rendimiento",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-reloj-gps",
          lastModified: "2024-01-08",
          componentCount: 4,
          parentCategory: "running",
          kpis: generateKpis("product"),
        },
      ],
      // Business categories - Tecnología
      smartphones: [
        {
          id: "producto-iphone-15",
          name: "iPhone 15 Pro Max",
          type: "product",
          description: "Smartphone Apple con chip A17 Pro y cámara profesional",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-iphone-15",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "smartphones",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-samsung-s24",
          name: "Samsung Galaxy S24 Ultra",
          type: "product",
          description: "Smartphone Android premium con S Pen y cámara de 200MP",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-samsung-s24",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "smartphones",
          kpis: generateKpis("product"),
        },
      ],
      laptops: [
        {
          id: "producto-macbook-pro",
          name: "MacBook Pro M3",
          type: "product",
          description:
            "Laptop Apple con chip M3 Pro y pantalla Liquid Retina XDR",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-macbook-pro",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "laptops",
          kpis: generateKpis("product"),
        },
        {
          id: "producto-dell-xps",
          name: "Dell XPS 15",
          type: "product",
          description:
            "Laptop premium con pantalla 4K OLED y procesador Intel i7",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-dell-xps",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "laptops",
          kpis: generateKpis("product"),
        },
      ],
    };

    return productsMap[categoryId] || [];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando categoría...</p>
        </div>
      </div>
    );
  }

  if (!categoryData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Categoría no encontrada
          </h2>
          <p className="text-gray-600 mb-4">
            La categoría solicitada no existe
          </p>
          <Link
            to="/content"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Volver al Listado
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Simplified */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link
                  to="/content"
                  className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Volver</span>
                </Link>
                <div className="h-4 w-px bg-gray-300"></div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    {categoryData.name}
                  </h1>
                  <p className="text-gray-500 text-sm">
                    {categoryData.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Link
                  to={`/simulation/${categoryId}`}
                  className="flex items-center space-x-2 px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50"
                >
                  <Eye className="h-4 w-4" />
                  <span>Vista Previa</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats - Simplified */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Posts
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {categoryData.stats.totalPosts}
                </p>
              </div>
              <FileText className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Categorías
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {categoryData.stats.totalSubcategories}
                </p>
              </div>
              <Tag className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Última Mod.
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {categoryData.stats.lastModified}
                </p>
              </div>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Subcategorías */}
        {categoryData.subcategories.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-900">Categorías</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryData.subcategories.map((subcategory) => (
                <CategoryCard
                  key={subcategory.id}
                  item={subcategory}
                  type="subcategory"
                />
              ))}
            </div>
          </div>
        )}

        {/* Posts */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-purple-600" />
                  Posts de la Categoría
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Gestiona y monitorea el rendimiento de tus posts
                </p>
              </div>
              <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Plus className="h-4 w-4" />
                <span>Nuevo Post</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Post
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Engagement
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Posición
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {categoryData.posts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12">
                          <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center">
                            {post.icon}
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-semibold text-gray-900">
                            {post.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {post.description}
                          </div>
                          <div className="flex items-center space-x-2 mt-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                              {post.parentCategory?.replace("-", " ") || "N/A"}
                            </span>
                            <span className="text-xs text-gray-400">
                              {post.componentCount} componentes
                            </span>
                            <span className="text-xs text-gray-400">
                              {post.lastModified}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-blue-500" />
                          <div>
                            <div className="text-sm font-semibold text-gray-900">
                              {formatNumber(post.kpis.views)}
                            </div>
                            <div className="text-xs text-gray-500">Views</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MousePointer className="h-4 w-4 text-purple-500" />
                          <div>
                            <div className="text-sm font-semibold text-gray-900">
                              {post.kpis.ctr}%
                            </div>
                            <div className="text-xs text-gray-500">CTR</div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Target className="h-5 w-5 text-green-500" />
                        <div>
                          <div className="text-lg font-bold text-gray-900">
                            {post.kpis.engagement?.toFixed(1) || "N/A"}%
                          </div>
                          <div className="text-xs text-gray-500">
                            Engagement
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Award className="h-5 w-5 text-yellow-500" />
                        <div>
                          <div className="text-lg font-bold text-gray-900">
                            #{post.kpis.ranking}
                          </div>
                          <div className="text-xs text-gray-500">Ranking</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {post.kpis.trend === "up" ? (
                          <TrendingUp className="h-5 w-5 text-green-500" />
                        ) : post.kpis.trend === "down" ? (
                          <TrendingDown className="h-5 w-5 text-red-500" />
                        ) : (
                          <Minus className="h-5 w-5 text-gray-500" />
                        )}
                        <div>
                          <div
                            className={`text-sm font-semibold ${
                              post.kpis.trend === "up"
                                ? "text-green-600"
                                : post.kpis.trend === "down"
                                ? "text-red-600"
                                : "text-gray-600"
                            }`}
                          >
                            {post.kpis.trend === "up"
                              ? "Subiendo"
                              : post.kpis.trend === "down"
                              ? "Bajando"
                              : "Estable"}
                          </div>
                          <div className="text-xs text-gray-500">Tendencia</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-1">
                        <Link
                          to={post.route}
                          className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors"
                          title="Editar contenido"
                        >
                          <Edit className="h-3 w-3 mr-1" />
                          Editar
                        </Link>
                        <Link
                          to={`/simulation/${post.id}`}
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                          title="Vista previa"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          Ver
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {categoryData.posts.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No hay posts en esta categoría
              </h3>
              <p className="text-gray-600 mb-4">
                Comienza creando tu primer post
              </p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Crear Primer Post
              </button>
            </div>
          )}
        </div>

        {/* Products Section - Solo para business categories */}
        {categoryData.products.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mt-6">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                    <Package className="h-5 w-5 mr-2 text-green-600" />
                    Productos de la Categoría
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Gestiona y monitorea el rendimiento de tus productos
                  </p>
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  <Plus className="h-4 w-4" />
                  <span>Nuevo Producto</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryData.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {categoryData.products.length === 0 && (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No hay productos en esta categoría
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Comienza creando tu primer producto
                  </p>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Crear Primer Producto
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
