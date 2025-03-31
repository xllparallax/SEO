import { Card } from "../../../components/collections";
import { Barcode } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "../../../components/ui/skeleton";

export function TotalProductsCardPricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-products-count"],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/pricing/dashboard/products",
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
    <Card className="flex flex-col justify-between bg-white rounded-lg h-32">
      <div className="w-full flex items-center justify-between">
        <div className="w-full flex justify-between text-gray-500">
          <p className="text-xs font-semibold">Total de productos</p>
          <Barcode size={20} />
        </div>
      </div>
      <div className="flex flex-col items-end justify-end">
        {isLoading ? (
          <Skeleton w="3rem" h="3rem" />
        ) : (
          <div className="flex flex-col gap-2">
            <p className="text-3xl font-bold text-gray-600">{data}</p>
            <Skeleton w="3rem" h="1rem" />
          </div>
        )}
      </div>
    </Card>
  );
}
