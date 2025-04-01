import { LineChart } from "lucide-react";
import { Card } from "../../../components/collections";

export function PriceHistoryCardPricing() {
  return (
    <Card className="flex-2 bg-white h-72">
      <div className="w-full flex items-center justify-between">
        <div className="w-full flex justify-between text-gray-500">
          <p className="text-xs font-semibold">Historial de preios</p>
          <LineChart size={20} />
        </div>
      </div>
    </Card>
  );
}
