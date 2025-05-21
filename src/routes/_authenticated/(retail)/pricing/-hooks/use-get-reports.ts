import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../http";

export function useGetReports() {
  return useQuery({
    queryKey: ["get-report"],
    queryFn: async () => {
      try {
        const response = await apiClient.get("/pricing/get-report");

        return response.data.data;
      } catch (error) {
        console.error("Error durante la descarga (fetch):", error);
        throw error;
      }
    },
  });
}
