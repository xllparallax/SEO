import { useState } from "react";
import { Save, Brain, Plus, Trash2, Settings } from "lucide-react";

interface SmartRecommenderEditorProps {
  title: string;
  modes: Array<{
    type: string;
    label: string;
  }>;
  onUpdate: (updates: {
    title: string;
    modes: Array<{
      type: string;
      label: string;
    }>;
  }) => void;
  onClose: () => void;
}

const availableModes = [
  {
    type: "most_popular_alternatives",
    label: "Alternativas más populares",
    description: "Productos similares más vendidos",
    icon: "��",
  },
  {
    type: "frequently_bought_together",
    label: "Comprados juntos frecuentemente",
    description: "Productos que se compran en conjunto",
    icon: "🛒",
  },
  {
    type: "personalized_recommendations",
    label: "Recomendaciones personalizadas",
    description: "Basado en el historial del usuario",
    icon: "👤",
  },
  {
    type: "trending_products",
    label: "Productos en tendencia",
    description: "Productos que están de moda",
    icon: "📈",
  },
  {
    type: "new_arrivals",
    label: "Nuevos productos",
    description: "Productos recién agregados",
    icon: "✨",
  },
  {
    type: "price_similar",
    label: "Precio similar",
    description: "Productos con precio parecido",
    icon: "��",
  },
];

export default function SmartRecommenderEditor({
  title,
  modes,
  onUpdate,
  onClose,
}: SmartRecommenderEditorProps) {
  const [recommenderTitle, setRecommenderTitle] = useState(
    title || "You might also like..."
  );
  const [recommenderModes, setRecommenderModes] = useState(modes || []);
  const [showAddMode, setShowAddMode] = useState(false);

  const handleSave = () => {
    onUpdate({
      title: recommenderTitle,
      modes: recommenderModes,
    });
    onClose();
  };

  const addMode = (modeType: string) => {
    const mode = availableModes.find((m) => m.type === modeType);
    if (mode && !recommenderModes.some((m) => m.type === modeType)) {
      setRecommenderModes([
        ...recommenderModes,
        {
          type: modeType,
          label: mode.label,
        },
      ]);
    }
    setShowAddMode(false);
  };

  const removeMode = (index: number) => {
    const newModes = recommenderModes.filter((_, i) => i !== index);
    setRecommenderModes(newModes);
  };

  const updateModeLabel = (index: number, newLabel: string) => {
    const newModes = [...recommenderModes];
    newModes[index] = {
      ...newModes[index],
      label: newLabel,
    };
    setRecommenderModes(newModes);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Editor de Recomendador Inteligente
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Configuración del título */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">
                Configuración
              </h4>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título de la sección
                </label>
                <input
                  type="text"
                  value={recommenderTitle}
                  onChange={(e) => setRecommenderTitle(e.target.value)}
                  placeholder="You might also like..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Modos de recomendación */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-gray-700">
                  Modos de recomendación
                </h4>
                <button
                  onClick={() => setShowAddMode(true)}
                  className="flex items-center px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Agregar modo
                </button>
              </div>

              {recommenderModes.length > 0 ? (
                <div className="space-y-3">
                  {recommenderModes.map((mode, index) => {
                    const modeInfo = availableModes.find(
                      (m) => m.type === mode.type
                    );
                    return (
                      <div
                        key={index}
                        className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden"
                      >
                        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">{modeInfo?.icon}</span>
                              <div>
                                <h5 className="font-medium text-gray-900">
                                  {modeInfo?.label}
                                </h5>
                                <p className="text-xs text-gray-500">
                                  {modeInfo?.description}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => removeMode(index)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="p-4">
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">
                              Etiqueta personalizada
                            </label>
                            <input
                              type="text"
                              value={mode.label}
                              onChange={(e) =>
                                updateModeLabel(index, e.target.value)
                              }
                              placeholder={modeInfo?.label}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                  <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm mb-2">No hay modos configurados</p>
                  <p className="text-xs">
                    Agrega modos de recomendación para comenzar
                  </p>
                </div>
              )}
            </div>

            {/* Modal para agregar modo */}
            {showAddMode && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
                <div className="bg-white rounded-lg p-6 w-full max-w-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900">
                      Agregar modo de recomendación
                    </h4>
                    <button
                      onClick={() => setShowAddMode(false)}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-3">
                    {availableModes
                      .filter(
                        (mode) =>
                          !recommenderModes.some((m) => m.type === mode.type)
                      )
                      .map((mode) => (
                        <button
                          key={mode.type}
                          onClick={() => addMode(mode.type)}
                          className="w-full p-4 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{mode.icon}</span>
                            <div>
                              <div className="font-medium text-gray-900">
                                {mode.label}
                              </div>
                              <div className="text-sm text-gray-500">
                                {mode.description}
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                  </div>

                  {availableModes.filter(
                    (mode) =>
                      !recommenderModes.some((m) => m.type === mode.type)
                  ).length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <p className="text-sm">Todos los modos están agregados</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Información adicional */}
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Brain className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-blue-800">
                    Recomendador Inteligente
                  </h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Este componente utiliza algoritmos de IA para mostrar
                    productos relevantes basados en diferentes criterios de
                    recomendación.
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
              Guardar Recomendador
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
