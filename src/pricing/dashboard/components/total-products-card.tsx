import { Card } from "../../../components/collections";
import { Barcode } from "lucide-react";

export function TotalProductsCardPricing() {
  return (
    <Card className="flex flex-col gap-4 bg-white rounded-lg h-32">
      <div className="w-full flex items-center justify-between">
        <div className="w-full flex justify-between text-gray-500">
          <p className="text-xs font-semibold">Total de productos</p>
          <Barcode size={20} />
        </div>
      </div>
    </Card>
  );
}
