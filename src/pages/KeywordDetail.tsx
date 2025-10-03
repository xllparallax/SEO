import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Tag,
  TrendingUp,
  BarChart3,
  Target,
  Eye,
  Search,
  Calendar,
  Link as LinkIcon,
  Edit,
  Plus,
} from "lucide-react";

interface KeywordDetail {
  id: string;
  keyword: string;
  searchVolume: number;
  competition: string;
  difficultyScore: number;
  createdAt: string;
  updatedAt: string;
  contents: Array<{
    id: string;
    title: string;
    slug: string;
    status: string;
    rankPosition: number;
    lastCheckedRankAt: string;
  }>;
}

export default function KeywordDetail() {
  const { keywordId } = useParams<{ keywordId: string }>();
  const [keyword, setKeyword] = useState<KeywordDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (keywordId) {
      loadKeywordDetail();
    }
  }, [keywordId]);

  const loadKeywordDetail = async () => {
    try {
      setLoading(true);
      // Aquí harías la llamada a la API real
      // const response = await fetch(`/api/keywords/${keywordId}?includeContents=true`);
      // const data = await response.json();

      // Mock data para demostración
      const mockKeyword: KeywordDetail = {
        id: keywordId || "",
        keyword: keywordId?.replace(/-/g, " ") || "",
        searchVolume: Math.floor(Math.random() * 50000) + 1000,
        competition: ["Bajo", "Medio", "Alto"][Math.floor(Math.random() * 3)],
        difficultyScore: Math.floor(Math.random() * 100) + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        contents: [
          {
            id: "1",
            title:
              "Guía completa sobre " + (keywordId?.replace(/-/g, " ") || ""),
            slug: "guia-completa-" + keywordId,
            status: "Publicado",
            rankPosition: Math.floor(Math.random() * 20) + 1,
            lastCheckedRankAt: new Date().toISOString(),
          },
          {
            id: "2",
            title:
              "Mejores prácticas para " + (keywordId?.replace(/-/g, " ") || ""),
            slug: "mejores-practicas-" + keywordId,
            status: "Borrador",
            rankPosition: 0,
            lastCheckedRankAt: new Date().toISOString(),
          },
        ],
      };

      setKeyword(mockKeyword);
    } catch (error) {
      console.error("Error loading keyword detail:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCompetitionColor = (competition: string) => {
    switch (competition) {
      case "Bajo":
        return "text-green-600 bg-green-100";
      case "Medio":
        return "text-yellow-600 bg-yellow-100";
      case "Alto":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getDifficultyColor = (score: number) => {
    if (score <= 30) return "text-green-600 bg-green-100";
    if (score <= 70) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando detalles de la keyword...</p>
        </div>
      </div>
    );
  }

  if (!keyword) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Keyword no encontrada</p>
          <Link
            to="/keywords"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a Keywords
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/keywords"
                className="inline-flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver a Keywords
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <button className="inline-flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </button>
              <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Contenido
              </button>
            </div>
          </div>
        </div>

        {/* Keyword Info */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Tag className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 capitalize">
                  {keyword.keyword}
                </h1>
                <p className="text-gray-500">
                  Última actualización:{" "}
                  {new Date(keyword.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">
                    Volumen de Búsqueda
                  </p>
                  <p className="text-2xl font-bold text-blue-900">
                    {keyword.searchVolume.toLocaleString()}
                  </p>
                </div>
                <Search className="h-8 w-8 text-blue-500" />
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium">
                    Competencia
                  </p>
                  <p className="text-2xl font-bold text-green-900 capitalize">
                    {keyword.competition}
                  </p>
                </div>
                <Target className="h-8 w-8 text-green-500" />
              </div>
            </div>

            <div className="bg-orange-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-600 font-medium">
                    Dificultad
                  </p>
                  <p className="text-2xl font-bold text-orange-900">
                    {keyword.difficultyScore}/100
                  </p>
                </div>
                <BarChart3 className="h-8 w-8 text-orange-500" />
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-600 font-medium">
                    Contenidos
                  </p>
                  <p className="text-2xl font-bold text-purple-900">
                    {keyword.contents.length}
                  </p>
                </div>
                <LinkIcon className="h-8 w-8 text-purple-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Contents */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Contenidos Asociados ({keyword.contents.length})
              </h2>
              <button className="inline-flex items-center px-3 py-2 text-blue-600 hover:text-blue-700 transition-colors">
                <Plus className="h-4 w-4 mr-2" />
                Asociar Contenido
              </button>
            </div>
          </div>

          <div className="p-6">
            {keyword.contents.length === 0 ? (
              <div className="text-center py-8">
                <LinkIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">
                  No hay contenidos asociados a esta keyword
                </p>
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus className="h-4 w-4 mr-2" />
                  Crear Primer Contenido
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {keyword.contents.map((content) => (
                  <div
                    key={content.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900 mb-1">
                          {content.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="capitalize">{content.status}</span>
                          <span>•</span>
                          <span>/{content.slug}</span>
                          {content.rankPosition > 0 && (
                            <>
                              <span>•</span>
                              <span>Posición #{content.rankPosition}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link
                          to={`/content/${content.id}`}
                          className="inline-flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Ver
                        </Link>
                        <Link
                          to={`/content/${content.id}/edit`}
                          className="inline-flex items-center px-3 py-2 text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
