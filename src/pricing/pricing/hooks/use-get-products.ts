import { useQuery } from "@tanstack/react-query";
import { http } from "../../../http";

export function useGetProductsComparison(filters: {
  name?: string;
  category?: string;
  quantity?: string;
  page?: string;
  marketplaces?: string;
  minPrice?: string;
  maxPrice?: string;
  [key: string]: string | undefined;
}) {
  return useQuery({
    queryKey: ["get-products-comparison", filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();

      for (const [key, value] of Object.entries(filters)) {
        if (value) {
          searchParams.append(key, value);
        }
      }

      const queryString = searchParams.toString();
      const url = `/pricing/products${queryString ? `?${queryString}` : ""}`;

      return await http(url);
    },
  });
}
