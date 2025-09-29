import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import DraggableComponent from "./DraggableComponent";
import type { TemplateComponent } from "../types";

interface AvailableComponentsProps {
  onAddComponent: (sectionId: string, componentType: string) => void;
  selectedSection?: string;
  availableComponents: TemplateComponent[];
}

// Mapeo de categorías del backend a nombres en español
const categoryLabels: Record<string, string> = {
  layout: "Diseño",
  ecommerce: "E-commerce",
  media: "Multimedia",
  content: "Contenido",
  navigation: "Navegación",
  marketing: "Marketing",
  typography: "Tipografía",
  interactive: "Interactivo",
  ai: "Inteligencia Artificial",
  social: "Redes Sociales",
};

// Colores para cada categoría
const categoryColors: Record<string, string> = {
  layout: "bg-blue-100 text-blue-800",
  ecommerce: "bg-orange-100 text-orange-800",
  media: "bg-green-100 text-green-800",
  content: "bg-purple-100 text-purple-800",
  navigation: "bg-yellow-100 text-yellow-800",
  marketing: "bg-red-100 text-red-800",
  typography: "bg-indigo-100 text-indigo-800",
  interactive: "bg-pink-100 text-pink-800",
  ai: "bg-violet-100 text-violet-800",
  social: "bg-cyan-100 text-cyan-800",
};

export default function AvailableComponents({
  onAddComponent,
  selectedSection,
  availableComponents,
}: AvailableComponentsProps) {
  // Agrupar componentes por categoría y tipo
  const groupedComponents = availableComponents.reduce((acc, component) => {
    const category = component.category || "other";
    const componentType = component.componentType || "component";

    if (!acc[category]) {
      acc[category] = {
        sections: [],
        components: [],
      };
    }

    if (componentType === "section") {
      acc[category].sections.push(component);
    } else {
      acc[category].components.push(component);
    }

    return acc;
  }, {} as Record<string, { sections: TemplateComponent[]; components: TemplateComponent[] }>);

  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    "layout",
    "ecommerce",
  ]);

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleAddComponent = (componentType: string) => {
    if (selectedSection) {
      onAddComponent(selectedSection, componentType);
    }
  };

  if (!availableComponents || availableComponents.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-500 text-sm">
          No hay componentes disponibles
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {Object.entries(groupedComponents).map(
        ([category, { sections, components }]) => {
          const isExpanded = expandedCategories.includes(category);
          const categoryLabel = categoryLabels[category] || category;
          const categoryColor =
            categoryColors[category] || "bg-gray-100 text-gray-800";

          return (
            <div key={category} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${categoryColor}`}
                  >
                    {categoryLabel}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({sections.length + components.length})
                  </span>
                </div>
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-gray-200 p-3 space-y-3">
                  {/* Secciones */}
                  {sections.length > 0 && (
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                        Secciones
                      </h4>
                      <div className="space-y-1">
                        {sections.map((component) => (
                          <DraggableComponent
                            key={component.id}
                            componentType={component.type}
                            onAddComponent={handleAddComponent}
                          >
                            <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded border cursor-move hover:bg-gray-100 transition-colors">
                              <span className="text-lg">{component.icon}</span>
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-gray-900 truncate">
                                  {component.name}
                                </div>
                                <div className="text-xs text-gray-500 truncate">
                                  {component.description}
                                </div>
                              </div>
                            </div>
                          </DraggableComponent>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Componentes */}
                  {components.length > 0 && (
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                        Componentes
                      </h4>
                      <div className="space-y-1">
                        {components.map((component) => (
                          <DraggableComponent
                            key={component.id}
                            componentType={component.type}
                            onAddComponent={handleAddComponent}
                          >
                            <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded border cursor-move hover:bg-gray-100 transition-colors">
                              <span className="text-lg">{component.icon}</span>
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-gray-900 truncate">
                                  {component.name}
                                </div>
                                <div className="text-xs text-gray-500 truncate">
                                  {component.description}
                                </div>
                              </div>
                            </div>
                          </DraggableComponent>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        }
      )}

      {!selectedSection && (
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="text-sm text-amber-800">
            <strong>Selecciona una sección</strong> para agregar componentes
          </div>
        </div>
      )}
    </div>
  );
}
