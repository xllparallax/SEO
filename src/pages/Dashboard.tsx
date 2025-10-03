import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BarChart3,
  FileText,
  Tag,
  TrendingUp,
  TrendingDown,
  Eye,
  MousePointer,
  Target,
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowRight,
  Users,
  Award,
  Activity,
} from "lucide-react";

// Tipos para el dashboard
interface DashboardStats {
  totalContent: number;
  totalKeywords: number;
  weeklyGrowth: number;
  contentNeedingAttention: number;
}

interface TopPerformer {
  id: string;
  name: string;
  type: "content" | "product" | "business_category";
  views: number;
  ctr: number;
  trend: "up" | "down" | "stable";
  keywordText: string;
}

interface RecentActivity {
  id: string;
  action: string;
  contentName: string;
  timestamp: string;
  type: "edit" | "publish" | "optimize" | "alert";
}

interface Alert {
  id: string;
  type: "warning" | "info" | "success";
  title: string;
  message: string;
  action?: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalContent: 0,
    totalKeywords: 0,
    weeklyGrowth: 0,
    contentNeedingAttention: 0,
  });
  const [topPerformers, setTopPerformers] = useState<TopPerformer[]>([]);
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Mock data para el dashboard
      const mockStats: DashboardStats = {
        totalContent: 45,
        totalKeywords: 12,
        weeklyGrowth: 15.2,
        contentNeedingAttention: 3,
      };

      const mockTopPerformers: TopPerformer[] = [
        {
          id: "smartphones",
          name: "Smartphones",
          type: "product",
          views: 2280,
          ctr: 4.2,
          trend: "up",
          keywordText: "smartphone 2024",
        },
        {
          id: "fitness",
          name: "Fitness & Deportes",
          type: "business_category",
          views: 1620,
          ctr: 3.8,
          trend: "up",
          keywordText: "equipos fitness",
        },
        {
          id: "recetas",
          name: "Recetas Saludables",
          type: "content",
          views: 1420,
          ctr: 3.6,
          trend: "stable",
          keywordText: "recetas saludables",
        },
        {
          id: "laptops",
          name: "Laptops Gaming",
          type: "product",
          views: 1350,
          ctr: 3.4,
          trend: "up",
          keywordText: "laptop gaming",
        },
        {
          id: "arepas",
          name: "Arepas - Contenido",
          type: "content",
          views: 920,
          ctr: 3.3,
          trend: "down",
          keywordText: "arepas olimpica",
        },
      ];

      const mockRecentActivity: RecentActivity[] = [
        {
          id: "1",
          action: "Optimizado",
          contentName: "Smartphones",
          timestamp: "Hace 2 horas",
          type: "optimize",
        },
        {
          id: "2",
          action: "Publicado",
          contentName: "Recetas Saludables",
          timestamp: "Hace 4 horas",
          type: "publish",
        },
        {
          id: "3",
          action: "Editado",
          contentName: "Fitness & Deportes",
          timestamp: "Ayer",
          type: "edit",
        },
        {
          id: "4",
          action: "Alerta CTR bajo",
          contentName: "Arepas - Contenido",
          timestamp: "Hace 2 días",
          type: "alert",
        },
      ];

      const mockAlerts: Alert[] = [
        {
          id: "1",
          type: "warning",
          title: "CTR Bajo Detectado",
          message: "3 contenidos tienen CTR por debajo del 2%",
          action: "Revisar contenidos",
        },
        {
          id: "2",
          type: "info",
          title: "Nuevas Keywords Disponibles",
          message: "Se encontraron 5 nuevas keywords relacionadas",
          action: "Explorar keywords",
        },
        {
          id: "3",
          type: "success",
          title: "Optimización Exitosa",
          message:
            "El contenido 'Smartphones' mejoró su ranking en 3 posiciones",
        },
      ];

      setStats(mockStats);
      setTopPerformers(mockTopPerformers);
      setRecentActivity(mockRecentActivity);
      setAlerts(mockAlerts);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "content":
        return <FileText className="h-4 w-4 text-blue-500" />;
      case "product":
        return <Award className="h-4 w-4 text-green-500" />;
      case "business_category":
        return <BarChart3 className="h-4 w-4 text-purple-500" />;
      default:
        return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTypeLabel = (type: string): string => {
    switch (type) {
      case "content":
        return "Contenido";
      case "product":
        return "Producto";
      case "business_category":
        return "Categoría";
      default:
        return "Desconocido";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case "info":
        return <Clock className="h-5 w-5 text-blue-500" />;
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "edit":
        return <FileText className="h-4 w-4 text-blue-500" />;
      case "publish":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "optimize":
        return <TrendingUp className="h-4 w-4 text-purple-500" />;
      case "alert":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-500">Cargando dashboard...</p>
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
              <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">
                Vista general de tu estrategia de contenido y SEO
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Link
                to="/content"
                className="flex items-center px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
              >
                <FileText className="h-4 w-4 mr-2" />
                Gestionar Contenido
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Total Contenidos
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.totalContent}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Tag className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Keywords Activas
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.totalKeywords}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Crecimiento Semanal
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  +{stats.weeklyGrowth}%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Necesitan Atención
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.contentNeedingAttention}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Top Performers */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Top Performers
                </h3>
                <Link
                  to="/content"
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                >
                  Ver todos
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
              <div className="space-y-4">
                {topPerformers.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <span className="flex items-center justify-center w-8 h-8 bg-gray-100 text-gray-600 text-sm font-medium rounded-full">
                          {index + 1}
                        </span>
                      </div>
                      <div className="flex-shrink-0">
                        {getTypeIcon(item.type)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          🎯 {item.keywordText}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {formatNumber(item.views)} views
                        </p>
                        <p className="text-xs text-gray-500">{item.ctr}% CTR</p>
                      </div>
                      <div className="flex-shrink-0">
                        {getTrendIcon(item.trend)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity & Alerts */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Actividad Reciente
              </h3>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{activity.action}</span>{" "}
                        <span className="text-gray-600">
                          {activity.contentName}
                        </span>
                      </p>
                      <p className="text-xs text-gray-500">
                        {activity.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Alertas
              </h3>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {alert.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {alert.message}
                      </p>
                      {alert.action && (
                        <button className="text-xs text-blue-600 hover:text-blue-800 mt-1">
                          {alert.action}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
