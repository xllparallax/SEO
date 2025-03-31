import { Fragment } from "react";
import { ShoppingBag } from "lucide-react";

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
      <div className="bg-white p-10 rounded-lg shadow-sm text-center">
        <ShoppingBag size={26} className="text-gray-400 mx-auto mb-4" />
        <h3 className="text-md font-medium text-gray-600 mb-2">
          No hay productos seleccionados para comparar
        </h3>
        <p className="text-xs text-gray-500">
          Selecciona al menos un producto para iniciar la comparación.
        </p>
      </div>
    );
  }

  return (
    <>
      <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
        <thead>
          <tr className="bg-gray-50">
            <th className="py-4 px-6 text-left text-xs font-normal text-gray-500 tracking-wider">
              Detalles del producto
            </th>
            {selectedMarketplaces.map((marketplace, index) => (
              <th
                key={index}
                className={`py-4 px-6 text-left text-xs font-normal text-gray-500 tracking-wider border-gray-100 border-b ${
                  marketplace === "Olímpica" ? "bg-indigo-50" : ""
                }`}
              >
                {marketplace}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product, productIndex) => (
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
                {selectedMarketplaces.map((marketplace, index) => {
                  const variant = product.offers.find(
                    (offer) =>
                      offer.marketplace.toLowerCase() ===
                      marketplace.toLowerCase()
                  );

                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-sm border-gray-100 border-b ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
                    >
                      {variant?.image_url ? (
                        <img
                          src={variant.image_url}
                          alt={product.name}
                          className="w-20 h-20 object-cover rounded"
                        />
                      ) : (
                        <div className="w-20 h-20 bg-gray-200 flex items-center justify-center rounded">
                          <span className="text-xs text-gray-500">
                            No hay datos
                          </span>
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
                {selectedMarketplaces.map((marketplace, index) => {
                  const variant = product.offers.find(
                    (offer) =>
                      offer.marketplace.toLowerCase() ===
                      marketplace.toLowerCase()
                  );

                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-xs border-b border-gray-100 ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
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
                  Stock
                </td>
                {selectedMarketplaces.map((marketplace, index) => {
                  const variant = product.offers.find(
                    (offer) =>
                      offer.marketplace.toLowerCase() ===
                      marketplace.toLowerCase()
                  );

                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-sm border-b border-gray-100 ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
                    >
                      {variant ? (
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            variant.stock_available > 10
                              ? "bg-green-100 text-green-800 font-semibold"
                              : variant.stock_available > 0
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                          }`}
                        >
                          {variant.stock_available > 0
                            ? variant.stock_available
                            : "Sin stock"}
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
                  Seller
                </td>
                {selectedMarketplaces.map((marketplace, index) => {
                  const variant = product.offers.find(
                    (offer) =>
                      offer.marketplace.toLowerCase() ===
                      marketplace.toLowerCase()
                  );

                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-sm border-b border-gray-100 ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
                    >
                      {variant?.seller ? (
                        <span className="text-indigo-600 hover:text-indigo-800 text-xs">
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
                {selectedMarketplaces.map((marketplace, index) => {
                  const variant = product.offers.find(
                    (offer) =>
                      offer.marketplace.toLowerCase() ===
                      marketplace.toLowerCase()
                  );

                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-sm border-b border-gray-100 ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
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
          ))}
        </tbody>
      </table>
    </>
  );
}
