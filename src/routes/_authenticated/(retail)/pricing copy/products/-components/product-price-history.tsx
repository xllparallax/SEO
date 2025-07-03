/* eslint-disable @typescript-eslint/no-explicit-any */
import { CircleDollarSign } from "lucide-react";
import { PricesCardsPricing } from "./price-cards";
import { PricesChartPricing } from "./prices-chart";

export interface CurrentPrice {
  marketplace: string;
  seller: string;
  price: number;
  originalPrice: number | null;
  discount: number | null;
  lastUpdate: string;
  productUrl: string;
}

export interface PriceRangeSummary {
  lowest: {
    price: number;
    marketplace: string;
    seller: string;
    date: string;
    url: string;
  };
  highest: {
    price: number;
    marketplace: string;
    seller: string;
    date: string;
    url: string;
  };
  difference: number;
  percentageDifference: string;
}

export interface TimelinePoint {
  date: string;
  prices: Record<string, number>;
}

export interface PropsDataHistorical {
  productInfo?: {
    mappingId: string;
    normalizedModel: string;
    normalizedBrand: string;
    productName: string;
    imageUrl: string;
    categoryName: string;
  };
  summary?: {
    totalRecords: number;
    marketplacesTracked: number;
    daysAnalyzed: number;
    dateRange: {
      from: string;
      to: string;
    };
    priceRange: PriceRangeSummary;
    currentPriceRange?: PriceRangeSummary;
  };
  currentPrices?: CurrentPrice[];
  timeline?: TimelinePoint[];
  marketplaceData?: Record<string, any>;
  rawHistory?: any[];
}

export function ProductPriceHistory({
  data,
  isLoading,
}: {
  data: PropsDataHistorical;
  isLoading: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-start w-full md:w-[75%] h-full rounded-lg gap-5 p-4 overflow-hidden">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center p-1.5 rounded-lg bg-green-50">
            <CircleDollarSign size={16} className="text-green-500" />
          </div>
          <span className="text-xs text-gray-700">Historial de Precios</span>
        </div>
      </div>
      <div className="w-full">
        <PricesCardsPricing data={data} isLoading={isLoading} />
      </div>
      <div className="w-full flex flex-wrap gap-2 justify-end">
        <PricesChartPricing data={data} isLoading={isLoading} />
      </div>
    </div>
  );
}
