import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Eye,
  BarChart3,
  History,
  FileText,
  MousePointer,
  Target,
  Award,
} from "lucide-react";
import SEOMetricsCard from "../../components/analytics/SEOMetricsCard";
import TrendChart from "../../components/analytics/TrendChart";

// Mock data basado en schema.ts
const mockPostData = {
  id: "post-123",
  name: "Desayunos Saludables",
  title: "Desayunos Saludables - Ideas Nutritivas",
  slug: "desayunos-saludables",
  metaDescription:
    "Descubre las mejores ideas de desayunos saludables para comenzar tu día con energía",
  content: {
    sections: [
      {
        type: "hero",
        props: {
          title: "Desayunos Saludables",
          subtitle: "Ideas nutritivas para comenzar tu día",
          description:
            "Descubre recetas deliciosas y nutritivas que te darán la energía necesaria para todo el día",
          background_image: "/images/breakfast-hero.jpg",
          cta_text: "Ver Recetas",
          cta_link: "/recetas",
        },
      },
      {
        type: "content",
        props: {
          title: "Beneficios de un Desayuno Saludable",
          description:
            "Un desayuno nutritivo es fundamental para mantener tu energía durante todo el día",
          body: "Los desayunos saludables proporcionan los nutrientes esenciales que tu cuerpo necesita para funcionar correctamente. Incluir proteínas, carbohidratos complejos y grasas saludables te ayudará a mantener niveles estables de azúcar en sangre y a sentirte satisfecho hasta la próxima comida.",
        },
      },
      {
        type: "product_grid",
        props: {
          title: "Recetas Destacadas",
          max_items: 6,
          layout: "grid",
          filter: "featured",
        },
      },
    ],
  },
  status: "published",
  pageTopology: "post",
  views: 3240,
  clicks: 456,
  keywordId: "keyword-123",
  templateId: "template-456",
  categoryId: "category-789",
  contentTypeId: "content-type-101",
  createdAt: "2024-01-15T10:30:00Z",
  updatedAt: "2024-01-20T14:45:00Z",
};

const mockAnalytics = {
  current: {
    clicks: 456,
    impressions: 3240,
    ctr: 14.1,
    position: 3.2,
  },
  history: [
    {
      date: "2024-01-15",
      clicks: 23,
      impressions: 180,
      ctr: 12.8,
      position: 4.1,
    },
    {
      date: "2024-01-16",
      clicks: 45,
      impressions: 320,
      ctr: 14.1,
      position: 3.8,
    },
    {
      date: "2024-01-17",
      clicks: 67,
      impressions: 450,
      ctr: 14.9,
      position: 3.5,
    },
    {
      date: "2024-01-18",
      clicks: 89,
      impressions: 620,
      ctr: 14.4,
      position: 3.3,
    },
    {
      date: "2024-01-19",
      clicks: 112,
      impressions: 780,
      ctr: 14.4,
      position: 3.2,
    },
    {
      date: "2024-01-20",
      clicks: 120,
      impressions: 850,
      ctr: 14.1,
      position: 3.2,
    },
  ],
};

const mockVersions = [
  {
    id: "v1",
    versionNumber: 1,
    changeType: "created",
    changeDescription: "Versión inicial del post",
    changedFields: ["content", "title", "metaDescription"],
    userId: "user-123",
    createdAt: "2024-01-15T10:30:00Z",
    contentSnapshot: {
      title: "Desayunos Saludables",
      content: { sections: [] },
    },
  },
  {
    id: "v2",
    versionNumber: 2,
    changeType: "updated",
    changeDescription: "Agregada sección de beneficios",
    changedFields: ["content"],
    userId: "user-123",
    createdAt: "2024-01-16T09:15:00Z",
    contentSnapshot: {
      title: "Desayunos Saludables",
      content: { sections: [{ type: "hero", props: {} }] },
    },
  },
  {
    id: "v3",
    versionNumber: 3,
    changeType: "published",
    changeDescription: "Post publicado",
    changedFields: ["status"],
    userId: "user-123",
    createdAt: "2024-01-18T16:20:00Z",
    contentSnapshot: {
      title: "Desayunos Saludables",
      content: { sections: [] },
    },
  },
];

export default function PostEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("content");
  const [postData, setPostData] = useState(mockPostData);
  const [analytics, setAnalytics] = useState(mockAnalytics);
  const [versions, setVersions] = useState(mockVersions);

  // Función para manejar la navegación de vuelta
  const handleGoBack = () => {
    // Verificar si hay un parámetro 'from' en la URL
    const searchParams = new URLSearchParams(location.search);
    const from = searchParams.get("from");

    if (from === "home") {
      // Si viene desde un home, volver a la página de posts con filtro de home
      const homeId = searchParams.get("homeId");
      if (homeId) {
        navigate(`/posts?home=${homeId}`);
      } else {
        navigate("/posts");
      }
    } else if (from === "category") {
      // Si viene desde una categoría específica
      const categoryId = searchParams.get("categoryId");
      if (categoryId) {
        navigate(`/posts/category/${categoryId}`);
      } else {
        navigate("/posts");
      }
    } else {
      // Navegación por defecto - verificar si hay historial
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate("/posts");
      }
    }
  };

  const tabs = [
    { id: "content", label: "Contenido", icon: FileText },
    { id: "analytics", label: "Métricas", icon: BarChart3 },
    { id: "versions", label: "Versiones", icon: History },
  ];

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleGoBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Volver a la página anterior"
            >
              <ArrowLeft className="h-5 w-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                {postData.name}
              </h1>
              <p className="text-sm text-gray-500">
                Editando post • Última actualización:{" "}
                {formatDate(postData.updatedAt)}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">Estado:</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    postData.status === "published"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {postData.status === "published" ? "Publicado" : "Borrador"}
                </span>
                <span className="text-sm text-gray-500">
                  Creado: {formatDate(postData.createdAt)}
                </span>
              </div>
            </div>
            <button className="flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">
              <Save className="h-4 w-4 mr-2" />
              Guardar Cambios
            </button>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col">
        {/* Tabs */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-6">
            <nav className="flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? "border-green-500 text-green-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Contenido de tabs */}
        <div className="flex-1 p-6">
          {activeTab === "content" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Editor de Contenido
              </h2>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">
                  Editor basado en templates - En desarrollo
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Secciones disponibles: Hero, Content, Product Grid, etc.
                </p>
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Métricas Históricas
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <SEOMetricsCard
                  icon={<MousePointer className="h-8 w-8" />}
                  title="Clicks Totales"
                  value={formatNumber(analytics.current.clicks)}
                  subtitle="Últimos 6 días"
                  color="green"
                />
                <SEOMetricsCard
                  icon={<Eye className="h-8 w-8" />}
                  title="Impresiones Totales"
                  value={formatNumber(analytics.current.impressions)}
                  subtitle="Últimos 6 días"
                  color="blue"
                />
                <SEOMetricsCard
                  icon={<Target className="h-8 w-8" />}
                  title="CTR Promedio"
                  value={`${analytics.current.ctr}%`}
                  subtitle="Últimos 6 días"
                  color="purple"
                />
                <SEOMetricsCard
                  icon={<Award className="h-8 w-8" />}
                  title="Posición Promedio"
                  value={`#${analytics.current.position}`}
                  subtitle="Últimos 6 días"
                  color="yellow"
                />
              </div>

              <div className="space-y-6">
                <TrendChart
                  data={analytics.history.map((day) => ({
                    date: new Date(day.date).toLocaleDateString("es-ES", {
                      day: "2-digit",
                      month: "2-digit",
                    }),
                    clicks: day.clicks,
                    impressions: day.impressions,
                    ctr: day.ctr,
                    position: day.position,
                  }))}
                  title="Evolución de Tráfico"
                  subtitle="Clicks e impresiones a lo largo del tiempo"
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <TrendChart
                    data={analytics.history.map((day) => ({
                      date: new Date(day.date).toLocaleDateString("es-ES", {
                        day: "2-digit",
                        month: "2-digit",
                      }),
                      clicks: day.ctr,
                      impressions: 0,
                    }))}
                    title="Evolución de CTR"
                    subtitle="Porcentaje de clicks por impresión"
                  />

                  <TrendChart
                    data={analytics.history.map((day) => ({
                      date: new Date(day.date).toLocaleDateString("es-ES", {
                        day: "2-digit",
                        month: "2-digit",
                      }),
                      clicks: day.position,
                      impressions: 0,
                    }))}
                    title="Evolución de Posición"
                    subtitle="Posición en ranking de búsqueda"
                  />
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Datos Detallados por Día
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-700">
                          Fecha
                        </th>
                        <th className="text-right py-3 px-4 font-medium text-gray-700">
                          Clicks
                        </th>
                        <th className="text-right py-3 px-4 font-medium text-gray-700">
                          Impresiones
                        </th>
                        <th className="text-right py-3 px-4 font-medium text-gray-700">
                          CTR
                        </th>
                        <th className="text-right py-3 px-4 font-medium text-gray-700">
                          Posición
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.history.map((day, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-100 hover:bg-gray-50"
                        >
                          <td className="py-3 px-4 text-gray-900">
                            {new Date(day.date).toLocaleDateString("es-ES", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            })}
                          </td>
                          <td className="py-3 px-4 text-right font-medium text-gray-900">
                            {formatNumber(day.clicks)}
                          </td>
                          <td className="py-3 px-4 text-right font-medium text-gray-900">
                            {formatNumber(day.impressions)}
                          </td>
                          <td className="py-3 px-4 text-right font-medium text-gray-900">
                            {day.ctr}%
                          </td>
                          <td className="py-3 px-4 text-right font-medium text-gray-900">
                            #{day.position}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "versions" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Historial de Versiones
              </h2>
              <div className="space-y-4">
                {versions.map((version) => (
                  <div
                    key={version.id}
                    className="bg-white rounded-lg border border-gray-200 p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            Versión {version.versionNumber}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              version.changeType === "created"
                                ? "bg-blue-100 text-blue-800"
                                : version.changeType === "updated"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {version.changeType === "created"
                              ? "Creado"
                              : version.changeType === "updated"
                              ? "Actualizado"
                              : "Publicado"}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {version.changeDescription}
                        </p>
                        <div className="text-xs text-gray-500">
                          {formatDate(version.createdAt)} • Usuario:{" "}
                          {version.userId}
                        </div>
                      </div>
                      <button className="text-sm text-blue-600 hover:text-blue-800">
                        Ver Cambios
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
