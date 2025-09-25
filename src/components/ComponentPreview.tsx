import type { TemplateComponent } from "../hooks/useTemplateComponents";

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
  const renderComponent = () => {
    switch (component.type) {
      case "text":
        const Tag = component.props.type || "h1";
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
                textSizes[component.props.type as keyof typeof textSizes] ||
                textSizes.h1
              }`}
            >
              {component.props.content ||
                `Texto de ejemplo (${component.props.type || "h1"})`}
            </Tag>
          </div>
        );

      case "image":
        return (
          <div className="p-4 bg-white rounded">
            <div className="relative">
              {component.props.src ? (
                <img
                  src={component.props.src}
                  alt={component.props.alt || "Imagen"}
                  className="w-full h-32 object-cover rounded border"
                />
              ) : (
                <div className="w-full h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center">
                  <span className="text-4xl mb-2">🖼️</span>
                  <span className="text-gray-500 text-sm">Imagen</span>
                  <span className="text-gray-400 text-xs">
                    {component.props.dimensions?.width}x
                    {component.props.dimensions?.height}
                  </span>
                </div>
              )}
              {component.props.link && (
                <div className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded text-xs">
                  🔗 Enlace
                </div>
              )}
            </div>
          </div>
        );

      case "cta":
        return (
          <div className="p-4 bg-white rounded text-center">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium">
              {component.props.content || "Call to Action"}
            </button>
            {component.props.link && (
              <p className="text-xs text-gray-500 mt-2">
                → {component.props.link}
              </p>
            )}
          </div>
        );

      case "product":
        return (
          <div className="p-4 bg-white rounded">
            <div className="border border-gray-200 rounded-lg p-3">
              <div className="w-full h-20 bg-gray-100 rounded mb-3 flex items-center justify-center">
                <span className="text-2xl">🛍️</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-gray-200 rounded"></div>
                <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                <div className="flex justify-between items-center">
                  <div className="h-2 bg-green-200 rounded w-1/3"></div>
                  <div className="h-2 bg-blue-200 rounded w-1/4"></div>
                </div>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                Filtros: {Object.keys(component.props.filter || {}).length}{" "}
                configurados
              </div>
            </div>
          </div>
        );

      case "image_slider":
        return (
          <div className="p-4 bg-white rounded">
            <div className="relative">
              <div className="w-full h-28 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 rounded flex items-center justify-center border">
                <div className="text-center">
                  <span className="text-2xl mb-1 block">🎠</span>
                  <span className="text-gray-600 text-sm font-medium">
                    Slider de Imágenes
                  </span>
                  <span className="text-gray-400 text-xs block">
                    Max: {component.props.max_items || 0} items
                  </span>
                </div>
              </div>
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                <div className="w-2 h-2 bg-white rounded-full shadow"></div>
                <div className="w-2 h-2 bg-white rounded-full shadow opacity-60"></div>
                <div className="w-2 h-2 bg-white rounded-full shadow opacity-60"></div>
              </div>
              <div className="absolute top-2 right-2 left-2 flex justify-between">
                <div className="w-6 h-6 bg-white rounded-full shadow flex items-center justify-center text-xs">
                  ‹
                </div>
                <div className="w-6 h-6 bg-white rounded-full shadow flex items-center justify-center text-xs">
                  ›
                </div>
              </div>
            </div>
          </div>
        );

      case "list_articles":
        return (
          <div className="p-4 bg-white rounded">
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">
                  📰 Lista de Artículos
                </span>
                <span className="text-xs text-gray-500">
                  Max: {component.props.max_items || 0}
                </span>
              </div>
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex space-x-3 p-2 border border-gray-100 rounded"
                >
                  <div className="w-12 h-12 bg-gray-200 rounded"></div>
                  <div className="flex-1 space-y-1">
                    <div className="h-2 bg-gray-200 rounded"></div>
                    <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                    <div className="h-1 bg-gray-100 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "categories":
        return (
          <div className="p-4 bg-white rounded">
            <div className="text-center mb-3">
              <span className="text-2xl">📂</span>
              <p className="text-sm font-medium text-gray-700">Categorías</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["Categoría 1", "Categoría 2", "Categoría 3", "Categoría 4"].map(
                (cat, index) => (
                  <div
                    key={index}
                    className="p-2 bg-gray-50 rounded text-center text-xs text-gray-600 border"
                  >
                    {cat}
                  </div>
                )
              )}
            </div>
          </div>
        );

      case "list_products":
        const maxItems = component.props.max_items || 3;
        const displayItems = Math.min(maxItems, 6); // Máximo 6 para la preview

        return (
          <div className="p-4 bg-white rounded">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">
                🛒 Lista de Productos
              </span>
              <span className="text-xs text-gray-500">
                Max: {maxItems} productos
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: displayItems }, (_, index) => (
                <div key={index} className="border border-gray-200 rounded p-2">
                  <div className="w-full h-16 bg-gray-100 rounded mb-1"></div>
                  <div className="space-y-1">
                    <div className="h-1 bg-gray-200 rounded"></div>
                    <div className="h-1 bg-gray-200 rounded w-2/3"></div>
                    <div className="h-1 bg-green-200 rounded w-1/3"></div>
                  </div>
                </div>
              ))}
              {maxItems > 6 && (
                <div className="col-span-2 text-center py-2 text-xs text-gray-400 border-2 border-dashed border-gray-200 rounded">
                  +{maxItems - 6} productos más...
                </div>
              )}
            </div>
          </div>
        );

      case "smart_recommender_products":
        return (
          <div className="p-4 bg-white rounded">
            <div className="text-center mb-3">
              <span className="text-2xl">🤖</span>
              <p className="text-sm font-medium text-gray-700">
                Recomendador Inteligente
              </p>
              <p className="text-xs text-gray-500">
                {component.props.title || "You might also like..."}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="border border-gray-200 rounded p-2 bg-gradient-to-br from-blue-50 to-purple-50"
                >
                  <div className="w-full h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded mb-1"></div>
                  <div className="space-y-1">
                    <div className="h-1 bg-blue-200 rounded"></div>
                    <div className="h-1 bg-purple-200 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "category_smart_display":
        return (
          <div className="p-4 bg-white rounded">
            <div className="text-center mb-3">
              <span className="text-2xl">🧠</span>
              <p className="text-sm font-medium text-gray-700">
                Display Inteligente
              </p>
              <p className="text-xs text-gray-500">Categorías dinámicas</p>
            </div>
            <div className="space-y-2">
              {["Best Sellers", "New Arrivals", "Top Categories"].map(
                (mode, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded border"
                  >
                    <span className="text-xs font-medium">{mode}</span>
                    <div className="w-4 h-4 bg-gradient-to-r from-green-200 to-blue-200 rounded"></div>
                  </div>
                )
              )}
            </div>
          </div>
        );

      case "banner":
        return (
          <div className="p-4 bg-white rounded">
            <div className="relative">
              <div className="w-full h-24 bg-gradient-to-r from-yellow-200 via-red-200 to-pink-200 rounded flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <span className="text-2xl mb-1 block">🎯</span>
                  <span className="text-gray-700 text-sm font-medium">
                    Banner Promocional
                  </span>
                  <span className="text-gray-500 text-xs block">
                    {component.props.dimensions?.width}x
                    {component.props.dimensions?.height}
                  </span>
                </div>
              </div>
              <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs">
                {component.props.max_items || 1} items
              </div>
            </div>
          </div>
        );

      case "posts_social_media":
        return (
          <div className="p-4 bg-white rounded">
            <div className="text-center mb-3">
              <span className="text-2xl">📱</span>
              <p className="text-sm font-medium text-gray-700">
                Posts Redes Sociales
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {component.props.source || "instagram"}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 rounded border flex items-center justify-center"
                >
                  <span className="text-lg">📸</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="p-4 bg-white rounded">
            <div className="w-full h-20 bg-gray-100 border-2 border-dashed border-gray-300 rounded flex items-center justify-center">
              <span className="text-gray-500 text-sm">
                Componente: {component.type}
              </span>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`border rounded-lg cursor-pointer transition-all ${
        isSelected
          ? "border-blue-500 bg-blue-50 shadow-md"
          : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
      }`}
      onClick={onClick}
    >
      {renderComponent()}
    </div>
  );
}
