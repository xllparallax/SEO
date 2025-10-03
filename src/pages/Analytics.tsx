import { useState } from "react";
import {
  MousePointer,
  Eye,
  Target,
  Award,
  Download,
  BarChart3,
  ShoppingCart,
  FileText,
} from "lucide-react";
import type { AnalyticsView } from "../types/analytics";
import { useAnalytics } from "../hooks/useAnalytics";
import SEOMetricsCard from "../components/analytics/SEOMetricsCard";
import TrendChart from "../components/analytics/TrendChart";
import TopPagesTable from "../components/analytics/TopPagesTable";
import QueriesAnalysisTable from "../components/analytics/QueriesAnalysisTable";
import TopThreeCard from "../components/analytics/TopThreeCard";

export default function Analytics() {
  const [currentView, setCurrentView] =
    useState<AnalyticsView["view"]>("overview");
  const {
    analyticsData,
    loading,
    error,
    filters,
    updateFilters,
    loadAnalytics,
  } = useAnalytics();

  const handleViewChange = (view: AnalyticsView["view"]) => {
    setCurrentView(view);
    loadAnalytics(view);
  };

  const handleSort = (field: "clicks" | "impressions" | "ctr" | "position") => {
    if (filters.sortBy === field) {
      updateFilters({
        sortOrder: filters.sortOrder === "asc" ? "desc" : "asc",
      });
    } else {
      updateFilters({
        sortBy: field,
        sortOrder: "desc",
      });
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const formatCtr = (ctr: number): string => {
    return `${ctr.toFixed(1)}%`;
  };

  const formatPosition = (position: number): string => {
    return position.toFixed(1);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-500">Cargando analíticas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <BarChart3 className="h-12 w-12 mx-auto" />
          </div>
          <p className="text-gray-500 mb-4">Error al cargar las analíticas</p>
          <p className="text-sm text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-gray-400 mb-4">
            <BarChart3 className="h-12 w-12 mx-auto" />
          </div>
          <p className="text-gray-500">No hay datos disponibles</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Analíticas SEO
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Rendimiento y análisis de contenido con datos de Google Search
                Console
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={filters.dateRange}
                onChange={(e) =>
                  updateFilters({
                    dateRange: e.target.value as "30" | "90" | "180",
                  })
                }
                className="px-3 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <option value="30">Últimos 30 días</option>
                <option value="90">Últimos 90 días</option>
                <option value="180">Últimos 180 días</option>
              </select>
              <button className="flex items-center px-3 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Navegación entre vistas */}
        <div className="bg-white rounded-lg border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => handleViewChange("overview")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  currentView === "overview"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <BarChart3 className="h-4 w-4 inline mr-2" />
                Dashboard General
              </button>
              <button
                onClick={() => handleViewChange("content")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  currentView === "content"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <FileText className="h-4 w-4 inline mr-2" />
                Analíticas de Contenido
              </button>
              <button
                onClick={() => handleViewChange("ecommerce")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  currentView === "ecommerce"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <ShoppingCart className="h-4 w-4 inline mr-2" />
                Analíticas de E-commerce
              </button>
            </nav>
          </div>
        </div>

        {/* Contenido según la vista seleccionada */}
        {currentView === "overview" && analyticsData.overviewData && (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <SEOMetricsCard
                icon={<MousePointer className="h-8 w-8" />}
                title="Clics Totales"
                value={formatNumber(
                  analyticsData.overviewData.overview.totalClicks
                )}
                subtitle={analyticsData.overviewData.overview.period}
                color="green"
              />
              <SEOMetricsCard
                icon={<Eye className="h-8 w-8" />}
                title="Impresiones Totales"
                value={formatNumber(
                  analyticsData.overviewData.overview.totalImpressions
                )}
                subtitle={analyticsData.overviewData.overview.period}
                color="blue"
              />
              <SEOMetricsCard
                icon={<Target className="h-8 w-8" />}
                title="CTR Promedio"
                value={formatCtr(
                  analyticsData.overviewData.overview.averageCTR
                )}
                subtitle={analyticsData.overviewData.overview.period}
                color="purple"
              />
              <SEOMetricsCard
                icon={<Award className="h-8 w-8" />}
                title="Posición Promedio"
                value={`#${formatPosition(
                  analyticsData.overviewData.overview.averagePosition
                )}`}
                subtitle={analyticsData.overviewData.overview.period}
                color="yellow"
              />
            </div>

            {/* Gráfico de Tendencia */}
            <div className="mb-8">
              <TrendChart
                data={analyticsData.overviewData.trends}
                title="Gráfico de Tendencia"
                subtitle="Evolución de clics e impresiones en el tiempo"
              />
            </div>

            {/* Top Pages y Queries */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TopPagesTable
                pages={analyticsData.overviewData.topPages}
                title="Páginas Principales"
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onSort={handleSort}
              />
              <QueriesAnalysisTable
                queries={analyticsData.overviewData.topQueries}
                title="Top Keywords"
                showIntent={false}
              />
            </div>
          </>
        )}

        {/* Vista de Analíticas de Contenido */}
        {currentView === "content" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Analíticas de Contenido
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                Análisis del rendimiento SEO de Home Posts, Categories Posts y
                Posts individuales
              </p>
            </div>

            {/* Top 3 destacados */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TopThreeCard
                title="🏆 Top 3 Páginas de Contenido"
                type="pages"
                data={
                  analyticsData.overviewData?.topPages.filter((p) =>
                    ["home_post", "post_category", "post"].includes(p.pageType)
                  ) || []
                }
              />
              <TopThreeCard
                title="🔍 Top 3 Consultas de Contenido"
                type="queries"
                data={
                  analyticsData.overviewData?.topQueries.filter(
                    (q) => q.pageType === "content"
                  ) || []
                }
              />
            </div>

            {/* Tablas completas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TopPagesTable
                pages={
                  (
                    analyticsData.overviewData?.topPages.filter((p) =>
                      ["home_post", "post_category", "post"].includes(
                        p.pageType
                      )
                    ) || []
                  ).slice(3) // Mostrar desde el 4to en adelante
                }
                title="Resto de Páginas de Contenido"
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onSort={handleSort}
              />
              <QueriesAnalysisTable
                queries={
                  (
                    analyticsData.overviewData?.topQueries.filter(
                      (q) => q.pageType === "content"
                    ) || []
                  ).slice(3) // Mostrar desde el 4to en adelante
                }
                title="Resto de Consultas de Contenido"
                showIntent={false}
              />
            </div>
          </div>
        )}

        {/* Vista de Analíticas de E-commerce */}
        {currentView === "ecommerce" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Analíticas de E-commerce
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                Análisis del rendimiento SEO de Categorías de Negocio y
                Productos
              </p>
            </div>

            {/* Top 3 destacados */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TopThreeCard
                title="🏆 Top 3 Páginas de E-commerce"
                type="pages"
                data={
                  analyticsData.overviewData?.topPages.filter((p) =>
                    ["business_category", "product"].includes(p.pageType)
                  ) || []
                }
              />
              <TopThreeCard
                title="💰 Top 3 Consultas de Compra"
                type="queries"
                data={
                  analyticsData.overviewData?.topQueries.filter(
                    (q) => q.pageType === "ecommerce"
                  ) || []
                }
              />
            </div>

            {/* Tablas completas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TopPagesTable
                pages={
                  (
                    analyticsData.overviewData?.topPages.filter((p) =>
                      ["business_category", "product"].includes(p.pageType)
                    ) || []
                  ).slice(3) // Mostrar desde el 4to en adelante
                }
                title="Resto de Páginas de E-commerce"
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onSort={handleSort}
              />
              <QueriesAnalysisTable
                queries={
                  (
                    analyticsData.overviewData?.topQueries.filter(
                      (q) => q.pageType === "ecommerce"
                    ) || []
                  ).slice(3) // Mostrar desde el 4to en adelante
                }
                title="Resto de Consultas de Compra"
                showIntent={true}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
