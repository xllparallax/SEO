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
  Package,
  TrendingUp,
  Tag,
} from "lucide-react";
import SEOMetricsCard from "../../components/analytics/SEOMetricsCard";
import TrendChart from "../../components/analytics/TrendChart";

// Mock data basado en schema.ts
const mockCategoryData = {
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
  content: {
    sections: [
      {
        type: "hero",
        props: {
          title: "Lavadoras y Secadoras",
          subtitle: "Encuentra la lavadora perfecta para tu hogar",
          description:
            "Descubre nuestra amplia gama de lavadoras eficientes, secadoras inteligentes y combos que se adaptan a tu estilo de vida",
          background_image: "/images/washing-machines-hero.jpg",
          cta_text: "Ver Productos",
          cta_link: "/productos?categoria=lavadoras",
        },
      },
      {
        type: "content",
        props: {
          title: "¿Por qué elegir nuestras lavadoras?",
          description:
            "Nuestras lavadoras están diseñadas para ofrecer el mejor rendimiento y eficiencia energética",
          body: "Las lavadoras modernas han evolucionado para ofrecer no solo una limpieza superior, sino también eficiencia energética y comodidad. Nuestro catálogo incluye las mejores marcas del mercado con tecnología de vanguardia.",
        },
      },
      {
        type: "product_grid",
        props: {
          title: "Productos Destacados",
          max_items: 6,
          layout: "grid",
          filter: "featured",
          category: "lavadoras",
        },
      },
    ],
  },
  metaDescription:
    "Encuentra las mejores lavadoras y secadoras para tu hogar. Amplio catálogo con las principales marcas y tecnología de vanguardia.",
  pageTopology: "business_category",
  updatedAt: "2024-01-14T15:20:00Z",
};

const mockAnalytics = {
  current: {
    clicks: 890,
    impressions: 12340,
    ctr: 7.21,
    position: 3.1,
  },
  previous: {
    clicks: 750,
    impressions: 11200,
    ctr: 6.7,
    position: 3.5,
  },
  trends: [
    { date: "2024-01-01", clicks: 45, impressions: 620 },
    { date: "2024-01-02", clicks: 52, impressions: 680 },
    { date: "2024-01-03", clicks: 38, impressions: 590 },
    { date: "2024-01-04", clicks: 67, impressions: 720 },
    { date: "2024-01-05", clicks: 73, impressions: 780 },
    { date: "2024-01-06", clicks: 58, impressions: 650 },
    { date: "2024-01-07", clicks: 62, impressions: 680 },
  ],
  topQueries: [
    {
      query: "lavadoras samsung",
      clicks: 180,
      impressions: 2100,
      ctr: 8.57,
      position: 2.1,
    },
    {
      query: "lavadoras lg",
      clicks: 165,
      impressions: 1950,
      ctr: 8.46,
      position: 2.3,
    },
    {
      query: "lavadora 8kg",
      clicks: 142,
      impressions: 1680,
      ctr: 8.45,
      position: 2.8,
    },
    {
      query: "lavadoras baratas",
      clicks: 128,
      impressions: 1820,
      ctr: 7.03,
      position: 3.2,
    },
    {
      query: "lavadoras inteligentes",
      clicks: 95,
      impressions: 1200,
      ctr: 7.92,
      position: 2.9,
    },
  ],
};

interface Version {
  id: string;
  versionNumber: number;
  changeType:
    | "created"
    | "updated"
    | "published"
    | "unpublished"
    | "deleted"
    | "restored";
  contentSnapshot: any;
  changeDescription: string;
  changedFields: string[];
  userId: string;
  createdAt: string;
}

const mockVersions: Version[] = [
  {
    id: "ver-1",
    versionNumber: 1,
    changeType: "created",
    contentSnapshot: {
      name: "Lavadoras",
      title: "Lavadoras y Secadoras",
      description: "Lavadoras para el hogar",
    },
    changeDescription: "Categoría creada inicialmente",
    changedFields: ["name", "title", "description"],
    userId: "user-1",
    createdAt: "2024-01-10T10:00:00Z",
  },
  {
    id: "ver-2",
    versionNumber: 2,
    changeType: "updated",
    contentSnapshot: {
      name: "Lavadoras",
      title: "Lavadoras y Secadoras",
      description: "Lavadoras eficientes y secadoras para tu hogar",
      content: {
        sections: [
          {
            type: "hero",
            props: {
              title: "Lavadoras y Secadoras",
              subtitle: "Encuentra la lavadora perfecta",
            },
          },
        ],
      },
    },
    changeDescription: "Actualización del contenido y descripción",
    changedFields: ["description", "content"],
    userId: "user-1",
    createdAt: "2024-01-12T14:30:00Z",
  },
];

export default function CategoryEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("content");
  const [categoryData, setCategoryData] = useState(mockCategoryData);
  const [analytics, setAnalytics] = useState(mockAnalytics);
  const [versions, setVersions] = useState(mockVersions);

  // Función para manejar la navegación de vuelta
  const handleGoBack = () => {
    // Verificar si hay un parámetro 'from' en la URL
    const searchParams = new URLSearchParams(location.search);
    const from = searchParams.get("from");

    if (from === "categories") {
      navigate("/categorias");
    } else {
      // Navegación por defecto - verificar si hay historial
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate("/categorias");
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
      year: "numeric",
      month: "short",
      day: "numeric",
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
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              <span>Volver</span>
            </button>
            <div className="h-6 w-px bg-gray-300"></div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                {categoryData.name}
              </h1>
              <p className="text-sm text-gray-600">
                Editor de Categoría • {categoryData.path}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Eye className="h-4 w-4" />
              <span>Vista Previa</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              <Save className="h-4 w-4" />
              <span>Guardar</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 mt-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 pb-2 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Sidebar con información de la categoría */}
        <div className="w-80 bg-gray-50 border-r border-gray-200 p-6">
          <div className="space-y-6">
            {/* Información básica */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Información de la Categoría
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre
                  </label>
                  <p className="text-sm text-gray-900">{categoryData.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Título SEO
                  </label>
                  <p className="text-sm text-gray-900">{categoryData.title}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Slug
                  </label>
                  <p className="text-sm text-gray-900">{categoryData.slug}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ruta
                  </label>
                  <p className="text-sm text-gray-900">{categoryData.path}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nivel
                  </label>
                  <p className="text-sm text-gray-900">
                    Nivel {categoryData.level}
                  </p>
                </div>
                {categoryData.parentName && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Categoría Padre
                    </label>
                    <p className="text-sm text-gray-900">
                      {categoryData.parentName}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Métricas de negocio */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Métricas de Negocio
              </h3>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      Crecimiento de Ventas
                    </span>
                    <span className="text-lg font-semibold text-green-600">
                      +{categoryData.salesGrowth}%
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      Volumen de Ventas
                    </span>
                    <span className="text-lg font-semibold text-blue-600">
                      {formatNumber(categoryData.salesVolume)}
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      Posición de Ranking
                    </span>
                    <span className="text-lg font-semibold text-purple-600">
                      #{categoryData.rankPosition}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Estadísticas de contenido */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Contenido
              </h3>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      Productos
                    </span>
                    <span className="text-lg font-semibold text-yellow-600">
                      {categoryData.productsCount}
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      Subcategorías
                    </span>
                    <span className="text-lg font-semibold text-gray-600">
                      {categoryData.childrenCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Keyword */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Keyword Principal
              </h3>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-gray-900 font-medium">
                  "{categoryData.keywordText}"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="flex-1 p-6">
          {activeTab === "content" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Editor de Contenido de Categoría
              </h2>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">
                  Editor basado en templates - En desarrollo
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Secciones disponibles: Hero, Content, Product Grid, etc.
                </p>
              </div>

              {/* Vista previa de secciones */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Secciones de la Categoría
                </h3>
                <div className="space-y-3">
                  {categoryData.content.sections.map(
                    (section: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="font-medium text-gray-900">
                            {section.type
                              .replace("_", " ")
                              .replace(/\b\w/g, (l: string) => l.toUpperCase())}
                          </span>
                        </div>
                        <button className="text-sm text-blue-600 hover:text-blue-900 transition-colors">
                          Editar
                        </button>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Métricas de la Categoría
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <SEOMetricsCard
                  icon={<MousePointer className="h-8 w-8" />}
                  title="Clics"
                  value={formatNumber(analytics.current.clicks)}
                  subtitle={`${
                    analytics.current.clicks > analytics.previous.clicks
                      ? "+"
                      : ""
                  }${
                    analytics.current.clicks - analytics.previous.clicks
                  } vs período anterior`}
                  color="green"
                />
                <SEOMetricsCard
                  icon={<Eye className="h-8 w-8" />}
                  title="Impresiones"
                  value={formatNumber(analytics.current.impressions)}
                  subtitle={`${
                    analytics.current.impressions >
                    analytics.previous.impressions
                      ? "+"
                      : ""
                  }${
                    analytics.current.impressions -
                    analytics.previous.impressions
                  } vs período anterior`}
                  color="blue"
                />
                <SEOMetricsCard
                  icon={<Target className="h-8 w-8" />}
                  title="CTR"
                  value={`${analytics.current.ctr.toFixed(1)}%`}
                  subtitle={`${
                    analytics.current.ctr > analytics.previous.ctr ? "+" : ""
                  }${(analytics.current.ctr - analytics.previous.ctr).toFixed(
                    1
                  )}% vs período anterior`}
                  color="purple"
                />
                <SEOMetricsCard
                  icon={<Award className="h-8 w-8" />}
                  title="Posición Promedio"
                  value={`#${analytics.current.position.toFixed(1)}`}
                  subtitle={`${
                    analytics.current.position < analytics.previous.position
                      ? "Mejorado"
                      : "Empeorado"
                  } vs período anterior`}
                  color="yellow"
                />
              </div>

              {/* Gráfico de tendencias */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Tendencias de Performance
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Evolución de clics e impresiones en los últimos 7 días
                    </p>
                  </div>
                  <TrendingUp className="h-6 w-6 text-green-500" />
                </div>
                <div className="h-64">
                  <TrendChart
                    data={analytics.trends}
                    title="Tendencias de Performance"
                  />
                </div>
              </div>

              {/* Top queries */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Consultas Principales
                </h3>
                <div className="space-y-3">
                  {analytics.topQueries.map((query, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          "{query.query}"
                        </p>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                          <span>{formatNumber(query.clicks)} clics</span>
                          <span>
                            {formatNumber(query.impressions)} impresiones
                          </span>
                          <span>{query.ctr.toFixed(1)}% CTR</span>
                          <span>Posición #{query.position.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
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
                    className="bg-white rounded-lg shadow-sm p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
                            v{version.versionNumber}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded ${
                              version.changeType === "created"
                                ? "bg-green-100 text-green-800"
                                : version.changeType === "updated"
                                ? "bg-yellow-100 text-yellow-800"
                                : version.changeType === "published"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {version.changeType === "created"
                              ? "Creado"
                              : version.changeType === "updated"
                              ? "Actualizado"
                              : version.changeType === "published"
                              ? "Publicado"
                              : version.changeType}
                          </span>
                        </div>
                        <h3 className="font-medium text-gray-900 mb-2">
                          {version.changeDescription}
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Campos modificados: {version.changedFields.join(", ")}
                        </p>
                        <div className="text-xs text-gray-500">
                          {formatDate(version.createdAt)} • Usuario:{" "}
                          {version.userId}
                        </div>
                      </div>
                      <button className="ml-4 px-3 py-1 text-sm text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded transition-colors">
                        Ver Detalles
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
