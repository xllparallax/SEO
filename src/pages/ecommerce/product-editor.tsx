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
const mockProductData = {
  id: "prod-1",
  name: "Lavadora Samsung 8kg",
  title: "Lavadora Samsung 8kg WW80T4020EE",
  description: "Lavadora de carga frontal con tecnología EcoBubble",
  slug: "lavadora-samsung-8kg",
  metaDescription:
    "Lavadora Samsung 8kg WW80T4020EE con tecnología EcoBubble. Eficiencia energética A+++, 15 programas de lavado y diseño moderno.",
  content: {
    sections: [
      {
        type: "product_hero",
        props: {
          title: "Lavadora Samsung 8kg WW80T4020EE",
          subtitle: "Tecnología EcoBubble para una limpieza superior",
          price: "€599",
          originalPrice: "€699",
          discount: "14%",
          rating: 4.5,
          reviews: 128,
          images: [
            "/images/products/samsung-washing-machine-1.jpg",
            "/images/products/samsung-washing-machine-2.jpg",
            "/images/products/samsung-washing-machine-3.jpg",
          ],
          availability: "En stock",
          sku: "WW80T4020EE",
          brand: "Samsung",
        },
      },
      {
        type: "product_features",
        props: {
          title: "Características Principales",
          features: [
            {
              icon: "energy",
              title: "Eficiencia Energética A+++",
              description: "Consumo reducido de energía y agua",
            },
            {
              icon: "bubble",
              title: "Tecnología EcoBubble",
              description: "Genera burbujas que penetran mejor en la tela",
            },
            {
              icon: "programs",
              title: "15 Programas de Lavado",
              description:
                "Incluye programas específicos para diferentes tipos de ropa",
            },
            {
              icon: "capacity",
              title: "Capacidad de 8kg",
              description: "Ideal para familias de hasta 4 personas",
            },
          ],
        },
      },
      {
        type: "product_specifications",
        props: {
          title: "Especificaciones Técnicas",
          specifications: [
            { label: "Capacidad", value: "8 kg" },
            { label: "Eficiencia Energética", value: "A+++" },
            { label: "Consumo de Agua", value: "52 L/ciclo" },
            { label: "Velocidad de Centrifugado", value: "1400 rpm" },
            { label: "Dimensiones (An x Al x Pr)", value: "60 x 85 x 56 cm" },
            { label: "Peso", value: "72 kg" },
            { label: "Garantía", value: "2 años" },
          ],
        },
      },
      {
        type: "product_reviews",
        props: {
          title: "Opiniones de Clientes",
          averageRating: 4.5,
          totalReviews: 128,
          ratingDistribution: {
            5: 85,
            4: 28,
            3: 12,
            2: 2,
            1: 1,
          },
          featuredReviews: [
            {
              rating: 5,
              name: "María González",
              date: "2024-01-10",
              comment:
                "Excelente lavadora, muy silenciosa y eficiente. La recomiendo totalmente.",
            },
            {
              rating: 4,
              name: "Carlos Ruiz",
              date: "2024-01-08",
              comment:
                "Muy buena relación calidad-precio. El programa EcoBubble funciona perfectamente.",
            },
          ],
        },
      },
      {
        type: "related_products",
        props: {
          title: "Productos Relacionados",
          category: "lavadoras",
          max_items: 4,
        },
      },
    ],
  },
  keywordId: "kw-1",
  keywordText: "lavadora samsung",
  businessCategoryId: "cat-2",
  businessCategoryName: "Lavadoras",
  businessCategoryPath: "/electrodomesticos/lavadoras",
  pageTopology: "product",
  updatedAt: "2024-01-15T10:30:00Z",
};

const mockAnalytics = {
  current: {
    clicks: 450,
    impressions: 5600,
    ctr: 8.04,
    position: 2.1,
  },
  previous: {
    clicks: 380,
    impressions: 4800,
    ctr: 7.92,
    position: 2.8,
  },
  trends: [
    { date: "2024-01-01", clicks: 25, impressions: 320 },
    { date: "2024-01-02", clicks: 32, impressions: 380 },
    { date: "2024-01-03", clicks: 28, impressions: 340 },
    { date: "2024-01-04", clicks: 41, impressions: 420 },
    { date: "2024-01-05", clicks: 38, impressions: 400 },
    { date: "2024-01-06", clicks: 35, impressions: 380 },
    { date: "2024-01-07", clicks: 39, impressions: 410 },
  ],
  topQueries: [
    {
      query: "lavadora samsung 8kg",
      clicks: 180,
      impressions: 2100,
      ctr: 8.57,
      position: 1.8,
    },
    {
      query: "samsung ww80t4020ee",
      clicks: 95,
      impressions: 1200,
      ctr: 7.92,
      position: 2.1,
    },
    {
      query: "lavadora samsung ecobubble",
      clicks: 78,
      impressions: 950,
      ctr: 8.21,
      position: 2.3,
    },
    {
      query: "lavadora samsung barata",
      clicks: 65,
      impressions: 890,
      ctr: 7.3,
      position: 2.8,
    },
    {
      query: "lavadora 8kg samsung",
      clicks: 52,
      impressions: 680,
      ctr: 7.65,
      position: 3.1,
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
      name: "Lavadora Samsung 8kg",
      title: "Lavadora Samsung 8kg",
      description: "Lavadora Samsung de 8kg",
    },
    changeDescription: "Producto creado inicialmente",
    changedFields: ["name", "title", "description"],
    userId: "user-1",
    createdAt: "2024-01-10T10:00:00Z",
  },
  {
    id: "ver-2",
    versionNumber: 2,
    changeType: "updated",
    contentSnapshot: {
      name: "Lavadora Samsung 8kg",
      title: "Lavadora Samsung 8kg WW80T4020EE",
      description: "Lavadora de carga frontal con tecnología EcoBubble",
      content: {
        sections: [
          {
            type: "product_hero",
            props: {
              title: "Lavadora Samsung 8kg WW80T4020EE",
              price: "€599",
            },
          },
        ],
      },
    },
    changeDescription:
      "Actualización del título, descripción y contenido del producto",
    changedFields: ["title", "description", "content"],
    userId: "user-1",
    createdAt: "2024-01-12T14:30:00Z",
  },
  {
    id: "ver-3",
    versionNumber: 3,
    changeType: "published",
    contentSnapshot: mockProductData,
    changeDescription: "Producto publicado con contenido completo",
    changedFields: ["content", "metaDescription"],
    userId: "user-1",
    createdAt: "2024-01-15T10:30:00Z",
  },
];

export default function ProductEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("content");
  const [productData, setProductData] = useState(mockProductData);
  const [analytics, setAnalytics] = useState(mockAnalytics);
  const [versions, setVersions] = useState(mockVersions);

  // Función para manejar la navegación de vuelta
  const handleGoBack = () => {
    // Verificar si hay un parámetro 'from' en la URL
    const searchParams = new URLSearchParams(location.search);
    const from = searchParams.get("from");

    if (from === "products") {
      navigate("/productos");
    } else {
      // Navegación por defecto - verificar si hay historial
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate("/productos");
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
                {productData.name}
              </h1>
              <p className="text-sm text-gray-600">
                Editor de Producto • {productData.businessCategoryPath}/
                {productData.slug}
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
        {/* Sidebar con información del producto */}
        <div className="w-80 bg-gray-50 border-r border-gray-200 p-6">
          <div className="space-y-6">
            {/* Información básica */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Información del Producto
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre
                  </label>
                  <p className="text-sm text-gray-900">{productData.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Título SEO
                  </label>
                  <p className="text-sm text-gray-900">{productData.title}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Slug
                  </label>
                  <p className="text-sm text-gray-900">{productData.slug}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Categoría
                  </label>
                  <p className="text-sm text-gray-900">
                    {productData.businessCategoryName}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ruta Completa
                  </label>
                  <p className="text-sm text-gray-900">
                    {productData.businessCategoryPath}/{productData.slug}
                  </p>
                </div>
              </div>
            </div>

            {/* Descripción */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Descripción
              </h3>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-gray-900">
                  {productData.description}
                </p>
              </div>
            </div>

            {/* Meta Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Meta Description
              </h3>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-gray-900">
                  {productData.metaDescription}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {productData.metaDescription.length}/160 caracteres
                </p>
              </div>
            </div>

            {/* Keyword */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Keyword Principal
              </h3>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-gray-900 font-medium">
                  "{productData.keywordText}"
                </p>
              </div>
            </div>

            {/* Información del contenido */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Contenido
              </h3>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      Secciones
                    </span>
                    <span className="text-lg font-semibold text-blue-600">
                      {productData.content.sections.length}
                    </span>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      Tipo de Página
                    </span>
                    <span className="text-sm font-semibold text-gray-600">
                      {productData.pageTopology}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="flex-1 p-6">
          {activeTab === "content" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Editor de Contenido de Producto
              </h2>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">
                  Editor basado en templates - En desarrollo
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Secciones disponibles: Product Hero, Features, Specifications,
                  Reviews, Related Products, etc.
                </p>
              </div>

              {/* Vista previa de secciones */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Secciones del Producto
                </h3>
                <div className="space-y-3">
                  {productData.content.sections.map(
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
                Métricas del Producto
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
