import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Tag,
  Edit,
  Eye,
  MoreVertical,
  Activity,
  LayoutGrid,
  Table,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { ContentService } from "../services/content";
import ContentAnalyticsPanel from "../components/analytics/ContentAnalyticsPanel";

interface ContentPage {
  id: string;
  name: string;
  type: "post_category" | "post";
  description: string;
  icon: React.ReactNode;
  route: string;
  lastModified?: string;
  componentCount?: number;
  parentCategory?: string;
  itemCount?: number;
  keywordId?: string;
  keywordText?: string;
  keywordVolume?: number;
  kpis: {
    views: number;
    clicks: number;
    ctr: number;
    engagement?: number;
    conversion?: number;
    ranking?: number;
    trend?: "up" | "down" | "stable";
  };
}

export default function HomeContentView() {
  const { homeId } = useParams<{ homeId: string }>();
  const [homePost, setHomePost] = useState<any>(null);
  const [postCategories, setPostCategories] = useState<ContentPage[]>([]);
  const [posts, setPosts] = useState<ContentPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  useEffect(() => {
    if (homeId) {
      loadHomeContent();
      // Si es recetas-home, mostrar tabla por defecto
      if (homeId === "recetas-home") {
        setViewMode("table");
      }
    }
  }, [homeId]);

  const loadHomeContent = async () => {
    try {
      setLoading(true);

      // Mock data de keywords
      const keywordMap: { [key: string]: { text: string; volume: number } } = {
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
      };

      // Obtener todas las páginas
      const allPages = await ContentService.getPagesWithContent();

      // Encontrar el home post
      const home = allPages.find((page) => page.pageId === homeId);
      setHomePost(home);

      // Filtrar categorías de posts relacionadas con este home
      const categories = allPages
        .filter(
          (page) =>
            page.pageType === "post_category" &&
            page.metadata?.parentId === homeId
        )
        .map((page) => ({
          id: page.pageId,
          name: page.metadata?.name || "Sin nombre",
          type: "post_category" as const,
          description: page.metadata?.description || "Sin descripción",
          icon: <FileText className="h-4 w-4 text-blue-500" />,
          route: `/category-content/${page.pageId}`,
          lastModified: page.metadata?.updatedAt
            ? new Date(page.metadata.updatedAt).toLocaleDateString()
            : "N/A",
          componentCount: Object.keys(page.resolvedData).length,
          parentCategory: page.metadata?.parentId,
          itemCount: 3, // Número de posts en la categoría
          keywordId: page.keywordId,
          keywordText: page.keywordId
            ? keywordMap[page.keywordId]?.text
            : undefined,
          keywordVolume: page.keywordId
            ? keywordMap[page.keywordId]?.volume
            : undefined,
          kpis: generateKpis("post_category"),
        }));

      setPostCategories(categories);

      // Filtrar posts relacionados con este home (a través de las categorías)
      const homePosts = allPages
        .filter(
          (page) =>
            page.pageType === "post" &&
            categories.some((cat) => page.metadata?.parentId === cat.id)
        )
        .map((page) => ({
          id: page.pageId,
          name: page.metadata?.name || "Sin nombre",
          type: "post" as const,
          description: page.metadata?.description || "Sin descripción",
          icon: <FileText className="h-4 w-4 text-blue-500" />,
          route: `/content/posts/${page.pageId}`,
          lastModified: page.metadata?.updatedAt
            ? new Date(page.metadata.updatedAt).toLocaleDateString()
            : "N/A",
          componentCount: Object.keys(page.resolvedData).length,
          parentCategory: page.metadata?.parentId,
          itemCount: 0,
          keywordId: page.keywordId,
          keywordText: page.keywordId
            ? keywordMap[page.keywordId]?.text
            : undefined,
          keywordVolume: page.keywordId
            ? keywordMap[page.keywordId]?.volume
            : undefined,
          kpis: generateKpis("post"),
        }));

      setPosts(homePosts);
    } catch (error) {
      console.error("Error loading home content:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateKpis = (pageType: string) => {
    const baseViews = Math.floor(Math.random() * 5000) + 500;
    const baseCtr = Math.random() * 10 + 1;

    return {
      views: baseViews,
      clicks: Math.floor(baseViews * (baseCtr / 100)),
      ctr: Math.round(baseCtr * 10) / 10,
      engagement: pageType === "post" ? Math.random() * 20 + 5 : undefined,
      conversion: undefined,
      ranking: Math.floor(Math.random() * 50) + 1,
      trend: (Math.random() > 0.5
        ? "up"
        : Math.random() > 0.5
        ? "down"
        : "stable") as "up" | "down" | "stable",
    };
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-500">Cargando contenido...</p>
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
            <div className="flex items-center space-x-4">
              <Link
                to="/content"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver a Contenido
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  {homePost?.metadata?.name || "Home de Contenido"}
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  {homePost?.metadata?.description ||
                    "Gestiona las categorías y posts de este home"}
                </p>
              </div>
            </div>

            {/* Botones de cambio de vista */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode("cards")}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  viewMode === "cards"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <LayoutGrid className="h-4 w-4 mr-2" />
                Cartas
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  viewMode === "table"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Table className="h-4 w-4 mr-2" />
                Tabla
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Panel de Analíticas Contextuales */}
        <ContentAnalyticsPanel
          context="category"
          title={`Analíticas de ${homePost?.metadata?.name || "Categoría"}`}
          description="Rendimiento SEO específico de esta categoría de contenido"
          contentId={homeId}
          contentType="home_post"
        />

        {/* Categorías de Posts - Diseño Circular */}
        {postCategories.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Categorías de Posts
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Haz click en una categoría para ver sus posts
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {postCategories.map((category) => (
                <ContentCard key={category.id} page={category} />
              ))}
            </div>
          </div>
        )}

        {/* Posts */}
        {posts.length > 0 && (
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Posts ({posts.length})
            </h2>

            {viewMode === "cards" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <ContentCard key={post.id} page={post} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Post
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Keyword
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Views
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          CTR
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Engagement
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Ranking
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Trend
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Última Modificación
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {posts.map((post) => (
                        <tr key={post.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8">
                                {post.icon}
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {post.name}
                                </div>
                                <div className="text-sm text-gray-500 line-clamp-1">
                                  {post.description}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {post.keywordText ? (
                              <div className="inline-flex items-center px-2 py-1 bg-purple-100 rounded-full">
                                <Tag className="h-3 w-3 text-purple-600 mr-1" />
                                <span className="text-xs font-medium text-purple-800">
                                  {post.keywordText}
                                </span>
                                {post.keywordVolume && (
                                  <span className="ml-1 text-xs text-purple-600">
                                    ({formatNumber(post.keywordVolume)})
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">
                                Sin keyword
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatNumber(post.kpis.views)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {post.kpis.ctr}%
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {post.kpis.engagement
                              ? `${post.kpis.engagement.toFixed(1)}%`
                              : "N/A"}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            #{post.kpis.ranking}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {post.kpis.trend === "up" ? (
                                <TrendingUp className="h-4 w-4 text-green-500" />
                              ) : post.kpis.trend === "down" ? (
                                <TrendingDown className="h-4 w-4 text-red-500" />
                              ) : (
                                <Activity className="h-4 w-4 text-gray-500" />
                              )}
                              <span className="ml-2 text-sm text-gray-900">
                                {post.kpis.trend === "up"
                                  ? "Subiendo"
                                  : post.kpis.trend === "down"
                                  ? "Bajando"
                                  : "Estable"}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {post.lastModified}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end space-x-2">
                              <Link
                                to={post.route}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                <Edit className="h-4 w-4" />
                              </Link>
                              <Link
                                to={`/simulation/${post.id}`}
                                className="text-gray-600 hover:text-gray-900"
                              >
                                <Eye className="h-4 w-4" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {postCategories.length === 0 && posts.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay contenido
            </h3>
            <p className="text-gray-500">
              Este home aún no tiene categorías o posts asociados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Componente de tarjeta de contenido reorganizado
function ContentCard({ page }: { page: ContentPage }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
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

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-200 cursor-pointer group">
      <div className="p-6">
        {/* Header compacto */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white">
              {page.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {page.name}
              </h3>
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
              className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreVertical className="h-4 w-4" />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <div className="py-1">
                  <Link
                    to={page.route}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowDropdown(false)}
                  >
                    <Edit className="h-4 w-4 mr-3" />
                    Editar Contenido
                  </Link>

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

        {/* Tags y keyword */}
        <div className="flex items-center space-x-2 mb-4 flex-wrap gap-1">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {page.type === "post" ? "Post" : "Categoría"}
          </span>
          {page.keywordText && (
            <div className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
              <Tag className="h-3 w-3 mr-1" />
              <span className="text-xs font-medium">{page.keywordText}</span>
              {page.keywordVolume && (
                <span className="ml-1 text-xs text-gray-500">
                  {formatNumber(page.keywordVolume)}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Métricas principales */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">
              {formatNumber(page.kpis.views)}
            </div>
            <div className="text-xs text-gray-500">Views</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">
              {page.kpis.ctr}%
            </div>
            <div className="text-xs text-gray-500">CTR</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-purple-600">
              #{page.kpis.ranking}
            </div>
            <div className="text-xs text-gray-500">Ranking</div>
          </div>
        </div>

        {/* Fecha de modificación */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="text-xs text-gray-400 text-center">
            Modificado: {page.lastModified}
          </div>
        </div>
      </div>
    </div>
  );
}
