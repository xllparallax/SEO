import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Home,
  Tag,
  ShoppingBag,
  Building,
  Edit,
  Eye,
  Settings,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Minus,
  Users,
  MousePointer,
  Target,
  BarChart3,
  Award,
} from "lucide-react";
import { ContentService } from "../services/content";
import type { ResolvedContent } from "../types/content";
import ProductCard from "../components/ProductCard";
import { KeywordDisplayOption11 } from "../components/KeywordDesignOptions";

interface ContentPage {
  id: string;
  name: string;
  type:
    | "product"
    | "post"
    | "home_post"
    | "post_category"
    | "business_category";
  description: string;
  icon: React.ReactNode;
  route: string;
  lastModified?: string;
  componentCount?: number;
  parentCategory?: string; // Para mostrar jerarquía
  itemCount?: number; // Cantidad de elementos dentro de esta categoría
  isMainHome?: boolean; // Identificador para homes principales
  keywordId?: string; // Para mostrar keywords
  keywordText?: string; // Texto de la keyword principal
  keywordVolume?: number; // Volumen de búsqueda de la keyword
  organizationId?: string; // Para multi-tenancy
  // KPIs esenciales
  kpis: {
    views: number;
    clicks: number;
    ctr: number; // Click-through rate
    engagement?: number; // Para posts
    conversion?: number; // Para productos
    ranking?: number; // Posición en rankings
    trend?: "up" | "down" | "stable"; // Tendencia
  };
}

// Función para formatear números
const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

export default function ContentList() {
  const [pages, setPages] = useState<ContentPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("content");

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    try {
      setLoading(true);

      // Mock data de keywords para mapear con las páginas
      const keywordMap: { [key: string]: { text: string; volume: number } } = {
        "keyword-recetas-001": { text: "recetas saludables", volume: 45000 },
        "keyword-moda-001": { text: "moda sostenible", volume: 18000 },
        "keyword-tecnologia-001": {
          text: "tecnología innovación",
          volume: 35000,
        },
        "keyword-saludables-001": {
          text: "desayunos saludables",
          volume: 32000,
        },
        "keyword-desayunos-001": { text: "desayunos rápidos", volume: 28000 },
        "keyword-platos-fuertes-001": {
          text: "platos principales",
          volume: 25000,
        },
        "keyword-bebidas-001": { text: "bebidas saludables", volume: 22000 },
        "keyword-pasta-001": { text: "pasta italiana", volume: 15000 },
        "keyword-smoothie-001": { text: "smoothie verde", volume: 12000 },
        "keyword-pancakes-001": { text: "pancakes americanos", volume: 16000 },
        "keyword-electrodomesticos-001": {
          text: "comprar electrodomésticos",
          volume: 38000,
        },
        "keyword-utensilios-001": { text: "utensilios cocina", volume: 29000 },
        "keyword-ingredientes-001": {
          text: "ingredientes premium",
          volume: 24000,
        },
        "keyword-fitness-001": { text: "equipo fitness", volume: 42000 },
        "keyword-running-001": { text: "equipamiento running", volume: 36000 },
        "keyword-smartphones-001": { text: "smartphone 2024", volume: 85000 },
        "keyword-laptops-001": { text: "laptop gaming", volume: 55000 },
        "keyword-licuadora-001": { text: "licuadora vitamix", volume: 15000 },
        "keyword-horno-001": { text: "horno convección", volume: 18000 },
        "keyword-batidora-001": { text: "batidora kitchenaid", volume: 17000 },
        "keyword-sarten-001": { text: "sartén antiadherente", volume: 14000 },
        "keyword-cuchillo-001": { text: "cuchillo chef", volume: 13000 },
        "keyword-tabla-001": { text: "tabla cortar", volume: 11000 },
        "keyword-aceite-001": { text: "aceite oliva premium", volume: 20000 },
        "keyword-especias-001": { text: "especias gourmet", volume: 16000 },
        "keyword-mancuernas-001": {
          text: "mancuernas ajustables",
          volume: 22000,
        },
        "keyword-banco-001": { text: "banco pesas", volume: 19000 },
        "keyword-tenis-001": { text: "tenis running", volume: 31000 },
        "keyword-reloj-001": { text: "reloj gps running", volume: 26000 },
        "keyword-iphone-001": { text: "iphone 15", volume: 75000 },
        "keyword-samsung-001": { text: "samsung s24", volume: 68000 },
        "keyword-macbook-001": { text: "macbook pro", volume: 62000 },
        "keyword-dell-001": { text: "dell xps", volume: 48000 },
      };

      // Obtener páginas con contenido usando la nueva estructura del schema
      const resolvedPages = await ContentService.getPagesWithContent();

      // Mapear ResolvedContent a ContentPage usando la nueva estructura
      const mappedPages: ContentPage[] = resolvedPages.map(
        (page: ResolvedContent) => {
          // Determinar el icono basado en el tipo de página
          const getIcon = (pageType: string) => {
            switch (pageType) {
              case "home_post":
                return <Home className="h-5 w-5 text-blue-600" />;
              case "post_category":
                return <Tag className="h-5 w-5 text-purple-600" />;
              case "post":
                return <FileText className="h-5 w-5 text-green-600" />;
              case "business_category":
                return <Tag className="h-5 w-5 text-blue-600" />;
              case "product":
                return <ShoppingBag className="h-5 w-5 text-red-600" />;
              default:
                return <FileText className="h-5 w-5 text-gray-600" />;
            }
          };

          // Determinar si es un home principal
          const isMainHome =
            page.pageType === "home_post" &&
            (page.pageId === "recetas-home" ||
              page.pageId === "moda-home" ||
              page.pageId === "tecnologia-home");

          // Calcular KPIs
          const views = page.metadata?.views || 0;
          const clicks = page.metadata?.clicks || 0;
          const ctr = views > 0 ? (clicks / views) * 100 : 0;

          // KPIs específicos por tipo
          let additionalKpis: any = {};
          if (page.pageType === "post") {
            additionalKpis.engagement = Math.random() * 15 + 5; // 5-20% engagement
          } else if (page.pageType === "product") {
            additionalKpis.conversion = Math.random() * 8 + 2; // 2-10% conversion
          }

          // Tendencia aleatoria
          const trends: ("up" | "down" | "stable")[] = ["up", "down", "stable"];
          const trend = trends[Math.floor(Math.random() * trends.length)];

          // Ranking simulado
          const ranking = Math.floor(Math.random() * 50) + 1;

          // Obtener información de la keyword
          const keywordInfo = page.keywordId
            ? keywordMap[page.keywordId]
            : null;

          return {
            id: page.pageId,
            name: page.metadata?.name || page.pageId,
            type: page.pageType,
            description: page.metadata?.description || "Sin descripción",
            icon: getIcon(page.pageType),
            route: `/content/${page.pageId}`,
            lastModified: page.metadata?.updatedAt
              ? new Date(page.metadata.updatedAt).toLocaleDateString()
              : undefined,
            componentCount: Object.keys(page.resolvedData).length,
            parentCategory: page.metadata?.parentId,
            itemCount: views,
            isMainHome,
            keywordId: page.keywordId,
            keywordText: keywordInfo?.text,
            keywordVolume: keywordInfo?.volume,
            organizationId: page.organizationId,
            kpis: {
              views,
              clicks,
              ctr: Math.round(ctr * 100) / 100, // Redondear a 2 decimales
              ranking,
              trend,
              ...additionalKpis,
            },
          };
        }
      );

      setPages(mappedPages);
    } catch (error) {
      console.error("Error loading pages:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "home_post":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "post_category":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "post":
        return "bg-green-100 text-green-800 border-green-200";
      case "business_category":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "product":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "home_post":
        return "Home Principal";
      case "post_category":
        return "Categoría de Posts";
      case "post":
        return "Post";
      case "business_category":
        return "Categoría de Negocio";
      case "product":
        return "Producto";
      default:
        return "Otro";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando páginas de contenido...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Gestión de Contenido
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Administra el contenido de todas las páginas
              </p>
            </div>
          </div>
        </div>

        {/* Stats - Simplified */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Total
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {pages.length}
                </p>
              </div>
              <FileText className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Contenido
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {
                    pages.filter(
                      (p) =>
                        (p.type === "home_post" && p.isMainHome) ||
                        p.type === "post"
                    ).length
                  }
                </p>
              </div>
              <Tag className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  E-commerce
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {
                    pages.filter(
                      (p) =>
                        (p.type === "business_category" && p.isMainHome) ||
                        p.type === "product"
                    ).length
                  }
                </p>
              </div>
              <ShoppingBag className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Activos
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {
                    pages.filter(
                      (p) =>
                        p.lastModified &&
                        new Date(p.lastModified) > new Date("2024-01-01")
                    ).length
                  }
                </p>
              </div>
              <Building className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => setActiveTab("content")}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === "content"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Contenido</span>
                <span className="bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                  {
                    pages.filter(
                      (p) =>
                        (p.type === "home_post" && p.isMainHome) ||
                        p.type === "post"
                    ).length
                  }
                </span>
              </button>

              <button
                onClick={() => setActiveTab("ecommerce")}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === "ecommerce"
                    ? "border-green-500 text-green-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>E-commerce</span>
                <span className="bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                  {
                    pages.filter(
                      (p) =>
                        (p.type === "business_category" && p.isMainHome) ||
                        p.type === "product"
                    ).length
                  }
                </span>
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="py-6">
            {activeTab === "content" && (
              <div className="space-y-8">
                {/* Sección: Homes de Posts */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Home className="h-5 w-5 mr-2 text-blue-600" />
                    Homes de Contenido
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Accede a los homes principales de cada dominio de contenido
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages
                      .filter(
                        (page) => page.type === "home_post" && page.isMainHome
                      )
                      .map((page) => (
                        <PageCard
                          key={page.id}
                          page={page}
                          getTypeColor={getTypeColor}
                          getTypeLabel={getTypeLabel}
                        />
                      ))}
                  </div>
                </div>

                {/* Sección: Posts Individuales - Top 3 por Performance */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-purple-600" />
                    Posts Individuales
                    <span className="ml-2 text-sm font-normal text-gray-500">
                      (Top 3 por performance)
                    </span>
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Los 3 posts con mejor rendimiento para edición directa
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages
                      .filter((page) => page.type === "post")
                      .sort(
                        (a, b) =>
                          b.kpis.views +
                          b.kpis.clicks -
                          (a.kpis.views + a.kpis.clicks)
                      )
                      .slice(0, 3)
                      .map((page) => (
                        <PageCard
                          key={page.id}
                          page={page}
                          getTypeColor={getTypeColor}
                          getTypeLabel={getTypeLabel}
                        />
                      ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "ecommerce" && (
              <div className="space-y-8">
                {/* Sección: Categorías de Negocio */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Tag className="h-5 w-5 mr-2 text-blue-600" />
                    Categorías de Negocio
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Gestiona las categorías de productos y sus contenidos
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages
                      .filter((page) => page.type === "business_category")
                      .map((page) => (
                        <PageCard
                          key={page.id}
                          page={{
                            ...page,
                            route: `/category-view/${page.id}`, // Cambiar ruta para business categories
                          }}
                          getTypeColor={getTypeColor}
                          getTypeLabel={getTypeLabel}
                        />
                      ))}
                  </div>
                </div>

                {/* Sección: Productos - Top 3 por Performance */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <ShoppingBag className="h-5 w-5 mr-2 text-green-600" />
                    Productos
                    <span className="ml-2 text-sm font-normal text-gray-500">
                      (Top 3 por performance)
                    </span>
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Los 3 productos con mejor rendimiento para edición directa
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages
                      .filter((page) => page.type === "product")
                      .sort(
                        (a, b) =>
                          b.kpis.views +
                          b.kpis.clicks -
                          (a.kpis.views + a.kpis.clicks)
                      )
                      .slice(0, 3)
                      .map((page) => (
                        <ProductCard key={page.id} product={page} />
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* Empty State for Tab */}
            {((activeTab === "content" &&
              pages.filter(
                (p) =>
                  (p.type === "home_post" && p.isMainHome) || p.type === "post"
              ).length === 0) ||
              (activeTab === "ecommerce" &&
                pages.filter(
                  (p) =>
                    (p.type === "business_category" && p.isMainHome) ||
                    p.type === "product"
                ).length === 0)) && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">
                  {activeTab === "content" && "📝"}
                  {activeTab === "ecommerce" && "🛍️"}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No hay {activeTab === "content" ? "contenido" : "e-commerce"}{" "}
                  disponible
                </h3>
                <p className="text-gray-600">
                  Comienza creando tu primer elemento
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Empty State */}
        {pages.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay páginas de contenido
            </h3>
            <p className="text-gray-600 mb-6">
              Comienza creando tu primera página de contenido
            </p>
            <button
              onClick={loadPages}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Recargar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Componente para renderizar cada tarjeta de página - Minimalist
function PageCard({
  page,
  getTypeColor,
  getTypeLabel,
}: {
  page: ContentPage;
  getTypeColor: (type: string) => string;
  getTypeLabel: (type: string) => string;
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <Link to="/category/recetas-home" className="block">
      <div className="bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-50 rounded-md">{page.icon}</div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  {page.name}
                </h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getTypeColor(
                    page.type
                  )}`}
                >
                  {getTypeLabel(page.type)}
                </span>
              </div>
            </div>

            {/* Menu de tres puntos */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowDropdown(!showDropdown);
                }}
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              >
                <MoreVertical className="h-4 w-4" />
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  <div className="py-1">
                    <Link
                      to={page.route}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Edit className="h-4 w-4 mr-3" />
                      Editar Contenido
                    </Link>

                    {page.type === "home_post" && (
                      <Link
                        to={`/category/${page.id}`}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowDropdown(false)}
                      >
                        <Settings className="h-4 w-4 mr-3" />
                        Gestionar
                      </Link>
                    )}

                    <Link
                      to={`/simulation/${page.id}`}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Eye className="h-4 w-4 mr-3" />
                      Vista Previa
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-xs mb-3 line-clamp-2">
            {page.description}
          </p>

          {/* Sección Unificada de Métricas */}
          <div className="space-y-3">
            {/* Keyword Display */}
            {page.keywordText && (
              <KeywordDisplayOption11
                keywordText={page.keywordText}
                keywordVolume={page.keywordVolume}
              />
            )}

            {/* Métricas Principales */}
            <div className="bg-gray-50 rounded-lg p-3 space-y-3">
              {/* Header con itemCount y fecha */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  {page.itemCount !== undefined && (
                    <span className="bg-white text-gray-700 px-2 py-1 rounded-md border border-gray-200 font-medium">
                      {page.itemCount} items
                    </span>
                  )}
                </div>
                {page.lastModified && (
                  <span className="text-gray-500">{page.lastModified}</span>
                )}
              </div>

              {/* KPIs Organizados */}
              <div className="space-y-2">
                {/* KPIs principales - Views y CTR */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-xs text-gray-600">Views</span>
                    <span className="text-xs font-semibold text-gray-900">
                      {formatNumber(page.kpis.views)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MousePointer className="h-4 w-4 text-purple-500" />
                    <span className="text-xs text-gray-600">CTR</span>
                    <span className="text-xs font-semibold text-gray-900">
                      {page.kpis.ctr}%
                    </span>
                  </div>
                </div>

                {/* KPIs específicos por tipo */}
                {page.type === "post" && page.kpis.engagement && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-gray-600">Engagement</span>
                      <span className="text-xs font-semibold text-gray-900">
                        {page.kpis.engagement?.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-yellow-500" />
                      <span className="text-xs text-gray-600">Ranking</span>
                      <span className="text-xs font-semibold text-gray-900">
                        #{page.kpis.ranking}
                      </span>
                    </div>
                  </div>
                )}

                {page.type === "product" && page.kpis.conversion && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BarChart3 className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-gray-600">Conversion</span>
                      <span className="text-xs font-semibold text-gray-900">
                        {page.kpis.conversion?.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-yellow-500" />
                      <span className="text-xs text-gray-600">Ranking</span>
                      <span className="text-xs font-semibold text-gray-900">
                        #{page.kpis.ranking}
                      </span>
                    </div>
                  </div>
                )}

                {/* Tendencia */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    {page.kpis.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : page.kpis.trend === "down" ? (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    ) : (
                      <Minus className="h-4 w-4 text-gray-500" />
                    )}
                    <span
                      className={`text-xs font-medium ${
                        page.kpis.trend === "up"
                          ? "text-green-600"
                          : page.kpis.trend === "down"
                          ? "text-red-600"
                          : "text-gray-600"
                      }`}
                    >
                      {page.kpis.trend === "up"
                        ? "Subiendo"
                        : page.kpis.trend === "down"
                        ? "Bajando"
                        : "Estable"}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">Últimos 7 días</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
