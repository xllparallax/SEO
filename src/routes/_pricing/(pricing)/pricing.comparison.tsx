import { Tab } from "../../../components/ui/tab";
import { InputSearch } from "../../../components/ui/input-search";
import { ShoppingBag } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import ComparisonTable from "../../../components/pricing/comparation-table";
import {
  useSearch,
  useNavigate,
  createFileRoute,
} from "@tanstack/react-router";
import SavedReportsDrawer from "../../../pricing/comparison/components/saved-reports-drawers";
import {
  // ProductBase,
  // ComparisonProduct,
  ProductFilterOptions,
} from "../../../components/pricing/types";
import { ExportCSVPricing } from "../../../pricing/comparison/components/export-csv";
import { MyReportsPricing } from "../../../pricing/comparison/components/my-reports";
import { BackToListPricing } from "../../../pricing/comparison/components/back-to-list";
// import { useGetComparisonProducts } from "../../../pricing/comparison/hooks/use-get-comparison-p";
import { useGetProductsComparison } from "../../../pricing/comparison/hooks/use-get-products";
import { ComparisonDataTablePricing } from "../../../pricing/comparison/components/comparison-datatable";
import { ClearSelectionProductsPricing } from "../../../pricing/comparison/components/clear-selection-products";
import { useCallback, useMemo, useState } from "react";
import { CompareSelectedProductsPricing } from "../../../pricing/comparison/components/compare-selected-products";
import { CompareSelectionProductsPricing } from "../../../pricing/comparison/components/compare-selection-products";

export const Route = createFileRoute("/_pricing/(pricing)/pricing/comparison")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      reportId:
        typeof search.reportId === "string" ? search.reportId : undefined,
    };
  },
});

function RouteComponent() {
  const activeTab = useLocation();
  const search = useSearch({ from: "/_pricing/(pricing)/pricing/comparison" });
  const navigate = useNavigate();

  const [filters, setFilters] = useState<ProductFilterOptions>({
    query: "",
    marketplace: [],
    category: [],
    seller: [],
    minPrice: 0,
    maxPrice: 0,
    stock: false,
    dateTo: "",
    dateFrom: "",
    characteristics: {},
  });

  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [viewMode, setViewMode] = useState<"list" | "comparison">("list");
  // const [comparisonProducts, setComparisonProducts] = useState<
  //   ComparisonProduct[]
  // >([]);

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

  // const { comparisonProducts } = useGetComparisonProducts();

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

  const product = [];

  const handleOnChangeFilter = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFilters((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const toggleProductSelection = useCallback((productId: number) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const handleStartComparison = useCallback(() => {
    if (selectedProductIds.length === 0) return;
    setViewMode("comparison");
    setCurrentReportId(null);
    setCurrentReportName("");
    // Aquí podrías agregar alguna lógica adicional para obtener datos de comparación específicos.
  }, [selectedProductIds]);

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
  const [comparisonLoading, setComparisonLoading] = useState(false);
  const [isReportsDrawerOpen, setIsReportsDrawerOpen] = useState(false);
  const [currentReportId, setCurrentReportId] = useState<string | null>(null);
  const [currentReportName, setCurrentReportName] = useState<string>("");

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

  const handleFilterChange = (newFilters: ProductFilterOptions) => {
    setFilters(newFilters);
    setViewMode("list");
    setSelectedProductIds([]);
    setCurrentReportId(null);
    setCurrentReportName("");
    // navigate("/productos");
  };

  const handleSaveReport = async (name: string) => {
    try {
      console.log("ProductComparison - Guardando informe:", name);
      console.log("currentReportId:", currentReportId);
      console.log("selectedProductIds:", selectedProductIds);

      if (currentReportId) {
        console.log("Actualizando nombre del informe:", currentReportId, name);
        // const success = await updateReportName(currentReportId, name);
        // if (success) {
        //   console.log("Nombre actualizado con éxito");
        //   setCurrentReportName(name);
        // } else {
        //   console.error("Error al actualizar el nombre del informe");
        // }
      } else {
        // Crear un nuevo informe
        // En vista de comparación, usar los IDs de productos en el estado selectedProductIds
        const productIdsToSave =
          viewMode === "comparison"
            ? comparisonProducts.map((p) => p.id)
            : selectedProductIds;

        console.log("Creando nuevo informe con productos:", productIdsToSave);

        // const reportId = await createComparisonReport(name, productIdsToSave);

        // if (reportId) {
        //   console.log("Informe creado con ID:", reportId);
        //   setCurrentReportId(reportId);
        //   setCurrentReportName(name);
        // navigate(`/productos?reportId=${reportId}`);
        navigate({});
        // } else {
        //   console.error("Error al crear el informe, no se recibió ID");
        // }
      }
    } catch (error) {
      console.error("Error guardando informe:", error);
    }
  };

  const handleDeleteReport = async () => {
    if (!currentReportId) return;

    if (window.confirm("¿Estás seguro de eliminar este informe?")) {
      // const success = await deleteReport(currentReportId);
      // if (success) {
      //   setViewMode("list");
      //   setCurrentReportId(null);
      //   setCurrentReportName("");
      //   navigate("/productos");
      // }
    }
  };

  const handleSelectReport = (reportId: string) => {
    // navigate(`/productos?reportId=${reportId}`);
    setIsReportsDrawerOpen(false);
  };

  return (
    <div className="flex flex-col w-full">
      <div className="w-full">
        <div className="border-b border-gray-200">
          <nav className="flex h-14 bg-white">
            <Tab
              as="link"
              to="/pricing/comparison"
              active={activeTab.pathname === "/pricing/comparison"}
            >
              Inicio
            </Tab>
          </nav>
        </div>
      </div>
      <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">
          Comparación de Productos
        </p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Compara los precios de tus productos en diferentes marketplaces.
        </span>
        <ShoppingBag className="absolute -right-7 text-indigo-500" size={170} />
      </div>
      <div className="w-full flex flex-col gap-4 p-4">
        <div className="w-full flex justify-end items-center">
          <div className="w-full flex items-center justify-between space-x-3">
            <InputSearch
              searchQuery={filters.query}
              name="query"
              onChange={handleOnChangeFilter}
              placeholder="Buscar productos..."
            />

            <div className="flex items-center gap-4">
              <MyReportsPricing onClick={() => setIsReportsDrawerOpen(true)} />

              {viewMode === "list" && (
                <>
                  <ExportCSVPricing products={product} />

                  <CompareSelectedProductsPricing
                    selectedProductIds={selectedProductIds}
                    handleStartComparison={handleStartComparison}
                  />
                </>
              )}
            </div>

            {viewMode === "comparison" && (
              <BackToListPricing
                onClick={() => {
                  setViewMode("list");
                  setCurrentReportId(null);
                  setCurrentReportName("");
                  // navigate("/productos");
                }}
              />
            )}
          </div>
        </div>

        {/* <FilterPanel
          onFilterChange={handleFilterChange}
          initialFilters={filters}
        /> */}

        {viewMode === "comparison" && (
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <h3 className="font-medium mb-3">Marketplaces a comparar</h3>
            <div className="flex flex-wrap gap-2">
              {marketplaces.map((mp) => (
                <label key={mp} className="inline-flex items-center">
                  <input
                    type="checkbox"
                    className="form-checkbox h-4 w-4 text-indigo-600"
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
                  <span className="ml-2 text-sm text-gray-700">{mp}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {isLoading || comparisonLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        ) : viewMode === "list" ? (
          <>
            {selectedProductIds.length > 0 && (
              <div className="bg-indigo-50 p-4 rounded-lg mb-6 flex justify-between items-center">
                <div>
                  <span className="font-medium">
                    {selectedProductIds.length} productos seleccionados para
                    comparar
                  </span>
                </div>
                <div className="flex space-x-3">
                  <ClearSelectionProductsPricing
                    onClick={() => setSelectedProductIds([])}
                  />
                  <CompareSelectionProductsPricing
                    onClick={handleStartComparison}
                  />
                </div>
              </div>
            )}
            <ComparisonDataTablePricing
              data={product}
              selectedProductIds={selectedProductIds}
              setSelectedProductIds={setSelectedProductIds}
            />
          </>
        ) : (
          <ComparisonTable
            products={comparisonProducts}
            marketplaces={marketplaces}
            reportId={currentReportId || undefined}
            reportName={currentReportName}
            onDeleteReport={currentReportId ? handleDeleteReport : undefined}
            onSaveReport={handleSaveReport}
          />
        )}

        <SavedReportsDrawer
          isOpen={isReportsDrawerOpen}
          onClose={() => setIsReportsDrawerOpen(false)}
          onSelectReport={handleSelectReport}
        />
      </div>
    </div>
  );
}
