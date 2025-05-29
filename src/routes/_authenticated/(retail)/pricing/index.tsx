/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useSearch,
  useNavigate,
  createFileRoute,
} from "@tanstack/react-router";
import { Filter } from "lucide-react";
import { useCallback, useState } from "react";
import { QueryFilterPricing } from "./index/-components/query-filter";
import { MyReportsPricing } from "./-components/my-reports";
import { ImportCSV } from "./index/-components/import-csv";
import { Button } from "../../../../components/ui/button";
import { FiltersMainPricing } from "./index/-components/filters/filters-main";
import { ViewListPricing } from "./index/-components/view-list";
import { SavedReportsDrawer } from "./-components/saved-reports-drawer";
import { QuantityProductsPricing } from "./-components/quantity-products";
import { Section } from "../../../../components/ui/section";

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
  const filters = useSearch({
    from: "/_authenticated/(retail)/pricing/",
  });

  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [quantityProducts, setQuantityProducts] = useState<string>("10");
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const [isReportsDrawerOpen, setIsReportsDrawerOpen] = useState(false);

  const handleShowFilters = () => setShowFilters((prev) => !prev);

  const handleStartComparison = useCallback(() => {
    if (selectedProductIds.length === 0) return;

    interface ComparisonSearchParams {
      ids: string;
      sale_direct?: boolean;
    }

    const searchParams: ComparisonSearchParams = {
      ids: selectedProductIds.join(","),
    };

    if (filters && filters.sale_direct === true) {
      searchParams.sale_direct = true;
    }

    navigate({
      to: "/pricing/comparison",
      search: searchParams as any,
    });
  }, [selectedProductIds, navigate, filters]);

  return (
    <Section>
      <div className="bg-linear-to-r rounded-xl from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <div className="w-full flex flex-col gap-3">
          <p className="text-2xl font-bold text-white">
            Comparación de Productos
          </p>
          <span className="text-xs text-white font-semibold tracking-wide">
            Compara los precios de tus productos en diferentes marketplaces.
          </span>
        </div>
      </div>
      <div className="w-full flex flex-col">
        <div className="w-full flex flex-col gap-4">
          <div className="flex flex-col gap-5 md:gap-0 md:flex-row w-full items-start md:items-center justify-between">
            <QueryFilterPricing name={filters.name} />

            <div className="flex w-full gap-4 items-center justify-between md:justify-end">
              <MyReportsPricing onClick={() => setIsReportsDrawerOpen(true)} />
              <ImportCSV />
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
          />
        </div>
      </div>
    </Section>
  );
}
