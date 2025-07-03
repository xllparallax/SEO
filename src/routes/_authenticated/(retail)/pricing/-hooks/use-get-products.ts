import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../http";

export function useGetProductsComparison(filters: {
  name?: string;
  category?: string;
  quantity?: string;
  page?: string;
  marketplaces?: string;
  minPrice?: string;
  maxPrice?: string;
  sale_direct?: boolean;
  all_marketplaces?: boolean;
  [key: string]: string | undefined | boolean;
}) {
  return useQuery({
    queryKey: ["get-products-comparison", filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();

      for (const [key, value] of Object.entries(filters)) {
        if (value !== undefined && value !== null) {
          if (typeof value === "boolean") {
            searchParams.append(key, value.toString());
          } else {
            searchParams.append(key, value as string);
          }
        }
      }

      const queryString = searchParams.toString();
      const url = `/pricing/products${queryString ? `?${queryString}` : ""}`;

      const response = await apiClient(url);

      console.log(response.data);

      return response.data;
    },
  });
}
