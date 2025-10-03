import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Tag,
  Edit,
  Eye,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Activity,
  Search,
  Filter,
} from "lucide-react";
import { ContentService } from "../services/content";
import type { ResolvedContent } from "../types/content";

interface ContentPage {
  id: string;
  name: string;
  type: "post";
  description: string;
  icon: React.ReactNode;
  route: string;
  lastModified?: string;
  componentCount?: number;
  parentCategory?: string;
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

export default function CategoryContentView() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [category, setCategory] = useState<any>(null);
  const [posts, setPosts] = useState<ContentPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (categoryId) {
      loadCategoryContent();
    }
  }, [categoryId]);

  const loadCategoryContent = async () => {
    try {
      setLoading(true);

      // Mock data de keywords
      const keywordMap: { [key: string]: { text: string; volume: number } } = {
        "keyword-pasta-001": { text: "pasta italiana", volume: 15000 },
        "keyword-smoothie-001": { text: "smoothie verde", volume: 12000 },
        "keyword-pancakes-001": { text: "pancakes americanos", volume: 16000 },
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
      };

      // Obtener todas las páginas
      const allPages = await ContentService.getPagesWithContent();

      // Encontrar la categoría
      const categoryPage = allPages.find((page) => page.pageId === categoryId);
      setCategory(categoryPage);

      // Filtrar posts relacionados con esta categoría
      const categoryPosts = allPages
        .filter(
          (page) =>
            page.pageType === "post" && page.metadata?.parentId === categoryId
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
          keywordId: page.keywordId,
          keywordText: page.keywordId
            ? keywordMap[page.keywordId]?.text
            : undefined,
          keywordVolume: page.keywordId
            ? keywordMap[page.keywordId]?.volume
            : undefined,
          kpis: generateKpis("post"),
        }));

      setPosts(categoryPosts);
    } catch (error) {
      console.error("Error loading category content:", error);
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
      trend:
        Math.random() > 0.5 ? "up" : Math.random() > 0.5 ? "down" : "stable",
    };
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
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

  const filteredPosts = posts.filter(
    (post) =>
      post.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.keywordText?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
                  {category?.metadata?.name || "Categoría de Posts"}
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  {category?.metadata?.description ||
                    "Gestiona los posts de esta categoría"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Búsqueda y Filtros */}
        <div className="bg-white rounded-lg border border-gray-200 mb-6">
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              {/* Búsqueda */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar posts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="text-sm text-gray-500">
                {filteredPosts.length} post(s) encontrado(s)
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de Posts */}
        {filteredPosts.length > 0 ? (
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
                  {filteredPosts.map((post) => (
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
                          {getTrendIcon(post.kpis.trend || "stable")}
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
        ) : (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay posts
            </h3>
            <p className="text-gray-500">
              Esta categoría aún no tiene posts asociados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
