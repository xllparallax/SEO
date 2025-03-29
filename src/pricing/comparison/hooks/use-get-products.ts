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
    // queryFn: async () => {
    //     const response = await fetch()
    // }
    enabled: viewMode === "list",
  });
}
