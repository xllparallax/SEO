import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../../http";

export function useGetCategory() {
  return useQuery({
    queryKey: ["get-category"],
    queryFn: async () => {
      const data = await apiClient.get("/pricing/category");

      return data.data.data;
    },
  });
}
