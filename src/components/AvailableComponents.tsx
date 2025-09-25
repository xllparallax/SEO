import { useState } from "react";
import { availableComponents } from "../hooks/useTemplateComponents";
import { ChevronDown, ChevronRight } from "lucide-react";
import DraggableComponent from "./DraggableComponent";

interface AvailableComponentsProps {
  onAddComponent: (sectionId: string, componentType: string) => void;
  selectedSection?: string;
}

const componentCategories = {
  Básicos: [
    { type: "text", color: "bg-blue-100 text-blue-800" },
    { type: "image", color: "bg-green-100 text-green-800" },
    { type: "cta", color: "bg-purple-100 text-purple-800" },
  ],
  "E-commerce": [
    { type: "product", color: "bg-orange-100 text-orange-800" },
    { type: "list_products", color: "bg-red-100 text-red-800" },
    { type: "categories", color: "bg-yellow-100 text-yellow-800" },
  ],
  Contenido: [
    { type: "list_articles", color: "bg-indigo-100 text-indigo-800" },
    { type: "posts_social_media", color: "bg-pink-100 text-pink-800" },
  ],
  Multimedia: [
    { type: "image_slider", color: "bg-cyan-100 text-cyan-800" },
    { type: "banner", color: "bg-amber-100 text-amber-800" },
  ],
  "Inteligencia Artificial": [
    {
      type: "smart_recommender_products",
      color: "bg-violet-100 text-violet-800",
    },
    {
      type: "category_smart_display",
      color: "bg-emerald-100 text-emerald-800",
    },
  ],
};

export default function AvailableComponents({
  onAddComponent,
  selectedSection,
}: AvailableComponentsProps) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    "Básicos",
  ]);

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleComponentClick = (componentType: string) => {
    if (selectedSection) {
      onAddComponent(selectedSection, componentType);
    } else {
      alert("Selecciona una sección primero");
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-900 mb-4">
        Componentes Disponibles
      </h3>

      {selectedSection && (
        <div className="mb-4 p-2 bg-blue-50 rounded text-sm text-blue-700">
          ✓ Sección seleccionada: <strong>{selectedSection}</strong>
        </div>
      )}

      <div className="space-y-3">
        {Object.entries(componentCategories).map(([category, components]) => {
          const isExpanded = expandedCategories.includes(category);

          return (
            <div key={category} className="border border-gray-100 rounded-lg">
              <button
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
              >
                <span className="font-medium text-gray-700">{category}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">
                    {components.length}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="px-3 pb-3 space-y-2">
                  {components.map(({ type, color }) => {
                    const component = availableComponents.find(
                      (c) => c.type === type
                    );
                    if (!component) return null;

                    return (
                      <DraggableComponent key={type} componentType={type}>
                        <div
                          onClick={() => handleComponentClick(type)}
                          className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
                          title={`${component.description} - Arrastra para agregar`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-2">
                              <span className="text-xl">{component.icon}</span>
                              <div className="flex-1">
                                <div className="font-medium text-sm group-hover:text-blue-600">
                                  {component.name}
                                </div>
                                <div className="text-xs text-gray-500 line-clamp-2">
                                  {component.description}
                                </div>
                              </div>
                            </div>
                            <div
                              className={`px-2 py-1 rounded text-xs font-medium ${color}`}
                            >
                              {type}
                            </div>
                          </div>
                        </div>
                      </DraggableComponent>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
