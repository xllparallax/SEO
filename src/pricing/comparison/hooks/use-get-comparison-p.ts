/* eslint-disable @typescript-eslint/no-explicit-any */
import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";
import { ProductIds } from "../types";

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

      const data = await http<{ data: any }>(url);

      return data.data;
    },
  });
}
