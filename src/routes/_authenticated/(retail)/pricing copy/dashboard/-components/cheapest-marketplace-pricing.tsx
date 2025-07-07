import { useQuery } from "@tanstack/react-query";
import { ShoppingBasket } from "lucide-react";
import { apiClient } from "../../../../../../http";
import { StatsCard } from "../../../../../../components/ui/stats-card";

export function CheapestMarketplacePricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-cheapest-marketplace"],
    queryFn: async () => {
      const response = await apiClient.get(
        "/pricing/dashboard/marketplace-comparison",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      return response.data.data;
    },
  });

  return (
    <StatsCard
      isLoading={isLoading}
      title="Marketplace con el Precio Más Bajo"
      value={data?.lowestPriceMarketplace}
      change={`${data?.averagePriceDifferencePercent}`}
      trend="down_green"
      icon={<ShoppingBasket size={16} className="text-yellow-500" />}
      bgColor="bg-yellow-100"
      description="más bajo que los demás Marketplaces"
    />
  );
}
