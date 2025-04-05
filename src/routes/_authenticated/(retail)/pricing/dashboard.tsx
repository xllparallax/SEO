import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard } from "lucide-react";
import { TotalProductsCardPricing } from "../../../../pricing/dashboard/components/total-products-card";
import { AveragePriceCardPricing } from "../../../../pricing/dashboard/components/average-price-card";
import { TotalSellersCardPricing } from "../../../../pricing/dashboard/components/total-sellers-card";
import { PriceVariationCardPricing } from "../../../../pricing/dashboard/components/price-variation-card";
import { PriceHistoryCardPricing } from "../../../../pricing/dashboard/components/price-history-chart";
import { DistributionMarketplacePricing } from "../../../../pricing/dashboard/components/distribution-marketplace-line";
import { RecentProductsTablePricing } from "../../../../pricing/dashboard/components/recent-products-table";

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing/dashboard"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-full flex flex-col gap-">
      <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">Dashboard</p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Conoce las estadísticas de tus productos.
        </span>
        <LayoutDashboard
          className="absolute -right-7 text-indigo-500"
          size={170}
        />
      </div>
      <div className="flex flex-col p-5 gap-4">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <TotalProductsCardPricing />
          <AveragePriceCardPricing />
          <TotalSellersCardPricing />
          <PriceVariationCardPricing />
        </div>
        <div className="w-full flex items-center justify-center gap-4">
          <PriceHistoryCardPricing />
          <DistributionMarketplacePricing />
        </div>
        <div className="w-full flex items-center justify-center">
          <RecentProductsTablePricing />
        </div>
      </div>
    </div>
  );
}
