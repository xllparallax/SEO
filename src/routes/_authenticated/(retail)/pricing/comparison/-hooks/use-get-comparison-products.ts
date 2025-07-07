import { useQuery } from "@tanstack/react-query";
import { ProductIds } from "../../-types";
import { apiClient } from "../../../../../../http";

export function useGetComparisonProducts({
  ids,
  urls,
  sale_direct,
}: {
  ids?: ProductIds;
  urls?: ProductIds;
  sale_direct?: boolean;
}) {
  return useQuery({
    queryKey: ["get-products-comparison", ids, urls],
    queryFn: async () => {
      const params = new URLSearchParams();

      if (Array.isArray(ids)) {
        ids.forEach((id) => params.append("ids", id.toString()));
      } else if (ids) {
        params.append("ids", ids);
      }

      if (Array.isArray(urls)) {
        urls.forEach((url) => params.append("urls", url.toString()));
      } else if (urls) {
        params.append("urls", urls);
      }

      if (sale_direct) {
        params.append("sale_direct", String(sale_direct));
      }

      const url = `/pricing/products/comparison?${params.toString()}`;

      const data = await apiClient.get<{ data: { products: any[], comparisonDate: string } }>(url);

      return {
        products: data.data.data.products,
        comparisonDate: data.data.data.comparisonDate,
      };
    },
  });
}
