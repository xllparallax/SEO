import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Eye,
  Loader2,
  AlertCircle,
  Edit3,
} from "lucide-react";
import { useContentEditor } from "../hooks/useContentEditor";
import SmartComponentEditorFactory from "../components/smart-editors/SmartComponentEditorFactory";

export default function ContentEditor() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  let pageId = searchParams.get("pageId");

  // Si no hay pageId en query params, extraer de la URL
  if (!pageId) {
    const pathParts = location.pathname.split("/");
    pageId = pathParts[pathParts.length - 1];
  }

  const pageType = searchParams.get("pageType") as
    | "product"
    | "category"
    | "post"
    | "business_category";
  const templateId = searchParams.get("templateId");

  const [editingComponent, setEditingComponent] = useState<{
    id: string;
    component: any;
  } | null>(null);
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);

  const {
    content,
    isLoading,
    error,
    isSaving,
    isDirty,
    updateResolvedData,
    handleSave,
  } = useContentEditor(pageId || "", pageType || "product", templateId || "");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Cargando contenido...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Error al cargar el contenido
          </h2>
          <p className="text-gray-600 mb-4">{String(error)}</p>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Contenido no encontrado
          </h2>
          <p className="text-gray-600 mb-4">
            No se pudo cargar el contenido solicitado.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Minimalista */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm">Volver</span>
              </button>
              <div className="h-4 w-px bg-gray-300"></div>
              <h1 className="text-lg font-medium text-gray-900">
                {content.metadata?.title || "Editar Contenido"}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                disabled={!isDirty || isSaving}
                className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  isDirty
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                {isSaving ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Save className="h-3 w-3" />
                )}
                {isSaving ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido Principal - Vista Previa con Hover */}
      <div className="py-6">
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Eye className="h-4 w-4" />
              Pasa el mouse sobre los elementos para editarlos
            </div>
          </div>

          <div className="p-4">
            <div className="space-y-8">
              {Object.entries(content.resolvedData)
                .filter(
                  ([, value]) =>
                    typeof value === "object" && value !== null && value.type
                )
                .map(([key, component]) => (
                  <EditableComponent
                    key={key}
                    component={component}
                    isHovered={hoveredElement === key}
                    onHover={(hovered) =>
                      setHoveredElement(hovered ? key : null)
                    }
                    onEdit={() => setEditingComponent({ id: key, component })}
                  />
                ))}

              {Object.entries(content.resolvedData).filter(
                ([, value]) =>
                  typeof value === "object" && value !== null && value.type
              ).length === 0 && (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">📄</div>
                  <h3 className="text-base font-medium text-gray-900 mb-1">
                    Contenido vacío
                  </h3>
                  <p className="text-sm text-gray-500">
                    No hay componentes configurados en este contenido.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Edición */}
      {editingComponent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">
                Editar Componente
              </h3>
              <button
                onClick={() => setEditingComponent(null)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[calc(90vh-80px)]">
              <SmartComponentEditorFactory
                component={editingComponent.component}
                onUpdate={(updatedComponent) => {
                  updateResolvedData(editingComponent.id, updatedComponent);
                  setEditingComponent(null);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Componente editable con hover
function EditableComponent({
  component,
  isHovered,
  onHover,
  onEdit,
}: {
  component: any;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
  onEdit: () => void;
}) {
  return (
    <div
      className="relative group"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      {/* Contenido del componente */}
      <ComponentPreview component={component} />

      {/* Overlay de edición */}
      {isHovered && (
        <div className="absolute inset-0 bg-blue-500 bg-opacity-5 border border-blue-500 border-dashed rounded-lg">
          <div className="absolute top-2 right-2">
            <button
              onClick={onEdit}
              className="flex items-center gap-1 px-2 py-1 bg-blue-500 text-white text-xs rounded shadow-sm hover:bg-blue-600 transition-colors"
            >
              <Edit3 className="h-3 w-3" />
              Editar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Componente para mostrar la vista previa de cada componente
function ComponentPreview({ component }: { component: any }) {
  switch (component.type) {
    case "banner":
      return (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="flex items-center gap-3">
            <div className="text-xl">📢</div>
            <div className="flex-1">
              <h3 className="text-base font-medium text-gray-900 mb-1">
                {component.props?.title || "Título del Banner"}
              </h3>
              <p className="text-sm text-gray-600">
                {component.props?.description || "Descripción del banner"}
              </p>
            </div>
            {component.props?.ctaText && (
              <button className="bg-yellow-500 text-white px-3 py-1.5 text-sm rounded-md hover:bg-yellow-600 transition-colors">
                {component.props.ctaText}
              </button>
            )}
          </div>
        </div>
      );

    case "text_content":
      return (
        <div className="bg-white border border-gray-200 rounded-md p-4">
          {component.props?.title && (
            <h2 className="text-base font-medium text-gray-900 mb-3">
              {component.props.title}
            </h2>
          )}
          <div className="prose max-w-none">
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {component.props?.content || "Contenido de texto..."}
            </p>
          </div>
        </div>
      );

    case "product_grid":
      return (
        <div className="bg-white border border-gray-200 rounded-md p-4">
          <h2 className="text-base font-medium text-gray-900 mb-3">
            {component.props?.title || "Productos"}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Array.from({
              length: Math.min(
                component.props?.selectedProducts?.length || 4,
                4
              ),
            }).map((_, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-md p-3"
              >
                <div className="w-full h-16 bg-gray-100 rounded mb-2"></div>
                <h3 className="text-sm font-medium text-gray-900 mb-1">
                  Producto {index + 1}
                </h3>
                <p className="text-xs text-gray-500">$99.99</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "image_gallery":
      return (
        <div className="bg-white border border-gray-200 rounded-md p-4">
          <h2 className="text-base font-medium text-gray-900 mb-3">
            {component.props?.title || "Galería de Imágenes"}
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {Array.from({
              length: Math.min(component.props?.images?.length || 3, 6),
            }).map((_, index) => (
              <div
                key={index}
                className="aspect-square bg-gray-100 rounded-md"
              ></div>
            ))}
          </div>
        </div>
      );

    case "category_grid":
      return (
        <div className="bg-white border border-gray-200 rounded-md p-4">
          <h2 className="text-base font-medium text-gray-900 mb-3">
            {component.props?.title || "Categorías"}
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {Array.from({
              length: Math.min(
                component.props?.selectedCategories?.length || 3,
                6
              ),
            }).map((_, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-md p-3 text-center"
              >
                <div className="w-8 h-8 bg-gray-100 rounded-full mx-auto mb-2"></div>
                <h3 className="text-sm font-medium text-gray-900">
                  Categoría {index + 1}
                </h3>
              </div>
            ))}
          </div>
        </div>
      );

    case "blog_posts":
      return (
        <div className="bg-white border border-gray-200 rounded-md p-4">
          <h2 className="text-base font-medium text-gray-900 mb-3">
            {component.props?.title || "Blog Posts"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Array.from({
              length: Math.min(component.props?.selectedPosts?.length || 4, 6),
            }).map((_, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-md p-3"
              >
                <div className="w-full h-20 bg-gray-100 rounded mb-2"></div>
                <h3 className="text-sm font-medium text-gray-900 mb-1">
                  Post {index + 1}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit...
                </p>
                <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                  <span>Admin</span>
                  <span>15 Ene</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "social_media_posts":
      return (
        <div className="bg-white border border-gray-200 rounded-md p-4">
          <h2 className="text-base font-medium text-gray-900 mb-3">
            {component.props?.title || "Posts de Redes Sociales"}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Array.from({
              length: Math.min(component.props?.selectedPosts?.length || 4, 8),
            }).map((_, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-md p-2"
              >
                <div className="w-full h-16 bg-gray-100 rounded mb-2"></div>
                <p className="text-xs text-gray-600 line-clamp-2">
                  ¡Mira este increíble outfit! 🎄✨ #navidad #moda
                </p>
                <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                  <span>❤️ 1.2k</span>
                  <span>💬 89</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div className="bg-gray-50 border border-gray-200 rounded-md p-3">
          <p className="text-sm text-gray-500">
            Componente no soportado: {component.type}
          </p>
        </div>
      );
  }
}
