import {
  useSearch,
  useNavigate,
  createFileRoute,
} from "@tanstack/react-router";
import { Button } from "../../../components/ui/button";
import { ViewListPricing } from "../../../pricing/pricing/components/view-list";
import { ExportCSVPricing } from "../../../pricing/pricing/components/export-csv";
import { FiltersMainPricing } from "../../../pricing/pricing/components/filters-main";
import { QueryFilterPricing } from "../../../pricing/pricing/components/query-filter";
import { Filter, ShoppingBag } from "lucide-react";
import { useCallback, useState } from "react";
import { QuantityProductsPricing } from "../../../pricing/pricing/components/quantity-products";
import { MyReportsPricing } from "../../../pricing/comparison/components/my-reports";
import SavedReportsDrawer from "../../../pricing/comparison/components/saved-reports-drawers";

type PricingFilterProps = {
  name: string;
  category: string;
  marketplace: string;
  page: string;
  minPrice: string;
  maxPrice: string;
};

export const Route = createFileRoute("/_layout/(pricing)/pricing/")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>): PricingFilterProps => {
    return {
      name: search.name as string,
      category: search.category as string,
      marketplace: search.marketplace as string,
      page: search.page as string,
      minPrice: search.minPrice as string,
      maxPrice: search.maxPrice as string,
    };
  },
});

function RouteComponent() {
  const navigate = useNavigate();
  const filters = useSearch({ from: "/_layout/(pricing)/pricing/" });

  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [quantityProducts, setQuantityProducts] = useState<string>("5");
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const [isReportsDrawerOpen, setIsReportsDrawerOpen] = useState(false);

  const handleShowFilters = () => setShowFilters((prev) => !prev);

  const handleStartComparison = useCallback(() => {
    if (selectedProductIds.length === 0) return;

    navigate({
      to: "./comparison",
      search: { ids: selectedProductIds.join(",") },
    });
  }, [selectedProductIds, navigate]);

  const handleSelectReport = (reportId: string) => {
    // navigate(`/productos?reportId=${reportId}`);
    setIsReportsDrawerOpen(false);
  };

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
      <div className="w-full flex flex-col">
        <div className="w-full flex flex-col gap-4 p-6">
          <div className="flex items-center justify-between">
            <QueryFilterPricing name={filters.name} />

            <div className="flex gap-4 items-center">
              <MyReportsPricing onClick={() => setIsReportsDrawerOpen(true)} />
              {selectedProductIds.length > 0 && (
                <>
                  <ExportCSVPricing selectedProductIds={selectedProductIds} />
                </>
              )}
              <QuantityProductsPricing
                quantity={quantityProducts}
                setQuantity={setQuantityProducts}
              />
              <Button
                onClick={handleShowFilters}
                className={`group p-2.5 ${
                  showFilters
                    ? "bg-indigo-500"
                    : "bg-white border border-indigo-500"
                }`}
              >
                <Filter
                  size={14}
                  className={`${
                    showFilters
                      ? "text-white"
                      : "text-indigo-500 group-hover:text-white"
                  }`}
                />
              </Button>
            </div>
          </div>
          {showFilters && (
            <FiltersMainPricing
              category={filters.category}
              marketplace={filters.marketplace}
              minPrice={filters.minPrice}
              maxPrice={filters.maxPrice}
            />
          )}
          <ViewListPricing
            name={filters.name}
            category={filters.category}
            page={filters.page}
            marketplaces={filters.marketplace}
            minPrice={filters.minPrice}
            maxPrice={filters.maxPrice}
            quantity={quantityProducts}
            selectedProductIds={selectedProductIds}
            setSelectedProductIds={setSelectedProductIds}
            handleStartComparison={handleStartComparison}
          />
          <SavedReportsDrawer
            isOpen={isReportsDrawerOpen}
            onClose={() => setIsReportsDrawerOpen(false)}
            onSelectReport={handleSelectReport}
          />
        </div>
      </div>
    </div>
  );
}
