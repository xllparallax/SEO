import { useState, useEffect } from "react";
import { Trash2, Star } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
}

interface ProductPreviewProps {
  productId: string;
  onRemove: () => void;
}

export default function ProductPreview({
  productId,
  onRemove,
}: ProductPreviewProps) {
  const [product, setProduct] = useState<Product | null>(null);

  // Mock de productos (mismo que en ProductSelectionModal)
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

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === productId);
    setProduct(foundProduct || null);
  }, [productId]);

  if (!product) {
    return (
      <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg text-xs">
        <span className="text-gray-500">Producto no encontrado</span>
        <button onClick={onRemove} className="text-red-500 hover:text-red-700">
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {/* Imagen del producto */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-32 object-cover"
        />
        {/* Badge de precio */}
        <div className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
          {product.price}
        </div>
        {/* Botón de eliminar */}
        <button
          onClick={onRemove}
          className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>

      {/* Información del producto */}
      <div className="p-3">
        <div className="mb-2">
          <h4 className="text-sm font-semibold text-gray-900 line-clamp-2">
            {product.name}
          </h4>
        </div>

        {/* Rating simulado */}
        <div className="flex items-center space-x-1 mb-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="h-3 w-3 text-yellow-400 fill-current"
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">(4.8)</span>
        </div>

        {/* Información adicional */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>En stock</span>
          <span className="text-green-600 font-medium">Disponible</span>
        </div>
      </div>
    </div>
  );
}
