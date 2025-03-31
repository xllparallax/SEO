import { useMemo } from "react";
import { ProductFilterOptions } from "../../../components/pricing/types";
import { useGetComparisonProducts } from "../hooks/use-get-comparison-p";

interface Props {
  viewMode: "list" | "comparison";
  filters: ProductFilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<ProductFilterOptions>>;
  selectedProductIds: number[];
}

export function ViewComparisonPricing({
  viewMode,
  filters,
  setFilters,
  selectedProductIds,
}: Props) {
  const { comparisonProducts } = useGetComparisonProducts({
    selectedProductIds,
    viewMode,
  });

  const marketplaces = useMemo(
    () => [
      "Olímpica",
      "Mercado Libre",
      "Éxito",
      "Falabella",
      "Alkosto",
      "Jumbo",
    ],
    []
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-white rounded-lg p-4">
        <h3 className="text-xs mb-6 text-gray-600 font-semibold">
          Marketplaces a comparar
        </h3>
        <div className="flex flex-wrap items-center gap-4">
          {marketplaces.map((mp) => (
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
                onChange={(e) => {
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

      {/* <ComparisonTable
            products={comparisonProducts}
            marketplaces={marketplaces}
            reportId={currentReportId || undefined}
            reportName={currentReportName}
            onDeleteReport={currentReportId ? handleDeleteReport : undefined}
            onSaveReport={handleSaveReport}
          /> */}
    </div>
  );
}
