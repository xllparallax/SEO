import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "../../../components/ui/skeleton";
import { StatsCard } from "../../../components/user/profile/stats-card";
import { ShoppingBagIcon } from "lucide-react";

export function TotalProductsCardPricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-products-count"],
    queryFn: async () => {
      const response = await http("/pricing/dashboard/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      return response;
    },
  });

  return (
    <StatsCard
      title="Total de Productos Únicos Monitoreados"
      value={isLoading ? <Skeleton w="3rem" h="3rem" /> : data?.data}
      // change="+8.1%"
      // trend="up"
      icon={<ShoppingBagIcon size={16} className="text-orange-500" />}
      bgColor="bg-orange-100"
      description="vs mes anterior"
    />
  );
}
