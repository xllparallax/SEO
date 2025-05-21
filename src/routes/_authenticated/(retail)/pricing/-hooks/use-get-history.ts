import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../http";

export function useGetHistory({ mappingId }: { mappingId: string }) {
  return useQuery({
    queryKey: ["price-history", mappingId],
    queryFn: async () => {
      try {
        const response = await apiClient.get(
          `/pricing/price-history/${mappingId}`
        );

        return response.data;
      } catch (error) {
        console.error("Error durante la descarga (fetch):", error);
        throw error;
      }
    },
  });
}
