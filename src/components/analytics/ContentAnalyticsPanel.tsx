import { useState } from "react";
import {
  MousePointer,
  Eye,
  Target,
  Award,
  TrendingUp,
  TrendingDown,
  BarChart3,
  FileText,
  Calendar,
  Users,
  Search,
} from "lucide-react";
import SEOMetricsCard from "./SEOMetricsCard";
import TrendChart from "./TrendChart";

interface ContentAnalyticsPanelProps {
  context: "general" | "category" | "post" | "business_category" | "product";
  title: string;
  description?: string;
  contentId?: string;
  contentType?: string;
  dateRange?: "7" | "30" | "90";
  level?: 1 | 2 | 3;
  parentCategory?: string;
}

export default function ContentAnalyticsPanel({
  context,
  title,
  description,
  contentId,
  contentType,
  dateRange = "30",
  level = 1,
  parentCategory,
}: ContentAnalyticsPanelProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(dateRange);

  // Mock data basado en el contexto
  const getContextualData = () => {
    switch (context) {
      case "general":
        return {
          overview: {
            totalClicks: 1240,
            totalImpressions: 15200,
            averageCTR: 8.2,
            averagePosition: 11.8,
          },
          trends: [
            {
              date: "2024-01-01",
              clicks: 180,
              impressions: 2200,
              ctr: 8.2,
              position: 12.1,
            },
            {
              date: "2024-01-08",
              clicks: 195,
              impressions: 2400,
              ctr: 8.1,
              position: 11.9,
            },
            {
              date: "2024-01-15",
              clicks: 210,
              impressions: 2600,
              ctr: 8.1,
              position: 11.7,
            },
            {
              date: "2024-01-22",
              clicks: 225,
              impressions: 2800,
              ctr: 8.0,
              position: 11.5,
            },
            {
              date: "2024-01-29",
              clicks: 240,
              impressions: 3000,
              ctr: 8.0,
              position: 11.8,
            },
          ],
          topContent: [
            {
              name: "Recetas de Desayuno",
              clicks: 85,
              ctr: 9.2,
              position: 8.5,
            },
            { name: "Guías de Cocina", clicks: 72, ctr: 8.8, position: 9.2 },
            {
              name: "Tips de Alimentación",
              clicks: 68,
              ctr: 8.5,
              position: 10.1,
            },
          ],
          topKeywords: [
            { keyword: "recetas saludables", clicks: 45, position: 6.2 },
            { keyword: "desayuno fácil", clicks: 38, position: 7.8 },
            { keyword: "cocina colombiana", clicks: 32, position: 8.5 },
          ],
        };

      case "category":
        return {
          overview: {
            totalClicks: 340,
            totalImpressions: 4200,
            averageCTR: 8.1,
            averagePosition: 9.8,
          },
          trends: [
            {
              date: "2024-01-01",
              clicks: 45,
              impressions: 550,
              ctr: 8.2,
              position: 10.2,
            },
            {
              date: "2024-01-08",
              clicks: 48,
              impressions: 580,
              ctr: 8.3,
              position: 10.0,
            },
            {
              date: "2024-01-15",
              clicks: 52,
              impressions: 620,
              ctr: 8.4,
              position: 9.8,
            },
            {
              date: "2024-01-22",
              clicks: 55,
              impressions: 660,
              ctr: 8.3,
              position: 9.6,
            },
            {
              date: "2024-01-29",
              clicks: 58,
              impressions: 700,
              ctr: 8.1,
              position: 9.8,
            },
          ],
          topContent: [
            {
              name: "Arepas Tradicionales",
              clicks: 28,
              ctr: 9.5,
              position: 6.8,
            },
            { name: "Café Colombiano", clicks: 25, ctr: 9.2, position: 7.2 },
            { name: "Desayunos Rápidos", clicks: 22, ctr: 8.9, position: 8.1 },
          ],
          topKeywords: [
            { keyword: "recetas arepas", clicks: 18, position: 5.5 },
            { keyword: "café casero", clicks: 15, position: 6.8 },
            { keyword: "desayuno colombiano", clicks: 12, position: 7.2 },
          ],
        };

      case "post":
        return {
          overview: {
            totalClicks: 85,
            totalImpressions: 1050,
            averageCTR: 8.1,
            averagePosition: 8.2,
          },
          trends: [
            {
              date: "2024-01-01",
              clicks: 12,
              impressions: 145,
              ctr: 8.3,
              position: 8.5,
            },
            {
              date: "2024-01-08",
              clicks: 14,
              impressions: 170,
              ctr: 8.2,
              position: 8.3,
            },
            {
              date: "2024-01-15",
              clicks: 16,
              impressions: 195,
              ctr: 8.2,
              position: 8.1,
            },
            {
              date: "2024-01-22",
              clicks: 18,
              impressions: 220,
              ctr: 8.2,
              position: 8.0,
            },
            {
              date: "2024-01-29",
              clicks: 20,
              impressions: 245,
              ctr: 8.1,
              position: 8.2,
            },
          ],
          topContent: [],
          topKeywords: [
            { keyword: "arepas caseras", clicks: 25, position: 6.2 },
            { keyword: "como hacer arepas", clicks: 18, position: 7.1 },
            { keyword: "receta arepas colombianas", clicks: 12, position: 8.5 },
          ],
        };

      default:
        return {
          overview: {
            totalClicks: 0,
            totalImpressions: 0,
            averageCTR: 0,
            averagePosition: 0,
          },
          trends: [],
          topContent: [],
          topKeywords: [],
        };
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

  const getContextIcon = () => {
    switch (context) {
      case "general":
        return <BarChart3 className="h-5 w-5" />;
      case "category":
        return <FileText className="h-5 w-5" />;
      case "post":
        return <Eye className="h-5 w-5" />;
      case "business_category":
        return <Target className="h-5 w-5" />;
      case "product":
        return <Award className="h-5 w-5" />;
      default:
        return <BarChart3 className="h-5 w-5" />;
    }
  };

  const getContextColor = () => {
    switch (context) {
      case "general":
        return "blue";
      case "category":
        return "purple";
      case "post":
        return "green";
      case "business_category":
        return "yellow";
      case "product":
        return "red";
      default:
        return "blue";
    }
  };

  const data = getContextualData();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`text-${getContextColor()}-500`}>
            {getContextIcon()}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            {description && (
              <p className="text-sm text-gray-500 mt-1">{description}</p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={selectedPeriod}
            onChange={(e) =>
              setSelectedPeriod(e.target.value as "7" | "30" | "90")
            }
            className="px-3 py-1 text-sm text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            <option value="7">Últimos 7 días</option>
            <option value="30">Últimos 30 días</option>
            <option value="90">Últimos 90 días</option>
          </select>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SEOMetricsCard
          icon={<MousePointer className="h-6 w-6" />}
          title="Clics"
          value={formatNumber(data.overview.totalClicks)}
          subtitle={`Últimos ${selectedPeriod} días`}
          color={getContextColor() as any}
        />
        <SEOMetricsCard
          icon={<Eye className="h-6 w-6" />}
          title="Impresiones"
          value={formatNumber(data.overview.totalImpressions)}
          subtitle={`Últimos ${selectedPeriod} días`}
          color={getContextColor() as any}
        />
        <SEOMetricsCard
          icon={<Target className="h-6 w-6" />}
          title="CTR Promedio"
          value={formatCtr(data.overview.averageCTR)}
          subtitle={`Últimos ${selectedPeriod} días`}
          color={getContextColor() as any}
        />
        <SEOMetricsCard
          icon={<Award className="h-6 w-6" />}
          title="Posición Promedio"
          value={`#${formatPosition(data.overview.averagePosition)}`}
          subtitle={`Últimos ${selectedPeriod} días`}
          color={getContextColor() as any}
        />
      </div>

      {/* Gráfico de tendencia */}
      <div className="mb-6">
        <TrendChart
          data={data.trends}
          title="Tendencia de Rendimiento"
          subtitle={`Evolución de clics e impresiones - ${selectedPeriod} días`}
        />
      </div>

      {/* Top content y keywords */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Content */}
        {data.topContent.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Top Contenido
            </h3>
            <div className="space-y-2">
              {data.topContent.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center space-x-2">
                    <span className="flex items-center justify-center w-5 h-5 bg-white text-gray-600 text-xs font-semibold rounded-full">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-500">
                    <span>{item.clicks} clics</span>
                    <span>#{formatPosition(item.position)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top Keywords */}
        {data.topKeywords.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <Search className="h-4 w-4 mr-2" />
              Top Keywords
            </h3>
            <div className="space-y-2">
              {data.topKeywords.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center space-x-2">
                    <span className="flex items-center justify-center w-5 h-5 bg-white text-gray-600 text-xs font-semibold rounded-full">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{item.keyword}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-500">
                    <span>{item.clicks} clics</span>
                    <span>#{formatPosition(item.position)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
