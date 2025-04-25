import { createFileRoute } from "@tanstack/react-router";
// import { Filter, ShoppingBag } from "lucide-react";
// import { QueryFilterPricing } from "../../../../pricing/pricing/components/query-filter";
// import { QuantityProductsPricing } from "../../../../pricing/pricing/components/quantity-products";
// import { Button } from "../../../../components/ui/button";
// import { FiltersMainPricing } from "../../../../pricing/pricing/components/filters-main";
// import { ViewProdductListPricing } from "../../../../pricing/mapping/components/view-product-list";

// type PricingFilterProps = {
//   name: string;
//   category: string;
//   marketplace: string;
//   page: string;
//   minPrice: string;
//   maxPrice: string;
// };

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing/product-mapping"
)({
  component: () => <div></div>,
  //   validateSearch: (search: Record<string, unknown>): PricingFilterProps => {
  //     return {
  //       name: search.name as string,
  //       category: search.category as string,
  //       marketplace: search.marketplace as string,
  //       page: search.page as string,
  //       minPrice: search.minPrice as string,
  //       maxPrice: search.maxPrice as string,
  //     };
  //   },
});

// function RouteComponent() {
//   const filters = useSearch({
//     from: "/_authenticated/(retail)/pricing/product-mapping",
//   });

//   const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
//   const [quantityProducts, setQuantityProducts] = useState<string>("5");
//   const [showFilters, setShowFilters] = useState<boolean>(false);

//   const handleShowFilters = () => setShowFilters((prev) => !prev);

//   return (
//     <div className="flex flex-col w-full">
//       <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
//         <p className="text-3xl font-bold text-white">Mappeo de Productos</p>
//         <span className="text-sm text-white font-semibold tracking-wide">
//           Selecciona los productos que deseas comparar manualmente.
//         </span>
//         <ShoppingBag className="absolute -right-7 text-indigo-500" size={170} />
//       </div>
//       <div className="w-full flex flex-col">
//         <div className="w-full flex flex-col gap-4 p-6">
//           <div className="flex items-center justify-between">
//             <QueryFilterPricing name={filters.name} />

//             <div className="flex gap-4 items-center">
//               <QuantityProductsPricing
//                 quantity={quantityProducts}
//                 setQuantity={setQuantityProducts}
//               />
//               <Button
//                 onClick={handleShowFilters}
//                 className={`group p-2.5 ${
//                   showFilters
//                     ? "bg-indigo-500"
//                     : "bg-white border border-indigo-500"
//                 }`}
//               >
//                 <Filter
//                   size={14}
//                   className={`${
//                     showFilters
//                       ? "text-white"
//                       : "text-indigo-500 group-hover:text-white"
//                   }`}
//                 />
//               </Button>
//             </div>
//           </div>
//           {showFilters && (
//             <FiltersMainPricing
//               category={filters.category}
//               minPrice={filters.minPrice}
//               maxPrice={filters.maxPrice}
//               marketplace={filters.marketplace}
//             />
//           )}
//           <ViewProdductListPricing
//             name={filters.name}
//             category={filters.category}
//             page={filters.page}
//             marketplaces={filters.marketplace}
//             minPrice={filters.minPrice}
//             maxPrice={filters.maxPrice}
//             quantity={quantityProducts}
//             selectedProductIds={selectedProductIds}
//             setSelectedProductIds={setSelectedProductIds}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }
