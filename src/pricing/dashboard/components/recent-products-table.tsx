import { Card } from "../../../components/collections";
import { BetweenHorizontalStart } from "lucide-react";

export function RecentProductsTablePricing() {
  return (
    <Card className="w-full h-72 bg-white rounded-xl">
      <div className="w-full flex items-center justify-between">
        <div className="w-full flex justify-between text-gray-500">
          <p className="text-xs font-semibold">Productos recientes</p>
          <BetweenHorizontalStart size={17} />
        </div>
      </div>
    </Card>
  );
}
