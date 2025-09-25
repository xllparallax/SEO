import { useState } from "react";
import { X, Check } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
}

interface ProductSelectionModalProps {
  selectedProductId: string; // Cambio: ahora es string único
  onSelect: (productId: string) => void; // Cambio: ahora recibe string único
  onClose: () => void;
}

export default function ProductSelectionModal({
  selectedProductId,
  onSelect,
  onClose,
}: ProductSelectionModalProps) {
  const [localSelectedId, setLocalSelectedId] =
    useState<string>(selectedProductId); // Cambio: ahora es string único

  // Mock de productos (mismo que antes)
  const products: Product[] = [
    {
      id: "prod-1",
      name: "iPhone 15 Pro",
      price: "$999",
      image:
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200&h=200&fit=crop",
    },
    {
      id: "prod-2",
      name: "MacBook Air M2",
      price: "$1,199",
      image:
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=200&h=200&fit=crop",
    },
    {
      id: "prod-3",
      name: "AirPods Pro",
      price: "$249",
      image:
        "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=200&h=200&fit=crop",
    },
    {
      id: "prod-4",
      name: "Apple Watch Series 9",
      price: "$399",
      image:
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=200&h=200&fit=crop",
    },
    {
      id: "prod-5",
      name: "iPad Pro 12.9",
      price: "$1,099",
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop",
    },
    {
      id: "prod-6",
      name: "Magic Keyboard",
      price: "$299",
      image:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&h=200&fit=crop",
    },
    {
      id: "prod-7",
      name: "Studio Display",
      price: "$1,599",
      image:
        "https://images.unsplash.com/photo-1527443224154-c4a3942d2ac0?w=200&h=200&fit=crop",
    },
    {
      id: "prod-8",
      name: "Magic Mouse",
      price: "$79",
      image:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop",
    },
    {
      id: "prod-9",
      name: "HomePod mini",
      price: "$99",
      image:
        "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=200&h=200&fit=crop",
    },
    {
      id: "prod-10",
      name: "Apple TV 4K",
      price: "$179",
      image:
        "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
  ];

  const selectProduct = (productId: string) => {
    setLocalSelectedId(productId); // Cambio: ahora es selección única
  };

  const handleSave = () => {
    onSelect(localSelectedId); // Cambio: ahora envía string único
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
      <div className="bg-white rounded-lg p-6 w-full max-w-5xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Seleccionar Producto
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => selectProduct(product.id)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                localSelectedId === product.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                {localSelectedId === product.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4" />
                  </div>
                )}
              </div>
              <h4 className="font-medium text-sm text-gray-900 mb-1 line-clamp-2">
                {product.name}
              </h4>
              <p className="text-sm font-semibold text-blue-600">
                {product.price}
              </p>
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
            Guardar Selección
          </button>
        </div>
      </div>
    </div>
  );
}
