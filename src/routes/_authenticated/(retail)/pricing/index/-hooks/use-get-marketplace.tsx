import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../../http";

export function useGetMarketplace() {
  return useQuery({
    queryKey: ["get-marketplace"],
    queryFn: async () => {
      const response = await apiClient.get("/pricing/marketplaces", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      return response.data;
    },
  });
}
