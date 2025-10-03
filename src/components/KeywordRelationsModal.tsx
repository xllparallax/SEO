import { useState, useEffect } from "react";
import {
  X,
  Search,
  Tag,
  FileText,
  ShoppingBag,
  Building,
  Link,
  Unlink,
  Plus,
  Filter,
} from "lucide-react";

interface Keyword {
  id: string;
  keywordText: string;
  searchVolume: number;
  competition: string;
  difficultyScore: number;
  ctr: number;
  cpc: number;
  searchIntent: string;
}

interface ContentItem {
  id: string;
  name: string;
  type:
    | "home_post"
    | "post_category"
    | "business_category"
    | "product"
    | "post";
  description: string;
  isRelated: boolean;
}

interface KeywordRelationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  keyword: Keyword | null;
}

export default function KeywordRelationsModal({
  isOpen,
  onClose,
  keyword,
}: KeywordRelationsModalProps) {
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [showRelatedOnly, setShowRelatedOnly] = useState(false);

  useEffect(() => {
    if (isOpen && keyword) {
      loadContentItems();
    }
  }, [isOpen, keyword]);

  const loadContentItems = async () => {
    if (!keyword) return;

    setLoading(true);
    try {
      // Mock data - en la implementación real esto vendría del backend
      const mockContentItems: ContentItem[] = [
        {
          id: "recetas-home",
          name: "Home de Recetas",
          type: "home_post",
          description: "Página principal del blog de recetas",
          isRelated: true,
        },
        {
          id: "recetas-saludables",
          name: "Recetas Saludables",
          type: "post_category",
          description: "Categoría de recetas saludables",
          isRelated: true,
        },
        {
          id: "post-pasta-carbonara",
          name: "Pasta Carbonara",
          type: "post",
          description: "Receta de pasta carbonara tradicional",
          isRelated: false,
        },
        {
          id: "categoria-electrodomesticos",
          name: "Electrodomésticos",
          type: "business_category",
          description: "Categoría de electrodomésticos",
          isRelated: false,
        },
        {
          id: "producto-licuadora-vitamix",
          name: "Licuadora Vitamix",
          type: "product",
          description: "Licuadora profesional Vitamix",
          isRelated: false,
        },
        {
          id: "post-smoothie-verde",
          name: "Smoothie Verde",
          type: "post",
          description: "Receta de smoothie verde saludable",
          isRelated: true,
        },
      ];

      setContentItems(mockContentItems);
    } catch (error) {
      console.error("Error loading content items:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredContentItems = contentItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || item.type === filterType;
    const matchesRelated = !showRelatedOnly || item.isRelated;

    return matchesSearch && matchesType && matchesRelated;
  });

  const handleToggleRelation = (contentId: string) => {
    setContentItems((prev) =>
      prev.map((item) =>
        item.id === contentId ? { ...item, isRelated: !item.isRelated } : item
      )
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "home_post":
        return <Building className="h-4 w-4 text-blue-600" />;
      case "post_category":
        return <Tag className="h-4 w-4 text-purple-600" />;
      case "business_category":
        return <Building className="h-4 w-4 text-green-600" />;
      case "product":
        return <ShoppingBag className="h-4 w-4 text-red-600" />;
      case "post":
        return <FileText className="h-4 w-4 text-orange-600" />;
      default:
        return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "home_post":
        return "bg-blue-100 text-blue-700";
      case "post_category":
        return "bg-purple-100 text-purple-700";
      case "business_category":
        return "bg-green-100 text-green-700";
      case "product":
        return "bg-red-100 text-red-700";
      case "post":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "home_post":
        return "Home";
      case "post_category":
        return "Categoría";
      case "business_category":
        return "Cat. Negocio";
      case "product":
        return "Producto";
      case "post":
        return "Post";
      default:
        return "Contenido";
    }
  };

  const relatedCount = contentItems.filter((item) => item.isRelated).length;

  if (!isOpen || !keyword) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Tag className="h-5 w-5 mr-2 text-blue-600" />
                Relaciones de Keywords
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Keyword:{" "}
                <span className="font-medium">{keyword.keywordText}</span>
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="px-6 py-4 bg-white border-b border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold text-gray-900">
                {relatedCount}
              </p>
              <p className="text-sm text-gray-600">Relacionados</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-gray-900">
                {keyword.searchVolume.toLocaleString()}
              </p>
              <p className="text-sm text-gray-600">Volumen de Búsqueda</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-gray-900">
                {keyword.competition}
              </p>
              <p className="text-sm text-gray-600">Competencia</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-gray-900">
                {keyword.difficultyScore}
              </p>
              <p className="text-sm text-gray-600">Dificultad</p>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar contenido..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Todos los tipos</option>
              <option value="home_post">Homes</option>
              <option value="post_category">Categorías de Posts</option>
              <option value="business_category">Categorías de Negocio</option>
              <option value="product">Productos</option>
              <option value="post">Posts</option>
            </select>

            <button
              onClick={() => setShowRelatedOnly(!showRelatedOnly)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                showRelatedOnly
                  ? "bg-blue-100 text-blue-700 border border-blue-200"
                  : "bg-gray-100 text-gray-700 border border-gray-200"
              }`}
            >
              <Filter className="h-4 w-4" />
              Solo Relacionados
            </button>
          </div>
        </div>

        {/* Lista de Contenido */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="p-6">
              <div className="space-y-3">
                {filteredContentItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          {getTypeIcon(item.type)}
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(
                              item.type
                            )}`}
                          >
                            {getTypeLabel(item.type)}
                          </span>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">
                            {item.name}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleToggleRelation(item.id)}
                          className={`flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                            item.isRelated
                              ? "bg-red-100 text-red-700 hover:bg-red-200"
                              : "bg-green-100 text-green-700 hover:bg-green-200"
                          }`}
                        >
                          {item.isRelated ? (
                            <>
                              <Unlink className="h-3 w-3" />
                              Desvincular
                            </>
                          ) : (
                            <>
                              <Link className="h-3 w-3" />
                              Vincular
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredContentItems.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No se encontró contenido
                  </h3>
                  <p className="text-gray-600">
                    Ajusta los filtros para ver más resultados
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {relatedCount} contenido(s) relacionado(s) con esta keyword
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  // Aquí se guardarían los cambios en el backend
                  console.log(
                    "Guardando relaciones:",
                    contentItems.filter((item) => item.isRelated)
                  );
                  onClose();
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
