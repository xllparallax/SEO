/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useSearch,
  useNavigate,
  createFileRoute,
} from "@tanstack/react-router";
import { Filter } from "lucide-react";
import { MyReportsPricing } from "../../../../pricing/comparison/components/my-reports";
import { ImportCSVPricing } from "../../../../pricing/pricing/components/import-csv";
import { QueryFilterPricing } from "../../../../pricing/pricing/components/query-filter";
import { useCallback, useState } from "react";
// import { ExportCSVPricing } from "../../../../pricing/pricing/components/export-csv";
import { QuantityProductsPricing } from "../../../../pricing/pricing/components/quantity-products";
import { Button } from "../../../../components/ui/button";
import { FiltersMainPricing } from "../../../../pricing/pricing/components/filters-main";
import { ViewListPricing } from "../../../../pricing/pricing/components/view-list";
import SavedReportsDrawer from "../../../../pricing/comparison/components/saved-reports-drawers";

type PricingFilterProps = {
  name: string;
  category: string;
  marketplace: string;
  page: string;
  minPrice: string;
  maxPrice: string;
  sale_direct: boolean;
  all_marketplaces: boolean;
};

export const Route = createFileRoute("/_authenticated/(retail)/pricing/")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>): PricingFilterProps => {
    return {
      name: search.name as string,
      category: search.category as string,
      marketplace: search.marketplace as string,
      page: search.page as string,
      minPrice: search.minPrice as string,
      maxPrice: search.maxPrice as string,
      sale_direct: search.sale_direct as boolean,
      all_marketplaces: search.all_marketplaces as boolean,
    };
  },
});

function RouteComponent() {
  const navigate = useNavigate();
  const filters = useSearch({ from: "/_authenticated/(retail)/pricing/" });

  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [quantityProducts, setQuantityProducts] = useState<string>("10");
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const [isReportsDrawerOpen, setIsReportsDrawerOpen] = useState(false);

  const handleShowFilters = () => setShowFilters((prev) => !prev);

  const handleStartComparison = useCallback(() => {
    if (selectedProductIds.length === 0) return;

    navigate({
      to: "/pricing/comparison",
      search: { ids: selectedProductIds.join(",") as unknown as any },
    });
  }, [selectedProductIds, navigate]);

  // const handleSelectReport = (reportId: string) => {
  //   //@ts-ignore
  //   navigate({ to: "/productos", search: { reportId } });
  //   setIsReportsDrawerOpen(false);
  // };

  return (
    <div className="p-6 flex-1 flex flex-col h-full overflow-y-auto gap-4">
      <div className="bg-linear-to-r rounded-xl from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <div className="w-full flex flex-col gap-3">
          <p className="text-3xl font-bold text-white">
            Comparación de Productos
          </p>
          <span className="text-sm text-white font-semibold tracking-wide">
            Compara los precios de tus productos en diferentes marketplaces.
          </span>
        </div>
      </div>
      <div className="w-full flex flex-col">
        <div className="w-full flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <QueryFilterPricing name={filters.name} />

            <div className="flex gap-4 items-center">
              <MyReportsPricing onClick={() => setIsReportsDrawerOpen(true)} />
              <ImportCSVPricing />
              {/* {selectedProductIds.length > 0 && <ExportCSVPricing />} */}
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
              minPrice={filters.minPrice}
              maxPrice={filters.maxPrice}
              marketplace={filters.marketplace}
              sale_direct={filters.sale_direct}
              all_marketplaces={filters.all_marketplaces}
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
            sale_direct={filters.sale_direct}
            all_marketplaces={filters.all_marketplaces}
            selectedProductIds={selectedProductIds}
            setSelectedProductIds={setSelectedProductIds}
            handleStartComparison={handleStartComparison}
          />
          <SavedReportsDrawer
            isOpen={isReportsDrawerOpen}
            onClose={() => setIsReportsDrawerOpen(false)}
            // onSelectReport={handleSelectReport}
          />
        </div>
      </div>
    </div>
  );
}
