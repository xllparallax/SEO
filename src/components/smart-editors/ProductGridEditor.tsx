import { useState, useEffect } from "react";
import { Save, GripVertical } from "lucide-react";
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import FilterDropdown from "../FilterDropdown";
import ProductPreview from "../ProductPreview";
import { transformTempToFinal } from "../../utils/transformItems";
import ProductSelectionModal from "../ProductSelectionModal";
import type { ProductGrid } from "../../types/smart-components";

interface ProductGridEditorProps {
  component: ProductGrid;
  onUpdate: (updatedComponent: ProductGrid) => void;
}

// Componente sortable para cada item
function SortableItem({
  item,
  index,
  updateTempItem,
  openProductSelection,
}: {
  item: any;
  index: number;
  updateTempItem: (index: number, field: string, value: any) => void;
  openProductSelection: (index: number) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `item-${index}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      {/* Header de la posición con drag handle */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div
              className="p-1 text-gray-400 cursor-move hover:bg-gray-200 rounded"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="h-4 w-4" />
            </div>
            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
              {item.position}
            </div>
            <h5 className="font-medium text-gray-900">
              Posición {item.position}
            </h5>
          </div>
        </div>
      </div>

      {/* Contenido de la carta */}
      <div className="p-4">
        {/* Filtros */}
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Filtro</span>
            <FilterDropdown
              currentFilter={item.filter_by}
              onFilterChange={(filterValue) => {
                updateTempItem(index, "filter_by", filterValue);
              }}
            />
          </div>
        </div>

        {/* Configuración Manual */}
        {item.filter_by === "manual" && (
          <div className="space-y-3">
            {/* Barra de herramientas minimalista */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500">Producto</span>
                {item.product_id && (
                  <span className="text-xs text-green-600">✓ Seleccionado</span>
                )}
              </div>
              <button
                onClick={() => openProductSelection(index)}
                className="text-blue-600 hover:text-blue-700 text-xs font-medium"
              >
                {item.product_id ? "Cambiar" : "Seleccionar"}
              </button>
            </div>

            {item.product_id ? (
              <ProductPreview
                productId={item.product_id}
                onRemove={() => {
                  updateTempItem(index, "product_id", "");
                }}
              />
            ) : (
              <div className="text-center py-6 text-gray-300 border border-dashed border-gray-200 rounded-lg">
                <div className="text-2xl mb-2">📦</div>
                <p className="text-xs text-gray-400">Sin producto</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductGridEditor({
  component,
  onUpdate,
}: ProductGridEditorProps) {
  const [tempItems, setTempItems] = useState<any[]>([]);
  const [currentMaxItems, setCurrentMaxItems] = useState(
    component.props.maxProducts || 4
  );
  const [showProductSelection, setShowProductSelection] = useState(false);
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(
    null
  );

  // Inicializar tempItems basado en maxProducts del componente
  useEffect(() => {
    const newTempItems = [];
    const maxItems = component.props.maxProducts || 4;

    for (let i = 0; i < maxItems; i++) {
      newTempItems.push({
        position: i + 1,
        filter_by: "manual",
        product_id: "",
      });
    }
    setTempItems(newTempItems);
  }, [component.props.maxProducts]);

  const updateTempItem = (index: number, field: string, value: any) => {
    const newTempItems = [...tempItems];
    newTempItems[index] = {
      ...newTempItems[index],
      [field]: value,
    };
    setTempItems(newTempItems);
  };

  const handleSave = () => {
    const transformedItems = transformTempToFinal(tempItems);

    // Extraer solo los IDs de los productos seleccionados
    const selectedProductIds = transformedItems
      .filter((item) => item.product_id)
      .map((item) => item.product_id);

    // Actualizar el componente con los nuevos datos
    onUpdate({
      ...component,
      props: {
        ...component.props,
        selectedProducts: selectedProductIds,
        maxProducts: currentMaxItems,
      },
    });
  };

  const handleMaxItemsChange = (newValue: number) => {
    setCurrentMaxItems(newValue);

    // Crear nuevos tempItems
    const newTempItems = [];
    for (let i = 0; i < newValue; i++) {
      newTempItems.push({
        position: i + 1,
        filter_by: "manual",
        product_id: "",
      });
    }
    setTempItems(newTempItems);
  };

  const openProductSelection = (index: number) => {
    setSelectedItemIndex(index);
    setShowProductSelection(true);
  };

  const handleProductSelection = (productId: string) => {
    if (selectedItemIndex !== null) {
      updateTempItem(selectedItemIndex, "product_id", productId);
    }
    setShowProductSelection(false);
    setSelectedItemIndex(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = tempItems.findIndex(
        (_, idx) => `item-${idx}` === active.id
      );
      const newIndex = tempItems.findIndex(
        (_, idx) => `item-${idx}` === over?.id
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        const newItems = arrayMove(tempItems, oldIndex, newIndex);

        // Actualizar las posiciones
        const updatedItems = newItems.map((item, idx) => ({
          ...item,
          position: idx + 1,
        }));

        setTempItems(updatedItems);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Configuración básica */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Configuración del Grid de Productos
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título del Grid
            </label>
            <input
              type="text"
              value={component.props.title || ""}
              onChange={(e) => {
                onUpdate({
                  ...component,
                  props: {
                    ...component.props,
                    title: e.target.value,
                  },
                });
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Título del grid de productos"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Máximo Productos
            </label>
            <div className="flex items-center space-x-2">
              <button
                onClick={() =>
                  handleMaxItemsChange(Math.max(1, currentMaxItems - 1))
                }
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-gray-500 hover:text-gray-700"
                disabled={currentMaxItems <= 1}
              >
                <span className="text-sm">−</span>
              </button>

              <span className="w-12 text-center font-semibold text-gray-900">
                {currentMaxItems}
              </span>

              <button
                onClick={() =>
                  handleMaxItemsChange(Math.min(12, currentMaxItems + 1))
                }
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-gray-500 hover:text-gray-700"
                disabled={currentMaxItems >= 12}
              >
                <span className="text-sm">+</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center space-x-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={component.props.showPrices || false}
              onChange={(e) => {
                onUpdate({
                  ...component,
                  props: {
                    ...component.props,
                    showPrices: e.target.checked,
                  },
                });
              }}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">Mostrar precios</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={component.props.showRatings || false}
              onChange={(e) => {
                onUpdate({
                  ...component,
                  props: {
                    ...component.props,
                    showRatings: e.target.checked,
                  },
                });
              }}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">Mostrar ratings</span>
          </label>
        </div>
      </div>

      {/* Configuración de productos */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-900">
            Productos Seleccionados ({tempItems.length}/{currentMaxItems})
          </h4>
          <span className="text-xs text-gray-500">Arrastra para reordenar</span>
        </div>

        {tempItems.length > 0 ? (
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={tempItems.map((_, index) => `item-${index}`)}
              strategy={rectSortingStrategy}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tempItems.map((item: any, index: number) => (
                  <SortableItem
                    key={`item-${index}`}
                    item={item}
                    index={index}
                    updateTempItem={updateTempItem}
                    openProductSelection={openProductSelection}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        ) : (
          <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
            <p className="text-sm mb-2">No hay productos configurados</p>
            <p className="text-xs">
              Ajusta la cantidad de productos arriba para comenzar
            </p>
          </div>
        )}

        <div className="flex justify-end mt-6">
          <button
            onClick={handleSave}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Guardar Configuración
          </button>
        </div>
      </div>

      {/* Modal de Selección de Productos */}
      {showProductSelection && (
        <ProductSelectionModal
          selectedProductId={
            tempItems[selectedItemIndex || 0]?.product_id || ""
          }
          onSelect={handleProductSelection}
          onClose={() => {
            setShowProductSelection(false);
            setSelectedItemIndex(null);
          }}
        />
      )}
    </div>
  );
}
