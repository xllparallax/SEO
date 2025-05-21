import { CircleDollarSign } from "lucide-react";
import { PricesCardsPricing } from "./price-cards";
import { PricesChartPricing } from "./prices-chart";

export interface OfferPricing {
  marketplace: string;
  seller: string;
  price: number;
  currency: string;
  productUrl: string;
  extractionDate: string;
  isOfficialSeller: boolean;
}

export interface PricingRange {
  currency: string;
  highestPrice: {
    marketplace: string;
    price: number;
    priceDifference: number;
    productUrl: string;
    seller: string;
  };
  lowestPrice: {
    marketplace: string;
    percentageDifference: number;
    price: number;
    priceDifference: number;
    productUrl: string;
    seller: string;
  };
}

export interface PropsDataHistorical {
  offers: OfferPricing[];
  priceRange: PricingRange;
}

export function ProductPriceHistory({
  data,
  isLoading,
}: {
  data: PropsDataHistorical;
  isLoading: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-start w-[80%] h-full rounded-lg gap-5 p-4 overflow-hidden">
      <div className="flexwhite items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center p-1.5 rounded-lg bg-green-50">
            <CircleDollarSign size={16} className="text-green-500" />
          </div>
          <span className="text-xs text-gray-700">Historial de Precios</span>
        </div>
      </div>
      <div className="h-auto w-full">
        <PricesCardsPricing data={data} isLoading={isLoading} />
      </div>
      <div className="w-full flex flex-wrap gap-2 justify-end">
        <PricesChartPricing data={data} isLoading={isLoading} />
      </div>
    </div>
  );
}
