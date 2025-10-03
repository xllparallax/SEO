import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Eye,
  Tag,
  Package,
  TrendingUp,
  TrendingDown,
  Minus,
  Users,
  MousePointer,
  BarChart3,
  Award,
  Target,
  Activity,
  ChevronRight,
  Home,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ContentService } from "../services/content";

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
  subcategories?: SubCategory[];
}

interface CategoryProduct {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  subcategoryId?: string;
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
  subcategories: SubCategory[];
  products: CategoryProduct[];
  stats: {
    totalSubcategories: number;
    totalProducts: number;
    lastModified: string;
  };
  generalKpis: {
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  };
  hierarchyReport: {
    totalClicks: number;
    totalImpressions: number;
    averageCtr: number;
    bestPerformingSubcategory: string;
    worstPerformingSubcategory: string;
    totalProducts: number;
    activeSubcategories: number;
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

export default function CategoryView() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"analytics" | "content">(
    "content"
  );
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [breadcrumbPath, setBreadcrumbPath] = useState<
    Array<{ id: string; name: string; level: number }>
  >([]);
  const [currentSubcategories, setCurrentSubcategories] = useState<
    SubCategory[]
  >([]);

  // Función para navegar a una subcategoría específica
  const navigateToSubcategory = (subcategory: SubCategory) => {
    if (subcategory.subcategories && subcategory.subcategories.length > 0) {
      // Si tiene subcategorías, navegar a ellas
      setCurrentSubcategories(subcategory.subcategories);
      setCurrentLevel(subcategory.level + 1);
      setBreadcrumbPath((prev) => [
        ...prev,
        {
          id: subcategory.id,
          name: subcategory.name,
          level: subcategory.level,
        },
      ]);
    } else {
      // Si no tiene subcategorías, ir a la página de edición
      window.location.href = `/content/subcategory/${subcategory.id}`;
    }
  };

  // Función para navegar de vuelta
  const navigateBack = () => {
    if (breadcrumbPath.length === 0) {
      // Si no hay breadcrumb, volver al nivel 1
      setCurrentSubcategories(categoryData?.subcategories || []);
      setCurrentLevel(1);
    } else {
      // Remover el último elemento del breadcrumb
      const newPath = breadcrumbPath.slice(0, -1);
      setBreadcrumbPath(newPath);

      if (newPath.length === 0) {
        // Volver al nivel 1
        setCurrentSubcategories(categoryData?.subcategories || []);
        setCurrentLevel(1);
      } else {
        // Navegar al nivel anterior
        const parentCategory = findCategoryById(
          newPath[newPath.length - 1].id,
          categoryData?.subcategories || []
        );
        if (parentCategory) {
          setCurrentSubcategories(parentCategory.subcategories || []);
          setCurrentLevel(newPath[newPath.length - 1].level + 1);
        }
      }
    }
  };

  // Función para encontrar una categoría por ID recursivamente
  const findCategoryById = (
    id: string,
    categories: SubCategory[]
  ): SubCategory | null => {
    for (const category of categories) {
      if (category.id === id) {
        return category;
      }
      if (category.subcategories) {
        const found = findCategoryById(id, category.subcategories);
        if (found) return found;
      }
    }
    return null;
  };

  // Inicializar subcategorías cuando se carga la categoría
  useEffect(() => {
    if (categoryData) {
      setCurrentSubcategories(categoryData.subcategories);
      setCurrentLevel(1);
      setBreadcrumbPath([]);
    }
  }, [categoryData]);

  useEffect(() => {
    if (categoryId) {
      loadCategoryData(categoryId);
    }
  }, [categoryId]);

  const loadCategoryData = async (categoryId: string) => {
    try {
      setLoading(true);

      // Mock data basado en el schema
      const subcategories = getSubcategories(categoryId);
      const products = await getCategoryProducts(categoryId);

      const generalKpis = {
        clicks:
          categoryId === "categoria-electrodomesticos"
            ? 0
            : Math.floor(Math.random() * 50),
        impressions:
          categoryId === "categoria-electrodomesticos"
            ? 3
            : Math.floor(Math.random() * 100),
        ctr:
          categoryId === "categoria-electrodomesticos"
            ? 0
            : Math.floor(Math.random() * 10),
        position:
          categoryId === "categoria-electrodomesticos"
            ? 3
            : Math.floor(Math.random() * 20) + 1,
      };

      const hierarchyReport = calculateHierarchyReport(subcategories, products);

      const mockCategoryData: CategoryData = {
        id: categoryId,
        name: getCategoryName(categoryId),
        description: getCategoryDescription(categoryId),
        subcategories: subcategories,
        products: products,
        stats: {
          totalSubcategories: subcategories.length,
          totalProducts: products.length,
          lastModified: "2024-01-15",
        },
        generalKpis,
        hierarchyReport,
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

  const getSubcategories = (categoryId: string): SubCategory[] => {
    const subcategoriesMap: Record<string, SubCategory[]> = {
      "categoria-electrodomesticos": [
        {
          id: "sub-electrodomesticos-pequeños",
          name: "Electrodomésticos Pequeños",
          description: "Licuadoras, batidoras, procesadores de alimentos",
          slug: "electrodomesticos-pequeños",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
          subcategories: [
            {
              id: "sub-sub-licuadoras",
              name: "Licuadoras",
              description: "Licuadoras de alta y baja velocidad",
              slug: "licuadoras",
              level: 3,
              parentId: "sub-electrodomesticos-pequeños",
              kpis: generateKpis("subcategory"),
            },
            {
              id: "sub-sub-batidoras",
              name: "Batidoras",
              description: "Batidoras de mano y de pedestal",
              slug: "batidoras",
              level: 3,
              parentId: "sub-electrodomesticos-pequeños",
              kpis: generateKpis("subcategory"),
            },
          ],
        },
        {
          id: "sub-electrodomesticos-grandes",
          name: "Electrodomésticos Grandes",
          description: "Hornos, microondas, refrigeradores",
          slug: "electrodomesticos-grandes",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
          subcategories: [
            {
              id: "sub-sub-hornos",
              name: "Hornos",
              description: "Hornos eléctricos y de gas",
              slug: "hornos",
              level: 3,
              parentId: "sub-electrodomesticos-grandes",
              kpis: generateKpis("subcategory"),
            },
            {
              id: "sub-sub-microondas",
              name: "Microondas",
              description: "Microondas de diferentes capacidades",
              slug: "microondas",
              level: 3,
              parentId: "sub-electrodomesticos-grandes",
              kpis: generateKpis("subcategory"),
            },
          ],
        },
        {
          id: "sub-electrodomesticos-limpieza",
          name: "Electrodomésticos de Limpieza",
          description: "Aspiradoras, lavadoras, secadoras",
          slug: "electrodomesticos-limpieza",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
          subcategories: [
            {
              id: "sub-sub-aspiradoras",
              name: "Aspiradoras",
              description: "Aspiradoras de diferentes tipos",
              slug: "aspiradoras",
              level: 3,
              parentId: "sub-electrodomesticos-limpieza",
              kpis: generateKpis("subcategory"),
            },
          ],
        },
      ],
      "categoria-utensilios-cocina": [
        {
          id: "sub-utensilios-corte",
          name: "Utensilios de Corte",
          description: "Cuchillos, tijeras, tablas de cortar",
          slug: "utensilios-corte",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
        },
        {
          id: "sub-utensilios-cocina",
          name: "Utensilios de Cocina",
          description: "Sartenes, ollas, cucharas",
          slug: "utensilios-cocina",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
        },
      ],
      "categoria-fitness": [
        {
          id: "sub-equipamiento-pesas",
          name: "Equipamiento de Pesas",
          description: "Mancuernas, barras, discos",
          slug: "equipamiento-pesas",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
        },
        {
          id: "sub-equipamiento-cardio",
          name: "Equipamiento Cardio",
          description: "Cintas de correr, bicicletas estáticas",
          slug: "equipamiento-cardio",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
        },
      ],
      "categoria-smartphones": [
        {
          id: "sub-smartphones-premium",
          name: "Smartphones Premium",
          description: "Modelos flagship de última generación",
          slug: "smartphones-premium",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
        },
        {
          id: "sub-smartphones-gama-media",
          name: "Gama Media",
          description: "Smartphones con excelente relación calidad-precio",
          slug: "smartphones-gama-media",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
        },
      ],
      "categoria-laptops": [
        {
          id: "sub-laptops-gaming",
          name: "Laptops Gaming",
          description: "Laptops para gaming y alto rendimiento",
          slug: "laptops-gaming",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
        },
        {
          id: "sub-laptops-profesionales",
          name: "Laptops Profesionales",
          description: "Laptops para trabajo y productividad",
          slug: "laptops-profesionales",
          level: 2,
          parentId: categoryId,
          kpis: generateKpis("subcategory"),
        },
      ],
    };
    return subcategoriesMap[categoryId] || [];
  };

  const getCategoryProducts = async (
    categoryId: string
  ): Promise<CategoryProduct[]> => {
    // Obtener productos relacionados desde ContentService
    const relatedProducts = await ContentService.getProductsByCategory(
      categoryId
    );

    return relatedProducts.map((product) => ({
      id: product.pageId,
      name: product.metadata?.name || "Producto",
      description: product.metadata?.description || "Descripción del producto",
      categoryId: categoryId,
      kpis: {
        views: product.metadata?.views || 0,
        clicks: product.metadata?.clicks || 0,
        ctr:
          product.metadata?.views && product.metadata?.clicks
            ? Math.round(
                (product.metadata.clicks / product.metadata.views) * 100
              )
            : 0,
        engagement: Math.random() * 15 + 5,
        conversion: Math.random() * 8 + 2,
        ranking: Math.floor(Math.random() * 50) + 1,
        trend:
          Math.random() > 0.5
            ? "up"
            : Math.random() > 0.5
            ? "down"
            : ("stable" as const),
      },
    }));
  };

  // Función helper para generar KPIs
  const generateKpis = (type: string) => {
    const baseViews =
      type === "subcategory"
        ? Math.floor(Math.random() * 2000) + 500
        : Math.floor(Math.random() * 5000) + 1000;
    const baseClicks = Math.floor(baseViews * (Math.random() * 0.1 + 0.02)); // 2-12% CTR
    const trends: ("up" | "down" | "stable")[] = ["up", "down", "stable"];

    return {
      views: baseViews,
      clicks: baseClicks,
      ctr: Math.round((baseClicks / baseViews) * 100 * 100) / 100,
      engagement:
        type === "subcategory"
          ? Math.random() * 10 + 5
          : Math.random() * 15 + 5,
      conversion:
        type === "subcategory" ? Math.random() * 5 + 1 : Math.random() * 8 + 2,
      ranking: Math.floor(Math.random() * 50) + 1,
      trend: trends[Math.floor(Math.random() * trends.length)],
    };
  };

  // Función para calcular reporte jerárquico
  const calculateHierarchyReport = (
    subcategories: SubCategory[],
    products: CategoryProduct[]
  ) => {
    const totalClicks =
      subcategories.reduce((sum, sub) => sum + sub.kpis.clicks, 0) +
      products.reduce((sum, product) => sum + product.kpis.clicks, 0);

    const totalImpressions =
      subcategories.reduce((sum, sub) => sum + sub.kpis.views, 0) +
      products.reduce((sum, product) => sum + product.kpis.views, 0);

    const averageCtr =
      totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;

    // Encontrar mejor y peor subcategoría por CTR
    const sortedSubcategories = [...subcategories].sort((a, b) => {
      const aCtr = a.kpis.views > 0 ? (a.kpis.clicks / a.kpis.views) * 100 : 0;
      const bCtr = b.kpis.views > 0 ? (b.kpis.clicks / b.kpis.views) * 100 : 0;
      return bCtr - aCtr;
    });

    const activeSubcategories = subcategories.filter(
      (sub) => sub.kpis.views > 0
    ).length;

    return {
      totalClicks,
      totalImpressions,
      averageCtr: Math.round(averageCtr * 100) / 100,
      bestPerformingSubcategory: sortedSubcategories[0]?.name || "N/A",
      worstPerformingSubcategory:
        sortedSubcategories[sortedSubcategories.length - 1]?.name || "N/A",
      totalProducts: products.length,
      activeSubcategories,
    };
  };

  // Función para generar datos de gráficas
  const getChartData = () => {
    const performanceData = [
      { name: "Ene", clicks: 0, impressions: 1, ctr: 0 },
      { name: "Feb", clicks: 0, impressions: 2, ctr: 0 },
      { name: "Mar", clicks: 0, impressions: 3, ctr: 0 },
      { name: "Abr", clicks: 0, impressions: 2, ctr: 0 },
      { name: "May", clicks: 0, impressions: 1, ctr: 0 },
      { name: "Jun", clicks: 0, impressions: 3, ctr: 0 },
    ];

    const subcategoryData =
      categoryData?.subcategories.map((sub) => ({
        name: sub.name.split(" ").slice(0, 2).join(" "), // Primeras dos palabras
        value: sub.kpis.views,
      })) || [];

    const productPerformance =
      categoryData?.products.slice(0, 5).map((product) => ({
        name: product.name.split(" ").slice(0, 2).join(" "), // Primeras dos palabras
        clicks: product.kpis.clicks,
        impressions: product.kpis.views,
      })) || [];

    // Datos para gráfica de jerarquía
    const hierarchyData = [
      {
        name: "Categoría Principal",
        clicks: categoryData?.generalKpis.clicks || 0,
        impressions: categoryData?.generalKpis.impressions || 0,
        ctr: categoryData?.generalKpis.ctr || 0,
      },
      ...(categoryData?.subcategories.map((sub) => ({
        name: sub.name.split(" ").slice(0, 2).join(" "),
        clicks: sub.kpis.clicks,
        impressions: sub.kpis.views,
        ctr:
          sub.kpis.views > 0
            ? Math.round((sub.kpis.clicks / sub.kpis.views) * 100 * 100) / 100
            : 0,
      })) || []),
    ];

    return {
      performanceData,
      subcategoryData,
      productPerformance,
      hierarchyData,
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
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
            La categoría solicitada no existe.
          </p>
          <Link
            to="/content"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mx-auto w-fit"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Listado
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <Link
                to="/content"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm">Volver</span>
              </Link>
              <div className="h-4 w-px bg-gray-300"></div>
              <div>
                <h1 className="text-lg font-medium text-gray-900">
                  {categoryData.name}
                </h1>
                <p className="text-sm text-gray-500">
                  {categoryData.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab("content")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "content"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Contenido
              </button>
              <button
                onClick={() => setActiveTab("analytics")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "analytics"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Analytics
              </button>
            </nav>
          </div>
        </div>

        {/* Contenido de los tabs */}
        {activeTab === "content" && (
          <div>
            {/* Stats Básicas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Subcategorías</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {categoryData.stats.totalSubcategories}
                    </p>
                  </div>
                  <Tag className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Productos</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {categoryData.stats.totalProducts}
                    </p>
                  </div>
                  <Package className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Última Modificación</p>
                    <p className="text-lg font-medium text-gray-900">
                      {new Date(
                        categoryData.stats.lastModified
                      ).toLocaleDateString()}
                    </p>
                  </div>
                  <Award className="h-8 w-8 text-orange-600" />
                </div>
              </div>
            </div>

            {/* Navegación Jerárquica */}
            {currentSubcategories.length > 0 && (
              <div className="bg-white rounded-lg border border-gray-200 mb-6">
                {/* Breadcrumb Navigation */}
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Link
                        to="/content"
                        className="flex items-center text-gray-500 hover:text-gray-700"
                      >
                        <Home className="h-4 w-4" />
                      </Link>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        {categoryData.name}
                      </span>

                      {breadcrumbPath.map((item, index) => (
                        <React.Fragment key={item.id}>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                          <button
                            onClick={() => {
                              // Navegar de vuelta a este nivel
                              const newPath = breadcrumbPath.slice(
                                0,
                                index + 1
                              );
                              setBreadcrumbPath(newPath);
                              const category = findCategoryById(
                                item.id,
                                categoryData?.subcategories || []
                              );
                              if (category) {
                                setCurrentSubcategories(
                                  category.subcategories || []
                                );
                                setCurrentLevel(item.level + 1);
                              }
                            }}
                            className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                          >
                            {item.name}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>

                    {breadcrumbPath.length > 0 && (
                      <button
                        onClick={navigateBack}
                        className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                      >
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        Volver
                      </button>
                    )}
                  </div>
                </div>

                <div className="px-6 py-4 border-b border-gray-200">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                      <Tag className="h-5 w-5 mr-2 text-blue-600" />
                      {currentLevel === 1
                        ? "Subcategorías"
                        : `Categorías Nivel ${currentLevel}`}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {currentLevel === 1
                        ? `Gestiona las subcategorías de ${categoryData.name}`
                        : `Explora las categorías del nivel ${currentLevel}`}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {currentSubcategories.map((subcategory) => (
                      <button
                        key={subcategory.id}
                        onClick={() => navigateToSubcategory(subcategory)}
                        className="block w-full text-left"
                      >
                        <div className="bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md transition-all duration-200 p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="text-base font-semibold text-gray-900 mb-1">
                                {subcategory.name}
                              </h3>
                              <p className="text-sm text-gray-600 line-clamp-2">
                                {subcategory.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-2">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                Nivel {subcategory.level}
                              </span>
                              {subcategory.subcategories &&
                                subcategory.subcategories.length > 0 && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                                    {subcategory.subcategories.length}{" "}
                                    subcategorías
                                  </span>
                                )}
                            </div>
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              <div className="flex items-center space-x-1">
                                <Eye className="h-3 w-3" />
                                <span>{subcategory.kpis.views}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MousePointer className="h-3 w-3" />
                                <span>{subcategory.kpis.clicks}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tabla de Productos */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                      <Package className="h-5 w-5 mr-2 text-green-600" />
                      Productos de la Categoría
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Todos los productos relacionados con {categoryData.name}
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Producto
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Views
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CTR
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Conv.
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ranking
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tendencia
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {categoryData.products.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {product.name}
                            </div>
                            <div className="text-sm text-gray-500 line-clamp-1">
                              {product.description}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatNumber(product.kpis.views)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.kpis.ctr}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.kpis.conversion?.toFixed(1)}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          #{product.kpis.ranking}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex items-center space-x-1">
                            {product.kpis.trend === "up" ? (
                              <TrendingUp className="h-4 w-4 text-green-500" />
                            ) : product.kpis.trend === "down" ? (
                              <TrendingDown className="h-4 w-4 text-red-500" />
                            ) : (
                              <Minus className="h-4 w-4 text-gray-500" />
                            )}
                            <span
                              className={`${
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
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <Link
                              to={`/content/${product.id}`}
                              className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                            >
                              <Edit className="h-3 w-3" />
                              Editar
                            </Link>
                            <Link
                              to={`/simulation/${product.id}`}
                              className="text-gray-600 hover:text-gray-900 flex items-center gap-1"
                            >
                              <Eye className="h-3 w-3" />
                              Ver
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {categoryData.products.length === 0 && (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No hay productos en esta categoría
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Comienza agregando productos a esta categoría
                  </p>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Agregar Primer Producto
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div>
            {/* Reporte Jerárquico */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                    Reporte Jerárquico - {categoryData.name}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Análisis consolidado de categorías y subcategorías
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-700">
                        Total Clicks
                      </p>
                      <p className="text-2xl font-bold text-blue-900">
                        {formatNumber(categoryData.hierarchyReport.totalClicks)}
                      </p>
                    </div>
                    <MousePointer className="h-8 w-8 text-blue-600" />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-700">
                        Total Impresiones
                      </p>
                      <p className="text-2xl font-bold text-green-900">
                        {formatNumber(
                          categoryData.hierarchyReport.totalImpressions
                        )}
                      </p>
                    </div>
                    <Users className="h-8 w-8 text-green-600" />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-purple-700">
                        CTR Promedio
                      </p>
                      <p className="text-2xl font-bold text-purple-900">
                        {categoryData.hierarchyReport.averageCtr.toFixed(1)}%
                      </p>
                    </div>
                    <Target className="h-8 w-8 text-purple-600" />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-orange-700">
                        Subcategorías Activas
                      </p>
                      <p className="text-2xl font-bold text-orange-900">
                        {categoryData.hierarchyReport.activeSubcategories}/
                        {categoryData.stats.totalSubcategories}
                      </p>
                    </div>
                    <Activity className="h-8 w-8 text-orange-600" />
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                    Mejor Rendimiento
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Subcategoría</p>
                      <p className="text-lg font-medium text-gray-900">
                        {categoryData.hierarchyReport.bestPerformingSubcategory}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Productos</p>
                      <p className="text-lg font-medium text-gray-900">
                        {categoryData.hierarchyReport.totalProducts}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <TrendingDown className="h-4 w-4 mr-2 text-red-600" />
                    Necesita Atención
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Subcategoría</p>
                      <p className="text-lg font-medium text-gray-900">
                        {
                          categoryData.hierarchyReport
                            .worstPerformingSubcategory
                        }
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Recomendación</p>
                      <p className="text-sm font-medium text-red-600">
                        Optimizar SEO
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Gráficas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Gráfica de Rendimiento Mensual */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Rendimiento Mensual
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Evolución de impresiones y clicks
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Impresiones</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Clicks</span>
                    </div>
                  </div>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={getChartData().performanceData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="name"
                        stroke="#6b7280"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#6b7280"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="impressions"
                        stroke="#3B82F6"
                        strokeWidth={3}
                        dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "#3B82F6", strokeWidth: 2 }}
                        name="Impresiones"
                      />
                      <Line
                        type="monotone"
                        dataKey="clicks"
                        stroke="#10B981"
                        strokeWidth={3}
                        dot={{ fill: "#10B981", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "#10B981", strokeWidth: 2 }}
                        name="Clicks"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Gráfica de Distribución por Subcategorías */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Distribución por Subcategorías
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Porcentaje de participación
                    </p>
                  </div>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={getChartData().subcategoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={90}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {getChartData().subcategoryData.map((_, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              [
                                "#3B82F6",
                                "#10B981",
                                "#8B5CF6",
                                "#F59E0B",
                                "#EF4444",
                                "#EC4899",
                                "#06B6D4",
                                "#84CC16",
                              ][index % 8]
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: any) => [
                          `${value}%`,
                          "Participación",
                        ]}
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        wrapperStyle={{ fontSize: "12px" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Gráficas en Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Gráfica de Jerarquía Categorías */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Comparación Jerárquica
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Categoría vs Subcategorías
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded"></div>
                        <span className="text-xs text-gray-600">
                          Impresiones
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-emerald-500 rounded"></div>
                        <span className="text-xs text-gray-600">Clicks</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={getChartData().hierarchyData}
                      margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="name"
                        stroke="#6b7280"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#6b7280"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          fontSize: "12px",
                        }}
                      />
                      <Bar
                        dataKey="impressions"
                        fill="#3B82F6"
                        radius={[3, 3, 0, 0]}
                        name="Impresiones"
                      />
                      <Bar
                        dataKey="clicks"
                        fill="#10B981"
                        radius={[3, 3, 0, 0]}
                        name="Clicks"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Gráfica de Productos Top */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Top Productos por Impresiones
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Productos con mejor rendimiento
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded"></div>
                        <span className="text-xs text-gray-600">
                          Impresiones
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-emerald-500 rounded"></div>
                        <span className="text-xs text-gray-600">Clicks</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={getChartData().productPerformance}
                      margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="name"
                        stroke="#6b7280"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#6b7280"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          fontSize: "12px",
                        }}
                      />
                      <Bar
                        dataKey="impressions"
                        fill="#3B82F6"
                        radius={[3, 3, 0, 0]}
                        name="Impresiones"
                      />
                      <Bar
                        dataKey="clicks"
                        fill="#10B981"
                        radius={[3, 3, 0, 0]}
                        name="Clicks"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
