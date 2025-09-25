import { useState } from "react";
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  Plus,
  Trash2,
  Filter,
  ShoppingCart,
  TrendingUp,
  Heart,
  Search,
  Star,
  Tag,
  Settings,
} from "lucide-react";

interface ProductItem {
  id: string;
  positions: number[];
  filter_by: string;
  product_ids: string[];
  name: string;
}

interface ProductListConfigEditorProps {
  items: ProductItem[];
  maxItems: number;
  onUpdate: (items: ProductItem[]) => void;
  onClose: () => void;
}

interface SortableProductItemProps {
  item: ProductItem;
  index: number;
  onUpdate: (index: number, item: ProductItem) => void;
  onRemove: (index: number) => void;
  onOpenManualSelection: (item: ProductItem, index: number) => void;
}

function SortableProductItem({
  item,
  index,
  onUpdate,
  onRemove,
  onOpenManualSelection,
}: SortableProductItemProps) {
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

  const updateItem = (field: keyof ProductItem, value: any) => {
    onUpdate(index, { ...item, [field]: value });
  };

  const getFilterIcon = (filterType: string) => {
    switch (filterType) {
      case "manual":
        return <ShoppingCart className="h-4 w-4" />;
      case "most_recent":
        return <TrendingUp className="h-4 w-4" />;
      case "most_viewed":
        return <Search className="h-4 w-4" />;
      case "most_liked":
        return <Heart className="h-4 w-4" />;
      case "most_searched":
        return <Search className="h-4 w-4" />;
      case "best_sellers":
        return <Star className="h-4 w-4" />;
      case "promotional":
        return <Tag className="h-4 w-4" />;
      default:
        return <Filter className="h-4 w-4" />;
    }
  };

  const getFilterLabel = (filterType: string) => {
    switch (filterType) {
      case "manual":
        return "Manual";
      case "most_recent":
        return "Más recientes";
      case "most_viewed":
        return "Más vistos";
      case "most_liked":
        return "Más gustados";
      case "most_searched":
        return "Más buscados";
      case "best_sellers":
        return "Mejores vendidos";
      case "promotional":
        return "Promocionales";
      default:
        return "Manual";
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`p-4 border border-gray-200 rounded-lg bg-white ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div
            className="p-1 text-gray-400 cursor-move hover:bg-gray-100 rounded"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-4 w-4" />
          </div>
          <h4 className="font-medium text-gray-900">{item.name}</h4>
        </div>
        <button
          onClick={() => onRemove(index)}
          className="p-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Filtros Visuales */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Filtros
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            {
              value: "manual",
              label: "Manual",
              icon: <ShoppingCart className="h-4 w-4" />,
            },
            {
              value: "most_recent",
              label: "Recientes",
              icon: <TrendingUp className="h-4 w-4" />,
            },
            {
              value: "most_viewed",
              label: "Vistos",
              icon: <Search className="h-4 w-4" />,
            },
            {
              value: "most_liked",
              label: "Gustados",
              icon: <Heart className="h-4 w-4" />,
            },
            {
              value: "most_searched",
              label: "Buscados",
              icon: <Search className="h-4 w-4" />,
            },
            {
              value: "best_sellers",
              label: "Vendidos",
              icon: <Star className="h-4 w-4" />,
            },
            {
              value: "promotional",
              label: "Promos",
              icon: <Tag className="h-4 w-4" />,
            },
          ].map((filter) => (
            <button
              key={filter.value}
              onClick={() => updateItem("filter_by", filter.value)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border-2 transition-all ${
                item.filter_by === filter.value
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:border-gray-300 text-gray-600"
              }`}
            >
              {filter.icon}
              <span className="text-sm font-medium">{filter.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Configuración Manual */}
      {item.filter_by === "manual" && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Productos Seleccionados ({item.product_ids.length})
            </span>
            <button
              onClick={() => onOpenManualSelection(item, index)}
              className="flex items-center px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
            >
              <Settings className="h-3 w-3 mr-1" />
              Seleccionar Productos
            </button>
          </div>

          {item.product_ids.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {item.product_ids.map((productId, idIndex) => (
                <div
                  key={idIndex}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded border"
                >
                  <span className="text-sm text-gray-600">ID: {productId}</span>
                  <button
                    onClick={() => {
                      const newIds = item.product_ids.filter(
                        (_, i) => i !== idIndex
                      );
                      updateItem("product_ids", newIds);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Posiciones */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Posiciones ({item.positions.length} items)
        </label>
        <div className="flex flex-wrap gap-2">
          {item.positions.map((position, posIndex) => (
            <div key={posIndex} className="flex items-center space-x-1">
              <input
                type="number"
                min="1"
                value={position}
                onChange={(e) => {
                  const newPositions = [...item.positions];
                  newPositions[posIndex] = parseInt(e.target.value) || 1;
                  updateItem("positions", newPositions);
                }}
                className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-center"
              />
              <button
                onClick={() => {
                  const newPositions = item.positions.filter(
                    (_, i) => i !== posIndex
                  );
                  updateItem("positions", newPositions);
                }}
                className="p-1 text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
          <button
            onClick={() => {
              const maxPosition = Math.max(...item.positions, 0);
              updateItem("positions", [...item.positions, maxPosition + 1]);
            }}
            className="flex items-center px-2 py-1 border-2 border-dashed border-gray-300 rounded text-sm text-gray-600 hover:border-gray-400"
          >
            <Plus className="h-3 w-3 mr-1" />
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductListConfigEditor({
  items,
  maxItems,
  onUpdate,
  onClose,
}: ProductListConfigEditorProps) {
  const [localItems, setLocalItems] = useState<ProductItem[]>(items);
  const [showManualSelection, setShowManualSelection] = useState(false);
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(
    null
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = localItems.findIndex(
        (_, index) => `item-${index}` === active.id
      );
      const newIndex = localItems.findIndex(
        (_, index) => `item-${index}` === over?.id
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        const newItems = arrayMove(localItems, oldIndex, newIndex);
        setLocalItems(newItems);
      }
    }
  };

  const addItem = () => {
    const newItem: ProductItem = {
      id: `item-${Date.now()}`,
      name: `Producto ${localItems.length + 1}`,
      positions: [1],
      filter_by: "manual",
      product_ids: [""],
    };
    setLocalItems([...localItems, newItem]);
  };

  const updateItem = (index: number, item: ProductItem) => {
    const newItems = [...localItems];
    newItems[index] = item;
    setLocalItems(newItems);
  };

  const removeItem = (index: number) => {
    const newItems = localItems.filter((_, i) => i !== index);
    setLocalItems(newItems);
  };

  const handleSave = () => {
    onUpdate(localItems);
    onClose();
  };

  const openManualSelection = (item: ProductItem, index: number) => {
    setSelectedItemIndex(index);
    setShowManualSelection(true);
  };

  const itemIds = localItems.map((_, index) => `item-${index}`);

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-6xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Configurar Lista de Productos
            </h3>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                Máximo: {maxItems} productos
              </span>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          </div>

          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={itemIds}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-4">
                {localItems.map((item, index) => (
                  <SortableProductItem
                    key={`item-${index}`}
                    item={item}
                    index={index}
                    onUpdate={updateItem}
                    onRemove={removeItem}
                    onOpenManualSelection={openManualSelection}
                  />
                ))}

                {localItems.length === 0 && (
                  <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                    <p className="text-sm mb-2">
                      No hay productos configurados
                    </p>
                    <p className="text-xs">
                      Agrega productos para configurar la lista
                    </p>
                  </div>
                )}

                <button
                  onClick={addItem}
                  className="w-full flex items-center justify-center px-4 py-3 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 hover:border-blue-400 hover:bg-blue-50"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Producto
                </button>
              </div>
            </SortableContext>
          </DndContext>

          <div className="flex justify-end space-x-2 mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Guardar Configuración
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Selección Manual */}
      {showManualSelection && selectedItemIndex !== null && (
        <ProductSelectionModal
          organizationId="org-1" // Esto debería venir como prop
          selectedProducts={localItems[selectedItemIndex].product_ids}
          onSelect={(productIds) => {
            updateItem(selectedItemIndex, {
              ...localItems[selectedItemIndex],
              product_ids: productIds,
            });
            setShowManualSelection(false);
            setSelectedItemIndex(null);
          }}
          onClose={() => {
            setShowManualSelection(false);
            setSelectedItemIndex(null);
          }}
        />
      )}
    </>
  );
}

// Componente para la selección manual de productos
function ProductSelectionModal({
  organizationId,
  selectedProducts,
  onSelect,
  onClose,
}: {
  organizationId: string;
  selectedProducts: string[];
  onSelect: (productIds: string[]) => void;
  onClose: () => void;
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>(selectedProducts);

  // Mock de productos de la organización
  const organizationProducts = [
    {
      id: "prod-1",
      name: "Producto 1",
      price: "$100",
      image: "/api/placeholder/100/100",
    },
    {
      id: "prod-2",
      name: "Producto 2",
      price: "$200",
      image: "/api/placeholder/100/100",
    },
    {
      id: "prod-3",
      name: "Producto 3",
      price: "$300",
      image: "/api/placeholder/100/100",
    },
    {
      id: "prod-4",
      name: "Producto 4",
      price: "$400",
      image: "/api/placeholder/100/100",
    },
    {
      id: "prod-5",
      name: "Producto 5",
      price: "$500",
      image: "/api/placeholder/100/100",
    },
  ];

  const toggleProduct = (productId: string) => {
    setSelectedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSave = () => {
    onSelect(selectedIds);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Seleccionar Productos
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {organizationProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => toggleProduct(product.id)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                selectedIds.includes(product.id)
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="w-full h-24 bg-gray-200 rounded mb-2 flex items-center justify-center">
                <span className="text-gray-500 text-sm">Imagen</span>
              </div>
              <h4 className="font-medium text-sm text-gray-900 mb-1">
                {product.name}
              </h4>
              <p className="text-sm text-gray-600">{product.price}</p>
            </div>
          ))}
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
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Guardar Selección ({selectedIds.length})
          </button>
        </div>
      </div>
    </div>
  );
}
