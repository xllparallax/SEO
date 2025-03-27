import React from "react";
import { Card } from "../../../components/collections";
import { Button } from "../../../components/ui/button";
import { useState } from "react";
import { CardContent } from "../../../components/ui/card";
import { AddProductsVtex } from "../../../components/add-products-vtex";
import { Package, Tag, X } from "lucide-react";
import { CollectionProps, Product } from "../types";

interface SelectProductCollectionFormProps {
  collection: CollectionProps;
  setCollection: React.Dispatch<React.SetStateAction<CollectionProps>>;
}

const SelectedProducts: React.FC<{
  product: Product;
  onRemove: (productId: string) => void;
}> = ({ product, onRemove }) => {
  return (
    <div className="flex items-center p-3 rounded-lg border border-gray-200 bg-white">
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
        onClick={() => onRemove(product.productId)}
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

  const handleToggleSelect = (product: Product) => {
    const isSelected = collection.selectedProducts.includes(product.productId);

    setCollection((prev: CollectionProps) => {
      if (isSelected) {
        const updated = prev.selectedProducts.filter(
          (id: string) => id !== product.productId
        );
        return { ...prev, selectedProducts: updated };
      } else {
        const updated = [...prev.selectedProducts, product.productId];
        return { ...prev, selectedProducts: updated };
      }
    });

    setSelectedProductsData((prev: Product[]) => {
      if (isSelected) {
        return prev.filter((p) => p.productId !== product.productId);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleRemoveSelected = (productId: string) => {
    setCollection((prev: CollectionProps) => ({
      ...prev,
      selectedProducts: prev.selectedProducts.filter((id) => id !== productId),
    }));
    setSelectedProductsData((prev) =>
      prev.filter((p) => p.productId !== productId)
    );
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
              </p>
            </div>
            {collection.selectedProducts.length > 0 && (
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
            <div className="bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-3 p-4 h-auto">
              {selectedProductsData.map((product: Product) => (
                <SelectedProducts
                  key={product.productId}
                  product={product}
                  onRemove={handleRemoveSelected}
                />
              ))}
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
