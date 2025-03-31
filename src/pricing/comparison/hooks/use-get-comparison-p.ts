import { useQuery } from "@tanstack/react-query";
import { ProductIds } from "../types";

export function useGetComparisonProducts(ids: ProductIds) {
  return useQuery({
    queryKey: ["get-products-comparison", ids],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (Array.isArray(ids)) {
        ids.forEach((id) => params.append("ids", id.toString()));
      } else {
        params.append("ids", ids);
      }

      const response = await fetch(
        `http://localhost:3000/pricing/products/comparison?${params.toString()}`
      );

      if (!response.ok) {
        throw new Error("Error fetching product comparison data");
      }

      const data = await response.json();
      return data.data;
    },
  });
}
