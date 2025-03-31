import { CategoryFilterPricing } from "./category-filter";
import { MinPriceFilterPricing } from "./min-price-filter";
import { MaxPriceFilterPricing } from "./max-price-filter";
import { MarketplaceFilterPricing } from "./marketplace-filter";

export function FiltersMainPricing({
  category,
  marketplace,
  minPrice,
  maxPrice,
}: {
  category: string;
  marketplace: string;
  minPrice: string;
  maxPrice: string;
}) {
  return (
    <div className="w-full p-4 bg-white rounded-lg">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 ">
        <CategoryFilterPricing category={category} />
        <MarketplaceFilterPricing marketplace={marketplace} />
        <MinPriceFilterPricing minPrice={minPrice} />
        <MaxPriceFilterPricing maxPrice={maxPrice} />
      </div>
    </div>
  );
}
