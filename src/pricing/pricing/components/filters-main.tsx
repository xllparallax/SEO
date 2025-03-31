import { CategoryFilterPricing } from "./category-filter";
import { MinPriceFilterPricing } from "./min-price-filter";
import { MaxPriceFilterPricing } from "./max-price-filter";
// import { MarketplaceFilterPricing } from "./marketplace-filter";

export function FiltersMainPricing({
  category,
  minPrice,
  maxPrice,
}: {
  category: string;
  minPrice: string;
  maxPrice: string;
}) {
  return (
    <div className="w-full p-4 bg-white rounded-lg">
      <div className="w-full flex gap-2 ">
        <CategoryFilterPricing category={category} />
        <MinPriceFilterPricing minPrice={minPrice} />
        <MaxPriceFilterPricing maxPrice={maxPrice} />
      </div>
    </div>
  );
}
