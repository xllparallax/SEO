import React, { useState } from "react";

interface MetricData {
  label: string;
  value: number;
  change: number;
  changeType: "positive" | "negative" | "neutral";
  color: string;
}

interface EventPerformance {
  eventId: string;
  eventName: string;
  startDate: string;
  endDate: string;
  status: "upcoming" | "active" | "completed";
  metrics: {
    totalViews: number;
    conversions: number;
    revenue: number;
    roi: number;
    engagement: number;
    clickThroughRate: number;
  };
  content: {
    landingPages: number;
    blogPosts: number;
    emails: number;
    socialPosts: number;
  };
}

interface ContentPerformance {
  id: string;
  title: string;
  type: string;
  eventName: string;
  views: number;
  clicks: number;
  conversions: number;
  engagement: number;
  revenue: number;
}

interface TimeRange {
  value: string;
  label: string;
}

export function EventAnalytics() {
  const [selectedTimeRange, setSelectedTimeRange] = useState<
    "7d" | "30d" | "90d" | "1y"
  >("30d");
  const [selectedEvent, setSelectedEvent] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<
    "overview" | "events" | "content" | "revenue"
  >("overview");

  const timeRanges: TimeRange[] = [
    { value: "7d", label: "7 días" },
    { value: "30d", label: "30 días" },
    { value: "90d", label: "90 días" },
    { value: "1y", label: "1 año" },
  ];

  const overviewMetrics: MetricData[] = [
    {
      label: "Eventos Activos",
      value: 12,
      change: 15.3,
      changeType: "positive",
      color: "blue",
    },
    {
      label: "Vistas Totales",
      value: 125430,
      change: 8.7,
      changeType: "positive",
      color: "green",
    },
    {
      label: "Conversiones",
      value: 3240,
      change: -2.1,
      changeType: "negative",
      color: "red",
    },
    {
      label: "Ingresos",
      value: 45680,
      change: 23.5,
      changeType: "positive",
      color: "purple",
    },
    {
      label: "ROI Promedio",
      value: 340,
      change: 12.8,
      changeType: "positive",
      color: "yellow",
    },
    {
      label: "Engagement",
      value: 8.5,
      change: 5.2,
      changeType: "positive",
      color: "indigo",
    },
  ];

  const eventPerformance: EventPerformance[] = [
    {
      eventId: "1",
      eventName: "Black Friday 2024",
      startDate: "2024-11-29",
      endDate: "2024-11-30",
      status: "completed",
      metrics: {
        totalViews: 45680,
        conversions: 1234,
        revenue: 23450,
        roi: 450,
        engagement: 12.5,
        clickThroughRate: 8.3,
      },
      content: {
        landingPages: 3,
        blogPosts: 5,
        emails: 8,
        socialPosts: 15,
      },
    },
    {
      eventId: "2",
      eventName: "Cyber Monday",
      startDate: "2024-12-02",
      endDate: "2024-12-02",
      status: "completed",
      metrics: {
        totalViews: 23450,
        conversions: 567,
        revenue: 12340,
        roi: 280,
        engagement: 9.8,
        clickThroughRate: 6.7,
      },
      content: {
        landingPages: 2,
        blogPosts: 3,
        emails: 5,
        socialPosts: 8,
      },
    },
    {
      eventId: "3",
      eventName: "Navidad 2024",
      startDate: "2024-12-20",
      endDate: "2024-12-25",
      status: "active",
      metrics: {
        totalViews: 67890,
        conversions: 890,
        revenue: 18920,
        roi: 320,
        engagement: 11.2,
        clickThroughRate: 7.1,
      },
      content: {
        landingPages: 4,
        blogPosts: 7,
        emails: 12,
        socialPosts: 20,
      },
    },
  ];

  const contentPerformance: ContentPerformance[] = [
    {
      id: "1",
      title: "Black Friday Landing Page",
      type: "landing-page",
      eventName: "Black Friday 2024",
      views: 15680,
      clicks: 1234,
      conversions: 89,
      engagement: 15.2,
      revenue: 12340,
    },
    {
      id: "2",
      title: "Email Campaign Cyber Monday",
      type: "email",
      eventName: "Cyber Monday",
      views: 8900,
      clicks: 445,
      conversions: 34,
      engagement: 8.7,
      revenue: 5670,
    },
    {
      id: "3",
      title: "Banner Promocional Navidad",
      type: "banner",
      eventName: "Navidad 2024",
      views: 23450,
      clicks: 1890,
      conversions: 67,
      engagement: 12.1,
      revenue: 8920,
    },
    {
      id: "4",
      title: "Blog Post Guía Regalos",
      type: "blog-post",
      eventName: "Navidad 2024",
      views: 12340,
      clicks: 890,
      conversions: 45,
      engagement: 9.8,
      revenue: 3450,
    },
  ];

  const getMetricColor = (color: string) => {
    const colors = {
      blue: "bg-blue-500",
      green: "bg-green-500",
      red: "bg-red-500",
      purple: "bg-purple-500",
      yellow: "bg-yellow-500",
      indigo: "bg-indigo-500",
    };
    return colors[color as keyof typeof colors] || "bg-gray-500";
  };

  const getChangeColor = (type: string) => {
    switch (type) {
      case "positive":
        return "text-green-600";
      case "negative":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getChangeIcon = (type: string) => {
    switch (type) {
      case "positive":
        return "↗️";
      case "negative":
        return "↘️";
      default:
        return "→";
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(num);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Analytics de Eventos
          </h2>
          <p className="text-gray-600">
            Métricas y rendimiento de tus eventos comerciales
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Exportar Reporte
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <nav className="flex space-x-8 px-6">
          {[
            { id: "overview", name: "Resumen", icon: "📊" },
            { id: "events", name: "Eventos", icon: "📅" },
            { id: "content", name: "Contenido", icon: "📝" },
            { id: "revenue", name: "Ingresos", icon: "💰" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {overviewMetrics.map((metric, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      {metric.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                      {metric.label === "Ingresos"
                        ? formatCurrency(metric.value)
                        : metric.label === "ROI Promedio"
                        ? `${metric.value}%`
                        : metric.label === "Engagement"
                        ? `${metric.value}%`
                        : formatNumber(metric.value)}
                    </p>
                    <div className="flex items-center space-x-1 mt-1">
                      <span
                        className={`text-sm ${getChangeColor(
                          metric.changeType
                        )}`}
                      >
                        {getChangeIcon(metric.changeType)}{" "}
                        {Math.abs(metric.change)}%
                      </span>
                      <span className="text-sm text-gray-500">
                        vs período anterior
                      </span>
                    </div>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-lg ${getMetricColor(
                      metric.color
                    )} flex items-center justify-center`}
                  >
                    <span className="text-2xl text-white">📈</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Tendencia de Vistas
              </h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <p className="text-gray-600">Gráfico de tendencias</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Conversiones por Evento
              </h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📈</div>
                  <p className="text-gray-600">Gráfico de conversiones</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Events Tab */}
      {activeTab === "events" && (
        <div className="space-y-6">
          {eventPerformance.map((event) => (
            <div
              key={event.eventId}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {event.eventName}
                  </h3>
                  <p className="text-gray-600">
                    {new Date(event.startDate).toLocaleDateString()} -{" "}
                    {new Date(event.endDate).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    event.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : event.status === "active"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {event.status === "completed"
                    ? "Completado"
                    : event.status === "active"
                    ? "Activo"
                    : "Próximo"}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {formatNumber(event.metrics.totalViews)}
                  </div>
                  <div className="text-sm text-gray-500">Vistas</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {formatNumber(event.metrics.conversions)}
                  </div>
                  <div className="text-sm text-gray-500">Conversiones</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {formatCurrency(event.metrics.revenue)}
                  </div>
                  <div className="text-sm text-gray-500">Ingresos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">
                    {event.metrics.roi}%
                  </div>
                  <div className="text-sm text-gray-500">ROI</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-600">
                    {event.metrics.engagement}%
                  </div>
                  <div className="text-sm text-gray-500">Engagement</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">
                    {event.metrics.clickThroughRate}%
                  </div>
                  <div className="text-sm text-gray-500">CTR</div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-medium text-gray-900 mb-3">
                  Contenido Creado
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">
                      {event.content.landingPages}
                    </div>
                    <div className="text-sm text-gray-500">Landing Pages</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">
                      {event.content.blogPosts}
                    </div>
                    <div className="text-sm text-gray-500">Blog Posts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">
                      {event.content.emails}
                    </div>
                    <div className="text-sm text-gray-500">Emails</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-gray-900">
                      {event.content.socialPosts}
                    </div>
                    <div className="text-sm text-gray-500">Redes Sociales</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Content Tab */}
      {activeTab === "content" && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Rendimiento del Contenido
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contenido
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Evento
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vistas
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Clics
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Conversiones
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Engagement
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ingresos
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {contentPerformance.map((content) => (
                  <tr key={content.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {content.title}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 capitalize">
                      {content.type.replace("-", " ")}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {content.eventName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatNumber(content.views)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatNumber(content.clicks)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {content.conversions}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {content.engagement}%
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatCurrency(content.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Revenue Tab */}
      {activeTab === "revenue" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Ingresos Totales
              </h3>
              <div className="text-3xl font-bold text-green-600 mb-2">
                {formatCurrency(54750)}
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-green-600">↗️ +15.3%</span>
                <span className="text-sm text-gray-500">
                  vs período anterior
                </span>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                ROI Promedio
              </h3>
              <div className="text-3xl font-bold text-blue-600 mb-2">340%</div>
              <div className="flex items-center space-x-1">
                <span className="text-green-600">↗️ +8.7%</span>
                <span className="text-sm text-gray-500">
                  vs período anterior
                </span>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Conversión Promedio
              </h3>
              <div className="text-3xl font-bold text-purple-600 mb-2">
                7.2%
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-red-600">↘️ -2.1%</span>
                <span className="text-sm text-gray-500">
                  vs período anterior
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Ingresos por Evento
            </h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">💰</div>
                <p className="text-gray-600">Gráfico de ingresos por evento</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
