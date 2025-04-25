import { FilterSaleDirect } from "./filter-sale_direct";
import { CategoryFilterPricing } from "./category-filter";
import { MinPriceFilterPricing } from "./min-price-filter";
import { MaxPriceFilterPricing } from "./max-price-filter";
import { MarketplaceFilterPricing } from "./marketplace-filter";

export function FiltersMainPricing({
  category,
  minPrice,
  maxPrice,
  marketplace,
  sale_direct,
}: {
  category: string;
  minPrice: string;
  maxPrice: string;
  marketplace: string;
  sale_direct: boolean;
}) {
  return (
    <div className="w-full p-4 bg-white rounded-lg">
      <div className="w-full flex gap-2 ">
        <CategoryFilterPricing category={category} />
        <MarketplaceFilterPricing marketplace={marketplace} />
        <MinPriceFilterPricing minPrice={minPrice} />
        <MaxPriceFilterPricing maxPrice={maxPrice} />
        <FilterSaleDirect sale_direct={sale_direct} />
      </div>
    </div>
  );
}
