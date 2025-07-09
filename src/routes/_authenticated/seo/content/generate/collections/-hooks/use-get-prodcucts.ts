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
      name,
    }: {
      category?: string[];
      brand?: string[];
      //   price_range: { min: number; max: number };
      collection?: string[];
      seller?: string[];
      name?: string;
    }) => {
      const response = await apiClient.post("/content/test", {
        category,
        brand,
        // price_range,
        collection,
        seller,
        name,
      });

      return response.data;
    },
  });

  const fetchManualProductsFilters = useMutation({
    mutationFn: async ({
      type,
      value,
    }: {
      type: "name" | "productId" | "sku" | "productClusterIds";
      value: string;
    }) => {
      console.log(type, value);

      const response = await apiClient.post("/content/test2", {
        type,
        value,
      });

      return response.data;
    },
  });

  return {
    fetchWithDynamicsFilters,
    fetchManualProductsFilters,
  };
}
