// import { InputSearch } from "../../../components/ui/input-search";
// import ComparisonTable from "../../../components/pricing/comparation-table";
import {
  useSearch,
  useNavigate,
  createFileRoute,
} from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
// import SavedReportsDrawer from "../../../pricing/comparison/components/saved-reports-drawers";
// import {
//   // ProductBase,
//   // ComparisonProduct,
//   ProductFilterOptions,
// } from "../../../components/pricing/types";
import {
  // ViewListPrecing,
  ViewListPricing,
} from "../../../pricing/pricing/components/view-list";
import { ExportCSVPricing } from "../../../pricing/pricing/components/export-csv";
import { FiltersMainPricing } from "../../../pricing/pricing/components/filters-main";
import { useCallback, useState } from "react";
import { QueryFilterPricing } from "../../../pricing/pricing/components/query-filter";
// import { MyReportsPricing } from "../../../pricing/comparison/components/my-reports";
// import { BackToListPricing } from "../../../pricing/comparison/components/back-to-list";
// import { useGetComparisonProducts } from "../../../pricing/comparison/hooks/use-get-comparison-p";
// import { ViewComparisonPricing } from "../../../pricing/comparison/components/view-comparison";
// import { useGetComparisonProducts } from "../../../pricing/comparison/hooks/use-get-comparison-p";
// import { ViewComparisonPricing } from "../../../pricing/comparison/components/view-comparison";

type PricingFilterProps = {
  name: string;
  category: string;
};

export const Route = createFileRoute("/_layout/(pricing)/pricing/")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>): PricingFilterProps => {
    return {
      name: search.query as string,
      category: search.category as string,
    };
  },
});

function RouteComponent() {
  const navigate = useNavigate();
  const filters = useSearch({ from: "/_layout/(pricing)/pricing/" });

  // const [filters, setFilters] = useState<ProductFilterOptions>({
  //   query: "",
  //   marketplace: [],
  //   category: [],
  //   seller: [],
  //   minPrice: 0,
  //   maxPrice: 0,
  //   stock: false,
  //   dateTo: "",
  //   dateFrom: "",
  //   characteristics: {},
  // });

  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  // const [viewMode, setViewMode] = useState<'list' | 'comparison'>('list')

  // const handleOnChangeFilter = useCallback(
  //   (e: React.ChangeEvent<HTMLInputElement>) => {
  //     const { name, value } = e.target;
  //     setFilters((prev) => ({ ...prev, [name]: value }));
  //   },
  //   []
  // );

  // const toggleProductSelection = useCallback((productId: number) => {
  //   setSelectedProductIds((prev) =>
  //     prev.includes(productId)
  //       ? prev.filter((id) => id !== productId)
  //       : [...prev, productId]
  //   );
  // }, []);

  const handleStartComparison = useCallback(() => {
    if (selectedProductIds.length === 0) return;

    navigate({
      to: "./comparison",
      search: { ids: selectedProductIds.join(",") },
    });
    // setViewMode("comparison");
    // setCurrentReportId(null);
    // setCurrentReportName("");
    // Aquí podrías agregar alguna lógica adicional para obtener datos de comparación específicos.
  }, [selectedProductIds, navigate]);

  // const handleStartComparison = async () => {
  //   if (selectedProductIds.length === 0) return;

  //   setComparisonLoading(true);
  //   try {
  //     // const data = await fetchComparisonProducts(selectedProductIds);
  //     // console.log("Datos de comparación recibidos:", data);
  //     // setComparisonProducts(data);
  //     setViewMode("comparison");
  //     setCurrentReportId(null);
  //     setCurrentReportName("");
  //     // navigate("/productos");
  //   } catch (error) {
  //     console.error("Error fetching comparison data:", error);
  //   } finally {
  //     setComparisonLoading(false);
  //   }
  // };

  // const [marketplaces, setMarketplaces] = useState<string[]>([
  //   "Olímpica",
  //   "Mercado Libre",
  //   "Éxito",
  //   "Falabella",
  //   "Alkosto",
  //   "Jumbo",
  // ]);
  // const [comparisonLoading, setComparisonLoading] = useState(false);
  // const [isReportsDrawerOpen, setIsReportsDrawerOpen] = useState(false);
  // const [currentReportId, setCurrentReportId] = useState<string | null>(null);

  // useEffect(() => {
  //   const { reportId } = search;
  //   if (reportId) {
  //     loadReportById(reportId);
  //   }
  // }, [search]);

  // const loadReportById = async (reportId: string) => {
  //   setIsLoading(true);
  //   try {
  //     const report = await fetchReportWithProducts(reportId);
  //     if (report && report.products) {
  //       setComparisonProducts(report.products);
  //       setViewMode("comparison");
  //       setCurrentReportId(report.id);
  //       setCurrentReportName(report.nombre);
  //     }
  //   } catch (error) {
  //     console.error("Error loading report:", error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   const loadProducts = async () => {
  //     if (viewMode === "comparison" && currentReportId) return;

  //     setIsLoading(true);
  //     // const data = await fetchUniqueProducts(filters);
  //     // setProducts(data);
  //     // setIsLoading(false);
  //   };

  //   loadProducts();
  // }, [filters, viewMode, currentReportId]);

  // const handleFilterChange = (newFilters: ProductFilterOptions) => {
  //   setFilters(newFilters);
  //   // setViewMode("list");
  //   setSelectedProductIds([]);
  //   // setCurrentReportId(null);
  //   // setCurrentReportName("");
  //   // navigate("/productos");
  // };

  // const handleSaveReport = async (name: string) => {
  //   try {
  //     console.log("ProductComparison - Guardando informe:", name);
  //     console.log("currentReportId:", currentReportId);
  //     console.log("selectedProductIds:", selectedProductIds);

  //     // if (currentReportId) {
  //       // console.log("Actualizando nombre del informe:", currentReportId, name);
  //       // const success = await updateReportName(currentReportId, name);
  //       // if (success) {
  //       //   console.log("Nombre actualizado con éxito");
  //       //   setCurrentReportName(name);
  //       // } else {
  //       //   console.error("Error al actualizar el nombre del informe");
  //       // }
  //     // } else {
  //       // Crear un nuevo informe
  //       // En vista de comparación, usar los IDs de productos en el estado selectedProductIds
  //       // const productIdsToSave =
  //       //   viewMode === "comparison"
  //       //     ? comparisonProducts.map((p) => p.id)
  //       //     : selectedProductIds;

  //       // console.log("Creando nuevo informe con productos:", productIdsToSave);

  //       // const reportId = await createComparisonReport(name, productIdsToSave);

  //       // if (reportId) {
  //       //   console.log("Informe creado con ID:", reportId);
  //       //   setCurrentReportId(reportId);
  //       //   setCurrentReportName(name);
  //       // navigate(`/productos?reportId=${reportId}`);
  //       navigate({});
  //       // } else {
  //       //   console.error("Error al crear el informe, no se recibió ID");
  //       // }
  //     }
  //   } catch (error) {
  //     console.error("Error guardando informe:", error);
  //   }
  // };

  // const handleDeleteReport = async () => {
  //   if (!currentReportId) return;

  //   if (window.confirm("¿Estás seguro de eliminar este informe?")) {
  //     // const success = await deleteReport(currentReportId);
  //     // if (success) {
  //     //   setViewMode("list");
  //     //   setCurrentReportId(null);
  //     //   setCurrentReportName("");
  //     //   navigate("/productos");
  //     // }
  //   }
  // };

  // const handleSelectReport = (reportId: string) => {
  //   // navigate(`/productos?reportId=${reportId}`);
  //   setIsReportsDrawerOpen(false);
  // };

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
      <div className="w-full flex flex-col pr-4">
        {/* <div className="w-full flex justify-end items-center">
          <div className="w-full flex items-center justify-end space-x-3">
            <InputSearch
              searchQuery={filters.query}
              name="query"
              onChange={handleOnChangeFilter}
              placeholder="Buscar productos..."
            />
          </div>
        </div> */}

        {/* <FilterPanel
          onFilterChange={handleFilterChange}
          initialFilters={filters}
        /> */}
        <div className="w-full flex gap-4">
          <div className="bg-white p-6">
            <FiltersMainPricing category={filters.category} />
          </div>
          <div className="flex-1 flex flex-col mt-5 gap-4">
            <div className="flex items-center justify-between">
              <QueryFilterPricing name={filters.name} />
              {/* <MyReportsPricing onClick={() => setIsReportsDrawerOpen(true)} /> */}
              {selectedProductIds.length > 0 && (
                <ExportCSVPricing selectedProductIds={selectedProductIds} />
              )}
              {/* {viewMode === "comparison" && (
                <BackToListPricing
                  onClick={() => {
                    setViewMode("list");
                    setCurrentReportId(null);
                    setCurrentReportName("");
                  }}
                /> */}
            </div>
            <ViewListPricing
              name={filters.name}
              category={filters.category}
              selectedProductIds={selectedProductIds}
              setSelectedProductIds={setSelectedProductIds}
              handleStartComparison={handleStartComparison}
            />
            {/* )} */}
          </div>
        </div>

        {/* ) : ( */}
        {/* <ViewComparisonPricing
            viewMode={viewMode}
            filters={filters}
            setFilters={setFilters}
            selectedProductIds={selectedProductIds}
          /> */}
        {/* )} */}

        {/* <SavedReportsDrawer
          isOpen={isReportsDrawerOpen}
          onClose={() => setIsReportsDrawerOpen(false)}
          onSelectReport={handleSelectReport}
        /> */}
      </div>
    </div>
  );
}
