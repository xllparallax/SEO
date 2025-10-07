import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Folder,
  FileText,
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
} from "lucide-react";
import PostCard from "../../components/PostCard";
import SEOMetricsCard from "../../components/analytics/SEOMetricsCard";
import TrendChart from "../../components/analytics/TrendChart";

interface PostCategory {
  id: string;
  name: string;
  title: string;
  description: string;
  slug: string;
  status: "draft" | "published";
  keywordId: string;
  keywordText: string;
  homePostId: string;
  homePostName: string;
  metrics: {
    totalClicks: number;
    totalImpressions: number;
    averageCtr: number;
    averagePosition: number;
  };
  updatedAt: string;
}

interface Post {
  id: string;
  name: string;
  title: string;
  description: string;
  slug: string;
  status: "draft" | "published";
  categoryId: string;
  categoryName: string;
  homePostId: string;
  homePostName: string;
  metrics: {
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  };
  updatedAt: string;
}

export default function Home() {
  const [trendData, setTrendData] = useState<any[]>([]);

  const [categories, setCategories] = useState<PostCategory[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [clicksMin, setClicksMin] = useState("");
  const [clicksMax, setClicksMax] = useState("");
  const [impressionsMin, setImpressionsMin] = useState("");
  const [impressionsMax, setImpressionsMax] = useState("");
  const [ctrMin, setCtrMin] = useState("");
  const [ctrMax, setCtrMax] = useState("");

  const filtersRef = useRef<HTMLDivElement>(null);
  const [categoryDropdowns, setCategoryDropdowns] = useState<{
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

  // Cerrar dropdowns de categorías al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-dropdown]")) {
        setCategoryDropdowns({});
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("");
    setDateFrom("");
    setDateTo("");
    setClicksMin("");
    setClicksMax("");
    setImpressionsMin("");
    setImpressionsMax("");
    setCtrMin("");
    setCtrMax("");
  };

  // Función para aplicar filtros
  const filteredHomePosts = useMemo(() => {
    return posts.filter((post) => {
      // Filtro por búsqueda
      if (
        searchTerm &&
        !post.name.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }

      // Filtro por estado
      if (statusFilter && post.status !== statusFilter) {
        return false;
      }

      // Filtro por fecha
      if (dateFrom && new Date(post.updatedAt) < new Date(dateFrom)) {
        return false;
      }
      if (dateTo && new Date(post.updatedAt) > new Date(dateTo)) {
        return false;
      }

      // Filtro por métricas
      if (clicksMin && post.metrics.clicks < parseInt(clicksMin)) {
        return false;
      }
      if (clicksMax && post.metrics.clicks > parseInt(clicksMax)) {
        return false;
      }
      if (
        impressionsMin &&
        post.metrics.impressions < parseInt(impressionsMin)
      ) {
        return false;
      }
      if (
        impressionsMax &&
        post.metrics.impressions > parseInt(impressionsMax)
      ) {
        return false;
      }
      if (ctrMin && post.metrics.ctr < parseFloat(ctrMin)) {
        return false;
      }
      if (ctrMax && post.metrics.ctr > parseFloat(ctrMax)) {
        return false;
      }

      return true;
    });
  }, [
    searchTerm,
    statusFilter,
    dateFrom,
    dateTo,
    clicksMin,
    clicksMax,
    impressionsMin,
    impressionsMax,
    ctrMin,
    ctrMax,
  ]);

  const filteredTopPosts = useMemo(() => {
    return posts.filter((post) => {
      // Filtro por búsqueda
      if (
        searchTerm &&
        !post.name.toLowerCase().includes(searchTerm.toLowerCase())
      ) {
        return false;
      }

      // Filtro por estado
      if (statusFilter && post.status !== statusFilter) {
        return false;
      }

      // Filtro por fecha
      if (dateFrom && new Date(post.updatedAt) < new Date(dateFrom)) {
        return false;
      }
      if (dateTo && new Date(post.updatedAt) > new Date(dateTo)) {
        return false;
      }

      // Filtro por métricas
      if (clicksMin && post.metrics.clicks < parseInt(clicksMin)) {
        return false;
      }
      if (clicksMax && post.metrics.clicks > parseInt(clicksMax)) {
        return false;
      }
      if (
        impressionsMin &&
        post.metrics.impressions < parseInt(impressionsMin)
      ) {
        return false;
      }
      if (
        impressionsMax &&
        post.metrics.impressions > parseInt(impressionsMax)
      ) {
        return false;
      }
      if (ctrMin && post.metrics.ctr < parseFloat(ctrMin)) {
        return false;
      }
      if (ctrMax && post.metrics.ctr > parseFloat(ctrMax)) {
        return false;
      }

      return true;
    });
  }, [
    searchTerm,
    statusFilter,
    dateFrom,
    dateTo,
    clicksMin,
    clicksMax,
    impressionsMin,
    impressionsMax,
    ctrMin,
    ctrMax,
  ]);

  // Mock data para gráfica de tendencias (basado en analytics_history)
  const mockTrendData = [
    { date: "2024-01-01", clicks: 45, impressions: 320 },
    { date: "2024-01-02", clicks: 52, impressions: 380 },
    { date: "2024-01-03", clicks: 38, impressions: 290 },
    { date: "2024-01-04", clicks: 67, impressions: 450 },
    { date: "2024-01-05", clicks: 73, impressions: 520 },
    { date: "2024-01-06", clicks: 89, impressions: 680 },
    { date: "2024-01-07", clicks: 95, impressions: 720 },
    { date: "2024-01-08", clicks: 82, impressions: 610 },
    { date: "2024-01-09", clicks: 76, impressions: 580 },
    { date: "2024-01-10", clicks: 91, impressions: 690 },
    { date: "2024-01-11", clicks: 105, impressions: 780 },
    { date: "2024-01-12", clicks: 98, impressions: 740 },
    { date: "2024-01-13", clicks: 87, impressions: 650 },
    { date: "2024-01-14", clicks: 112, impressions: 820 },
    { date: "2024-01-15", clicks: 125, impressions: 950 },
    { date: "2024-01-16", clicks: 118, impressions: 890 },
    { date: "2024-01-17", clicks: 134, impressions: 1020 },
    { date: "2024-01-18", clicks: 142, impressions: 1080 },
    { date: "2024-01-19", clicks: 156, impressions: 1180 },
    { date: "2024-01-20", clicks: 168, impressions: 1250 },
  ];

  // Mock data para categorías
  const mockCategories: PostCategory[] = [
    {
      id: "cat-001",
      name: "Desayunos",
      title: "Categoría Desayunos",
      description: "Recetas saludables para empezar el día",
      slug: "desayunos",
      status: "published",
      keywordId: "keyword-desayunos-001",
      keywordText: "desayunos saludables",
      homePostId: "home-001",
      homePostName: "Mundo de Recetas",
      metrics: {
        totalClicks: 456,
        totalImpressions: 3200,
        averageCtr: 14.3,
        averagePosition: 8.2,
      },
      updatedAt: "2024-01-19T11:20:00Z",
    },
    {
      id: "cat-002",
      name: "Bebidas",
      title: "Categoría Bebidas",
      description: "Smoothies, jugos y bebidas saludables",
      slug: "bebidas",
      status: "published",
      keywordId: "keyword-bebidas-001",
      keywordText: "bebidas saludables",
      homePostId: "home-001",
      homePostName: "Mundo de Recetas",
      metrics: {
        totalClicks: 234,
        totalImpressions: 1800,
        averageCtr: 13.0,
        averagePosition: 9.5,
      },
      updatedAt: "2024-01-17T16:30:00Z",
    },
  ];

  // Mock data para posts
  const mockPosts: Post[] = [
    {
      id: "post-001",
      name: "Desayunos Saludables",
      title: "10 Desayunos Saludables para Empezar el Día",
      description:
        "Ideas nutritivas y deliciosas para comenzar tu mañana con energía",
      slug: "desayunos-saludables",
      status: "published",
      categoryId: "cat-001",
      categoryName: "Desayunos",
      homePostId: "home-001",
      homePostName: "Mundo de Recetas",
      metrics: {
        clicks: 456,
        impressions: 3200,
        ctr: 14.3,
        position: 8.2,
      },
      updatedAt: "2024-01-19T11:20:00Z",
    },
    {
      id: "post-002",
      name: "Smoothie Verde",
      title: "Smoothie Verde: La Bebida Perfecta",
      description:
        "Aprende a preparar el smoothie verde más nutritivo y delicioso",
      slug: "smoothie-verde",
      status: "published",
      categoryId: "cat-002",
      categoryName: "Bebidas",
      homePostId: "home-001",
      homePostName: "Mundo de Recetas",
      metrics: {
        clicks: 234,
        impressions: 1800,
        ctr: 13.0,
        position: 9.5,
      },
      updatedAt: "2024-01-17T16:30:00Z",
    },
  ];

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setCategories(mockCategories);
      setPosts(mockPosts);
      setTrendData(mockTrendData);
      setLoading(false);
    };
    loadData();
  }, []);

  // Calcular métricas totales
  const totalMetrics = useMemo(() => {
    const categoriesClicks = categories.reduce(
      (sum, cat) => sum + cat.metrics.totalClicks,
      0
    );
    const categoriesImpressions = categories.reduce(
      (sum, cat) => sum + cat.metrics.totalImpressions,
      0
    );
    const postsClicks = posts.reduce(
      (sum, post) => sum + post.metrics.clicks,
      0
    );
    const postsImpressions = posts.reduce(
      (sum, post) => sum + post.metrics.impressions,
      0
    );

    const totalClicks = categoriesClicks + postsClicks;
    const totalImpressions = categoriesImpressions + postsImpressions;

    const categoriesCtr = categories.reduce(
      (sum, cat) => sum + cat.metrics.averageCtr,
      0
    );
    const postsCtr = posts.reduce((sum, post) => sum + post.metrics.ctr, 0);
    const averageCtr =
      categories.length + posts.length > 0
        ? (categoriesCtr + postsCtr) / (categories.length + posts.length)
        : 0;

    const totalItems = categories.length + posts.length;

    return {
      totalClicks,
      totalImpressions,
      averageCtr,
      totalItems,
    };
  }, [categories, posts]);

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

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-6 w-6 border-2 border-gray-300 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-full space-y-6">
      {/* Header con navegación */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/posts"
            className="flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" />
            Volver a Posts
          </Link>
          <div className="h-6 w-px bg-gray-300"></div>
          <h1 className="text-xl font-semibold text-gray-900">
            Mundo de Recetas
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
              Métricas consolidadas de todas las categorías y posts del sitio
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
            value={`${totalMetrics.averageCtr.toFixed(1)}%`}
            subtitle="Tasa de conversión"
            color="purple"
          />
          <SEOMetricsCard
            icon={<Award className="h-8 w-8" />}
            title="Contenido Total"
            value={totalMetrics.totalItems.toString()}
            subtitle="Elementos publicados"
            color="yellow"
          />
        </div>
      </section>

      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Análisis de Tendencias
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Evolución del rendimiento de clics e impresiones durante los últimos
            días
          </p>
        </div>
        <TrendChart
          data={trendData}
          title="Gráfico de Tendencia"
          subtitle="Evolución de clics e impresiones en el tiempo"
          loading={loading}
        />
      </section>

      {/* Categorías */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Categorías de Contenido ({categories.length})
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Organización temática de tu contenido con métricas de rendimiento
            </p>
          </div>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12">
            <Folder className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay categorías creadas
            </h3>
            <p className="text-gray-500">
              Organiza tu contenido creando categorías temáticas para mejorar la
              navegación y el SEO.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="group bg-white rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all duration-200"
              >
                {/* Header */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 truncate">
                        {category.name}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-2 ml-2">
                      <div className="flex items-center space-x-1">
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            category.status === "published"
                              ? "bg-green-500"
                              : "bg-yellow-500"
                          }`}
                        ></div>
                        <span className="text-xs text-gray-500 capitalize">
                          {category.status}
                        </span>
                      </div>

                      {/* Menú de tres puntos */}
                      <div className="relative" data-dropdown>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setCategoryDropdowns((prev) => ({
                              ...prev,
                              [category.id]: !prev[category.id],
                            }));
                          }}
                          className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <MoreVertical size={16} />
                        </button>

                        {categoryDropdowns[category.id] && (
                          <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                            <div className="py-1">
                              <Link
                                to={`/posts/category/${category.slug}`}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={() =>
                                  setCategoryDropdowns((prev) => ({
                                    ...prev,
                                    [category.id]: false,
                                  }))
                                }
                              >
                                <Edit className="h-4 w-4 mr-3" />
                                Editar Categoría
                              </Link>
                              <Link
                                to={`/posts/category/${category.slug}/preview`}
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={() =>
                                  setCategoryDropdowns((prev) => ({
                                    ...prev,
                                    [category.id]: false,
                                  }))
                                }
                              >
                                <Eye className="h-4 w-4 mr-3" />
                                Vista Previa
                              </Link>
                              <Link
                                to="/analytics"
                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={() =>
                                  setCategoryDropdowns((prev) => ({
                                    ...prev,
                                    [category.id]: false,
                                  }))
                                }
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

                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                    {category.description}
                  </p>
                </div>

                {/* Métricas */}
                <div className="px-4 pb-3">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-gray-50 rounded-lg p-2">
                      <div className="flex items-center justify-center mb-1">
                        <MousePointer
                          size={12}
                          className="text-green-600 mr-1"
                        />
                        <span className="text-xs font-medium text-gray-700">
                          Clicks
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-gray-900">
                        {formatNumber(category.metrics.totalClicks)}
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2">
                      <div className="flex items-center justify-center mb-1">
                        <Eye size={12} className="text-blue-600 mr-1" />
                        <span className="text-xs font-medium text-gray-700">
                          Views
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-gray-900">
                        {formatNumber(category.metrics.totalImpressions)}
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2">
                      <div className="flex items-center justify-center mb-1">
                        <Target size={12} className="text-purple-600 mr-1" />
                        <span className="text-xs font-medium text-gray-700">
                          CTR
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-gray-900">
                        {category.metrics.averageCtr.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Posts */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        {/* Header con búsqueda y controles */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          {/* Barra de búsqueda */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar posts por nombre o descripción..."
                className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Controles */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Por página</span>
              <select className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>

            {/* Botón de filtros */}
            <div className="relative" ref={filtersRef}>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  showFilters
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Filter size={16} />
                <span className="text-sm">Filtros</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Panel de filtros con animación */}
              {showFilters && (
                <div className="absolute right-0 top-full mt-2 w-96 bg-white border border-gray-200 rounded-xl shadow-lg z-50 animate-in slide-in-from-top-2 duration-200">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-2">
                        <Filter size={18} className="text-gray-600" />
                        <h3 className="text-lg font-medium text-gray-900">
                          Filtros avanzados
                        </h3>
                      </div>
                      <button
                        onClick={clearFilters}
                        className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-100"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="space-y-5">
                      {/* Estado */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Estado
                        </label>
                        <div className="relative">
                          <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all"
                          >
                            <option value="">Todos los estados</option>
                            <option value="published">Publicado</option>
                            <option value="draft">Borrador</option>
                          </select>
                          <ChevronDown
                            size={16}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                          />
                        </div>
                      </div>

                      {/* Fechas */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Desde
                          </label>
                          <input
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Hasta
                          </label>
                          <input
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          />
                        </div>
                      </div>

                      {/* Métricas */}
                      <div className="space-y-4">
                        <h4 className="text-sm font-medium text-gray-700">
                          Métricas
                        </h4>

                        {/* Clicks */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Clicks
                          </label>
                          <div className="flex space-x-2">
                            <input
                              type="number"
                              value={clicksMin}
                              onChange={(e) => setClicksMin(e.target.value)}
                              placeholder="Mín"
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                            <input
                              type="number"
                              value={clicksMax}
                              onChange={(e) => setClicksMax(e.target.value)}
                              placeholder="Máx"
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        {/* Impresiones */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Impresiones
                          </label>
                          <div className="flex space-x-2">
                            <input
                              type="number"
                              value={impressionsMin}
                              onChange={(e) =>
                                setImpressionsMin(e.target.value)
                              }
                              placeholder="Mín"
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                            <input
                              type="number"
                              value={impressionsMax}
                              onChange={(e) =>
                                setImpressionsMax(e.target.value)
                              }
                              placeholder="Máx"
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        {/* CTR */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            CTR (%)
                          </label>
                          <div className="flex space-x-2">
                            <input
                              type="number"
                              step="0.1"
                              value={ctrMin}
                              onChange={(e) => setCtrMin(e.target.value)}
                              placeholder="Mín"
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                            <input
                              type="number"
                              step="0.1"
                              value={ctrMax}
                              onChange={(e) => setCtrMax(e.target.value)}
                              placeholder="Máx"
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Botones de acción */}
                      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                        <button
                          onClick={() => setShowFilters(false)}
                          className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={clearFilters}
                          className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          Limpiar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Posts Publicados ({posts.length})
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Artículos individuales con análisis detallado de rendimiento SEO
            </p>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay posts publicados
            </h3>
            <p className="text-gray-500">
              Crea contenido de calidad para atraer tráfico orgánico y mejorar
              tu posicionamiento en buscadores.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                page={{
                  id: post.id,
                  name: post.name,
                  type: "post",
                  description: post.description,
                  icon: <FileText className="h-4 w-4" />,
                  route: `/posts/edit/ost-123`,
                  keywordText: post.categoryName,
                  kpis: {
                    views: post.metrics.impressions,
                    clicks: post.metrics.clicks,
                    ctr: post.metrics.ctr,
                    trend: "up",
                  },
                }}
                navigationParams={{
                  from: "home",
                  homeId: "home-001",
                }}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
