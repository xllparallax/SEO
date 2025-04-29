import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";

export function useGetReport(id: string) {
  return useQuery({
    queryKey: ["get-report", id],
    queryFn: async () => {
      try {
        const response = await http(`/pricing/report/${id}`, {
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
