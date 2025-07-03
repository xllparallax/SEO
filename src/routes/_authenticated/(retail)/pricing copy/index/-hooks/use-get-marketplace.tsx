import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../../http";

export function useGetMarketplace() {
  return useQuery({
    queryKey: ["get-marketplace"],
    queryFn: async () => {
      const data = await apiClient.get("/pricing/marketplaces");

      return data.data.data;
    },
  });
}
