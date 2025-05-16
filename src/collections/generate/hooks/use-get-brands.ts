import { useQuery } from "@tanstack/react-query";

export interface ProductProps {
  open: boolean;
  page: number;
}

export interface Brand {
  id: string;
  name: string;
}

export function useGetBrands({ open, page }: ProductProps) {
  return useQuery({
    queryKey: ["get-brands", page],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/collections/brands", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page }),
      });

      const brands: Brand[] = await response.json();

      return brands
        .filter((b) => b.id && b.name)
        .map((b) => ({
          value: b.id,
          label: b.name,
        }));
    },
    enabled: open,
  });
}
