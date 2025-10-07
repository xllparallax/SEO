import SEOMetricsCard from "../components/analytics/SEOMetricsCard";
import QueriesAnalysisTable from "../components/analytics/QueriesAnalysisTable";
import TopPagesTable from "../components/analytics/TopPagesTable";
import TrendChart from "../components/analytics/TrendChart";
import ErrorBoundary from "../components/analytics/ErrorBoundary";
import {
  MetricsCardSkeleton,
  TableSkeleton,
} from "../components/analytics/Skeleton";
import { useAnalytics } from "../hooks/useAnalytics";
import { useAnalyticsExport } from "../hooks/useAnalyticsExport";
import {
  MousePointer,
  Eye,
  Target,
  Award,
  BarChart3,
  Download,
  Loader2,
} from "lucide-react";
import { useState } from "react";

export default function Analytics() {
  const { analyticsData, loading, error, filters, updateFilters, refreshData } =
    useAnalytics();
  const exportMutation = useAnalyticsExport();
  const [activeTab, setActiveTab] = useState<"pages" | "keywords">("pages");

  const handleSort = (field: "clicks" | "impressions" | "ctr" | "position") => {
    if (filters.sortBy === field) {
      updateFilters({
        sortOrder: filters.sortOrder === "asc" ? "desc" : "asc",
      });
    } else {
      updateFilters({ sortBy: field, sortOrder: "desc" });
    }
  };

  const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };

  const formatCtr = (ctr: number): string => {
    return `${Number(ctr).toFixed(1)}%`;
  };

  const formatPosition = (position: number): string => {
    return Number(position).toFixed(1);
  };

  const handleExport = async () => {
    exportMutation.mutate({ filters });
  };

  const handleExportPages = () => {
    exportMutation.mutate({ filters, exportType: "pages" });
  };

  const handleExportQueries = () => {
    exportMutation.mutate({ filters, exportType: "queries" });
  };

  if (error) {
    return <ErrorBoundary error={error} onRetry={refreshData} />;
  }

  if (!analyticsData?.overviewData && !loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No hay datos de analytics disponibles
          </h3>
          <p className="text-gray-500">
            Conecta Google Search Console o espera a que se sincronicen los
            datos de rendimiento SEO.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full p-6 space-y-6 overflow-y-auto">
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Resumen Ejecutivo
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Métricas consolidadas de rendimiento SEO y tráfico orgánico
            </p>
          </div>

          <button
            onClick={handleExport}
            disabled={exportMutation.isPending || loading}
            className={`flex items-center px-3 py-1.5 text-xs rounded-md transition-colors ${
              exportMutation.isPending
                ? "text-gray-400 cursor-not-allowed"
                : "text-blue-600 hover:text-blue-700 hover:bg-blue-50"
            }`}
          >
            {exportMutation.isPending && (
              <span className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="animate-spin w-4 h-4" />
              </span>
            )}
            <span
              className={`flex items-center gap-2 ${
                exportMutation.isPending ? "invisible" : ""
              }`}
            >
              <Download className="h-3 w-3" />
              Exportar
            </span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            <>
              <MetricsCardSkeleton />
              <MetricsCardSkeleton />
              <MetricsCardSkeleton />
              <MetricsCardSkeleton />
            </>
          ) : analyticsData?.overviewData ? (
            <>
              <SEOMetricsCard
                icon={<MousePointer className="h-8 w-8" />}
                title="Clics Totales"
                value={formatNumber(
                  Number(analyticsData.overviewData.overview.totalClicks)
                )}
                subtitle="Interacciones del usuario"
                color="green"
              />
              <SEOMetricsCard
                icon={<Eye className="h-8 w-8" />}
                title="Impresiones Totales"
                value={formatNumber(
                  Number(analyticsData.overviewData.overview.totalImpressions)
                )}
                subtitle="Visibilidad en búsquedas"
                color="blue"
              />
              <SEOMetricsCard
                icon={<Target className="h-8 w-8" />}
                title="CTR Promedio"
                value={formatCtr(
                  analyticsData.overviewData.overview.averageCTR
                )}
                subtitle="Tasa de conversión"
                color="purple"
              />
              <SEOMetricsCard
                icon={<Award className="h-8 w-8" />}
                title="Posición Promedio"
                value={`#${formatPosition(
                  analyticsData.overviewData.overview.averagePosition
                )}`}
                subtitle="Ranking en buscadores"
                color="yellow"
              />
            </>
          ) : null}
        </div>
      </section>

      {/* Análisis de Tendencias */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Análisis de Tendencias
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Evolución del rendimiento de clics e impresiones durante el período
            seleccionado
          </p>
        </div>
        <TrendChart
          data={analyticsData?.overviewData?.trends || []}
          title="Gráfico de Tendencia"
          subtitle="Evolución de clics e impresiones en el tiempo"
          loading={loading}
        />
      </section>

      {/* Sección con tabs */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab("pages")}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "pages"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Páginas con Mejor Rendimiento
            </button>
            <button
              onClick={() => setActiveTab("keywords")}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "keywords"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Keywords Estratégicas
            </button>
          </div>

          {/* Botón de exportar según el tab activo */}
          {!loading && (
            <button
              onClick={
                activeTab === "pages" ? handleExportPages : handleExportQueries
              }
              disabled={exportMutation.isPending}
              className={`flex items-center text-sm transition-colors ${
                exportMutation.isPending
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Download className="h-4 w-4 mr-2" />
              {exportMutation.isPending ? "Exportando..." : "Exportar"}
            </button>
          )}
        </div>

        {/* Contenido de los tabs */}
        {activeTab === "pages" ? (
          <div>
            {loading ? (
              <TableSkeleton rows={5} columns={4} />
            ) : analyticsData?.overviewData ? (
              <TopPagesTable
                pages={analyticsData.overviewData.topPages}
                title=""
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onSort={handleSort}
              />
            ) : null}
          </div>
        ) : (
          <div>
            {loading ? (
              <TableSkeleton rows={5} columns={4} />
            ) : analyticsData?.overviewData ? (
              <QueriesAnalysisTable
                queries={analyticsData.overviewData.topQueries}
                title=""
                showIntent={false}
              />
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
}
