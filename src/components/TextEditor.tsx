import { useState } from "react";
import { Save, Type, AlignLeft, AlignCenter, AlignRight } from "lucide-react";

interface TextEditorProps {
  content: string;
  type: string;
  onUpdate: (content: string, type: string) => void;
  onClose: () => void;
}

const textTypes = [
  {
    value: "h1",
    label: "Título 1",
    icon: Type,
    description: "Título principal",
  },
  { value: "h2", label: "Título 2", icon: Type, description: "Subtítulo" },
  {
    value: "h3",
    label: "Título 3",
    icon: Type,
    description: "Título secundario",
  },
  { value: "h4", label: "Título 4", icon: Type, description: "Título pequeño" },
  {
    value: "h5",
    label: "Título 5",
    icon: Type,
    description: "Título muy pequeño",
  },
  { value: "h6", label: "Título 6", icon: Type, description: "Título mínimo" },
  {
    value: "p",
    label: "Párrafo",
    icon: AlignLeft,
    description: "Texto normal",
  },
];

export default function TextEditor({
  content,
  type,
  onUpdate,
  onClose,
}: TextEditorProps) {
  const [textContent, setTextContent] = useState(content || "");
  const [textType, setTextType] = useState(type || "p");

  const handleSave = () => {
    onUpdate(textContent, textType);
    onClose();
  };

  const handleTypeChange = (newType: string) => {
    setTextType(newType);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Editor de Texto
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Selección de tipo de texto */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">
                Tipo de texto
              </h4>

              <div className="grid grid-cols-2 gap-3">
                {textTypes.map((textTypeOption) => {
                  const Icon = textTypeOption.icon;
                  const isSelected = textType === textTypeOption.value;

                  return (
                    <button
                      key={textTypeOption.value}
                      onClick={() => handleTypeChange(textTypeOption.value)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        isSelected
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="h-5 w-5" />
                        <div className="text-left">
                          <div className="font-medium text-sm">
                            {textTypeOption.label}
                          </div>
                          <div className="text-xs text-gray-500">
                            {textTypeOption.description}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editor de contenido */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">Contenido</h4>

              <div className="space-y-3">
                {/* Preview del tipo seleccionado */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-2">
                    Vista previa ({textType}):
                  </div>
                  <div
                    className={`text-gray-900 ${
                      textType === "h1"
                        ? "text-3xl font-bold"
                        : textType === "h2"
                        ? "text-2xl font-bold"
                        : textType === "h3"
                        ? "text-xl font-semibold"
                        : textType === "h4"
                        ? "text-lg font-semibold"
                        : textType === "h5"
                        ? "text-base font-semibold"
                        : textType === "h6"
                        ? "text-sm font-semibold"
                        : "text-base"
                    }`}
                  >
                    {textContent || "Escribe tu texto aquí..."}
                  </div>
                </div>

                {/* Editor de texto */}
                <textarea
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                  placeholder="Escribe tu contenido aquí..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows={4}
                />
              </div>
            </div>

            {/* Información adicional */}
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Type className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-blue-800">
                    Tipos de texto disponibles
                  </h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Los títulos (H1-H6) son ideales para jerarquía de contenido,
                    mientras que los párrafos son perfectos para texto
                    descriptivo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Guardar Texto
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
