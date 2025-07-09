import { Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../../http";
import { StatsCard } from "../../../../../../components/ui/stats-card";

export function TotalSellersCardPricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-sellers-count"],
    queryFn: async () => {
      const response = await apiClient.get("/pricing/dashboard/sellers", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      return response.data.data;
    },
  });

  return (
    <StatsCard
      title="Total de Sellers Monitoreados"
      isLoading={isLoading}
      value={data}
      icon={<Users size={16} className="text-blue-500" />}
      bgColor="bg-blue-100"
      description="vs mes anterior"
    />
  );
}
