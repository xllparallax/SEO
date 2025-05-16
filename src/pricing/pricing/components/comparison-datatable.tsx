/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "@tanstack/react-router";
import { Column } from "../../../components/pricing/types";
import DataTable from "../../../components/pricing/datatable";
import logoExito from "../../../../public/exito-logo.webp";
import logoJumbo from "../../../../public/jumbo-logo.webp";
import logoAlkosto from "../../../../public/alksoto-logo.webp";
import logoOlimpica from "../../../../public/olimpica-logo.webp";
import logoFalabella from "../../../../public/falabella-logo.webp";
import { ShoppingBag } from "lucide-react";

interface Props {
  data: any;
  title?: string;
  selectedProductIds: number[];
  setSelectedProductIds: React.Dispatch<React.SetStateAction<number[]>>;
}

export function ComparisonDataTablePricing({
  data,
  selectedProductIds,
  setSelectedProductIds,
}: Props) {
  const toggleProductSelection = (productId: number) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const hasOlimpica = (marketplaces: string[] | undefined) => {
    if (!marketplaces || !Array.isArray(marketplaces)) return false;
    return marketplaces.some(
      (mp) => mp.toLowerCase() === "olimpica" || mp.toLowerCase() === "olímpica"
    );
  };

  const productColumns: Column[] = [
    {
      header: "Producto",
      accessor: "name",
      cell: (value: string, row: any) => {
        const isOlimpica = hasOlimpica(row.marketplaces);

        return (
          <div className="relative flex items-center gap-4">
            {isOlimpica && (
              <img
                src={logoOlimpica}
                alt="Olimpica"
                className="absolute top-0 w-5 h-5 rounded-full border-2 border-white"
                draggable={false}
                loading="lazy"
              />
            )}
            {row.imageUrl ? (
              <img
                src={row.imageUrl}
                alt={value}
                className="w-10 h-10 object-contain"
                draggable={false}
                loading="lazy"
              />
            ) : (
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-8 w-8 text-gray-200" />
              </div>
            )}
            <div className="flex flex-col gap-1 min-w-0">
              <Link
                // @ts-expect-error ts-migrate(2769) FIXME: No overload matches this call.
                to={`/pricing/products/${row?.mappingId}/price-history`}
              >
                <h3 className="text-xs text-gray-600 line-clamp-1 cursor-pointer hover:text-indigo-500 hover:underline">
                  {row.productName}
                </h3>
              </Link>
              {/* <span className="text-xs capitalize text-gray-500 line-clamp-1">
                {row.normalizedBrand}
              </span> */}
            </div>
          </div>
        );
      },
    },
    {
      header: "Marca",
      accessor: "normalizedBrand",
      width: "15%",
      cell: (value: string) => {
        return (
          <div className="flex items-center gap-2">
            <span className="capitalize text-xs text-gray-500 bg-white px-2 py-1 rounded-md">
              {value}
            </span>
          </div>
        );
      },
    },
    {
      header: "Referencia",
      accessor: "model",
      width: "15%",
      cell: (_: any, row: any) => {
        return (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-md">
              {row.normalizedModel}
            </span>
          </div>
        );
      },
    },
    // {
    //   header: "Precio",
    //   accessor: "priceData",
    //   cell: (value) => {
    //     if (!value)
    //       return <span className="text-xs text-gray-400">No disponible</span>;

    //     let priceToShow = null;
    //     let currency = "COP";

    //     try {
    //       const priceData =
    //         typeof value === "string" ? JSON.parse(value) : value;

    //       if (priceData) {
    //         currency = priceData.currency || "COP";

    //         if (
    //           priceData.sale_price !== undefined ||
    //           priceData.original_price !== undefined
    //         ) {
    //           const salePrice = priceData.sale_price;
    //           const originalPrice = priceData.original_price;

    //           if (!salePrice && originalPrice) {
    //             priceToShow = originalPrice;
    //           } else if (salePrice && originalPrice) {
    //             priceToShow = Math.min(salePrice, originalPrice);
    //           } else if (salePrice) {
    //             priceToShow = salePrice;
    //           }
    //         } else if (
    //           priceData.price_otros_medios !== undefined ||
    //           priceData.price_antes !== undefined
    //         ) {
    //           const discountPrice = priceData.price_otros_medios;
    //           const normalPrice = priceData.price_antes;

    //           if (discountPrice && normalPrice) {
    //             priceToShow = Math.min(discountPrice, normalPrice);
    //           } else if (discountPrice) {
    //             priceToShow = discountPrice;
    //           } else if (normalPrice) {
    //             priceToShow = normalPrice;
    //           }
    //         }

    //         if (currency === "$") currency = "COP";
    //       }
    //     } catch (error) {
    //       console.error("Error al procesar datos de precio:", error);
    //     }

    //     const formatCurrency = (value: number) => {
    //       return new Intl.NumberFormat("es-CO", {
    //         style: "currency",
    //         currency: currency,
    //         minimumFractionDigits: 0,
    //         maximumFractionDigits: 0,
    //       }).format(value);
    //     };

    //     return (
    //       <div className="flex items-center gap-2">
    //         {priceToShow ? (
    //           <span className="text-xs font-medium text-gray-700">
    //             {formatCurrency(priceToShow)}
    //           </span>
    //         ) : (
    //           <span className="text-xs text-gray-400">No disponible</span>
    //         )}
    //       </div>
    //     );
    //   },
    // },
    {
      header: "Marketplace",
      accessor: "marketplaces",
      cell: (_: any, row: any) => {
        return (
          <div className="flex flex-wrap gap-2.5">
            {row.marketplaces?.map((mp: string, idx: number) => (
              <div
                key={idx}
                className={`inline-flex gap-1.5 items-center capitalize px-2.5 py-1 ${
                  row.marketplaces[idx].toLowerCase() === "olimpica"
                    ? "bg-red-50 border-red-200"
                    : row.marketplaces[idx].toLowerCase() === "falabella"
                      ? "bg-green-50 border-green-200"
                      : row.marketplaces[idx].toLowerCase() === "jumbo"
                        ? "bg-green-50 border-green-400"
                        : row.marketplaces[idx].toLowerCase() === "exito"
                          ? "bg-yellow-50 border-yellow-200"
                          : "bg-orange-50 border-orange-200"
                } rounded-full text-xs font-medium text-gray-500`}
              >
                {row.marketplaces[idx].toLowerCase() === "olimpica" ? (
                  <img
                    src={logoOlimpica}
                    className="w-3.5 h-3.5 rounded-full"
                    loading="lazy"
                    draggable={false}
                  />
                ) : row.marketplaces[idx].toLowerCase() === "falabella" ? (
                  <img
                    src={logoFalabella}
                    className="w-3.5 h-3.5 rounded-full"
                    loading="lazy"
                    draggable={false}
                  />
                ) : row.marketplaces[idx].toLowerCase() === "jumbo" ? (
                  <img
                    src={logoJumbo}
                    className="w-3.5 h-3.5 rounded-full"
                    loading="lazy"
                    draggable={false}
                  />
                ) : row.marketplaces[idx].toLowerCase() === "exito" ? (
                  <img
                    src={logoExito}
                    className="w-3.5 h-3.5 rounded-full"
                    loading="lazy"
                    draggable={false}
                  />
                ) : (
                  <img
                    src={logoAlkosto}
                    className="w-3.5 h-3.5 rounded-full"
                    loading="lazy"
                    draggable={false}
                  />
                )}
                <span>{mp}</span>
              </div>
            ))}
          </div>
        );
      },
    },
    {
      header: "Acciones",
      accessor: "id",
      cell: (value, row) => (
        <button
          onClick={() => toggleProductSelection(row.mappingId)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            selectedProductIds.includes(row.mappingId)
              ? "bg-blue-50 text-blue-600 hover:bg-blue-200"
              : "bg-gray-50 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {selectedProductIds.includes(row.mappingId)
            ? "Seleccionado"
            : "Comparar"}
        </button>
      ),
    },
  ];

  return (
    <DataTable
      columns={productColumns}
      data={data.data}
      searchable={false}
      meta={data.meta}
    />
  );
}
