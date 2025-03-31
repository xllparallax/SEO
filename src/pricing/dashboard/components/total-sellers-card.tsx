import { Card } from "../../../components/collections";
import { Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "../../../components/ui/skeleton";

export function TotalSellersCardPricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-sellers-count"],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/pricing/dashboard/sellers",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = await response.json();

      return data.data;
    },
  });

  return (
    <Card className="flex flex-col gap-4 bg-white rounded-lg h-32">
      <div className="w-full flex items-center justify-between">
        <div className="w-full flex justify-between text-gray-500">
          <p className="text-xs font-semibold">Total sellers</p>
          <Users size={20} />
        </div>
      </div>
      <div className="flex flex-col items-end justify-end">
        {isLoading ? (
          <Skeleton w="3rem" h="3rem" />
        ) : (
          <div className="flex flex-col gap-2 justify-end items-end">
            <p className="text-3xl font-bold text-gray-600">{data}</p>
            <Skeleton w="3rem" h="1rem" />
          </div>
        )}
      </div>
    </Card>
  );
}
