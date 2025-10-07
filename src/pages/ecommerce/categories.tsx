import { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Folder,
  Eye,
  MousePointer,
  Target,
  Award,
  ChevronDown,
  Search,
  Filter,
  MoreVertical,
  Edit,
  BarChart3,
  TrendingUp,
  Package,
} from "lucide-react";
import SEOMetricsCard from "../../components/analytics/SEOMetricsCard";
import TrendChart from "../../components/analytics/TrendChart";

interface BusinessCategory {
  id: string;
  name: string;
  title: string;
  description: string;
  slug: string;
  path: string;
  level: number;
  rankPosition: number;
  salesGrowth: number;
  salesVolume: number;
  keywordId: string;
  keywordText: string;
  parentId?: string;
  parentName?: string;
  childrenCount: number;
  productsCount: number;
  metrics: {
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  };
  updatedAt: string;
}

export default function Categories() {
  const [trendData, setTrendData] = useState<any[]>([]);
  const [categories, setCategories] = useState<BusinessCategory[]>([]);
  const [loading, setLoading] = useState(true);

  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("");
  const [salesGrowthMin, setSalesGrowthMin] = useState("");
  const [salesGrowthMax, setSalesGrowthMax] = useState("");
  const [clicksMin, setClicksMin] = useState("");
  const [clicksMax, setClicksMax] = useState("");
  const [impressionsMin, setImpressionsMin] = useState("");
  const [impressionsMax, setImpressionsMax] = useState("");

  const filtersRef = useRef<HTMLDivElement>(null);
  const [categoryDropdowns] = useState<{
    [key: string]: boolean;
  }>({});

  // Cerrar filtros al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filtersRef.current &&
        !filtersRef.current.contains(event.target as Node)
      ) {
        setShowFilters(false);
      }
    };

    if (showFilters) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showFilters]);

  // Mock data basado en schema.ts
  useEffect(() => {
    const mockCategories: BusinessCategory[] = [
      {
        id: "cat-1",
        name: "Electrodomésticos",
        title: "Electrodomésticos para el Hogar",
        description: "Encuentra los mejores electrodomésticos para tu hogar",
        slug: "electrodomesticos",
        path: "/electrodomesticos",
        level: 0,
        rankPosition: 1,
        salesGrowth: 15,
        salesVolume: 2500,
        keywordId: "kw-1",
        keywordText: "electrodomésticos",
        childrenCount: 3,
        productsCount: 45,
        metrics: {
          clicks: 1240,
          impressions: 15420,
          ctr: 8.04,
          position: 2.3,
        },
        updatedAt: "2024-01-15T10:30:00Z",
      },
      {
        id: "cat-2",
        name: "Lavadoras",
        title: "Lavadoras y Secadoras",
        description: "Lavadoras eficientes y secadoras para tu hogar",
        slug: "lavadoras",
        path: "/electrodomesticos/lavadoras",
        level: 1,
        rankPosition: 1,
        salesGrowth: 22,
        salesVolume: 890,
        keywordId: "kw-2",
        keywordText: "lavadoras",
        parentId: "cat-1",
        parentName: "Electrodomésticos",
        childrenCount: 0,
        productsCount: 12,
        metrics: {
          clicks: 890,
          impressions: 12340,
          ctr: 7.21,
          position: 3.1,
        },
        updatedAt: "2024-01-14T15:20:00Z",
      },
      {
        id: "cat-3",
        name: "Refrigeradores",
        title: "Refrigeradores y Congeladores",
        description: "Refrigeradores eficientes para conservar tus alimentos",
        slug: "refrigeradores",
        path: "/electrodomesticos/refrigeradores",
        level: 1,
        rankPosition: 2,
        salesGrowth: 18,
        salesVolume: 650,
        keywordId: "kw-3",
        keywordText: "refrigeradores",
        parentId: "cat-1",
        parentName: "Electrodomésticos",
        childrenCount: 0,
        productsCount: 18,
        metrics: {
          clicks: 720,
          impressions: 9870,
          ctr: 7.29,
          position: 2.8,
        },
        updatedAt: "2024-01-13T09:15:00Z",
      },
      {
        id: "cat-4",
        name: "Tecnología",
        title: "Tecnología y Electrónicos",
        description: "Los últimos dispositivos tecnológicos",
        slug: "tecnologia",
        path: "/tecnologia",
        level: 0,
        rankPosition: 2,
        salesGrowth: 35,
        salesVolume: 3200,
        keywordId: "kw-4",
        keywordText: "tecnología",
        childrenCount: 4,
        productsCount: 78,
        metrics: {
          clicks: 2100,
          impressions: 25600,
          ctr: 8.2,
          position: 1.8,
        },
        updatedAt: "2024-01-16T14:45:00Z",
      },
      {
        id: "cat-5",
        name: "Smartphones",
        title: "Teléfonos Inteligentes",
        description: "Los mejores smartphones del mercado",
        slug: "smartphones",
        path: "/tecnologia/smartphones",
        level: 1,
        rankPosition: 1,
        salesGrowth: 28,
        salesVolume: 1200,
        keywordId: "kw-5",
        keywordText: "smartphones",
        parentId: "cat-4",
        parentName: "Tecnología",
        childrenCount: 0,
        productsCount: 25,
        metrics: {
          clicks: 1650,
          impressions: 18900,
          ctr: 8.73,
          position: 2.1,
        },
        updatedAt: "2024-01-15T11:30:00Z",
      },
      {
        id: "cat-6",
        name: "Laptops",
        title: "Laptops y Computadoras",
        description: "Laptops para trabajo y entretenimiento",
        slug: "laptops",
        path: "/tecnologia/laptops",
        level: 1,
        rankPosition: 2,
        salesGrowth: 12,
        salesVolume: 890,
        keywordId: "kw-6",
        keywordText: "laptops",
        parentId: "cat-4",
        parentName: "Tecnología",
        childrenCount: 0,
        productsCount: 22,
        metrics: {
          clicks: 980,
          impressions: 12400,
          ctr: 7.9,
          position: 2.5,
        },
        updatedAt: "2024-01-14T16:20:00Z",
      },
      {
        id: "cat-7",
        name: "Hogar y Jardín",
        title: "Hogar y Jardín",
        description: "Todo para tu hogar y jardín",
        slug: "hogar-jardin",
        path: "/hogar-jardin",
        level: 0,
        rankPosition: 3,
        salesGrowth: 8,
        salesVolume: 1800,
        keywordId: "kw-7",
        keywordText: "hogar jardín",
        childrenCount: 2,
        productsCount: 67,
        metrics: {
          clicks: 890,
          impressions: 11200,
          ctr: 7.95,
          position: 3.2,
        },
        updatedAt: "2024-01-12T13:10:00Z",
      },
      {
        id: "cat-8",
        name: "Decoración",
        title: "Decoración para el Hogar",
        description: "Elementos de decoración para embellecer tu hogar",
        slug: "decoracion",
        path: "/hogar-jardin/decoracion",
        level: 1,
        rankPosition: 1,
        salesGrowth: 14,
        salesVolume: 560,
        keywordId: "kw-8",
        keywordText: "decoración hogar",
        parentId: "cat-7",
        parentName: "Hogar y Jardín",
        childrenCount: 0,
        productsCount: 34,
        metrics: {
          clicks: 420,
          impressions: 6800,
          ctr: 6.18,
          position: 3.8,
        },
        updatedAt: "2024-01-11T10:45:00Z",
      },
    ];

    const mockTrendData = [
      { date: "2024-01-01", clicks: 1200, impressions: 15000 },
      { date: "2024-01-02", clicks: 1350, impressions: 16200 },
      { date: "2024-01-03", clicks: 1100, impressions: 14800 },
      { date: "2024-01-04", clicks: 1450, impressions: 17200 },
      { date: "2024-01-05", clicks: 1600, impressions: 18900 },
      { date: "2024-01-06", clicks: 1380, impressions: 16500 },
      { date: "2024-01-07", clicks: 1520, impressions: 17800 },
    ];

    setTimeout(() => {
      setCategories(mockCategories);
      setTrendData(mockTrendData);
      setLoading(false);
    }, 1000);
  }, []);

  // Métricas totales calculadas
  const totalMetrics = useMemo(() => {
    return categories.reduce(
      (acc, category) => ({
        totalClicks: acc.totalClicks + category.metrics.clicks,
        totalImpressions: acc.totalImpressions + category.metrics.impressions,
        totalCategories: acc.totalCategories + 1,
        totalProducts: acc.totalProducts + category.productsCount,
      }),
      {
        totalClicks: 0,
        totalImpressions: 0,
        totalCategories: 0,
        totalProducts: 0,
      }
    );
  }, [categories]);

  const averageCtr = useMemo(() => {
    if (categories.length === 0) return 0;
    const totalCtr = categories.reduce(
      (sum, category) => sum + category.metrics.ctr,
      0
    );
    return totalCtr / categories.length;
  }, [categories]);

  const averagePosition = useMemo(() => {
    if (categories.length === 0) return 0;
    const totalPosition = categories.reduce(
      (sum, category) => sum + category.metrics.position,
      0
    );
    return totalPosition / categories.length;
  }, [categories]);

  // Filtrar categorías
  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchesSearch =
        category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesLevel =
        levelFilter === "" || category.level.toString() === levelFilter;

      const matchesSalesGrowth =
        (salesGrowthMin === "" ||
          category.salesGrowth >= parseInt(salesGrowthMin)) &&
        (salesGrowthMax === "" ||
          category.salesGrowth <= parseInt(salesGrowthMax));

      const matchesClicks =
        (clicksMin === "" || category.metrics.clicks >= parseInt(clicksMin)) &&
        (clicksMax === "" || category.metrics.clicks <= parseInt(clicksMax));

      const matchesImpressions =
        (impressionsMin === "" ||
          category.metrics.impressions >= parseInt(impressionsMin)) &&
        (impressionsMax === "" ||
          category.metrics.impressions <= parseInt(impressionsMax));

      return (
        matchesSearch &&
        matchesLevel &&
        matchesSalesGrowth &&
        matchesClicks &&
        matchesImpressions
      );
    });
  }, [
    categories,
    searchTerm,
    levelFilter,
    salesGrowthMin,
    salesGrowthMax,
    clicksMin,
    clicksMax,
    impressionsMin,
    impressionsMax,
  ]);

  // Ordenar categorías por jerarquía y luego por métricas
  const sortedCategories = useMemo(() => {
    return [...filteredCategories].sort((a, b) => {
      // Primero por nivel
      if (a.level !== b.level) {
        return a.level - b.level;
      }
      // Luego por clicks
      return b.metrics.clicks - a.metrics.clicks;
    });
  }, [filteredCategories]);

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const toggleCategoryDropdown = (categoryId: string) => {
    setCategoryDropdowns((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-6 w-6 border-2 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/"
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            <span>Volver al Dashboard</span>
          </Link>
          <div className="h-6 w-px bg-gray-300"></div>
          <h1 className="text-2xl font-bold text-gray-900">
            Categorías de E-commerce
          </h1>
        </div>
      </div>

      {/* Métricas totales */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Resumen Ejecutivo
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Métricas consolidadas de todas las categorías de e-commerce
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SEOMetricsCard
            icon={<MousePointer className="h-8 w-8" />}
            title="Clics Totales"
            value={formatNumber(totalMetrics.totalClicks)}
            subtitle="Interacciones del usuario"
            color="green"
          />
          <SEOMetricsCard
            icon={<Eye className="h-8 w-8" />}
            title="Impresiones Totales"
            value={formatNumber(totalMetrics.totalImpressions)}
            subtitle="Visibilidad en búsquedas"
            color="blue"
          />
          <SEOMetricsCard
            icon={<Target className="h-8 w-8" />}
            title="CTR Promedio"
            value={`${averageCtr.toFixed(1)}%`}
            subtitle="Tasa de conversión"
            color="purple"
          />
          <SEOMetricsCard
            icon={<Package className="h-8 w-8" />}
            title="Productos Totales"
            value={totalMetrics.totalProducts.toString()}
            subtitle="En todas las categorías"
            color="yellow"
          />
        </div>
      </section>

      {/* Análisis de Tendencias */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Tendencias de Performance
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Evolución de clics e impresiones en los últimos 7 días
            </p>
          </div>
          <TrendingUp className="h-6 w-6 text-green-500" />
        </div>
        <div className="h-64">
          <TrendChart data={trendData} title="Tendencias de Performance" />
        </div>
      </section>

      {/* Filtros y Búsqueda */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar categorías..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
            <div className="relative" ref={filtersRef}>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="h-4 w-4" />
                <span>Filtros</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {showFilters && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nivel de Categoría
                      </label>
                      <select
                        value={levelFilter}
                        onChange={(e) => setLevelFilter(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Todos los niveles</option>
                        <option value="0">Nivel 0 (Principal)</option>
                        <option value="1">Nivel 1 (Subcategoría)</option>
                        <option value="2">Nivel 2 (Sub-subcategoría)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Crecimiento Mínimo (%)
                        </label>
                        <input
                          type="number"
                          value={salesGrowthMin}
                          onChange={(e) => setSalesGrowthMin(e.target.value)}
                          placeholder="0"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Crecimiento Máximo (%)
                        </label>
                        <input
                          type="number"
                          value={salesGrowthMax}
                          onChange={(e) => setSalesGrowthMax(e.target.value)}
                          placeholder="100"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Clics Mínimos
                        </label>
                        <input
                          type="number"
                          value={clicksMin}
                          onChange={(e) => setClicksMin(e.target.value)}
                          placeholder="0"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Clics Máximos
                        </label>
                        <input
                          type="number"
                          value={clicksMax}
                          onChange={(e) => setClicksMax(e.target.value)}
                          placeholder="10000"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => {
                          setLevelFilter("");
                          setSalesGrowthMin("");
                          setSalesGrowthMax("");
                          setClicksMin("");
                          setClicksMax("");
                          setImpressionsMin("");
                          setImpressionsMax("");
                        }}
                        className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Limpiar
                      </button>
                      <button
                        onClick={() => setShowFilters(false)}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        Aplicar
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="text-sm text-gray-500">
            {sortedCategories.length} de {categories.length} categorías
          </div>
        </div>
      </section>

      {/* Lista de Categorías */}
      <section className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Categorías de E-commerce
          </h2>
          <div className="space-y-4">
            {sortedCategories.map((category) => (
              <div
                key={category.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex items-center space-x-2">
                        <Folder className="h-5 w-5 text-blue-500" />
                        <span className="text-sm text-gray-500">
                          Nivel {category.level}
                        </span>
                      </div>
                      {category.parentName && (
                        <>
                          <span className="text-gray-300">→</span>
                          <span className="text-sm text-gray-600">
                            {category.parentName}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {category.name}
                    </h3>

                    <p className="text-gray-600 mb-4">{category.description}</p>

                    <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                      <span>Ruta: {category.path}</span>
                      <span>•</span>
                      <span>Rank: #{category.rankPosition}</span>
                      <span>•</span>
                      <span>Crecimiento: +{category.salesGrowth}%</span>
                      <span>•</span>
                      <span>Volumen: {formatNumber(category.salesVolume)}</span>
                      <span>•</span>
                      <span>Productos: {category.productsCount}</span>
                      {category.childrenCount > 0 && (
                        <>
                          <span>•</span>
                          <span>Subcategorías: {category.childrenCount}</span>
                        </>
                      )}
                    </div>

                    {/* Métricas SEO */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <MousePointer className="h-4 w-4 text-green-500" />
                          <span className="text-sm font-medium text-gray-700">
                            Clics
                          </span>
                        </div>
                        <p className="text-lg font-semibold text-gray-900">
                          {formatNumber(category.metrics.clicks)}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <Eye className="h-4 w-4 text-blue-500" />
                          <span className="text-sm font-medium text-gray-700">
                            Impresiones
                          </span>
                        </div>
                        <p className="text-lg font-semibold text-gray-900">
                          {formatNumber(category.metrics.impressions)}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-purple-500" />
                          <span className="text-sm font-medium text-gray-700">
                            CTR
                          </span>
                        </div>
                        <p className="text-lg font-semibold text-gray-900">
                          {category.metrics.ctr.toFixed(1)}%
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <Award className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm font-medium text-gray-700">
                            Posición
                          </span>
                        </div>
                        <p className="text-lg font-semibold text-gray-900">
                          #{category.metrics.position.toFixed(1)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-6">
                    <Link
                      to={`/categorias/edit/${category.id}`}
                      className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                      <span>Editar</span>
                    </Link>
                    <Link
                      to={`/categorias/analytics/${category.id}`}
                      className="flex items-center space-x-1 px-3 py-2 text-sm text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <BarChart3 className="h-4 w-4" />
                      <span>Analytics</span>
                    </Link>
                    <button
                      onClick={() => toggleCategoryDropdown(category.id)}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 text-xs text-gray-400">
                  Actualizado: {formatDate(category.updatedAt)} • Keyword: "
                  {category.keywordText}"
                </div>
              </div>
            ))}
          </div>

          {sortedCategories.length === 0 && (
            <div className="text-center py-12">
              <Folder className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No se encontraron categorías
              </h3>
              <p className="text-gray-500">
                Intenta ajustar los filtros de búsqueda
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
