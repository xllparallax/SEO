import { useMutation } from "@tanstack/react-query";

interface Props {
  viewMode: "list" | "comparison";
  selectedProductIds: number[];
}

export function useGetComparisonProducts({
  viewMode,
  selectedProductIds,
}: Props) {
  const comparisonProducts = useMutation({
    mutationKey: ["get-comparison-products", selectedProductIds],
    mutationFn: async () => {
      //   const response = await fetch();
    },
  });

  return {
    comparisonProducts,
  };
}
