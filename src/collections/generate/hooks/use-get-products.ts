import { useQuery } from "@tanstack/react-query";

interface ProductProps {
  open: boolean;
  searchQuery: string;
  optionQuery: "" | "name" | "productId" | "sku" | "productClusterId";
  from: number;
  to: number;
  sellers: string;
  brands: string;
  priceMin: string;
  priceMax: string;
  category1: string;
  category2: string;
  category3: string;
}

export function useGetProducts({
  open,
  searchQuery,
  optionQuery,
  from,
  to,
  sellers,
  brands,
  priceMin,
  priceMax,
  category1,
  category2,
  category3,
}: ProductProps) {
  return useQuery({
    queryKey: [
      "get-products",
      from,
      to,
      searchQuery,
      optionQuery,
      sellers,
      brands,
      priceMin,
      priceMax,
      category1,
      category2,
      category3,
    ],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/collections/products",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            from,
            to,
            searchQuery,
            optionQuery,
            sellers,
            brands,
            priceMin,
            priceMax,
            category1,
            category2,
            category3,
          }),
        }
      );

      return response.json();
    },
    enabled: open,
  });
}
