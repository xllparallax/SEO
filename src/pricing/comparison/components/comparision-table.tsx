import { Save, ShoppingBag } from "lucide-react";
import { Fragment } from "react/jsx-runtime";
import { Button } from "../../../components/ui/button";

type ComparisionProductOffer = {
  id_product: string;
  marketplace: string;
  price: number;
  previous_price: number;
  currency: string;
  stock_available: number;
  product_url: string;
  image_url: string;
};

type ComparisonProduct = {
  id: string;
  name: string;
  category_id: string;
  offers: ComparisionProductOffer[];
};

interface ComparisonTableProps {
  products: ComparisonProduct[];
}

export function ComparisonTable({ products }: ComparisonTableProps) {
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
      <div className="bg-white p-8 rounded-lg shadow-sm text-center">
        <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No hay productos seleccionados para comparar
        </h3>
        <p className="text-gray-500">
          Selecciona al menos un producto para iniciar la comparación.
        </p>
      </div>
    );
  }

  const marketplaces = ["Olímpica", "Mercado Libre"];

  return (
    <>
      <div className="w-full bg-white rounded-lg shadow-sm p-4 mb-6">
        <h3 className="font-medium mb-3">Marketplaces a comparar</h3>
        <div className="flex flex-wrap gap-2">
          {[
            "Olímpica",
            "Mercado Libre",
            "Éxito",
            "Falabella",
            "Alkosto",
            "Jumbo",
          ].map((mp) => (
            <label key={mp} className="inline-flex items-center">
              <input
                type="checkbox"
                className="form-checkbox h-4 w-4 text-indigo-600"
                checked={marketplaces.includes(mp)}
                onChange={(e) => {
                  if (e.target.checked) {
                    // setMarketplaces([...marketplaces, mp]);
                  } else {
                    // setMarketplaces(marketplaces.filter((m) => m !== mp));
                  }
                }}
                disabled={mp === "Olímpica"}
              />
              <span className="ml-2 text-sm text-gray-700">{mp}</span>
            </label>
          ))}
        </div>
      </div>

      <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
        <thead>
          <tr className="bg-gray-50">
            <th className="py-4 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-gray-100 border-b border-r">
              Detalles del producto
            </th>
            {marketplaces.map((marketplace, index) => (
              <th
                key={index}
                className={`py-4 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-gray-100 border-b ${
                  marketplace === "Olímpica" ? "bg-indigo-50" : ""
                }`}
              >
                {marketplace}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products?.map((product, productIndex) => (
            <Fragment key={productIndex}>
              {/* Fila del nombre del producto */}
              <tr className="bg-gray-100">
                <td
                  colSpan={products.length + 2}
                  className="py-3 px-6 text-left font-medium border-gray-100 border-b"
                >
                  {product.name}
                </td>
              </tr>

              <tr>
                <td className="py-3 px-6 text-left text-sm text-gray-700 border-gray-100 border-b border-r font-medium">
                  Imagen
                </td>
                {marketplaces.map((marketplace, index) => {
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
                          <ShoppingBag className="h-8 w-8 text-gray-400" />
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="py-3 px-6 text-left text-sm text-gray-700 border-gray-100 border-b border-r font-medium">
                  Precio
                </td>
                {marketplaces.map((marketplace, index) => {
                  const variant = product.offers.find(
                    (offer) =>
                      offer.marketplace.toLowerCase() ===
                      marketplace.toLowerCase()
                  );

                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-sm border-b  border-gray-100 ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
                    >
                      <div>
                        <div className="font-medium">
                          {variant
                            ? formatCurrency(variant.price)
                            : "No disponible"}
                        </div>
                        {variant?.previous_price && (
                          <div className="text-xs text-gray-500 line-through">
                            {formatCurrency(variant.previous_price)}
                          </div>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="py-3 px-6 text-left text-sm text-gray-700 border-gray-100 border-b border-r font-medium">
                  Descuento
                </td>
                {marketplaces.map((marketplace, index) => {
                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-sm border-b border-gray-100 ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
                    >
                      Sin descuento
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="py-3 px-6 text-left text-sm text-gray-700 border-gray-100 border-b border-r font-medium">
                  Stock
                </td>
                {marketplaces.map((marketplace, index) => {
                  const variant = product.offers.find(
                    (offer) =>
                      offer.marketplace.toLowerCase() ===
                      marketplace.toLowerCase()
                  );

                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-sm border-b  border-gray-100 ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
                    >
                      {variant ? (
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            variant.stock_available > 10
                              ? "bg-green-100 text-green-800"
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
                        "No disponible"
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="py-3 px-6 text-left text-sm text-gray-700 border-gray-100 border-b border-r font-medium">
                  Seller
                </td>
                {marketplaces.map((marketplace, index) => {
                  //   const variant = product.offers.find(
                  //     (offer) =>
                  //       offer.marketplace.toLowerCase() ===
                  //       marketplace.toLowerCase()
                  //   );

                  return (
                    <td
                      key={index}
                      className={`py-3 px-6 text-left text-sm border-gray-100 border-b ${
                        marketplace === "Olímpica" ? "bg-indigo-50" : ""
                      }`}
                    >
                      Sin seller
                      {/* {variant?. || "No disponible"} */}
                    </td>
                  );
                })}
              </tr>

              {/* Filas de características */}
              {/* {product.caracteristicas &&
                commonCharacteristics.map((characteristic) => {
                  const hasCharacteristic = product.caracteristicas.some(
                    (c) => c.nombre === characteristic
                  );

                  if (!hasCharacteristic) return null;

                  return (
                    <tr key={characteristic}>
                      <td className="py-3 px-6 text-left text-sm text-gray-700 border-b border-r font-medium">
                        {characteristic}
                      </td>
                      {marketplaces.map((marketplace, marketplaceIndex) => {
                        const variant = product.variantes.find(
                          (v) => v.marketplace === marketplace
                        );
                        const value = variant
                          ? product.caracteristicas.find(
                              (c) => c.nombre === characteristic
                            )?.valor
                          : null;

                        return (
                          <td
                            key={marketplaceIndex}
                            className={`py-3 px-6 text-left text-sm border-b ${
                              marketplace === "Olímpica" ? "bg-indigo-50" : ""
                            }`}
                          >
                            {value || "No disponible"}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })} */}

              {/* Fila de URL */}
              <tr>
                <td className="py-3 px-6 text-left text-sm text-gray-700 border-gray-100 border-b border-r font-medium">
                  URL
                </td>
                {marketplaces.map((marketplace, index) => {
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
                          className="text-indigo-600 hover:text-indigo-800"
                        >
                          Ver producto
                        </a>
                      ) : (
                        "No disponible"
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
