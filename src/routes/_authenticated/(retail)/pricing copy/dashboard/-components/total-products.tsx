import { useQuery } from "@tanstack/react-query";
import { ShoppingBagIcon } from "lucide-react";
import { apiClient } from "../../../../../../http";
import { StatsCard } from "../../../../../../components/ui/stats-card";

export function TotalProductsCardPricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-products-count"],
    queryFn: async () => {
      const response = await apiClient.get("/pricing/dashboard/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      console.log({ response: response.data });

      return response.data.data;
    },
  });

  return (
    <StatsCard
      isLoading={isLoading}
      title="Total de Productos Únicos Monitoreados"
      value={data}
      icon={<ShoppingBagIcon size={16} className="text-orange-500" />}
      bgColor="bg-orange-100"
      description="vs mes anterior"
    />
  );
}
