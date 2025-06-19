import { CategoryFilter } from "./category";
import { MarketplaceFilter } from "./marketplace";
import { FilterMarketplaceOlimpica } from "./marketplace-olimpica";
import { FilterSalesDirect } from "./sales-direct";

export function FiltersMainPricing({
  category,
  marketplace,
  sale_direct,
  all_marketplaces,
}: {
  category: string;
  marketplace: string;
  sale_direct: boolean;
  all_marketplaces: boolean;
}) {
  return (
    <div className="w-full p-4 bg-white rounded-lg">
      <div className="w-full flex flex-col md:flex-row gap-2 ">
        <CategoryFilter category={category} />
        <MarketplaceFilter marketplace={marketplace} />
        <FilterSalesDirect salesDirect={sale_direct} />
        <FilterMarketplaceOlimpica allMarketplaces={all_marketplaces} />
      </div>
    </div>
  );
}
