import { useQuery } from "@tanstack/react-query";

interface ProductProps {
  open: boolean;
  searchQuery: string;
  optionQuery: "" | "name" | "productId" | "sku" | "productClusterId";
  from: number;
  to: number;
}

export function useGetProducts({
  open,
  searchQuery,
  optionQuery,
  from,
  to,
}: ProductProps) {
  return useQuery({
    queryKey: ["get-products", from, to, searchQuery, optionQuery],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/collections/products",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ from, to, searchQuery, optionQuery }),
        }
      );

      return response.json();
    },
    enabled: open,
  });
}
