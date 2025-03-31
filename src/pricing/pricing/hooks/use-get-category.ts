import { useQuery } from "@tanstack/react-query";

export function useGetCategory() {
  return useQuery({
    queryKey: ["get-category"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/pricing/category", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      const data = await response.json();

      console.log(data);

      return data.data;
    },
  });
}
