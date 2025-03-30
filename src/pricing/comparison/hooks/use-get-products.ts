import { useQuery } from "@tanstack/react-query";
import { ProductFilterOptions } from "../../../components/pricing/types";

interface Props {
  viewMode: "list" | "comparison";
}

export function useGetProductsComparison({
  query,
  marketplace,
  category,
  seller,
  minPrice,
  maxPrice,
  stock,
  dateTo,
  dateFrom,
  characteristics,
  viewMode,
}: ProductFilterOptions & Props) {
  return useQuery({
    queryKey: [
      "get-products-comparison",
      query,
      marketplace,
      category,
      seller,
      minPrice,
      maxPrice,
      stock,
      dateTo,
      dateFrom,
      characteristics,
    ],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/pricing/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      const data = await response.json();

      return data.data;
    },
    enabled: viewMode === "list",
  });
}
