import { useQuery } from "@tanstack/react-query";

export function useGetMarketplace() {
  return useQuery({
    queryKey: ["get-marketplace"],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/pricing/marketplaces",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = await response.json();

      return data.data;
    },
  });
}
