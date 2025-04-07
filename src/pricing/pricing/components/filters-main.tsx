import { CategoryFilterPricing } from "./category-filter";
import { MinPriceFilterPricing } from "./min-price-filter";
import { MaxPriceFilterPricing } from "./max-price-filter";
import { MarketplaceFilterPricing } from "./marketplace-filter";

export function FiltersMainPricing({
  category,
  minPrice,
  maxPrice,
  marketplace,
}: {
  category: string;
  minPrice: string;
  maxPrice: string;
  marketplace: string;
}) {
  return (
    <div className="w-full p-4 bg-white rounded-lg">
      <div className="w-full flex gap-2 ">
        <CategoryFilterPricing category={category} />
        <MarketplaceFilterPricing marketplace={marketplace} />
        <MinPriceFilterPricing minPrice={minPrice} />
        <MaxPriceFilterPricing maxPrice={maxPrice} />
      </div>
    </div>
  );
}
