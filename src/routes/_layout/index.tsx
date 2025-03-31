/* eslint-disable @typescript-eslint/ban-ts-comment */
import { useCallback, useState } from "react";
import { Filter } from "lucide-react";
import { createFileRoute, useSearch } from "@tanstack/react-router";
import { Button } from "../../components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { QueryFilterPricing } from "../../pricing/pricing/components/query-filter";
import { MyReportsPricing } from "../../pricing/comparison/components/my-reports";
import { ExportCSVPricing } from "../../pricing/pricing/components/export-csv";
import { QuantityProductsPricing } from "../../pricing/pricing/components/quantity-products";
import { FiltersMainPricing } from "../../pricing/pricing/components/filters-main";
import { ViewListPricing } from "../../pricing/pricing/components/view-list";
import SavedReportsDrawer from "../../pricing/comparison/components/saved-reports-drawers";

export const Route = createFileRoute("/_layout/")({
  component: RouteComponent,
});

// const recentActivity = [
//   {
//     id: 1,
//     title: "Colección de Televisores",
//     type: "collections",
//     category: "SEO",
//     date: "Hace 2 horas",
//     icon: <LayoutGrid className="w-4 h-4" />,
//     color: "text-blue-500 bg-blue-50",
//   },
//   {
//     id: 2,
//     title: "Comparador de precios - Electrónica",
//     type: "price-comparator",
//     category: "Pricing",
//     date: "Hace 1 día",
//     icon: <LineChart className="w-4 h-4" />,
//     color: "text-amber-500 bg-amber-50",
//   },
//   {
//     id: 3,
//     title: "Blog sobre marketing digital",
//     type: "blogs",
//     category: "SEO",
//     date: "Hace 3 días",
//     icon: <BookOpen className="w-4 h-4" />,
//     color: "text-blue-500 bg-blue-50",
//   },
// ];

// const categories = [
//   {
//     slug: "seo",
//     id: "seo",
//     title: "SEO",
//     description:
//       "Optimiza tu contenido y mejora el posicionamiento de tu negocio en los buscadores.",
//     icon: <Search className="w-5 h-5" />,
//     color: "bg-blue-50 text-blue-600",
//   },
//   {
//     slug: "agents",
//     id: "agents",
//     title: "Agentes",
//     description:
//       "Automatiza la interacción con clientes con asistentes virtuales que responden en tiempo real.",
//     icon: <Bot className="w-5 h-5" />,
//     color: "bg-purple-50 text-purple-600",
//   },
//   {
//     slug: "retail",
//     id: "retail",
//     title: "Retail",
//     description:
//       "Descubre estrategias de precios inteligentes para maximizar tus ingresos y atraer más clientes.",
//     icon: <Tag className="w-5 h-5" />,
//     color: "bg-amber-50 text-amber-600",
//   },
// ];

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
      to: "/pricing/comparison",
      search: { ids: selectedProductIds.join(",") as unknown as any },
    });
  }, [selectedProductIds, navigate]);

  const handleSelectReport = (reportId: string) => {
    //@ts-ignore
    navigate({ to: "/productos", search: { reportId } });
    setIsReportsDrawerOpen(false);
  };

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
          {/* <ShoppingBag
            className="absolute -right-6 -top-15 text-indigo-500"
            size={170}
          /> */}
        </div>
      </div>
      <div className="w-full flex flex-col">
        <div className="w-full flex flex-col gap-4">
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

// function App() {
//   return (
//     <Fragment>
//       <section className="flex-1 p-6 overflow-y-auto">
//         <div className="grid grid-cols-1 gap-6">
//           <div className="bg-gradient-to-r from-indigo-500 to-blue-600 rounded-xl p-6 text-white">
//             <h1 className="text-2xl font-bold mb-2">
//               ¡Bienvenido de nuevo, John!
//             </h1>
//             <p className="text-indigo-100 max-w-2xl mb-6">
//               Administra tus automatizaciones de IA y potencia tu negocio.
//               Accede rápidamente a tus herramientas favoritas.
//             </p>

//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//               {categories.map((category) => (
//                 <Button
//                   as="link"
//                   to={
//                     category.slug as
//                       | "/"
//                       | "/about"
//                       | "/login"
//                       | "/agents"
//                       | "/pricing/history"
//                       | "/pricing"
//                       | "/recipes/generate"
//                       | "/admin"
//                       | "/retail"
//                       | "/seo"
//                       | "/on-page"
//                       | "/recipes"
//                       | "/restaurants"
//                   }
//                   key={category.id}
//                   className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-colors text-left"
//                 >
//                   <div className="flex items-center gap-3 mb-2">
//                     <div className="bg-white/20 rounded-lg p-2">
//                       {cloneElement(category.icon, {
//                         className: "w-4 h-4",
//                       })}
//                     </div>
//                     <span className="font-medium">{category.title}</span>
//                   </div>
//                   <p className="text-xs text-indigo-100 line-clamp-2">
//                     {category.description}
//                   </p>
//                 </Button>
//               ))}
//             </div>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//             <div className="lg:col-span-2">
//               <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
//                 <div className="flex items-center justify-between p-5 border-b border-gray-100">
//                   <h2 className="font-semibold text-gray-800">
//                     Actividad reciente
//                   </h2>
//                   <button className="text-indigo-600 text-sm font-medium hover:text-indigo-700">
//                     Ver todas
//                   </button>
//                 </div>

//                 <div className="p-1">
//                   {recentActivity.map((activity, idx) => (
//                     <div
//                       key={activity.id}
//                       className={`p-4 flex items-center hover:bg-gray-50 cursor-pointer ${idx !== recentActivity.length - 1 ? "border-b border-gray-100" : ""}`}
//                     >
//                       <div className={`p-2 rounded-lg ${activity.color} mr-4`}>
//                         {activity.icon}
//                       </div>
//                       <div className="flex-1">
//                         <h3 className="font-medium text-gray-800">
//                           {activity.title}
//                         </h3>
//                         <p className="text-sm text-gray-500">
//                           {activity.category} - {activity.type}
//                         </p>
//                       </div>
//                       <div className="text-sm text-gray-500">
//                         {activity.date}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div>
//               <div className="bg-white rounded-xl border border-gray-100 shadow-sm mb-6">
//                 <div className="p-5 border-b border-gray-100">
//                   <h2 className="font-semibold text-gray-800">
//                     Uso de créditos
//                   </h2>
//                 </div>

//                 <div className="p-5">
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm text-gray-500">Disponibles</span>
//                     <span className="font-semibold text-gray-800">
//                       120 créditos
//                     </span>
//                   </div>

//                   <div className="w-full bg-gray-100 rounded-full h-2.5 mb-4">
//                     <div
//                       className="bg-indigo-600 h-2.5 rounded-full"
//                       style={{ width: "25%" }}
//                     ></div>
//                   </div>

//                   <button className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
//                     Recargar créditos
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </Fragment>
//   );
// }
