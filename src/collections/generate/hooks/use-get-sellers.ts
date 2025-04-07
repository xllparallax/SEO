import { useQuery } from "@tanstack/react-query";

export interface ProductProps {
  open: boolean;
}

export interface Seller {
  SellerId: string;
  Name: string;
}

export function useGetSellers({ open }: ProductProps) {
  return useQuery({
    queryKey: ["get-sellers"],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/collections/sellers",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      const sellers: Seller[] = await response.json();

      return sellers
        .filter((s) => s.SellerId && s.Name)
        .map((s) => ({
          value: s.SellerId,
          label: s.Name,
        }));
    },
    enabled: open,
  });
}
