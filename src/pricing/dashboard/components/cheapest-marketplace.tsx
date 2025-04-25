/* eslint-disable @typescript-eslint/ban-ts-comment */
import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "../../../components/ui/skeleton";
import { StatsCard } from "../../../components/user/profile/stats-card";
import { ShoppingBasket } from "lucide-react";

export function CheapestMarketplacePricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-cheapest-marketplace"],
    queryFn: async () => {
      const response = await http("/pricing/dashboard/marketplace-comparison", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      return response;
    },
  });

  return (
    <StatsCard
      title="Marketplace con el Precio Más Bajo"
      //@ts-ignore
      value={
        isLoading ? (
          <Skeleton w="3rem" h="3rem" />
        ) : (
          <p className="capitalize">{data?.data.lowestPriceMarketplace}</p>
        )
      }
      change={`${data?.data.averagePriceDifferencePercent}`}
      trend="down_green"
      icon={<ShoppingBasket size={16} className="text-yellow-500" />}
      bgColor="bg-yellow-100"
      description="más bajo que los demás Marketplaces"
    />
  );
}
