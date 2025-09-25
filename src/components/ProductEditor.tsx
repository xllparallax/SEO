import { useState } from "react";
import { Save, Package } from "lucide-react";
import FilterDropdown from "./FilterDropdown";
import ProductSelectionModal from "./ProductSelectionModal";
import ProductPreview from "./ProductPreview";

interface ProductEditorProps {
  filter: {
    category_id: string;
    product_id: string;
    best_sellers: boolean;
    price_range: {
      min: number;
      max: number;
    };
    brand: string;
    seller: string;
  };
  onUpdate: (filter: any) => void;
  onClose: () => void;
}

export default function ProductEditor({
  filter,
  onUpdate,
  onClose,
}: ProductEditorProps) {
  const [filterConfig, setFilterConfig] = useState(
    filter || {
      category_id: "",
      product_id: "",
      best_sellers: false,
      price_range: { min: 0, max: 0 },
      brand: "",
      seller: "",
    }
  );
  const [showProductSelection, setShowProductSelection] = useState(false);

  const handleSave = () => {
    onUpdate(filterConfig);
    onClose();
  };

  const updateFilterConfig = (field: string, value: any) => {
    setFilterConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const openProductSelection = () => {
    setShowProductSelection(true);
  };

  const handleProductSelection = (productId: string) => {
    updateFilterConfig("product_id", productId);
    setShowProductSelection(false);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Editor de Producto
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Configuración del producto */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">
                Configuración
              </h4>

              <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                {/* Header */}
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Package className="h-5 w-5 text-gray-600" />
                      <h5 className="font-medium text-gray-900">
                        Producto único
                      </h5>
                    </div>
                  </div>
                </div>

                {/* Contenido */}
                <div className="p-4">
                  {/* Filtros */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Filtro</span>
                      <FilterDropdown
                        currentFilter={
                          filterConfig.product_id ? "manual" : "best_sellers"
                        }
                        onFilterChange={(filterValue) => {
                          if (filterValue === "manual") {
                            // Mantener el producto actual si existe
                          } else {
                            // Limpiar producto y aplicar filtro
                            updateFilterConfig("product_id", "");
                            updateFilterConfig(
                              "best_sellers",
                              filterValue === "best_sellers"
                            );
                          }
                        }}
                      />
                    </div>
                  </div>

                  {/* Configuración Manual - Siempre mostrar */}
                  <div className="space-y-3">
                    {/* Barra de herramientas minimalista */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Producto</span>
                        {filterConfig.product_id && (
                          <span className="text-xs text-green-600">
                            ✓ Seleccionado
                          </span>
                        )}
                      </div>
                      <button
                        onClick={openProductSelection}
                        className="text-blue-600 hover:text-blue-700 text-xs font-medium"
                      >
                        {filterConfig.product_id ? "Cambiar" : "Seleccionar"}
                      </button>
                    </div>

                    {filterConfig.product_id ? (
                      <ProductPreview
                        productId={filterConfig.product_id}
                        onRemove={() => {
                          updateFilterConfig("product_id", "");
                        }}
                      />
                    ) : (
                      <div className="text-center py-6 text-gray-300 border border-dashed border-gray-200 rounded-lg">
                        <div className="text-2xl mb-2">📦</div>
                        <p className="text-xs text-gray-400">Sin producto</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Información adicional */}
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Package className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-blue-800">
                    Producto único
                  </h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Configura un producto específico para mostrar. Puedes
                    seleccionarlo manualmente o usar filtros automáticos.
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
              Guardar Producto
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Selección de Productos */}
      {showProductSelection && (
        <ProductSelectionModal
          selectedProductId={filterConfig.product_id || ""}
          onSelect={handleProductSelection}
          onClose={() => setShowProductSelection(false)}
        />
      )}
    </>
  );
}
