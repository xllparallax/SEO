import { ShoppingBag } from "lucide-react";
import { ComparisonTable } from "../../../pricing/comparison/components/comparision-table";
import { useMemo, useState } from "react";
import { ProductFilterOptions } from "../../../components/pricing/types";
import { useGetComparisonProducts } from "../../../pricing/comparison/hooks/use-get-comparison-p";
import { ProductIds, ProductSearch } from "../../../pricing/comparison/types";
import { createFileRoute, useSearch } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/(pricing)/pricing/comparison")({
  component: PricinComparisionPage,
  validateSearch: (search: Record<string, unknown>): ProductSearch => {
    return {
      ids: search.ids as ProductIds,
    };
  },
});

function PricinComparisionPage() {
  const search = useSearch({
    from: "/_layout/(pricing)/pricing/comparison",
  });

  const ids =
    typeof search.ids === "string"
      ? (search.ids as string).split(",")
      : (search.ids as string[]);

  const { data, isLoading } = useGetComparisonProducts(ids);

  const availableMarketplaces = useMemo(
    () => [
      "olimpica",
      "mercadolibre",
      "exito",
      "falabella",
      "alkosto",
      "jumbo",
    ],
    []
  );

  const [filters, setFilters] = useState<ProductFilterOptions>({
    marketplace: availableMarketplaces,
  });

  const sortedSelectedMarketplaces = useMemo(
    () =>
      availableMarketplaces.filter((mp) =>
        filters.marketplace ? filters.marketplace.includes(mp) : false
      ),
    [availableMarketplaces, filters.marketplace]
  );

  const processedProducts = useMemo(() => {
    if (!data) return [];
    return data.map((product) => {
      const offers = product.offers;
      if (offers.length > 0) {
        const prices = offers.map((o) => parseFloat(String(o.price)));
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        let lowestAssigned = false;
        let highestAssigned = false;
        for (const offer of offers) {
          const price = parseFloat(String(offer.price));
          if (!lowestAssigned && price === minPrice) {
            offer.isLowest = true;
            lowestAssigned = true;
          } else {
            offer.isLowest = false;
          }
          if (!highestAssigned && price === maxPrice) {
            offer.isHighest = true;
            highestAssigned = true;
          } else {
            offer.isHighest = false;
          }
        }
      }
      return product;
    });
  }, [data]);

  console.log(processedProducts);

  return (
    <div className="flex flex-col w-full">
      <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">
          Comparación de Productos
        </p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Compara los precios de tus productos en diferentes marketplaces.
        </span>
        <ShoppingBag className="absolute -right-7 text-indigo-500" size={170} />
      </div>

      <div className="p-4">
        <div className="bg-white rounded-lg p-4 mb-6">
          <h3 className="text-xs mb-6 text-gray-600 font-semibold">
            Marketplaces a comparar
          </h3>
          <div className="flex flex-wrap items-center gap-4">
            {availableMarketplaces.map((mp) => (
              <label
                key={mp}
                className="inline-flex items-center space-x-2 cursor-pointer p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
              >
                <input
                  type="checkbox"
                  className="form-checkbox h-4 w-4 text-indigo-600 transition-colors duration-200"
                  checked={
                    mp === "Olímpica" ||
                    (filters.marketplace
                      ? filters.marketplace.includes(mp)
                      : false)
                  }
                  disabled={mp === "Olímpica"}
                  onChange={(e) => {
                    if (mp === "Olímpica") return;
                    if (e.target.checked) {
                      setFilters((prev) => ({
                        ...prev,
                        marketplace: [...(prev.marketplace || []), mp],
                      }));
                    } else {
                      setFilters((prev) => ({
                        ...prev,
                        marketplace: (prev.marketplace || []).filter(
                          (m) => m !== mp
                        ),
                      }));
                    }
                  }}
                />
                <span className="text-xs text-gray-600">{mp}</span>
              </label>
            ))}
          </div>
        </div>
        {!isLoading && (
          <ComparisonTable
            products={data}
            selectedMarketplaces={sortedSelectedMarketplaces}
          />
        )}
      </div>
    </div>
  );
}
