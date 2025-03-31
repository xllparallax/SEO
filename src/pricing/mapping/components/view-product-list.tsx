import { useGetProductNoMapped } from "../hooks/use-get-product-n-mapped";
import { ComparisonDataTablePricing } from "../../pricing/components/comparison-datatable";
import { ClearSelectionProductsPricing } from "../../pricing/components/clear-selection-products";

interface Props {
  name: string;
  category: string;
  page: string;
  marketplaces: string;
  minPrice: string;
  maxPrice: string;
  quantity: string;
  selectedProductIds: number[];
  setSelectedProductIds: React.Dispatch<React.SetStateAction<number[]>>;
}

export function ViewProdductListPricing({
  name,
  category,
  page,
  marketplaces,
  minPrice,
  maxPrice,
  quantity,
  selectedProductIds,
  setSelectedProductIds,
}: Props) {
  const { data, isLoading } = useGetProductNoMapped({
    name,
    category,
    limit: quantity,
    page,
    marketplaces,
    minPrice,
    maxPrice,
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
              seleccionados para comparar manualmente.
            </span>
          </div>
          <div className="flex space-x-3">
            <ClearSelectionProductsPricing
              onClick={() => setSelectedProductIds([])}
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
