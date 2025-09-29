import { useState } from "react";
import { Save } from "lucide-react";
import type { TextContent } from "../../types/smart-components";

interface TextContentEditorProps {
  component: TextContent;
  onUpdate: (updatedComponent: TextContent) => void;
}

export default function TextContentEditor({
  component,
  onUpdate,
}: TextContentEditorProps) {
  const [tempData, setTempData] = useState({
    title: component.props.title || "",
    content: component.props.content || "",
  });

  const handleSave = () => {
    onUpdate({
      ...component,
      props: {
        ...component.props,
        ...tempData,
      },
    });
  };

  const handleChange = (field: string, value: string) => {
    setTempData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Configuración básica */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Configuración de Contenido de Texto
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título de la Sección
            </label>
            <input
              type="text"
              value={tempData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Título de la sección"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contenido
            </label>
            <textarea
              value={tempData.content}
              onChange={(e) => handleChange("content", e.target.value)}
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Escribe el contenido aquí..."
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={handleSave}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
}
