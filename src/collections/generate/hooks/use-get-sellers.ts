import { useQuery } from "@tanstack/react-query";

interface ProductProps {
  open: boolean;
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

      return response.json();
    },
    enabled: open,
  });
}
