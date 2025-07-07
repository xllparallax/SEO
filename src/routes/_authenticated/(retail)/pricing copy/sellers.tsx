import { Store } from "lucide-react";
// import { SellerData } from "../../../pricing/sellers/types";
import { useEffect, useState } from "react";
import { createFileRoute, useLocation } from "@tanstack/react-router";
// import { Tab } from "../../../../components/ui/tab";

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing copy/sellers"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const activeTab = useLocation();

  // const [sellers, setSellers] = useState<SellerData[]>([]);
  const [selectedSellers, setSelectedSellers] = useState<number[]>([]);
  // const [comparisonData, setComparisonData] = useState<any[]>([]);
  // const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  // const [comparisonLoading, setComparisonLoading] = useState(false);
  // const [activeMarketplace, setActiveMarketplace] = useState<string | null>(
  //   null
  // );
  // const [marketplaces, setMarketplaces] = useState<string[]>([]);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);

      //   const sellersData = await fetchSellers();
      //   setSellers(sellersData);

      //   const uniqueMarketplaces = [
      //     ...new Set(sellersData.map((seller) => seller.marketplace)),
      //   ];
      //   setMarketplaces(uniqueMarketplaces);

      //   if (uniqueMarketplaces.length > 0) {
      //     setActiveMarketplace(uniqueMarketplaces[0]);
      //   }

      //   const { data: categoriesData, error: categoriesError } = await supabase
      //     .from("categorias")
      //     .select("id_categoria, nombre_categoria")
      //     .eq("activa", true)
      //     .eq("nivel", 1);

      //   if (categoriesError) {
      //     console.error("Error loading categories:", categoriesError);
      //   } else if (categoriesData) {
      //     setCategories(categoriesData);

      //     if (categoriesData.length > 0) {
      //       setSelectedCategory(categoriesData[0].id_categoria);
      //     }
      //   }

      setIsLoading(false);
    };

    loadData();
  }, []);

  // useEffect(() => {
  //   if (selectedSellers.length >= 2 && selectedCategory) {
  //     performComparison();
  //   } else {
  //     // setComparisonData([]);
  //   }
  // }, [selectedSellers, selectedCategory]);

  // const performComparison = async () => {
  //   if (selectedSellers.length < 2 || !selectedCategory) return;

  //   setComparisonLoading(true);

  //   // const data = await compareSellersByCategory(selectedSellers, selectedCategory);
  //   // setComparisonData(data);

  //   setComparisonLoading(false);
  // };

  return (
    <div className="flex flex-col w-full">
      <div className="w-full">
        <div className="border-b border-gray-200">
          <nav className="flex h-14 bg-white">
            {/* <Tab
              as="link"
              to="/pricing/sellers"
              active={activeTab.pathname === "/pricing/sellers"}
            >
              Dashboard
            </Tab> */}
          </nav>
        </div>
      </div>
      <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">Comparación de Sellers</p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Analiza y compara el desempeño de los vendedores de tu tienda con la
          competencia.
        </span>
        <Store className="absolute -right-7 text-indigo-500" size={170} />
      </div>
      <div className="flex flex-col w-full items-center justify-center gap-4">
        {/* {marketplaces.length > 0 && (
          <div className="mb-6">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                {marketplaces.map((marketplace) => (
                  <button
                    key={marketplace}
                    onClick={() => setActiveMarketplace(marketplace)}
                    className={`${
                      activeMarketplace === marketplace
                        ? "border-indigo-500 text-indigo-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                  >
                    {marketplace}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        )} */}
        {selectedSellers.length > 0 && (
          <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">
                Sellers seleccionados para comparar
              </h3>
              <button
                onClick={() => setSelectedSellers([])}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Limpiar selección
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {/* {selectedSellers.map((id) => {
                const seller = sellers.find((s) => s.id === id);
                return seller ? (
                  <div
                    key={id}
                    className="flex items-center bg-indigo-100 text-indigo-800 px-3 py-1 rounded-md text-sm"
                  >
                    <span>{seller.nombre}</span>
                    <button
                      // onClick={() => toggleSellerSelection(id)}
                      className="ml-2 text-indigo-600 hover:text-indigo-800"
                    >
                      ×
                    </button>
                  </div>
                ) : null;
              })} */}
            </div>

            {selectedSellers.length >= 2 && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Seleccionar categoría para comparar:
                </label>
                <div className="flex items-center">
                  <select
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    value={selectedCategory || ""}
                    onChange={(e) =>
                      setSelectedCategory(Number(e.target.value))
                    }
                  >
                    {/* {categories.map((category) => (
                      <option
                        key={category.id_categoria}
                        value={category.id_categoria}
                      >
                        {category.nombre_categoria}
                      </option>
                    ))} */}
                  </select>
                </div>
              </div>
            )}
          </div>
        )}
        {/* {comparisonData.length > 0 && (
          <div className="mb-6">
            <DataTable
              columns={comparisonColumns}
              data={comparisonData}
              title="Comparación de Sellers"
            />
          </div>
        )} */}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          <div>Hola</div>
          // <DataTable
          //   columns={sellerColumns}
          //   data={filteredSellers}
          //   title={`Sellers ${activeMarketplace ? `- ${activeMarketplace}` : ""}`}
          // />
        )}
      </div>
    </div>
  );
}
