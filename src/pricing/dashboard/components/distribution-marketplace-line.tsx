import { MdVerticalDistribute } from "react-icons/md";
import { Card } from "../../../components/collections";

export function DistributionMarketplacePricing() {
  return (
    <Card className="flex-1 bg-white h-72">
      <div className="w-full flex items-center justify-between">
        <div className="w-full flex justify-between text-gray-500">
          <p className="text-xs font-semibold">Distribución por Marketplace</p>
          <MdVerticalDistribute size={20} />
        </div>
      </div>
    </Card>
  );
}
