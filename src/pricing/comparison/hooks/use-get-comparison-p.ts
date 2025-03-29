import { useMutation } from "@tanstack/react-query";

export function useGetComparisonProducts() {
  const comparisonProducts = useMutation({
    mutationKey: ["get-comparison-products"],
    mutationFn: async () => {
      //   const response = await fetch();
    },
  });

  return {
    comparisonProducts,
  };
}
