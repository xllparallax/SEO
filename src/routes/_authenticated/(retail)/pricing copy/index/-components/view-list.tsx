import { useGetProductsComparison } from "../../-hooks/use-get-products";
import { ComparisonDataTablePricing } from "./comparison-datatable";
import { ClearSelectionProductsPricing } from "./clear-selection-products";
import { CompareSelectedProductsPricing } from "./compare-selected-products";

interface Props {
  name: string;
  category: string;
  page: string;
  marketplaces: string;
  minPrice: string;
  maxPrice: string;
  quantity: string;
  sale_direct: boolean;
  all_marketplaces: boolean;
  selectedProductIds: number[];
  setSelectedProductIds: React.Dispatch<React.SetStateAction<number[]>>;
  handleStartComparison: () => void;
}

export function ViewListPricing({
  name,
  category,
  page,
  marketplaces,
  minPrice,
  maxPrice,
  quantity,
  sale_direct,
  all_marketplaces,
  selectedProductIds,
  setSelectedProductIds,
  handleStartComparison,
}: Props) {
  const { data, isLoading } = useGetProductsComparison({
    name,
    category,
    limit: quantity,
    page,
    marketplaces,
    minPrice,
    maxPrice,
    sale_direct,
    all_marketplaces,
  });

  return isLoading ? (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  ) : (
    <div className="flex flex-col gap-5">
      {selectedProductIds.length > 0 && (
        <div className="bg-white p-4 rounded-lg flex flex-col md:flex-row gap-5 md:gap-0 justify-between items-center">
          <div>
            <span className="text-sm md:text-xs">
              <strong>{selectedProductIds.length}</strong> productos
              seleccionados para comparar.
            </span>
          </div>
          <div className="flex space-x-3 text-balance">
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
