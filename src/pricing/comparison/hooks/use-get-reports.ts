import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";

export function useGetReports() {
  return useQuery({
    queryKey: ["get-report"],
    queryFn: async () => {
      try {
        const response = await http("/pricing/get-report", {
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
