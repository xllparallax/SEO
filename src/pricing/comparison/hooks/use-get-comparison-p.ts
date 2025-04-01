/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { ProductIds } from "../types";
import { http } from "../../../http";

export function useGetComparisonProducts(ids: ProductIds) {
  return useQuery({
    queryKey: ["get-products-comparison", ids],
    queryFn: async () => {
      const params = new URLSearchParams();

      if (Array.isArray(ids)) {
        ids.forEach((id) => params.append("ids", id.toString()));
      } else if (ids) {
        params.append("ids", ids);
      }

      const url = `/pricing/products/comparison?${params.toString()}`;

      const data = await http<{ data: any }>(url);

      return data.data;
    },
  });
}
