import { apiClient } from "../../../../../../../http";
import { useMutation } from "@tanstack/react-query";

export function useGetProducts() {
  const fetchWithDynamicsFilters = useMutation({
    mutationFn: async ({
      category,
      brand,
      //   price_range,
      collection,
      seller,
    }: {
      category?: string[];
      brand?: string[];
      //   price_range: { min: number; max: number };
      collection?: string[];
      seller?: string[];
    }) => {
      const response = await apiClient.post("/content/test", {
        category,
        brand,
        // price_range,
        collection,
        seller,
      });
      return response.data;
    },
  });

  return {
    fetchWithDynamicsFilters,
  };
}
