import { useState } from "react";
import type { TemplateComponent } from "../types";
import { X, Save, RotateCcw } from "lucide-react";

interface ComponentPropertyEditorProps {
  component: TemplateComponent;
  onUpdate: (componentId: string, updates: Record<string, any>) => void;
  onClose: () => void;
}

export default function ComponentPropertyEditor({
  component,
  onUpdate,
  onClose,
}: ComponentPropertyEditorProps) {
  const [props, setProps] = useState(component.props);

  const handleSave = () => {
    onUpdate(component.id, props);
    onClose();
  };

  const handleReset = () => {
    setProps(component.props);
  };

  // Función para renderizar inputs según el tipo de propiedad
  // Función para renderizar inputs según el tipo de propiedad
  const renderPropertyInput = (key: string, value: any) => {
    const isTemplateVariable =
      typeof value === "string" &&
      value.startsWith("{{") &&
      value.endsWith("}}");

    if (isTemplateVariable) {
      // Extraer el nombre de la variable sin las llaves
      const variableName = value.slice(2, -2);

      return (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            {key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
          </label>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
              {variableName}
            </span>
            <span className="text-xs text-gray-500">Variable de template</span>
          </div>
          <div className="text-xs text-gray-500">
            Solo editable desde la vista de contenido
          </div>
        </div>
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Editar {component.name}
            </h3>
            <p className="text-sm text-gray-500">
              {component.componentType === "section" ? "Sección" : "Componente"}
              • {component.category}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-6">
            {/* Información del componente */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">
                Información del Componente
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-blue-700 font-medium">Tipo:</span>
                  <span className="ml-2 text-blue-600">{component.type}</span>
                </div>
                <div>
                  <span className="text-blue-700 font-medium">Categoría:</span>
                  <span className="ml-2 text-blue-600">
                    {component.category}
                  </span>
                </div>
                <div>
                  <span className="text-blue-700 font-medium">
                    Descripción:
                  </span>
                  <span className="ml-2 text-blue-600">
                    {component.description}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="space-y-4">
                {Object.entries(props).map(([key, value]) => (
                  <div key={key}>{renderPropertyInput(key, value)}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200">
          <button
            onClick={handleReset}
            className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Restaurar
          </button>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="h-4 w-4 mr-2" />
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
