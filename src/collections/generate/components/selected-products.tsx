import { CSS } from "@dnd-kit/utilities";
import { Card } from "../../../components/collections";
import { Button } from "../../../components/ui/button";
import { useState, useEffect } from "react";
import { CardContent } from "../../../components/ui/card";
import { AddProductsVtex } from "../../../components/add-products-vtex";
import React from "react";
import { CollectionProps, Product } from "../types";
import { Package, Tag, X, GripVertical } from "lucide-react";
import {
  useSensor,
  useSensors,
  DndContext,
  DragEndEvent,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
} from "@dnd-kit/core";
import {
  arrayMove,
  useSortable,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface SelectProductCollectionFormProps {
  collection: CollectionProps;
  setCollection: React.Dispatch<React.SetStateAction<CollectionProps>>;
}

interface SortableProductItemProps {
  product: Product;
  onRemove: (productId: string) => void;
  index: number;
}

const SortableProductItem: React.FC<SortableProductItemProps> = ({
  product,
  onRemove,
  index,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: product.productId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center p-3 rounded-lg border border-gray-200 bg-white"
    >
      <div
        className="flex-shrink-0 mr-2 p-1 cursor-grab text-gray-500 hover:text-gray-700"
        {...attributes}
        {...listeners}
      >
        <GripVertical size={16} className="text-gray-400" />
      </div>

      <div className="flex-shrink-0 mr-2 bg-gray-200 text-gray-400 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
        {index}
      </div>
      <div className="flex-shrink-0 h-10 w-10 mr-3 bg-gray-100 rounded-md overflow-hidden">
        <img
          src={product.imageURL || "/placeholder.svg"}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex-1 flex flex-col gap-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate line-clamp-1">
          {product.name}
        </p>
        <p className="text-xs text-gray-500">
          $ {product.price.toLocaleString()}
        </p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove(product.productId);
        }}
        className="p-1 text-gray-500 hover:bg-gray-100 text-2xl leading-none cursor-pointer rounded-full"
        aria-label="Remover producto"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export function SelectProducts({
  collection,
  setCollection,
}: SelectProductCollectionFormProps): JSX.Element {
  const [open, setOpen] = useState<boolean>(false);
  const [selectedProductsData, setSelectedProductsData] = useState<Product[]>(
    []
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // const fetchProductsData = async (productIds: string[]) => {
  //   try {
  //     return productIds.map((id) => {
  //       const existingProduct = selectedProductsData.find(
  //         (p) => p.productId === id
  //       );
  //       if (existingProduct) {
  //         return existingProduct;
  //       }
  //     });
  //   } catch (error) {
  //     console.error("Error fetching product data:", error);
  //     return [];
  //   }
  // };

  useEffect(() => {
    const loadProductsData = async () => {
      if (
        collection.selectedProducts &&
        collection?.selectedProducts?.length > 0
      ) {
        // const productsData: Product[] = await fetchProductsData(
        //   collection.selectedProducts
        // );
        // return setSelectedProductsData(productsData);
      } else {
        setSelectedProductsData([]);
      }
    };

    loadProductsData();
  }, [collection.selectedProducts]);

  const handleToggleSelect = (product: Product) => {
    const isSelected = collection.selectedProducts.includes(product.productId);
    if (isSelected) {
      setCollection((prev: CollectionProps) => ({
        ...prev,
        selectedProducts: prev.selectedProducts.filter(
          (id: string) => id !== product.productId
        ),
      }));
    } else {
      setCollection((prev: CollectionProps) => ({
        ...prev,
        selectedProducts: [...prev.selectedProducts, product.productId],
      }));
      setSelectedProductsData((prev) => [...prev, product]);
    }
  };

  const handleRemoveSelected = (productId: string) => {
    console.log("Removiendo producto:", productId);
    setCollection((prev: CollectionProps) => ({
      ...prev,
      selectedProducts: prev.selectedProducts.filter((id) => id !== productId),
    }));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setSelectedProductsData((items) => {
        const oldIndex = items.findIndex(
          (item) => item.productId === active.id
        );
        const newIndex = items.findIndex((item) => item.productId === over.id);

        const newArray = arrayMove(items, oldIndex, newIndex);

        const newProductIds = newArray.map((item) => item.productId);

        setCollection((prev: CollectionProps) => ({
          ...prev,
          selectedProducts: newProductIds,
        }));

        return newArray;
      });
    }
  };

  return (
    <Card padding="none" className="w-full">
      <CardContent>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="text-md font-semibold text-gray-700 flex items-center">
                Productos seleccionados
              </h2>
              <p className="text-xs text-gray-600">
                Selecciona los productos que deseas asociar a esta colección.
                Arrastra el ícono{" "}
                <GripVertical size={14} className="inline mx-1" /> para cambiar
                el orden.
              </p>
            </div>
            {collection.selectedProducts?.length > 0 && (
              <Button
                variant="outline"
                icon={<Tag size={15} />}
                className="text-xs"
                onClick={() => setOpen(true)}
              >
                Agregar productos
              </Button>
            )}
          </div>
          {selectedProductsData.length > 0 ? (
            <div className="bg-gray-50 p-4">
              <div className="space-y-3">
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={selectedProductsData.map((p) => p.productId)}
                    strategy={verticalListSortingStrategy}
                  >
                    {selectedProductsData.map((product, index) => (
                      <SortableProductItem
                        key={product.productId}
                        product={product}
                        onRemove={handleRemoveSelected}
                        index={index + 1}
                      />
                    ))}
                  </SortableContext>
                </DndContext>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Package size={25} className="text-indigo-500" />
              </div>
              <p className="text-sm text-gray-700 font-medium">
                No hay productos seleccionados
              </p>
              <p className="text-xs text-muted-foreground">
                Agrega productos para asociar a esta colección.
              </p>
              <Button
                variant="outline"
                icon={<Tag size={15} />}
                className="mt-4 text-xs"
                onClick={() => setOpen(true)}
              >
                Agregar productos
              </Button>
            </div>
          )}
        </div>
      </CardContent>
      <AddProductsVtex
        open={open}
        onClose={() => setOpen(false)}
        collection={collection}
        handleToggleSelect={handleToggleSelect}
      />
    </Card>
  );
}
