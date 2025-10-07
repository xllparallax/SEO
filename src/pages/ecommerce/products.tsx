import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  Eye,
  MousePointer,
  Target,
  Award,
  ChevronDown,
  Search,
  X,
  Filter,
  MoreVertical,
  Edit,
  BarChart3,
  TrendingUp,
  Folder,
} from "lucide-react";
import SEOMetricsCard from "../../components/analytics/SEOMetricsCard";
import TrendChart from "../../components/analytics/TrendChart";

interface Product {
  id: string;
  name: string;
  title: string;
  description: string;
  slug: string;
  keywordId: string;
  keywordText: string;
  businessCategoryId: string;
  businessCategoryName: string;
  businessCategoryPath: string;
  metrics: {
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  };
  updatedAt: string;
}

export default function Products() {
  const [trendData, setTrendData] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [clicksMin, setClicksMin] = useState("");
  const [clicksMax, setClicksMax] = useState("");
  const [impressionsMin, setImpressionsMin] = useState("");
  const [impressionsMax, setImpressionsMax] = useState("");

  const filtersRef = useRef<HTMLDivElement>(null);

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
    const mockProducts: Product[] = [
      // Electrodomésticos
      {
        id: "prod-1",
        name: "Lavadora Samsung 8kg",
        title: "Lavadora Samsung 8kg WW80T4020EE",
        description: "Lavadora de carga frontal con tecnología EcoBubble",
        slug: "lavadora-samsung-8kg",
        keywordId: "kw-1",
        keywordText: "lavadora samsung",
        businessCategoryId: "cat-2",
        businessCategoryName: "Lavadoras",
        businessCategoryPath: "/electrodomesticos/lavadoras",
        metrics: {
          clicks: 450,
          impressions: 5600,
          ctr: 8.04,
          position: 2.1,
        },
        updatedAt: "2024-01-15T10:30:00Z",
      },
      {
        id: "prod-2",
        name: "Lavadora LG 9kg",
        title: "Lavadora LG 9kg F4J9VHP2W",
        description: "Lavadora inteligente con tecnología AI Direct Drive",
        slug: "lavadora-lg-9kg",
        keywordId: "kw-2",
        keywordText: "lavadora lg",
        businessCategoryId: "cat-2",
        businessCategoryName: "Lavadoras",
        businessCategoryPath: "/electrodomesticos/lavadoras",
        metrics: {
          clicks: 380,
          impressions: 4800,
          ctr: 7.92,
          position: 2.8,
        },
        updatedAt: "2024-01-14T15:20:00Z",
      },
      {
        id: "prod-3",
        name: "Refrigerador Samsung 320L",
        title: "Refrigerador Samsung 320L RT32K5030SG",
        description: "Refrigerador no frost con tecnología Digital Inverter",
        slug: "refrigerador-samsung-320l",
        keywordId: "kw-3",
        keywordText: "refrigerador samsung",
        businessCategoryId: "cat-3",
        businessCategoryName: "Refrigeradores",
        businessCategoryPath: "/electrodomesticos/refrigeradores",
        metrics: {
          clicks: 520,
          impressions: 6200,
          ctr: 8.39,
          position: 1.9,
        },
        updatedAt: "2024-01-13T09:15:00Z",
      },
      {
        id: "prod-4",
        name: "Refrigerador LG 280L",
        title: "Refrigerador LG 280L GL-B221SLC",
        description: "Refrigerador inteligente con tecnología Smart Inverter",
        slug: "refrigerador-lg-280l",
        keywordId: "kw-4",
        keywordText: "refrigerador lg",
        businessCategoryId: "cat-3",
        businessCategoryName: "Refrigeradores",
        businessCategoryPath: "/electrodomesticos/refrigeradores",
        metrics: {
          clicks: 340,
          impressions: 4200,
          ctr: 8.1,
          position: 2.5,
        },
        updatedAt: "2024-01-12T14:30:00Z",
      },
      // Tecnología
      {
        id: "prod-5",
        name: "iPhone 15 Pro",
        title: "iPhone 15 Pro 128GB",
        description: "El iPhone más avanzado con chip A17 Pro",
        slug: "iphone-15-pro-128gb",
        keywordId: "kw-5",
        keywordText: "iphone 15 pro",
        businessCategoryId: "cat-5",
        businessCategoryName: "Smartphones",
        businessCategoryPath: "/tecnologia/smartphones",
        metrics: {
          clicks: 1200,
          impressions: 8900,
          ctr: 13.48,
          position: 1.2,
        },
        updatedAt: "2024-01-16T11:45:00Z",
      },
      {
        id: "prod-6",
        name: "Samsung Galaxy S24",
        title: "Samsung Galaxy S24 256GB",
        description: "Smartphone premium con IA integrada",
        slug: "samsung-galaxy-s24-256gb",
        keywordId: "kw-6",
        keywordText: "samsung galaxy s24",
        businessCategoryId: "cat-5",
        businessCategoryName: "Smartphones",
        businessCategoryPath: "/tecnologia/smartphones",
        metrics: {
          clicks: 980,
          impressions: 7200,
          ctr: 13.61,
          position: 1.4,
        },
        updatedAt: "2024-01-15T16:20:00Z",
      },
      {
        id: "prod-7",
        name: "MacBook Air M3",
        title: 'MacBook Air 13" M3 256GB',
        description: "Laptop ultraportátil con chip M3",
        slug: "macbook-air-m3-256gb",
        keywordId: "kw-7",
        keywordText: "macbook air m3",
        businessCategoryId: "cat-6",
        businessCategoryName: "Laptops",
        businessCategoryPath: "/tecnologia/laptops",
        metrics: {
          clicks: 750,
          impressions: 5800,
          ctr: 12.93,
          position: 1.6,
        },
        updatedAt: "2024-01-14T13:10:00Z",
      },
      {
        id: "prod-8",
        name: "Dell XPS 13",
        title: "Dell XPS 13 9320 i7",
        description: "Laptop premium con pantalla InfinityEdge",
        slug: "dell-xps-13-9320-i7",
        keywordId: "kw-8",
        keywordText: "dell xps 13",
        businessCategoryId: "cat-6",
        businessCategoryName: "Laptops",
        businessCategoryPath: "/tecnologia/laptops",
        metrics: {
          clicks: 420,
          impressions: 3600,
          ctr: 11.67,
          position: 2.3,
        },
        updatedAt: "2024-01-13T10:45:00Z",
      },
      // Hogar y Jardín
      {
        id: "prod-9",
        name: "Sofá 3 Plazas Gris",
        title: "Sofá 3 Plazas Moderno Gris",
        description: "Sofá cómodo y elegante para tu sala",
        slug: "sofa-3-plazas-gris",
        keywordId: "kw-9",
        keywordText: "sofa 3 plazas",
        businessCategoryId: "cat-8",
        businessCategoryName: "Decoración",
        businessCategoryPath: "/hogar-jardin/decoracion",
        metrics: {
          clicks: 180,
          impressions: 2800,
          ctr: 6.43,
          position: 3.8,
        },
        updatedAt: "2024-01-11T09:30:00Z",
      },
      {
        id: "prod-10",
        name: "Mesa de Centro Blanca",
        title: "Mesa de Centro Moderna Blanca",
        description: "Mesa de centro minimalista y funcional",
        slug: "mesa-centro-blanca",
        keywordId: "kw-10",
        keywordText: "mesa centro blanca",
        businessCategoryId: "cat-8",
        businessCategoryName: "Decoración",
        businessCategoryPath: "/hogar-jardin/decoracion",
        metrics: {
          clicks: 120,
          impressions: 2100,
          ctr: 5.71,
          position: 4.2,
        },
        updatedAt: "2024-01-10T14:15:00Z",
      },
    ];

    const mockTrendData = [
      { date: "2024-01-01", clicks: 800, impressions: 10000 },
      { date: "2024-01-02", clicks: 950, impressions: 11200 },
      { date: "2024-01-03", clicks: 780, impressions: 9800 },
      { date: "2024-01-04", clicks: 1100, impressions: 12500 },
      { date: "2024-01-05", clicks: 1250, impressions: 14200 },
      { date: "2024-01-06", clicks: 980, impressions: 11500 },
      { date: "2024-01-07", clicks: 1150, impressions: 13000 },
    ];

    setTimeout(() => {
      setProducts(mockProducts);
      setTrendData(mockTrendData);
      setLoading(false);
    }, 1000);
  }, []);

  // Obtener categorías únicas para el filtro
  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      products.map((product) => product.businessCategoryName)
    );
    return Array.from(uniqueCategories).sort();
  }, [products]);

  // Métricas totales calculadas
  const totalMetrics = useMemo(() => {
    return products.reduce(
      (acc, product) => ({
        totalClicks: acc.totalClicks + product.metrics.clicks,
        totalImpressions: acc.totalImpressions + product.metrics.impressions,
        totalProducts: acc.totalProducts + 1,
      }),
      {
        totalClicks: 0,
        totalImpressions: 0,
        totalProducts: 0,
      }
    );
  }, [products]);

  const averageCtr = useMemo(() => {
    if (products.length === 0) return 0;
    const totalCtr = products.reduce(
      (sum, product) => sum + product.metrics.ctr,
      0
    );
    return totalCtr / products.length;
  }, [products]);

  const averagePosition = useMemo(() => {
    if (products.length === 0) return 0;
    const totalPosition = products.reduce(
      (sum, product) => sum + product.metrics.position,
      0
    );
    return totalPosition / products.length;
  }, [products]);

  // Filtrar productos
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        categoryFilter === "" ||
        product.businessCategoryName === categoryFilter;

      const matchesClicks =
        (clicksMin === "" || product.metrics.clicks >= parseInt(clicksMin)) &&
        (clicksMax === "" || product.metrics.clicks <= parseInt(clicksMax));

      const matchesImpressions =
        (impressionsMin === "" ||
          product.metrics.impressions >= parseInt(impressionsMin)) &&
        (impressionsMax === "" ||
          product.metrics.impressions <= parseInt(impressionsMax));

      return (
        matchesSearch && matchesCategory && matchesClicks && matchesImpressions
      );
    });
  }, [
    products,
    searchTerm,
    categoryFilter,
    clicksMin,
    clicksMax,
    impressionsMin,
    impressionsMax,
  ]);

  // Ordenar productos por clicks
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort(
      (a, b) => b.metrics.clicks - a.metrics.clicks
    );
  }, [filteredProducts]);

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
            Productos de E-commerce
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
              Métricas consolidadas de todos los productos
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
            subtitle="En el catálogo"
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
                placeholder="Buscar productos..."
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
                        Categoría
                      </label>
                      <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Todas las categorías</option>
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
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
                          setCategoryFilter("");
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
            {sortedProducts.length} de {products.length} productos
          </div>
        </div>
      </section>

      {/* Lista de Productos */}
      <section className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Productos por Categoría
          </h2>

          {/* Agrupar productos por categoría */}
          {categories.map((categoryName) => {
            const categoryProducts = sortedProducts.filter(
              (product) => product.businessCategoryName === categoryName
            );

            if (categoryProducts.length === 0) return null;

            return (
              <div key={categoryName} className="mb-8">
                <div className="flex items-center space-x-2 mb-4">
                  <Folder className="h-5 w-5 text-blue-500" />
                  <h3 className="text-lg font-medium text-gray-900">
                    {categoryName}
                  </h3>
                  <span className="text-sm text-gray-500">
                    ({categoryProducts.length} productos)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryProducts.map((product) => (
                    <div
                      key={product.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {product.name}
                          </h4>
                          <p className="text-sm text-gray-600 mb-2">
                            {product.description}
                          </p>
                          <div className="text-xs text-gray-500">
                            Ruta: {product.businessCategoryPath}/{product.slug}
                          </div>
                        </div>
                      </div>

                      {/* Métricas SEO compactas */}
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div className="bg-gray-50 rounded p-2">
                          <div className="flex items-center space-x-1">
                            <MousePointer className="h-3 w-3 text-green-500" />
                            <span className="text-xs font-medium text-gray-700">
                              Clics
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            {formatNumber(product.metrics.clicks)}
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded p-2">
                          <div className="flex items-center space-x-1">
                            <Eye className="h-3 w-3 text-blue-500" />
                            <span className="text-xs font-medium text-gray-700">
                              Impresiones
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            {formatNumber(product.metrics.impressions)}
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded p-2">
                          <div className="flex items-center space-x-1">
                            <Target className="h-3 w-3 text-purple-500" />
                            <span className="text-xs font-medium text-gray-700">
                              CTR
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            {product.metrics.ctr.toFixed(1)}%
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded p-2">
                          <div className="flex items-center space-x-1">
                            <Award className="h-3 w-3 text-yellow-500" />
                            <span className="text-xs font-medium text-gray-700">
                              Posición
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            #{product.metrics.position.toFixed(1)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-xs text-gray-400">
                          Actualizado: {formatDate(product.updatedAt)}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Link
                            to={`/productos/edit/${product.id}`}
                            className="text-xs text-blue-600 hover:text-blue-900 transition-colors"
                          >
                            Editar
                          </Link>
                          <Link
                            to={`/productos/analytics/${product.id}`}
                            className="text-xs text-green-600 hover:text-green-900 transition-colors"
                          >
                            Analytics
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No se encontraron productos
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
