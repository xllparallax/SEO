import { Menu } from "lucide-react";
import { http } from "../../../http";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "../../../components/ui/skeleton";
import { StatsCard } from "../../../components/user/profile/stats-card";

export function TotalCategoriesPricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-categories-count"],
    queryFn: async () => {
      const response = await http("/pricing/dashboard/total-categories", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      return response;
    },
  });

  return (
    <StatsCard
      title="Total de Categorías Monitoreadas"
      value={isLoading ? <Skeleton w="3rem" h="3rem" /> : data?.data}
      // change="+8.1%"
      // trend="up"
      icon={<Menu size={16} className="text-cyan-500" />}
      bgColor="bg-cyan-100"
      description="vs mes anterior"
    />
  );
}
