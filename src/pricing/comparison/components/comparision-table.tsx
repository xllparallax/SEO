/* eslint-disable @typescript-eslint/no-explicit-any */
import { Fragment } from "react";
import { Camera, ShoppingBag } from "lucide-react";

type ComparisionProductOffer = {
  id_product: string;
  marketplace: string;
  price: number;
  previous_price: number;
  currency: string;
  stock_available: number;
  seller: string;
  product_url: string;
  image_url: string;
  isLowest?: boolean;
  isHighest?: boolean;
};

export type ComparisonProduct = {
  id: string;
  name: string;
  category_id: string;
  offers: ComparisionProductOffer[];
};

interface ComparisonTableProps {
  products: ComparisonProduct[];
  selectedMarketplaces: string[];
}

export function ComparisonTable({
  products,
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

  if (products.length === 0) {
    return (
      <div className="flex flex-1 bg-white p-10 rounded-lg shadow-sm items-center justify-center">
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
    );
  }

  return (
    <>
      <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
        <thead className="sticky top-13">
          <tr className="bg-gray-50">
            <th className="py-4 px-6 text-left text-xs font-normal text-gray-600 tracking-wider">
              Detalles del producto
            </th>
            {selectedMarketplaces.map((mp, index) => (
              <th
                key={index}
                className={`py-4 px-6 text-left text-xs font-normal capitalize text-gray-600 tracking-wider border-gray-100 border-b ${
                  mp === "Olímpica" ? "bg-indigo-50" : ""
                }`}
              >
                {mp}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product, productIndex) => {
            // Para cada producto, construimos un objeto que asocia a cada marketplace su background
            const columnStyles: Record<string, string> = {};
            selectedMarketplaces.forEach((mp) => {
              const variant = product.offers.find(
                (offer) => offer.marketplace.toLowerCase() === mp.toLowerCase()
              );
              if (variant) {
                if (variant.isLowest && !variant.isHighest) {
                  columnStyles[mp] = "bg-green-50";
                } else if (variant.isHighest && !variant.isLowest) {
                  columnStyles[mp] = "bg-red-50";
                } else {
                  columnStyles[mp] = "";
                }
              } else {
                columnStyles[mp] = "";
              }
            });

            return (
              <Fragment key={productIndex}>
                <tr className="bg-gray-100">
                  <td
                    colSpan={selectedMarketplaces.length + 1}
                    className="py-3 px-6 text-left text-xs font-medium border-gray-100 border-b"
                  >
                    {product.name}
                  </td>
                </tr>

                <tr>
                  <td className="py-3 px-6 text-left text-xs text-gray-700 border-gray-100 border-b border-r font-medium">
                    Imagen
                  </td>
                  {selectedMarketplaces.map((mp, index) => {
                    const variant: any = product.offers.find(
                      (offer) =>
                        offer.marketplace.toLowerCase() === mp.toLowerCase()
                    );
                    return (
                      <td
                        key={index}
                        className={`py-3 px-6 text-left text-sm border-gray-100 border-b ${mp === "Olímpica" ? "bg-indigo-50" : ""} ${
                          columnStyles[mp]
                        }`}
                      >
                        {variant?.offerImage ? (
                          <img
                            src={variant.offerImage}
                            alt={product.name}
                            className="w-20 h-20 object-cover rounded"
                          />
                        ) : (
                          <div className="w-20 h-20 bg-gray-200 flex items-center justify-center rounded">
                            <Camera className="w-6 h-6 text-gray-300" />
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="py-3 px-6 text-left text-xs text-gray-700 border-gray-100 border-b border-r font-medium">
                    Precio
                  </td>
                  {selectedMarketplaces.map((mp, index) => {
                    const variant = product.offers.find(
                      (offer) =>
                        offer.marketplace.toLowerCase() === mp.toLowerCase()
                    );
                    return (
                      <td
                        key={index}
                        className={`py-3 px-6 text-left text-xs border-b border-gray-100 ${
                          mp === "Olímpica" ? "bg-indigo-50" : ""
                        } ${columnStyles[mp]}`}
                      >
                        {variant ? (
                          <div>
                            <div className="font-medium">
                              {formatCurrency(variant.price)}
                            </div>
                            {variant.previous_price && (
                              <div className="text-xs text-gray-500 line-through">
                                {formatCurrency(variant.previous_price)}
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-500">
                            No hay datos
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="py-3 px-6 text-left text-xs text-gray-700 border-gray-100 border-b border-r font-medium">
                    Seller
                  </td>
                  {selectedMarketplaces.map((mp, index) => {
                    const variant = product.offers.find(
                      (offer) =>
                        offer.marketplace.toLowerCase() === mp.toLowerCase()
                    );
                    return (
                      <td
                        key={index}
                        className={`py-3 px-6 text-left text-sm border-b border-gray-100 ${
                          mp === "Olímpica" ? "bg-indigo-50" : ""
                        } ${columnStyles[mp]}`}
                      >
                        {variant?.seller ? (
                          <span className="text-xs line-clamp-1">
                            {variant.seller}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-600">
                            No hay datos
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <td className="py-3 px-6 text-left text-xs text-gray-700 border-gray-100 border-b border-r font-medium">
                    URL
                  </td>
                  {selectedMarketplaces.map((mp, index) => {
                    const variant = product.offers.find(
                      (offer) =>
                        offer.marketplace.toLowerCase() === mp.toLowerCase()
                    );
                    return (
                      <td
                        key={index}
                        className={`py-3 px-6 text-left text-sm border-b border-gray-100 ${
                          mp === "Olímpica" ? "bg-indigo-50" : ""
                        } ${columnStyles[mp]}`}
                      >
                        {variant?.product_url ? (
                          <a
                            href={variant.product_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 text-xs"
                          >
                            Ver producto
                          </a>
                        ) : (
                          <span className="text-xs text-gray-500">
                            No hay datos
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
