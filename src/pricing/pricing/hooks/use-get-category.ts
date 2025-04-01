import { useQuery } from "@tanstack/react-query";
import { http } from "../../../http";

export function useGetCategory() {
  return useQuery({
    queryKey: ["get-category"],
    queryFn: async () => {
      const data = await http("/pricing/category");

      return data.data;
    },
  });
}
