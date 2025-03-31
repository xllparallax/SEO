import { Card } from "../../../components/collections";
import DataTable from "../../../components/pricing/datatable";
import { useQuery } from "@tanstack/react-query";
import { BetweenHorizontalStart, ShoppingBag } from "lucide-react";
import { Column } from "../../../components/pricing/types";

export function RecentProductsTablePricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-recent-products"],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/pricing/dashboard/recent-products",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = await response.json();

      return data;
    },
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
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
      header: "Marketplaces",
      accessor: "marketplaces",
      cell: (value: any, row: any) => {
        return (
          <div className="flex flex-wrap gap-1">
            <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800 capitalize">
              {row.marketplace}
            </span>
          </div>
        );
      },
    },
    {
      header: "Referencia",
      accessor: "model",
      cell: (value: any, row: any) => {
        const ref = row.model;

        if (!ref || ref.length === 0) return "No disponible";

        return (
          <div>
            <span className="text-xs text-gray-800 capitalize line-clamp-1">
              {ref}
            </span>
          </div>
        );
      },
    },
  ];

  return (
    <Card className="w-full h-auto flex flex-col gap-5 bg-white rounded-xl">
      <div className="w-full flex items-center justify-between">
        <div className="w-full flex justify-between text-gray-500">
          <p className="text-xs font-semibold">Productos recientes</p>
          <BetweenHorizontalStart size={17} />
        </div>
      </div>
      <div className="h-auto">
        <DataTable
          data={data?.data}
          columns={productColumns}
          searchable={false}
        />
      </div>
    </Card>
  );
}
