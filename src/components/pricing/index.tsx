// import React, { useEffect, useState } from "react";
// import {
//   ChevronRight,
//   FileClock,
//   Clock,
//   X,
//   Search,
//   ShoppingBag,
//   Save,
//   Edit,
//   Trash,
//   Filter,
//   Users,
//   Star,
// } from "lucide-react";
// import { ChartData } from "chart.js";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import { DataTable } from "../ui/data-table";
// import { ProductBase } from "./types";

// export interface ProductVariant {
//   id: number;
//   marketplace: string;
//   precio: number;
//   precioAnterior: number | null;
//   stock: number;
//   url: string;
//   imagen: string | null;
//   seller: string | null;
// }

// interface ProductCharacteristic {
//   nombre: string;
//   valor: string;
// }

// interface ComparisonProduct {
//   id: number;
//   nombre: string;
//   marca: string;
//   modelo: string;
//   sku: string;
//   variantes: ProductVariant[];
//   caracteristicas: ProductCharacteristic[];
// }

// interface ComparisonTableProps {
//   products: ComparisonProduct[];
//   marketplaces: string[];
//   reportId?: string;
//   reportName?: string;
//   onDeleteReport?: () => void;
//   onSaveReport?: (name: string) => void;
// }

// interface SaveReportModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSave: (name: string) => void;
//   initialName?: string;
//   isEdit?: boolean;
// }

// export interface ProductFilterOptions {
//   marketplace?: string[];
//   categoria?: number[];
//   seller?: number[];
//   precioMin?: number;
//   precioMax?: number;
//   stock?: boolean;
//   fechaDesde?: string;
//   fechaHasta?: string;
//   caracteristicas?: Record<string, string[]>;
// }

// export interface CategoryData {
//   id: number;
//   nombre: string;
//   nivel: number;
//   categoriaPadre: number | null;
// }

// const SaveReportModal = ({
//   isOpen,
//   onClose,
//   onSave,
//   initialName = "",
//   isEdit = false,
// }: SaveReportModalProps) => {
//   const [reportName, setReportName] = useState(initialName);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (isOpen) {
//       setReportName(initialName);
//       setError("");
//     }
//   }, [isOpen, initialName]);

//   const handleSave = () => {
//     if (reportName.trim() === "") {
//       setError("El nombre del informe es obligatorio");
//       return;
//     }

//     console.log("SaveReportModal - Guardando informe con nombre:", reportName);
//     onSave(reportName.trim());
//   };

//   const handleKeyDown = (e: React.KeyboardEvent) => {
//     if (e.key === "Enter") {
//       handleSave();
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
//       <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-semibold">
//             {isEdit ? "Editar informe" : "Guardar informe comparativo"}
//           </h2>
//           <button
//             onClick={onClose}
//             className="text-gray-500 hover:text-gray-700"
//           >
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         <div className="mb-4">
//           <label
//             htmlFor="reportName"
//             className="block text-sm font-medium text-gray-700 mb-1"
//           >
//             Nombre del informe
//           </label>
//           <input
//             id="reportName"
//             type="text"
//             value={reportName}
//             onChange={(e) => setReportName(e.target.value)}
//             onKeyDown={handleKeyDown}
//             className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//             placeholder="Ej: Comparación de Televisores Samsung"
//             autoFocus
//           />
//           {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//         </div>

//         <div className="flex justify-end space-x-3">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
//           >
//             Cancelar
//           </button>
//           <button
//             onClick={handleSave}
//             className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-indigo-700"
//           >
//             {isEdit ? "Actualizar" : "Guardar"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export function ComparisonTable({
//   products,
//   marketplaces,
//   reportId,
//   reportName,
//   onDeleteReport,
//   onSaveReport,
// }: ComparisonTableProps) {
//   const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

//   // Función para formatear el precio
//   const formatCurrency = (value: number | null) => {
//     if (value === null) return "No disponible";
//     return new Intl.NumberFormat("es-CO", {
//       style: "currency",
//       currency: "COP",
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   // Características comunes para mostrar
//   const commonCharacteristics = [
//     "Tamaño de pantalla",
//     "Resolución",
//     "Procesador",
//     "Memoria RAM",
//     "Almacenamiento",
//     "Capacidad",
//     "Material del vaso",
//     "Potencia",
//     "Piezas incluidas",
//     "Material",
//     "Peso neto",
//     "Tipo de arroz",
//     "Contenido",
//     "Tipo de leche",
//     "Tipo de bebida",
//     "Tipo",
//     "Añejamiento",
//     "Dispensador",
//     "Color",
//     "Cámaras",
//     "Sistema operativo",
//     "HDMI",
//     "Smart TV",
//   ];

//   if (products.length === 0) {
//     return (
//       <div className="bg-white p-8 rounded-lg shadow-sm text-center">
//         <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//         <h3 className="text-lg font-medium text-gray-900 mb-2">
//           No hay productos seleccionados para comparar
//         </h3>
//         <p className="text-gray-500">
//           Selecciona al menos un producto para iniciar la comparación.
//         </p>
//       </div>
//     );
//   }

//   const handleSaveModalOpen = () => {
//     console.log("Abriendo modal para guardar informe");
//     setIsSaveModalOpen(true);
//   };

//   const handleSaveReport = (name: string) => {
//     console.log("ComparisonTable - Guardando informe con nombre:", name);
//     if (onSaveReport) {
//       onSaveReport(name);
//     }
//     setIsSaveModalOpen(false);
//   };

//   return (
//     <div>
//       {/* Botones para guardar/editar/eliminar informe */}
//       <div className="flex justify-between items-center mb-4">
//         <div>
//           {reportId ? (
//             <h2 className="text-xl font-semibold">Informe: {reportName}</h2>
//           ) : (
//             <h2 className="text-xl font-semibold">Comparación de productos</h2>
//           )}
//         </div>
//         <div className="flex gap-2">
//           {reportId ? (
//             <>
//               <button
//                 onClick={handleSaveModalOpen}
//                 className="flex items-center text-blue-600 px-3 py-1 rounded-md border border-blue-600 hover:bg-blue-50"
//               >
//                 <Edit className="h-4 w-4 mr-1" />
//                 Renombrar
//               </button>
//               {onDeleteReport && (
//                 <button
//                   onClick={onDeleteReport}
//                   className="flex items-center text-red-600 px-3 py-1 rounded-md border border-red-600 hover:bg-red-50"
//                 >
//                   <Trash className="h-4 w-4 mr-1" />
//                   Eliminar
//                 </button>
//               )}
//             </>
//           ) : (
//             <button
//               onClick={handleSaveModalOpen}
//               className="flex items-center bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700"
//             >
//               <Save className="h-4 w-4 mr-1" />
//               Guardar informe
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Tabla de comparación */}
//       <div className="overflow-x-auto">
//         <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm">
//           <thead>
//             <tr className="bg-gray-50">
//               <th className="py-4 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-r">
//                 Detalles del producto
//               </th>
//               {marketplaces.map((marketplace, index) => (
//                 <th
//                   key={index}
//                   className={`py-4 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b ${
//                     marketplace === "Olímpica" ? "bg-indigo-50" : ""
//                   }`}
//                 >
//                   {marketplace}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {products.map((product, productIndex) => (
//               <React.Fragment key={productIndex}>
//                 {/* Fila del nombre del producto */}
//                 <tr className="bg-gray-100">
//                   <td
//                     colSpan={marketplaces.length + 1}
//                     className="py-3 px-6 text-left font-medium border-b"
//                   >
//                     {product.nombre} {product.marca && `- ${product.marca}`}
//                   </td>
//                 </tr>

//                 {/* Fila de imagen */}
//                 <tr>
//                   <td className="py-3 px-6 text-left text-sm text-gray-700 border-b border-r font-medium">
//                     Imagen
//                   </td>
//                   {marketplaces.map((marketplace, marketplaceIndex) => {
//                     const variant = product.variantes.find(
//                       (v) => v.marketplace === marketplace
//                     );
//                     return (
//                       <td
//                         key={marketplaceIndex}
//                         className={`py-3 px-6 text-left text-sm border-b ${
//                           marketplace === "Olímpica" ? "bg-indigo-50" : ""
//                         }`}
//                       >
//                         {variant?.imagen ? (
//                           <img
//                             src={variant.imagen}
//                             alt={product.nombre}
//                             className="w-20 h-20 object-cover rounded"
//                           />
//                         ) : (
//                           <div className="w-20 h-20 bg-gray-200 flex items-center justify-center rounded">
//                             <ShoppingBag className="h-8 w-8 text-gray-400" />
//                           </div>
//                         )}
//                       </td>
//                     );
//                   })}
//                 </tr>

//                 {/* Fila de precio */}
//                 <tr>
//                   <td className="py-3 px-6 text-left text-sm text-gray-700 border-b border-r font-medium">
//                     Precio
//                   </td>
//                   {marketplaces.map((marketplace, marketplaceIndex) => {
//                     const variant = product.variantes.find(
//                       (v) => v.marketplace === marketplace
//                     );
//                     return (
//                       <td
//                         key={marketplaceIndex}
//                         className={`py-3 px-6 text-left text-sm border-b ${
//                           marketplace === "Olímpica" ? "bg-indigo-50" : ""
//                         }`}
//                       >
//                         <div>
//                           <div className="font-medium">
//                             {variant
//                               ? formatCurrency(variant.precio)
//                               : "No disponible"}
//                           </div>
//                           {variant?.precioAnterior && (
//                             <div className="text-xs text-gray-500 line-through">
//                               {formatCurrency(variant.precioAnterior)}
//                             </div>
//                           )}
//                         </div>
//                       </td>
//                     );
//                   })}
//                 </tr>

//                 {/* Fila de descuento */}
//                 <tr>
//                   <td className="py-3 px-6 text-left text-sm text-gray-700 border-b border-r font-medium">
//                     Descuento
//                   </td>
//                   {marketplaces.map((marketplace, marketplaceIndex) => {
//                     const variant = product.variantes.find(
//                       (v) => v.marketplace === marketplace
//                     );
//                     const discount =
//                       variant?.precio && variant?.precioAnterior
//                         ? Math.round(
//                             ((variant.precioAnterior - variant.precio) /
//                               variant.precioAnterior) *
//                               100
//                           )
//                         : null;

//                     return (
//                       <td
//                         key={marketplaceIndex}
//                         className={`py-3 px-6 text-left text-sm border-b ${
//                           marketplace === "Olímpica" ? "bg-indigo-50" : ""
//                         }`}
//                       >
//                         {discount ? (
//                           <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
//                             {discount}%
//                           </span>
//                         ) : (
//                           "Sin descuento"
//                         )}
//                       </td>
//                     );
//                   })}
//                 </tr>

//                 {/* Fila de stock */}
//                 <tr>
//                   <td className="py-3 px-6 text-left text-sm text-gray-700 border-b border-r font-medium">
//                     Stock
//                   </td>
//                   {marketplaces.map((marketplace, marketplaceIndex) => {
//                     const variant = product.variantes.find(
//                       (v) => v.marketplace === marketplace
//                     );
//                     return (
//                       <td
//                         key={marketplaceIndex}
//                         className={`py-3 px-6 text-left text-sm border-b ${
//                           marketplace === "Olímpica" ? "bg-indigo-50" : ""
//                         }`}
//                       >
//                         {variant ? (
//                           <span
//                             className={`px-2 py-1 rounded-full text-xs ${
//                               variant.stock > 10
//                                 ? "bg-green-100 text-green-800"
//                                 : variant.stock > 0
//                                   ? "bg-yellow-100 text-yellow-800"
//                                   : "bg-red-100 text-red-800"
//                             }`}
//                           >
//                             {variant.stock > 0 ? variant.stock : "Sin stock"}
//                           </span>
//                         ) : (
//                           "No disponible"
//                         )}
//                       </td>
//                     );
//                   })}
//                 </tr>

//                 {/* Fila de seller */}
//                 <tr>
//                   <td className="py-3 px-6 text-left text-sm text-gray-700 border-b border-r font-medium">
//                     Seller
//                   </td>
//                   {marketplaces.map((marketplace, marketplaceIndex) => {
//                     const variant = product.variantes.find(
//                       (v) => v.marketplace === marketplace
//                     );
//                     return (
//                       <td
//                         key={marketplaceIndex}
//                         className={`py-3 px-6 text-left text-sm border-b ${
//                           marketplace === "Olímpica" ? "bg-indigo-50" : ""
//                         }`}
//                       >
//                         {variant?.seller || "No disponible"}
//                       </td>
//                     );
//                   })}
//                 </tr>

//                 {/* Filas de características */}
//                 {product.caracteristicas &&
//                   commonCharacteristics.map((characteristic) => {
//                     const hasCharacteristic = product.caracteristicas.some(
//                       (c) => c.nombre === characteristic
//                     );

//                     if (!hasCharacteristic) return null;

//                     return (
//                       <tr key={characteristic}>
//                         <td className="py-3 px-6 text-left text-sm text-gray-700 border-b border-r font-medium">
//                           {characteristic}
//                         </td>
//                         {marketplaces.map((marketplace, marketplaceIndex) => {
//                           const variant = product.variantes.find(
//                             (v) => v.marketplace === marketplace
//                           );
//                           const value = variant
//                             ? product.caracteristicas.find(
//                                 (c) => c.nombre === characteristic
//                               )?.valor
//                             : null;

//                           return (
//                             <td
//                               key={marketplaceIndex}
//                               className={`py-3 px-6 text-left text-sm border-b ${
//                                 marketplace === "Olímpica" ? "bg-indigo-50" : ""
//                               }`}
//                             >
//                               {value || "No disponible"}
//                             </td>
//                           );
//                         })}
//                       </tr>
//                     );
//                   })}

//                 {/* Fila de URL */}
//                 <tr>
//                   <td className="py-3 px-6 text-left text-sm text-gray-700 border-b border-r font-medium">
//                     URL
//                   </td>
//                   {marketplaces.map((marketplace, marketplaceIndex) => {
//                     const variant = product.variantes.find(
//                       (v) => v.marketplace === marketplace
//                     );
//                     return (
//                       <td
//                         key={marketplaceIndex}
//                         className={`py-3 px-6 text-left text-sm border-b ${
//                           marketplace === "Olímpica" ? "bg-indigo-50" : ""
//                         }`}
//                       >
//                         {variant?.url ? (
//                           <a
//                             href={variant.url}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="text-indigo-600 hover:text-indigo-800"
//                           >
//                             Ver producto
//                           </a>
//                         ) : (
//                           "No disponible"
//                         )}
//                       </td>
//                     );
//                   })}
//                 </tr>
//               </React.Fragment>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal para guardar/editar informe */}
//       <SaveReportModal
//         isOpen={isSaveModalOpen}
//         onClose={() => setIsSaveModalOpen(false)}
//         onSave={handleSaveReport}
//         initialName={reportName}
//         isEdit={!!reportId}
//       />
//     </div>
//   );
// }

// interface SavedReportsDrawerProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSelectReport: (reportId: string) => void;
// }

// interface ComparisonReport {
//   id: string;
//   nombre: string;
//   userId: string;
//   createdAt: string;
//   updatedAt: string;
//   products?: ProductBase[];
//   productIds?: number[];
// }

// export function SavedReportsDrawer({
//   isOpen,
//   onClose,
//   onSelectReport,
// }: SavedReportsDrawerProps) {
//   const [reports, setReports] = useState<ComparisonReport[]>([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     if (isOpen) {
//       loadReports();
//     }
//   }, [isOpen]);

//   const loadReports = async () => {
//     setIsLoading(true);
//     try {
//       //   const userReports = await fetchUserReports();
//       setReports([]);
//     } catch (error) {
//       console.error("Error loading user reports:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return new Intl.DateTimeFormat("es-CO", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     }).format(date);
//   };

//   const filteredReports = reports.filter((report) =>
//     report.nombre.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div
//       className={`fixed inset-y-0 right-0 w-80 bg-white shadow-lg transform transition-transform duration-300 z-40 ${
//         isOpen ? "translate-x-0" : "translate-x-full"
//       }`}
//     >
//       <div className="flex flex-col h-full">
//         <div className="p-4 border-b flex justify-between items-center">
//           <h2 className="text-lg font-semibold">Informes guardados</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-500 hover:text-gray-700"
//           >
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         <div className="p-3 border-b">
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//               <Search className="h-4 w-4 text-gray-400" />
//             </div>
//             <input
//               type="text"
//               className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2"
//               placeholder="Buscar informes..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="flex-1 overflow-y-auto">
//           {isLoading ? (
//             <div className="flex justify-center items-center h-full">
//               <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
//             </div>
//           ) : filteredReports.length > 0 ? (
//             <ul className="divide-y divide-gray-200">
//               {filteredReports.map((report) => (
//                 <li key={report.id} className="hover:bg-gray-50">
//                   <button
//                     onClick={() => onSelectReport(report.id)}
//                     className="w-full text-left p-4 flex items-center justify-between"
//                   >
//                     <div className="flex items-start space-x-3">
//                       <FileClock className="h-5 w-5 text-indigo-500 mt-0.5" />
//                       <div>
//                         <p className="text-sm font-medium text-gray-900">
//                           {report.nombre}
//                         </p>
//                         <div className="flex items-center text-xs text-gray-500 mt-1">
//                           <Clock className="h-3 w-3 mr-1" />
//                           <span>{formatDate(report.createdAt)}</span>
//                         </div>
//                         {report.productIds && (
//                           <p className="text-xs text-gray-500 mt-1">
//                             {report.productIds.length} productos
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                     <ChevronRight className="h-5 w-5 text-gray-400" />
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full p-4 text-center">
//               <FileClock className="h-12 w-12 text-gray-300 mb-2" />
//               <p className="text-gray-500 mb-1">No hay informes guardados</p>
//               <p className="text-sm text-gray-400">
//                 Guarda tus comparaciones para acceder a ellas fácilmente
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// interface FilterPanelProps {
//   onFilterChange: (filters: ProductFilterOptions) => void;
//   initialFilters?: ProductFilterOptions;
// }

// export function FilterPanel({
//   onFilterChange,
//   initialFilters,
// }: FilterPanelProps) {
//   const [isOpen, setIsOpen] = useState(false);
//   const [filters, setFilters] = useState<ProductFilterOptions>(
//     initialFilters || {}
//   );
//   const [categories, setCategories] = useState<CategoryData[]>([]);
//   const [marketplaces, setMarketplaces] = useState<string[]>([]);
//   const [sellers, setSellers] = useState<{ id: number; nombre: string }[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
//   const [categoryCharacteristics, setCategoryCharacteristics] = useState<any[]>(
//     []
//   );
//   const [characteristicsFilters, setCharacteristicsFilters] = useState<
//     Record<string, string[]>
//   >({});

//   useEffect(() => {
//     const fetchFilterOptions = async () => {
//       try {
//         // Fetch categories
//         const { data: categoriesData, error: categoriesError } = await supabase
//           .from("categorias")
//           .select("id_categoria, nombre_categoria, nivel, categoria_padre_id")
//           .eq("activa", true);

//         if (categoriesError) throw categoriesError;

//         if (categoriesData) {
//           setCategories(
//             categoriesData.map((cat) => ({
//               id: cat.id_categoria,
//               nombre: cat.nombre_categoria,
//               nivel: cat.nivel,
//               categoriaPadre: cat.categoria_padre_id,
//             }))
//           );
//         }

//         // if (marketplacesError) throw marketplacesError;

//         // if (marketplacesData) {
//         //   const uniqueMarketplaces = [
//         //     ...new Set(marketplacesData.map((item) => item.marketplace)),
//         //   ];
//         //   setMarketplaces(uniqueMarketplaces);
//         // }

//         // Fetch sellers
//         const { data: sellersData, error: sellersError } = await supabase
//           .from("sellers")
//           .select("id_seller, nombre_seller")
//           .eq("activo", true);

//         if (sellersError) throw sellersError;

//         if (sellersData) {
//           setSellers(
//             sellersData.map((seller) => ({
//               id: seller.id_seller,
//               nombre: seller.nombre_seller,
//             }))
//           );
//         }
//       } catch (error) {
//         console.error("Error fetching filter options:", error);
//       }
//     };

//     fetchFilterOptions();
//   }, []);

//   useEffect(() => {
//     if (selectedCategory) {
//       loadCategoryCharacteristics(selectedCategory);
//     } else {
//       setCategoryCharacteristics([]);
//     }
//   }, [selectedCategory]);

//   const loadCategoryCharacteristics = async (categoryId: number) => {
//     try {
//       // const characteristics = await fetchCategoryCharacteristics(categoryId);
//       setCategoryCharacteristics([]);
//     } catch (error) {
//       console.error("Error loading category characteristics:", error);
//     }
//   };

//   const handleFilterChange = (key: keyof ProductFilterOptions, value: any) => {
//     setFilters((prev) => {
//       const newFilters = { ...prev, [key]: value };

//       // Si cambiamos la categoría, reseteamos los filtros de características
//       if (key === "categoria") {
//         setSelectedCategory(value && value.length > 0 ? value[0] : null);
//         newFilters.caracteristicas = {};
//         setCharacteristicsFilters({});
//       }

//       onFilterChange(newFilters);
//       return newFilters;
//     });
//   };

//   const handleCharacteristicFilterChange = (
//     name: string,
//     value: string,
//     checked: boolean
//   ) => {
//     setCharacteristicsFilters((prev) => {
//       const current = prev[name] || [];
//       const newValues = checked
//         ? [...current, value]
//         : current.filter((v) => v !== value);

//       const newCharacteristicsFilters = {
//         ...prev,
//         [name]: newValues,
//       };

//       // Eliminar la característica si no tiene valores seleccionados
//       if (newValues.length === 0) {
//         delete newCharacteristicsFilters[name];
//       }

//       // Actualizar los filtros generales
//       const newFilters = {
//         ...filters,
//         caracteristicas: newCharacteristicsFilters,
//       };

//       onFilterChange(newFilters);
//       return newCharacteristicsFilters;
//     });
//   };

//   const clearFilters = () => {
//     setFilters({});
//     setCharacteristicsFilters({});
//     setSelectedCategory(null);
//     onFilterChange({});
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-sm mb-6">
//       <div
//         className="p-4 border-b border-gray-200 flex justify-between items-center cursor-pointer"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         <div className="flex items-center">
//           <Filter className="h-5 w-5 text-indigo-500 mr-2" />
//           <h3 className="font-medium">Filtros</h3>
//         </div>
//         <div className="flex items-center space-x-4">
//           {Object.keys(filters).length > 0 && (
//             <button
//               className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 clearFilters();
//               }}
//             >
//               <X className="h-4 w-4 mr-1" />
//               Limpiar filtros
//             </button>
//           )}
//           <span className="text-gray-400">{isOpen ? "▲" : "▼"}</span>
//         </div>
//       </div>

//       {isOpen && (
//         <div className="p-4">
//           {/* Filtros principales */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//             {/* Marketplace filter */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Marketplace
//               </label>
//               <select
//                 className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 value={filters.marketplace ? filters.marketplace[0] : ""}
//                 onChange={(e) =>
//                   handleFilterChange(
//                     "marketplace",
//                     e.target.value ? [e.target.value] : undefined
//                   )
//                 }
//               >
//                 <option value="">Todos</option>
//                 {marketplaces.map((mp) => (
//                   <option key={mp} value={mp}>
//                     {mp}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Category filter */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Categoría
//               </label>
//               <select
//                 className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 value={filters.categoria ? filters.categoria[0] : ""}
//                 onChange={(e) =>
//                   handleFilterChange(
//                     "categoria",
//                     e.target.value ? [parseInt(e.target.value)] : undefined
//                   )
//                 }
//               >
//                 <option value="">Todas</option>
//                 {categories
//                   .filter((cat) => cat.nivel === 1)
//                   .map((cat) => (
//                     <option key={cat.id} value={cat.id}>
//                       {cat.nombre}
//                     </option>
//                   ))}
//               </select>
//             </div>

//             {/* Price range */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Precio mínimo (COP)
//               </label>
//               <input
//                 type="number"
//                 className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 value={filters.precioMin || ""}
//                 onChange={(e) =>
//                   handleFilterChange(
//                     "precioMin",
//                     e.target.value ? parseInt(e.target.value) : undefined
//                   )
//                 }
//                 placeholder="Min"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Precio máximo (COP)
//               </label>
//               <input
//                 type="number"
//                 className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 value={filters.precioMax || ""}
//                 onChange={(e) =>
//                   handleFilterChange(
//                     "precioMax",
//                     e.target.value ? parseInt(e.target.value) : undefined
//                   )
//                 }
//                 placeholder="Max"
//               />
//             </div>

//             {/* Stock filter */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Stock
//               </label>
//               <div className="flex items-center mt-2">
//                 <input
//                   type="checkbox"
//                   className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
//                   checked={filters.stock || false}
//                   onChange={(e) =>
//                     handleFilterChange("stock", e.target.checked)
//                   }
//                 />
//                 <span className="ml-2 text-sm text-gray-700">
//                   Solo productos con stock
//                 </span>
//               </div>
//             </div>

//             {/* Date range */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Fecha desde
//               </label>
//               <input
//                 type="date"
//                 className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 value={filters.fechaDesde || ""}
//                 onChange={(e) =>
//                   handleFilterChange("fechaDesde", e.target.value)
//                 }
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Fecha hasta
//               </label>
//               <input
//                 type="date"
//                 className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 value={filters.fechaHasta || ""}
//                 onChange={(e) =>
//                   handleFilterChange("fechaHasta", e.target.value)
//                 }
//               />
//             </div>

//             {/* Seller filter */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Seller
//               </label>
//               <select
//                 className="w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 value={filters.seller ? filters.seller[0] : ""}
//                 onChange={(e) =>
//                   handleFilterChange(
//                     "seller",
//                     e.target.value ? [parseInt(e.target.value)] : undefined
//                   )
//                 }
//               >
//                 <option value="">Todos</option>
//                 {sellers.map((seller) => (
//                   <option key={seller.id} value={seller.id}>
//                     {seller.nombre}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Filtros de características específicas de la categoría */}
//           {categoryCharacteristics.length > 0 && (
//             <div>
//               <h4 className="font-medium text-gray-700 mb-3 border-b pb-2">
//                 Características de la categoría
//               </h4>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {categoryCharacteristics.map((characteristic) => (
//                   <div key={characteristic.id}>
//                     <h5 className="text-sm font-medium text-gray-700 mb-2">
//                       {characteristic.nombre}
//                     </h5>
//                     <div className="space-y-2">
//                       {characteristic.opciones.map(
//                         (opcion: string, idx: number) => (
//                           <label key={idx} className="flex items-center">
//                             <input
//                               type="checkbox"
//                               className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
//                               checked={(
//                                 characteristicsFilters[characteristic.nombre] ||
//                                 []
//                               ).includes(opcion)}
//                               onChange={(e) =>
//                                 handleCharacteristicFilterChange(
//                                   characteristic.nombre,
//                                   opcion,
//                                   e.target.checked
//                                 )
//                               }
//                             />
//                             <span className="ml-2 text-sm text-gray-700">
//                               {opcion}
//                             </span>
//                           </label>
//                         )
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// interface PriceChartProps {
//   data: ChartData[];
//   multiSeries?: boolean;
//   title?: string;
// }

// export function PriceChart({
//   data,
//   multiSeries = false,
//   title,
// }: PriceChartProps) {
//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return `${date.getDate()}/${date.getMonth() + 1}`;
//   };

//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat("es-CO", {
//       style: "currency",
//       currency: "COP",
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   const getMarketplaceColor = (marketplace: string) => {
//     const colors: Record<string, string> = {
//       "Mercado Libre": "#FFE600",
//       Éxito: "#FFCD00",
//       Falabella: "#DF0101",
//       Alkosto: "#1F45FC",
//       Olímpica: "#4C0B5F",
//       Jumbo: "#00A64F",
//     };
//     return colors[marketplace] || "#8884d8";
//   };

//   const CustomTooltip = ({ active, payload, label }: any) => {
//     if (active && payload && payload.length) {
//       return (
//         <div className="bg-white p-3 border border-gray-200 rounded shadow-sm">
//           <p className="font-medium">{`${formatDate(label)}`}</p>
//           {payload.map((entry: any, index: number) => (
//             <p
//               key={`item-${index}`}
//               style={{ color: entry.color }}
//               className="text-sm"
//             >
//               {multiSeries && `${entry.payload.marketplace}: `}
//               {formatCurrency(entry.value)}
//             </p>
//           ))}
//         </div>
//       );
//     }
//     return null;
//   };

//   return (
//     <div className="bg-white p-4 rounded-lg shadow-sm h-full">
//       {title && <h2 className="text-lg font-medium mb-4">{title}</h2>}
//       <ResponsiveContainer width="100%" height={300}>
//         <LineChart
//           data={data}
//           margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//         >
//           <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//           <XAxis
//             dataKey="fecha"
//             tickFormatter={formatDate}
//             tick={{ fontSize: 12 }}
//           />
//           <YAxis
//             tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
//             tick={{ fontSize: 12 }}
//           />
//           <Tooltip content={<CustomTooltip />} />
//           <Legend />
//           {multiSeries ? (
//             data
//               .reduce((marketplaces, item) => {
//                 if (
//                   item.marketplace &&
//                   !marketplaces.includes(item.marketplace)
//                 ) {
//                   marketplaces.push(item.marketplace);
//                 }
//                 return marketplaces;
//               }, [] as string[])
//               .map((marketplace) => (
//                 <Line
//                   key={marketplace}
//                   type="monotone"
//                   dataKey="precio"
//                   data={data.filter((item) => item.marketplace === marketplace)}
//                   name={marketplace}
//                   stroke={getMarketplaceColor(marketplace)}
//                   activeDot={{ r: 8 }}
//                 />
//               ))
//           ) : (
//             <Line
//               type="monotone"
//               dataKey="precio"
//               stroke="#4F46E5"
//               activeDot={{ r: 8 }}
//             />
//           )}
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

// export interface SellerData {
//   id: number;
//   nombre: string;
//   marketplace: string;
//   calificacion: number;
//   ventas: number;
//   url: string | null;
// }

// export function SellerAnalysis() {
//   const [sellers, setSellers] = useState<SellerData[]>([]);
//   const [selectedSellers, setSelectedSellers] = useState<number[]>([]);
//   const [comparisonData, setComparisonData] = useState<any[]>([]);
//   const [categories, setCategories] = useState<any[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [comparisonLoading, setComparisonLoading] = useState(false);
//   const [activeMarketplace, setActiveMarketplace] = useState<string | null>(
//     null
//   );
//   const [marketplaces, setMarketplaces] = useState<string[]>([]);

//   // useEffect(() => {
//   //   const loadData = async () => {
//   //     setIsLoading(true);

//   //     // Load sellers
//   //     const sellersData = await fetchSellers();
//   //     setSellers(sellersData);

//   //     // Extract unique marketplaces
//   //     const uniqueMarketplaces = [
//   //       ...new Set(sellersData.map((seller) => seller.marketplace)),
//   //     ];
//   //     setMarketplaces(uniqueMarketplaces);

//   //     if (uniqueMarketplaces.length > 0) {
//   //       setActiveMarketplace(uniqueMarketplaces[0]);
//   //     }

//   //     // Load categories
//   //     const { data: categoriesData, error: categoriesError } = await supabase
//   //       .from("categorias")
//   //       .select("id_categoria, nombre_categoria")
//   //       .eq("activa", true)
//   //       .eq("nivel", 1);

//   //     if (categoriesError) {
//   //       console.error("Error loading categories:", categoriesError);
//   //     } else if (categoriesData) {
//   //       setCategories(categoriesData);

//   //       if (categoriesData.length > 0) {
//   //         setSelectedCategory(categoriesData[0].id_categoria);
//   //       }
//   //     }

//   //     setIsLoading(false);
//   //   };

//   //   loadData();
//   // }, []);

//   // useEffect(() => {
//   //   if (selectedSellers.length >= 2 && selectedCategory) {
//   //     performComparison();
//   //   } else {
//   //     setComparisonData([]);
//   //   }
//   // }, [selectedSellers, selectedCategory]);

//   const toggleSellerSelection = (sellerId: number) => {
//     setSelectedSellers((prev) =>
//       prev.includes(sellerId)
//         ? prev.filter((id) => id !== sellerId)
//         : [...prev, sellerId]
//     );
//   };

//   const performComparison = async () => {
//     if (selectedSellers.length < 2 || !selectedCategory) return;

//     setComparisonLoading(true);

//     // const data = await compareSellersByCategory(
//     //   selectedSellers,
//     //   selectedCategory
//     // );
//     setComparisonData([]);

//     setComparisonLoading(false);
//   };

//   const formatCurrency = (value: number) => {
//     return new Intl.NumberFormat("es-CO", {
//       style: "currency",
//       currency: "COP",
//       minimumFractionDigits: 0,
//     }).format(value);
//   };

//   const comparisonColumns = [
//     {
//       header: "Seller",
//       accessor: "name",
//       cell: (value: string, row: any) => (
//         <div className="flex items-center">
//           <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-2">
//             <Users className="h-4 w-4 text-indigo-600" />
//           </div>
//           <div>
//             <div className="font-medium text-gray-900">{value}</div>
//             <div className="text-gray-500 text-xs">{row.marketplace}</div>
//           </div>
//         </div>
//       ),
//     },
//     {
//       header: "Precio Promedio",
//       accessor: "avgPrice",
//       cell: (value: number) => formatCurrency(value),
//     },
//     {
//       header: "Cant. Productos",
//       accessor: "productCount",
//       cell: (value: number) => (
//         <div className="flex items-center">
//           <ShoppingBag className="h-4 w-4 text-gray-500 mr-1" />
//           <span>{value}</span>
//         </div>
//       ),
//     },
//   ];

//   const filteredSellers = activeMarketplace
//     ? sellers.filter((seller) => seller.marketplace === activeMarketplace)
//     : sellers;

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-6">Análisis de Sellers</h1>

//       {marketplaces.length > 0 && (
//         <div className="mb-6">
//           <div className="border-b border-gray-200">
//             <nav className="-mb-px flex space-x-8">
//               {marketplaces.map((marketplace) => (
//                 <button
//                   key={marketplace}
//                   onClick={() => setActiveMarketplace(marketplace)}
//                   className={`${
//                     activeMarketplace === marketplace
//                       ? "border-indigo-500 text-indigo-600"
//                       : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                   } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
//                 >
//                   {marketplace}
//                 </button>
//               ))}
//             </nav>
//           </div>
//         </div>
//       )}

//       {selectedSellers.length > 0 && (
//         <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
//           <div className="flex items-center justify-between mb-2">
//             <h3 className="font-medium">Sellers seleccionados para comparar</h3>
//             <button
//               onClick={() => setSelectedSellers([])}
//               className="text-sm text-red-600 hover:text-red-800"
//             >
//               Limpiar selección
//             </button>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {selectedSellers.map((id) => {
//               const seller = sellers.find((s) => s.id === id);
//               return seller ? (
//                 <div
//                   key={id}
//                   className="flex items-center bg-indigo-100 text-indigo-800 px-3 py-1 rounded-md text-sm"
//                 >
//                   <span>{seller.nombre}</span>
//                   <button
//                     onClick={() => toggleSellerSelection(id)}
//                     className="ml-2 text-indigo-600 hover:text-indigo-800"
//                   >
//                     ×
//                   </button>
//                 </div>
//               ) : null;
//             })}
//           </div>

//           {selectedSellers.length >= 2 && (
//             <div className="mt-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Seleccionar categoría para comparar:
//               </label>
//               <div className="flex items-center">
//                 <select
//                   className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
//                   value={selectedCategory || ""}
//                   onChange={(e) => setSelectedCategory(Number(e.target.value))}
//                 >
//                   {categories.map((category) => (
//                     <option
//                       key={category.id_categoria}
//                       value={category.id_categoria}
//                     >
//                       {category.nombre_categoria}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {comparisonData.length > 0 && (
//         <div className="mb-6">
//           <DataTable
//             data={comparisonData}
//             columns={[
//               {
//                 key: "nombre",
//                 header: "Seller",
//                 render: (item) => (
//                   <div className="flex items-center">
//                     <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
//                       <Users className="h-5 w-5 text-indigo-600" />
//                     </div>
//                     <div>
//                       <div className="font-medium text-gray-900">
//                         {item.value}
//                       </div>
//                       <div className="text-gray-500 text-xs">
//                         {item.marketplace}
//                       </div>
//                     </div>
//                   </div>
//                 ),
//               },
//               {
//                 header: "Calificación",
//                 key: "calificacion",
//                 render: (item) => (
//                   <div className="flex items-center">
//                     <Star className="h-4 w-4 text-yellow-400 mr-1" />
//                     <span>{item.value ? item.value.toFixed(1) : "N/A"}</span>
//                   </div>
//                 ),
//               },
//               {
//                 header: "Ventas",
//                 key: "ventas",
//                 render: (item) => (
//                   <span>
//                     {item.value ? item.value.toLocaleString() : "N/A"}
//                   </span>
//                 ),
//               },
//               {
//                 header: "Comparar",
//                 key: "id",
//                 render: (item) => (
//                   <button
//                     onClick={() => toggleSellerSelection(item.value)}
//                     className={`px-3 py-1 rounded-md text-sm font-medium ${
//                       selectedSellers.includes(item.value)
//                         ? "bg-indigo-100 text-indigo-800"
//                         : "bg-gray-100 text-gray-800 hover:bg-gray-200"
//                     }`}
//                   >
//                     {selectedSellers.includes(item.value)
//                       ? "Seleccionado"
//                       : "Seleccionar"}
//                   </button>
//                 ),
//               },
//             ]}
//           />
//         </div>
//       )}

//       {/* Sellers table */}
//       {/* {isLoading ? (
//         <div className="flex justify-center items-center h-64">
//           <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
//         </div>
//       ) : (
//         <DataTable columns={sellerColumns} data={filteredSellers} />
//       )} */}
//     </div>
//   );
// }
