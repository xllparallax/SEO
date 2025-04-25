import { useGetProductsComparison } from "../hooks/use-get-products";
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
      <div className="w-full flex items-center justify-end">
        <div className="flex items-center justify-center gap-4 bg-green-200 rounded-full px-3 py-1.5">
          <span className="text-xs font-semibold text-green-800">
            Total de Productos
          </span>
          <div className="flex items-center justify-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span className="text-xs font-semibold text-green-800">
              {data?.meta?.total}
            </span>
          </div>
        </div>
      </div>
      <ComparisonDataTablePricing
        data={data}
        selectedProductIds={selectedProductIds}
        setSelectedProductIds={setSelectedProductIds}
      />
    </div>
  );
}
