import type { TemplateComponent } from "../types";

interface ComponentPreviewProps {
  component: TemplateComponent;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function ComponentPreview({
  component,
  isSelected = false,
  onClick,
}: ComponentPreviewProps) {
  // Función para renderizar variables de template
  const renderTemplateVariable = (value: any, fallback: string) => {
    if (
      typeof value === "string" &&
      value.startsWith("{{") &&
      value.endsWith("}}")
    ) {
      // Extraer el nombre de la variable sin las llaves
      const variableName = value.slice(2, -2);

      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
          <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
          {variableName}
        </span>
      );
    }
    return value || fallback;
  };

  const renderComponent = () => {
    switch (component.type) {
      case "text":
        const Tag = component.props.tag || "h1";
        const textSizes = {
          h1: "text-2xl font-bold",
          h2: "text-xl font-semibold",
          h3: "text-lg font-semibold",
          h4: "text-base font-semibold",
          h5: "text-sm font-semibold",
          h6: "text-xs font-semibold",
          p: "text-base",
        };

        return (
          <div className="p-4 bg-white rounded">
            <Tag
              className={`text-gray-900 ${
                textSizes[Tag as keyof typeof textSizes] || textSizes.h1
              }`}
            >
              {renderTemplateVariable(
                component.props.content,
                `Texto de ejemplo (${Tag})`
              )}
            </Tag>
          </div>
        );

      case "image":
        return (
          <div className="p-4 bg-white rounded">
            <div className="relative">
              <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                {component.props.src ? (
                  <img
                    src={component.props.src}
                    alt={component.props.alt || ""}
                    className="max-w-full max-h-full object-cover rounded"
                  />
                ) : (
                  <div className="text-center text-gray-500">
                    <div className="text-2xl mb-2">🖼️</div>
                    <div className="text-sm">
                      {renderTemplateVariable(component.props.src, "Imagen")}
                    </div>
                    {component.props.alt && (
                      <div className="text-xs mt-1">
                        Alt: {renderTemplateVariable(component.props.alt, "")}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case "hero":
        return (
          <div className="p-4 bg-white rounded">
            <div className="text-center py-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {renderTemplateVariable(component.props.title, "Título Hero")}
              </h1>
              <h2 className="text-lg text-gray-600 mb-4">
                {renderTemplateVariable(
                  component.props.subtitle,
                  "Subtítulo Hero"
                )}
              </h2>
              <p className="text-gray-500 mb-6">
                {renderTemplateVariable(
                  component.props.description,
                  "Descripción del hero section"
                )}
              </p>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                {renderTemplateVariable(
                  component.props.cta_text,
                  "Call to Action"
                )}
              </button>
            </div>
          </div>
        );

      case "content":
        return (
          <div className="p-4 bg-white rounded">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {renderTemplateVariable(
                  component.props.title,
                  "Título de Contenido"
                )}
              </h2>
              <p className="text-gray-600">
                {renderTemplateVariable(
                  component.props.description,
                  "Descripción del contenido"
                )}
              </p>
              <div className="text-gray-500 text-sm">
                {renderTemplateVariable(
                  component.props.body,
                  "Cuerpo del contenido..."
                )}
              </div>
            </div>
          </div>
        );

      case "product_grid":
        return (
          <div className="p-4 bg-white rounded">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {renderTemplateVariable(component.props.title, "Productos")}
              </h2>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border rounded-lg p-3 bg-gray-50">
                    <div className="w-full h-20 bg-gray-200 rounded mb-2"></div>
                    <div className="text-sm font-medium">Producto {i}</div>
                    <div className="text-xs text-gray-500">$99.99</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "image_slider":
        return (
          <div className="p-4 bg-white rounded">
            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-900">
                {renderTemplateVariable(
                  component.props.title,
                  "Slider de Imágenes"
                )}
              </div>
              <div className="relative">
                <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="text-2xl mb-1">🖼️</div>
                    <div className="text-xs">Slider</div>
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 right-2 flex justify-center space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="w-2 h-2 bg-white bg-opacity-50 rounded-full"></div>
                  <div className="w-2 h-2 bg-white bg-opacity-50 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        );

      case "banner_section":
        return (
          <div className="p-4 bg-white rounded">
            <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-4 text-center">
              <h3 className="font-semibold text-gray-900 mb-2">
                {renderTemplateVariable(
                  component.props.title,
                  "Banner Promocional"
                )}
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                {renderTemplateVariable(
                  component.props.description,
                  "Descripción del banner"
                )}
              </p>
              <button className="bg-orange-600 text-white px-4 py-2 rounded text-sm hover:bg-orange-700 transition-colors">
                {renderTemplateVariable(component.props.cta_text, "Ver más")}
              </button>
            </div>
          </div>
        );

      case "cta_button":
        return (
          <div className="p-4 bg-white rounded">
            <div className="text-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                {renderTemplateVariable(component.props.text, "Botón CTA")}
              </button>
            </div>
          </div>
        );

      case "smart_recommender":
        return (
          <div className="p-4 bg-white rounded">
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">
                {renderTemplateVariable(
                  component.props.title,
                  "Recomendaciones Inteligentes"
                )}
              </h3>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3">
                <div className="text-sm text-gray-600 mb-2">
                  Tipo:{" "}
                  {renderTemplateVariable(
                    component.props.type,
                    "productos_relacionados"
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  Max items:{" "}
                  {renderTemplateVariable(component.props.max_items, "5")}
                </div>
              </div>
            </div>
          </div>
        );

      case "articles_list":
        return (
          <div className="p-4 bg-white rounded">
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">
                {renderTemplateVariable(
                  component.props.title,
                  "Lista de Artículos"
                )}
              </h3>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="border-l-4 border-blue-200 pl-3 py-2 bg-gray-50 rounded-r"
                  >
                    <div className="text-sm font-medium">Artículo {i}</div>
                    <div className="text-xs text-gray-500">
                      Resumen del artículo...
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "categories_section":
        return (
          <div className="p-4 bg-white rounded">
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">
                {renderTemplateVariable(component.props.title, "Categorías")}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="bg-gray-100 rounded p-2 text-center text-sm"
                  >
                    Categoría {i}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="p-4 bg-white rounded">
            <div className="text-center text-gray-500">
              <div className="text-lg mb-2">❓</div>
              <div className="text-sm font-medium">{component.name}</div>
              <div className="text-xs">Tipo: {component.type}</div>
              <div className="text-xs mt-1">
                {Object.keys(component.props).length} propiedades
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      onClick={onClick}
      className={`transition-all ${
        isSelected ? "ring-2 ring-blue-500 ring-opacity-50" : ""
      }`}
    >
      {renderComponent()}
    </div>
  );
}
