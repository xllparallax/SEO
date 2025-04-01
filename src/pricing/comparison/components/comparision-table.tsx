import { Camera, ExternalLink, ShoppingBag } from "lucide-react";

type ComparisionProductOffer = {
  marketplace: string;
  price: number;
  previous_price?: number;
  currency: string;
  stock_available: number;
  seller: string;
  productUrl: string;
  offerImage?: string;
  isLowest?: boolean;
  isHighest?: boolean;
};

export type ComparisonProduct = {
  id: string;
  name: string;
  imageUrl?: string;
  offers: ComparisionProductOffer[];
};

interface ComparisonTableProps {
  products: ComparisonProduct[];
  isLoading: boolean;
  selectedMarketplaces: string[];
}

export function ComparisonTable({
  products,
  isLoading,
  selectedMarketplaces,
}: ComparisonTableProps) {
  const formatCurrency = (value: number | null) => {
    if (value === null) return "No disponible";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const marketplaceColumnWidth =
    selectedMarketplaces.length > 0
      ? `${100 / (selectedMarketplaces.length + 1)}%`
      : "auto";

  return isLoading ? (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  ) : products?.length === 0 || products === undefined ? (
    <div className="flex flex-1 bg-white p-10 rounded-lg items-center justify-center">
      <div>
        <ShoppingBag size={26} className="text-gray-400 mx-auto mb-4" />
        <h3 className="text-md font-medium text-gray-600 mb-2">
          No hay productos seleccionados para comparar
        </h3>
        <p className="text-xs text-gray-500">
          Selecciona al menos un producto para iniciar la comparación.
        </p>
      </div>
    </div>
  ) : (
    <div className="bg-white rounded-lg overflow-x-auto">
      <table className="w-full border-collapse min-w-full table-fixed">
        <colgroup>
          <col width="25%" />
          {selectedMarketplaces.map((marketplace, idx) => (
            <col key={idx} width={marketplaceColumnWidth} />
          ))}
        </colgroup>
        <thead>
          <tr className="bg-gray-50">
            <th className="py-4 px-6 text-left text-xs font-medium text-gray-400">
              Producto
            </th>
            {selectedMarketplaces.map((marketplace, index) => (
              <th
                key={index}
                className={`py-4 px-6 text-center text-xs capitalize font-medium border-l  border-gray-200 ${
                  marketplace === "olimpica"
                    ? "bg-indigo-50 text-indigo-400"
                    : "text-gray-400"
                }`}
              >
                {marketplace}{" "}
                {marketplace === "olimpica" && (
                  <span className="text-xs bg-indigo-100 px-2 py-0.5 rounded-2xl ml-2 font-bold text-indigo-500">
                    Destacado
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product, index) => (
            <tr
              key={index}
              className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              <td className="py-4 px-6 text-sm text-gray-700 border-r border-gray-200">
                <div className="flex flex-col">
                  <div className="flex items-center mb-4">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded mr-3"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 flex items-center justify-center rounded mr-3">
                        <Camera className="w-6 h-6 text-gray-300" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-xs font-medium line-clamp-2">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                </div>
              </td>

              {selectedMarketplaces.map((marketplace, idx) => {
                const offer = product.offers.find(
                  (offer) =>
                    offer.marketplace.toLowerCase() ===
                    marketplace.toLowerCase()
                );

                const isOlimpica = marketplace === "olimpica";

                return (
                  <td
                    key={idx}
                    className={`py-4 px-6 text-center border-l border-gray-200 ${
                      isOlimpica ? "bg-indigo-50 shadow-inner" : ""
                    }`}
                  >
                    {offer ? (
                      <div className="w-full flex flex-col items-start space-y-2">
                        <div
                          className={`w-full flex items-center justify-between text-md font-medium ${offer.isLowest && "text-green-500"} ${offer.isHighest && "text-red-500"}`}
                        >
                          <p>{formatCurrency(offer.price)}</p>
                          {offer.isLowest && (
                            <span className="text-[10px] bg-green-100 px-2 py-0.5 rounded-2xl font-semibold text-green-500">
                              Mínimo
                            </span>
                          )}
                          {offer.isHighest && (
                            <span className="text-[10px] bg-red-100 px-2 py-0.5 rounded-2xl font-semibold text-red-500">
                              Máximo
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col items-start text-xs mt-2">
                          <div className="font-medium mb-1 text-gray-600">
                            Vendedor:
                          </div>
                          <div className="line-clamp-1 text-gray-500">
                            {offer.seller || marketplace}
                          </div>
                        </div>

                        {offer.productUrl && (
                          <a
                            href={offer.productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-xs mt-2 flex items-center gap-1 ${
                              isOlimpica
                                ? "text-indigo-600 hover:text-indigo-800"
                                : "text-blue-600 hover:text-blue-800"
                            }`}
                          >
                            Ver producto <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-gray-400 gap-3 text-xs">
                        <ShoppingBag size={20} />
                        <div className="flex flex-col gap-2">
                          <p className="font-medium">Producto no disponible</p>
                          <span>No hay datos para este marketplace</span>
                        </div>
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
