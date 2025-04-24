import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard } from "lucide-react";
import { CategoryPriceLineChart } from "../../../../pricing/dashboard/components/category-price-chart";
import { TotalCategoriesPricing } from "../../../../pricing/dashboard/components/total-categories";
import { TotalSellersCardPricing } from "../../../../pricing/dashboard/components/total-sellers-card";
import { TotalProductsCardPricing } from "../../../../pricing/dashboard/components/total-products-card";
import { RecentProductsTablePricing } from "../../../../pricing/dashboard/components/recent-products-table";
import { CheapestMarketplacePricing } from "../../../../pricing/dashboard/components/cheapest-marketplace";
import { DistributionMarketplacePricing } from "../../../../pricing/dashboard/components/distribution-marketplace-line";

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing/dashboard"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-full flex flex-col">
      <div className="relative overflow-hidden h-44 bg-gradient-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">Dashboard</p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Conoce las estadísticas de tus productos.
        </span>
        <LayoutDashboard
          className="absolute -right-7 text-indigo-500 opacity-20"
          size={170}
        />
      </div>

      <div className="flex flex-col p-5 gap-6">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <TotalProductsCardPricing />
          <TotalSellersCardPricing />
          <TotalCategoriesPricing />
          <CheapestMarketplacePricing />
        </div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-[300px]">
            <CategoryPriceLineChart />
          </div>
          <div className="h-[300px]">
            <DistributionMarketplacePricing />
          </div>
        </div>

        <div className="w-full">
          <RecentProductsTablePricing />
        </div>
      </div>
    </div>
  );
}
