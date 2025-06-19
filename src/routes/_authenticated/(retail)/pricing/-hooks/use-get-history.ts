import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../http";

export function useGetHistory({ 
  mappingId, 
  days = 90 
}: { 
  mappingId: string;
  days?: number;
}) {
  return useQuery({
    queryKey: ["price-history", mappingId, days],
    queryFn: async () => {
      try {
        console.log("[useGetHistory] Fetching history for:", { mappingId, days });
        const response = await apiClient.get(
          `/pricing/price-history/${mappingId}?days=${days}`
        );

        console.log("[useGetHistory] Response data:", response.data);
        console.log("[useGetHistory] Timeline length:", response.data?.timeline?.length);
        console.log("[useGetHistory] Current prices:", response.data?.currentPrices);
        console.log("[useGetHistory] Summary:", response.data?.summary);
        
        return response.data;
      } catch (error) {
        console.error("Error durante la obtención del historial:", error);
        throw error;
      }
    },
    enabled: !!mappingId,
  });
}
