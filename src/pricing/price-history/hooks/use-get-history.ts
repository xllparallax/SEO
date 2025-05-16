import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";

export function useGetHistory({ mappingId }: { mappingId: string }) {
  return useQuery({
    queryKey: ["price-history", mappingId],
    queryFn: async () => {
      try {
        const response = await http(`/pricing/price-history/${mappingId}`, {
          method: "GET",
        });

        return response;
      } catch (error) {
        console.error("Error durante la descarga (fetch):", error);
        throw error;
      }
    },
  });
}
