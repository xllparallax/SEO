import { Menu } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../../../http";
import { StatsCard } from "../../../../../../components/ui/stats-card";

export function TotalCategoriesPricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-categories-count"],
    queryFn: async () => {
      const response = await apiClient.get(
        "/pricing/dashboard/total-categories",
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
      title="Total de Categorías Monitoreadas"
      isLoading={isLoading}
      value={data}
      icon={<Menu size={16} className="text-cyan-500" />}
      bgColor="bg-cyan-100"
      description="vs mes anterior"
    />
  );
}
