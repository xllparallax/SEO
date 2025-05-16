import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";

export function useGetCategoryTree() {
  return useQuery({
    queryKey: ["categorytree-vtex"],
    queryFn: async () => {
      const response = await http("/collections/categories-vtex", {
        method: "GET",
      });

      return response;
    },
  });
}
