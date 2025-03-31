/* eslint-disable @typescript-eslint/no-explicit-any */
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

  const productColumns: Column[] = [
    {
      header: "Producto",
      accessor: "name",
      cell: (value: string, row: any) => (
        <div className="flex items-center">
          {row.imageUrl ? (
            <img
              src={row.imageUrl}
              alt={value}
              className="w-10 h-10 object-cover rounded mr-3"
            />
          ) : (
            <div className="w-10 h-10 bg-gray-200 rounded mr-3 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-gray-400" />
            </div>
          )}
          <div className="flex flex-col gap-1 capitalize">
            <div className="font-medium text-gray-700 text-xs">{value}</div>
            <div className="text-gray-500 text-xs">{row.seller}</div>
          </div>
        </div>
      ),
    },
    {
      header: "Precio",
      accessor: "variantes",
      cell: (value: number, row: any) => {
        return (
          <div className="font-medium text-xs">
            {formatCurrency(row?.price)}
          </div>
        );
      },
    },
    {
      header: "Categoría",
      accessor: "categoria",
      cell: (value: string, row: any) => {
        const normalizeText = (text: string) =>
          text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

        return (
          <div className="font-medium text-xs capitalize">
            {normalizeText(row.category)}
          </div>
        );
      },
    },
    {
      header: "Marketplaces Disponibles",
      accessor: "marketplaces",
      cell: (value: any, row: any) => {
        return (
          <div className="flex flex-wrap gap-1">
            <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800 capitalize">
              {row.marketplace}
            </span>
            {/* {row.marketplaces?.map((mp: string, idx: number) => (
              <span
                key={idx}
                className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800"
              >
                {mp}
              </span>
            ))} */}
          </div>
        );
      },
    },
    // {
    //   header: "Atributos",
    //   accessor: "attributes",
    //   cell: (value: any, row: any) => {
    //     const attributes = row.attributes;

    //     if (!attributes || attributes.length === 0) return "No disponible";

    //     return (
    //       <div>
    //         {attributes.map((attr: any, idx: number) => (
    //           <div key={idx}>
    //             <span className="font-medium text-xs">{attr.name}:</span>
    //             {attr.value}
    //           </div>
    //         ))}
    //       </div>
    //     );
    //   },
    // },
    {
      header: "Comparar",
      accessor: "id",
      cell: (value: number) => (
        <button
          onClick={() => toggleProductSelection(value)}
          className={`px-3 py-1 rounded-md font-medium text-xs ${
            selectedProductIds.includes(value)
              ? "bg-indigo-100 text-indigo-800"
              : "bg-gray-100 text-gray-800 hover:bg-gray-200"
          }`}
        >
          {selectedProductIds.includes(value) ? "Seleccionado" : "Seleccionar"}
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
