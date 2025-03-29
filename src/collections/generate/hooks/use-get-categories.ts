import { useQuery } from "@tanstack/react-query";

export function useGetCategories() {
  return useQuery({
    queryKey: ["get-categories"],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/collections/categories",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );
      return response.json();
    },
  });
}
