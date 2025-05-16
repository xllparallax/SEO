import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";

export function useGetProductsComparison(filters: {
  name?: string;
  category?: string;
  quantity?: string;
  page?: string;
  marketplaces?: string;
  minPrice?: string;
  maxPrice?: string;
  officialSeller?: boolean;
  [key: string]: string | boolean | undefined;
}) {
  return useQuery({
    queryKey: ["get-products-comparison", filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();

      for (const [key, value] of Object.entries(filters)) {
        if (value) {
          searchParams.append(key, String(value));
        }
      }

      const queryString = searchParams.toString();
      const url = `/pricing/products${queryString ? `?${queryString}` : ""}`;

      return await http(url);
    },
  });
}
