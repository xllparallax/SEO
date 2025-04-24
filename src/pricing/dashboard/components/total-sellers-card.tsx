import { http } from "../../../http";
import { Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "../../../components/ui/skeleton";
import { StatsCard } from "../../../components/user/profile/stats-card";

export function TotalSellersCardPricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-sellers-count"],
    queryFn: async () => {
      const response = await http("/pricing/dashboard/sellers", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      return response;
    },
  });

  return (
    <StatsCard
      title="Total de Sellers Monitoreados"
      value={isLoading ? <Skeleton w="3rem" h="3rem" /> : data?.data}
      // change="+8.1%"
      // trend="up"
      icon={<Users size={16} className="text-blue-500" />}
      bgColor="bg-blue-100"
      description="vs mes anterior"
    />
  );
}
