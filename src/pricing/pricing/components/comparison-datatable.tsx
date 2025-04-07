/* eslint-disable @typescript-eslint/no-explicit-any */
import OlimLogo from "../../../../public/olimpica-logo.webp";
import { Column } from "../../../components/pricing/types";
import DataTable from "../../../components/pricing/datatable";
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
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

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
                src={OlimLogo}
                alt="Olimpica"
                className="absolute top-0 w-5 h-5 rounded-full border-2 border-white"
              />
            )}
            {row.imageUrl ? (
              <img
                src={row.imageUrl}
                alt={value}
                className="w-10 h-10 object-contain"
              />
            ) : (
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-8 w-8 text-gray-200" />
              </div>
            )}
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <h3 className="text-xs font-medium text-gray-600 line-clamp-1">
                {value}
              </h3>
              <span className="text-xs text-gray-400">{row.seller}</span>
            </div>
          </div>
        );
      },
    },
    {
      header: "Referencia",
      accessor: "model",
      cell: (_: any, row: any) => {
        return (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-md">
              {row.model}
            </span>
          </div>
        );
      },
    },
    {
      header: "Precio",
      accessor: "price",
      cell: (_: number, row: any) => {
        return (
          <div className="flex flex-col items-start gap-1">
            <span className={`text-xs font-semibold `}>
              {formatCurrency(row.price)}
            </span>
          </div>
        );
      },
    },
    {
      header: "Marketplace",
      accessor: "marketplaces",
      cell: (_: any, row: any) => {
        return (
          <div className="flex flex-wrap gap-2">
            {row.marketplaces?.map((mp: string, idx: number) => (
              <span
                key={idx}
                className="inline-flex items-center capitalize px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-400"
              >
                {mp}
              </span>
            ))}
          </div>
        );
      },
    },
    {
      header: "Acciones",
      accessor: "id",
      cell: (value: number) => (
        <button
          onClick={() => toggleProductSelection(value)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            selectedProductIds.includes(value)
              ? "bg-blue-50 text-blue-600 hover:bg-blue-200"
              : "bg-gray-50 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {selectedProductIds.includes(value) ? "Seleccionado" : "Comparar"}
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
