import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../http";

export function useGetReport(id: string) {
  return useQuery({
    queryKey: ["get-report", id],
    queryFn: async () => {
      try {
        const response = await apiClient.get(`/pricing/report/${id}`);

        return response.data.data || response.data;
      } catch (error) {
        console.error("Error durante la descarga (fetch):", error);
        throw error;
      }
    },
  });
}
