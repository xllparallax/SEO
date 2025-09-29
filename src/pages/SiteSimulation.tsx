import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Home, Eye, Edit } from "lucide-react";
import { ContentService } from "../services/content";
import type { ResolvedContent } from "../types/content";

export default function SiteSimulation() {
  const { pageId } = useParams<{ pageId: string }>();
  const navigate = useNavigate();
  const [content, setContent] = useState<ResolvedContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(pageId || "recetas-home");

  // Páginas disponibles para navegación
  const availablePages = [
    { id: "recetas-home", name: "Inicio", path: "/recetas" },
    {
      id: "recetas-saludables",
      name: "Saludables",
      path: "/recetas/saludables",
    },
    { id: "recetas-desayunos", name: "Desayunos", path: "/recetas/desayunos" },
    {
      id: "recetas-platos-fuertes",
      name: "Platos Fuertes",
      path: "/recetas/platos-fuertes",
    },
    { id: "recetas-bebidas", name: "Bebidas", path: "/recetas/bebidas" },
  ];

  useEffect(() => {
    loadPageContent(currentPage);
  }, [currentPage]);

  const loadPageContent = async (pageId: string) => {
    try {
      setLoading(true);
      const pageContent = await ContentService.getPageContent(
        pageId,
        "category"
      );
      setContent(pageContent);
    } catch (error) {
      console.error("Error loading page content:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageNavigation = (pageId: string) => {
    setCurrentPage(pageId);
    navigate(`/simulation/${pageId}`);
  };

  const handleBackToEditor = () => {
    navigate("/content");
  };

  const handleEditPage = () => {
    navigate(`/content/${currentPage}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-3"></div>
          <p className="text-gray-600 text-sm">Cargando página...</p>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Página no encontrada
          </h2>
          <p className="text-gray-600 mb-4 text-sm">
            La página solicitada no existe
          </p>
          <button
            onClick={() => navigate("/content")}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
          >
            Volver al Editor
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header simplificado */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleBackToEditor}
                  className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Volver</span>
                </button>
                <div className="h-4 w-px bg-gray-300"></div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    Vista Previa
                  </h1>
                  <p className="text-gray-500 text-sm">
                    {content.metadata?.title}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleEditPage}
                  className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                >
                  <Edit className="h-4 w-4" />
                  <span>Editar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navegación del sitio simplificada */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-3">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Home className="h-5 w-5 text-blue-600" />
                <span className="text-lg font-semibold text-gray-900">
                  Mundo de Recetas
                </span>
              </div>

              <div className="flex items-center space-x-1">
                {availablePages.map((page) => (
                  <button
                    key={page.id}
                    onClick={() => handlePageNavigation(page.id)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      currentPage === page.id
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    {page.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido de la página */}
      <main className="min-h-screen">
        <TemplateRenderer content={content} />
      </main>
    </div>
  );
}

// Componente para renderizar la plantilla con el contenido
function TemplateRenderer({ content }: { content: ResolvedContent }) {
  const components = Object.values(content.resolvedData).sort(
    (a, b) => a.order - b.order
  );

  return (
    <div className="w-full">
      {components.map((component) => (
        <div key={component.id} className="mb-8">
          <ComponentRenderer component={component} />
        </div>
      ))}
    </div>
  );
}

// Componente para renderizar cada tipo de componente
function ComponentRenderer({ component }: { component: any }) {
  switch (component.type) {
    case "text_content":
      return (
        <div className="bg-white py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {component.props?.title && (
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {component.props.title}
              </h2>
            )}
            <div className="prose max-w-none">
              <p className="whitespace-pre-wrap text-gray-700">
                {component.props?.content || "Contenido de texto..."}
              </p>
            </div>
          </div>
        </div>
      );

    case "banner":
      return (
        <div className="bg-blue-600 text-white py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-semibold mb-3">
              {component.props?.title || "Banner"}
            </h2>
            <p className="text-lg mb-6 opacity-90">
              {component.props?.description || "Descripción del banner"}
            </p>
            <button className="bg-white text-blue-600 px-6 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors">
              {component.props?.ctaText || "Call to Action"}
            </button>
          </div>
        </div>
      );

    case "image_gallery":
      return (
        <div className="bg-gray-50 py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {component.props?.title && (
              <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
                {component.props.title}
              </h2>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {component.props?.images && component.props.images.length > 0 ? (
                component.props.images.map((image: any) => (
                  <div
                    key={image.id}
                    className="bg-white rounded-lg border border-gray-200 overflow-hidden"
                  >
                    <div className="w-full h-40 bg-gray-100 flex items-center justify-center">
                      <span className="text-gray-500 text-sm">
                        Imagen: {image.alt}
                      </span>
                    </div>
                    <div className="p-3">
                      <p className="text-xs text-gray-600">{image.alt}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-6 text-gray-500">
                  <p>No hay imágenes configuradas</p>
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case "category_grid":
      return (
        <div className="bg-white py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              {component.props?.title || "Categorías"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {component.props?.selectedCategories?.map(
                (category: string, index: number) => (
                  <div
                    key={category}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="text-xl mb-2">🍽️</div>
                    <h3 className="font-medium text-gray-900 capitalize">
                      {category.replace("-", " ")}
                    </h3>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      );

    case "blog_posts":
      return (
        <div className="bg-white py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              {component.props?.title || "Posts"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: component.props?.maxPosts || 4 }).map(
                (_, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="w-full h-28 bg-gray-200 rounded-lg mb-3 flex items-center justify-center">
                      <span className="text-gray-500 text-sm">
                        Receta {index + 1}
                      </span>
                    </div>
                    <h3 className="font-medium text-gray-900 mb-2 text-sm">
                      Receta {index + 1}
                    </h3>
                    <p className="text-xs text-gray-600">
                      Descripción de la receta {index + 1}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      );

    case "social_media_posts":
      return (
        <div className="bg-gray-50 py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              {component.props?.title || "Redes Sociales"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: component.props?.maxPosts || 4 }).map(
                (_, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg border border-gray-200 overflow-hidden"
                  >
                    <div className="w-full h-36 bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-500 text-sm">
                        Post {index + 1}
                      </span>
                    </div>
                    <div className="p-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-5 h-5 bg-blue-500 rounded-full"></div>
                        <span className="text-xs font-medium text-gray-900">
                          @usuario
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">
                        Descripción del post {index + 1}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mx-4">
          <h3 className="text-sm font-semibold text-yellow-800 mb-1">
            Componente no soportado
          </h3>
          <p className="text-yellow-700 text-xs">Tipo: {component.type}</p>
        </div>
      );
  }
}
