import { ProductFilterOptions } from "../../../components/pricing/types";
import { useGetProductsComparison } from "../hooks/use-get-products";
import { ComparisonDataTablePricing } from "./comparison-datatable";
import { ClearSelectionProductsPricing } from "./clear-selection-products";
import { CompareSelectedProductsPricing } from "./compare-selected-products";

interface Props {
  viewMode: "list" | "comparison";
  filters: ProductFilterOptions;
  selectedProductIds: number[];
  setSelectedProductIds: React.Dispatch<React.SetStateAction<number[]>>;
  handleStartComparison: () => void;
}

export function ViewListPricing({
  viewMode,
  filters,
  selectedProductIds,
  setSelectedProductIds,
  handleStartComparison,
}: Props) {
  const { data, isLoading } = useGetProductsComparison({
    query: filters.query,
    marketplace: filters.marketplace,
    category: filters.category,
    seller: filters.seller,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    stock: filters.stock,
    dateTo: filters.dateTo,
    dateFrom: filters.dateFrom,
    characteristics: filters.characteristics,
    viewMode,
  });

  return isLoading ? (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  ) : (
    <div className="flex flex-col gap-5">
      {selectedProductIds.length > 0 && (
        <div className="bg-white p-4 rounded-lg flex justify-between items-center">
          <div>
            <span className="text-xs">
              <strong>{selectedProductIds.length}</strong> productos
              seleccionados para comparar.
            </span>
          </div>
          <div className="flex space-x-3">
            <ClearSelectionProductsPricing
              onClick={() => setSelectedProductIds([])}
            />
            <CompareSelectedProductsPricing
              selectedProductIds={selectedProductIds}
              handleStartComparison={handleStartComparison}
            />
          </div>
        </div>
      )}
      <ComparisonDataTablePricing
        data={data}
        selectedProductIds={selectedProductIds}
        setSelectedProductIds={setSelectedProductIds}
      />
    </div>
  );
}
