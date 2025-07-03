/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "@tanstack/react-router";
import { Card } from "../../../../../../components/ui/card";
import { Column } from "../../-types";
import logoJumbo from "../../../../../../../public/imgs/jumbo-logo.webp";
import logoExito from "../../../../../../../public/imgs/exito-logo.webp";
import logoAlkosto from "../../../../../../../public/imgs/alksoto-logo.webp";
import logoOlimpica from "../../../../../../../public/imgs/olimpica-logo.webp";
import logoFalabella from "../../../../../../../public/imgs/falabella-logo.webp";
import { useQuery } from "@tanstack/react-query";
import { DataTable } from "../../-components/data-table";
import { apiClient } from "../../../../../../http";
import { BetweenHorizontalStart, ShoppingBag } from "lucide-react";

export function RecentProductsTablePricing() {
  const { data } = useQuery({
    queryKey: ["get-recent-products"],
    queryFn: async () => {
      const data = await apiClient.get("/pricing/dashboard/recent-products");

      return data.data;
    },
  });

  const productColumns: Column[] = [
    {
      header: "Producto",
      accessor: "productName",
      cell: (value: string, row: any) => (
        <div className="flex items-center overflow-hidden">
          {row.imageUrl ? (
            <img
              src={row.imageUrl}
              alt={value}
              loading="lazy"
              draggable="false"
              className="w-10 h-10 object-cover rounded mr-3"
            />
          ) : (
            <div className="w-10 h-10 bg-gray-200 rounded mr-3 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-gray-400" />
            </div>
          )}
          <div className="flex flex-col gap-1 capitalize">
            <Link
              // @ts-expect-error ts-migrate(2769) FIXME: No overload matches this call.
              to={`/pricing/products/${row?.mappingId}/price-history`}
            >
              <p className="text-xs text-gray-600 line-clamp-1 cursor-pointer hover:text-indigo-500 hover:underline">
                {value}
              </p>
            </Link>
          </div>
        </div>
      ),
    },
    {
      header: "Marca",
      accessor: "normalizedBrand",
      cell: (_: number, row: any) => {
        return <div className="capitalize text-xs">{row.normalizedBrand}</div>;
      },
    },
    {
      header: "Referencia",
      accessor: "normalizedModel",
      cell: (_: any, row: any) => {
        const ref = row.normalizedModel;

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
    {
      header: "Categoría",
      accessor: "categoria",
      cell: (_: string, row: any) => {
        const categoryNameMap: Record<string, string> = {
          AIRES_ACONDICIONADOS: "Aires Acondicionados",
          NEVERAS: "Neveras",
          TELEVISORES: "Televisores",
        };

        return (
          <div className="font-medium text-xs capitalize">
            {categoryNameMap[row.category] || row.category}
          </div>
        );
      },
    },
    {
      header: "Marketplaces",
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
                    draggable={false}
                  />
                ) : row.marketplaces[idx].toLowerCase() === "falabella" ? (
                  <img
                    src={logoFalabella}
                    className="w-3.5 h-3.5 rounded-full"
                    draggable={false}
                  />
                ) : row.marketplaces[idx].toLowerCase() === "jumbo" ? (
                  <img
                    src={logoJumbo}
                    className="w-3.5 h-3.5 rounded-full"
                    draggable={false}
                  />
                ) : row.marketplaces[idx].toLowerCase() === "exito" ? (
                  <img
                    src={logoExito}
                    className="w-3.5 h-3.5 rounded-full"
                    draggable={false}
                  />
                ) : (
                  <img
                    src={logoAlkosto}
                    className="w-3.5 h-3.5 rounded-full"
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
  ];

  return (
    <Card className="w-full h-auto flex flex-col gap-5 bg-white rounded-xl">
      <div className="w-full flex items-center justify-between">
        <div className="w-full flex gap-3 items-center justify-start text-gray-500">
          <div className="flex items-center gap-2 bg-green-100 rounded-lg p-2">
            <BetweenHorizontalStart size={14} className="text-green-600" />
          </div>
          <p className="text-xs text-gray-700">Productos recientes</p>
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
