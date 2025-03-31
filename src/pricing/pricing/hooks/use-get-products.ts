import { useQuery } from "@tanstack/react-query";

export function useGetProductsComparison(filters: {
  name?: string;
  category?: string;
  quantity?: string;
  page?: string;
  marketplaces?: string;
  minPrice?: string;
  maxPrice?: string;
  [key: string]: string | undefined;
}) {
  return useQuery({
    queryKey: ["get-products-comparison", filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();

      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          searchParams.append(key, String(value));
        }
      });

      const baseUrl = "http://localhost:3000/pricing/products";

      const url = searchParams.toString()
        ? `${baseUrl}?${searchParams.toString()}`
        : baseUrl;

      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      const data = await response.json();

      console.log(data);

      return data;
    },
  });
}
