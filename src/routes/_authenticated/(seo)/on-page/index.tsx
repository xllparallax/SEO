import { createFileRoute } from '@tanstack/react-router'

// import { useState, useEffect } from "react";
// import {
//   CheckCircle2,
//   AlertCircle,
//   XCircle,
//   Search,
//   Wand2,
//   FileEdit,
//   ChevronDown,
//   ChevronUp,
//   Check,
//   Filter,
//   ArrowUpDown,
//   X,
//   HelpCircle,
//   Calendar,
//   Clock,
//   Tag,
//   SlidersHorizontal,
//   ThumbsUp,
//   TrendingDown,
//   Activity,
//   Layers,
//   PieChart,
//   BarChart,
//   LineChart,
//   Zap,
// } from "lucide-react";

export const Route = createFileRoute('/_authenticated/(seo)/on-page/')({
  component: () => {
    return <div>seo on page</div>
  },
})

// // Mock data for products
// const initialProducts = [
//   {
//     id: 1,
//     name: "Auriculares Bluetooth Premium",
//     currentTitle: "Auriculares Bluetooth",
//     suggestedTitle:
//       "Auriculares Bluetooth Premium con Cancelación de Ruido | 30h Batería",
//     currentDescription: "Auriculares bluetooth para música.",
//     suggestedDescription:
//       "Auriculares inalámbricos con cancelación activa de ruido, 30 horas de batería, sonido de alta fidelidad y micrófono incorporado. Ideal para trabajo, viajes y entrenamiento.",
//     status: "warning", // warning, success, error
//     category: "Electrónica",
//     lastUpdated: "2023-03-15",
//     importance: "alta",
//   },
//   {
//     id: 2,
//     name: "Cafetera Espresso Automática",
//     currentTitle: "Cafetera Espresso Automática Plus",
//     suggestedTitle:
//       "Cafetera Espresso Automática | 15 Bares de Presión | Molinillo Integrado",
//     currentDescription: "Cafetera espresso automática con múltiples funciones.",
//     suggestedDescription:
//       "Cafetera espresso automática con 15 bares de presión, molinillo de café integrado, pantalla táctil y sistema de autolimpieza. Prepara espresso, cappuccino y latte con un solo toque.",
//     status: "warning",
//     category: "Hogar",
//     lastUpdated: "2023-04-10",
//     importance: "media",
//   },
//   {
//     id: 3,
//     name: 'Laptop Ultradelgada 15"',
//     currentTitle: "Laptop Ultradelgada 15 pulgadas",
//     suggestedTitle:
//       'Laptop Ultradelgada 15" | 16GB RAM | SSD 512GB | 12h Batería',
//     currentDescription:
//       "Laptop ultradelgada con pantalla de 15 pulgadas y batería de larga duración.",
//     suggestedDescription:
//       "Laptop ultradelgada con pantalla Full HD de 15 pulgadas, procesador de última generación, 16GB de RAM, SSD de 512GB y batería de hasta 12 horas. Perfecta para profesionales y estudiantes.",
//     status: "warning",
//     category: "Electrónica",
//     lastUpdated: "2023-02-28",
//     importance: "alta",
//   },
//   {
//     id: 4,
//     name: "Smartwatch Pro Fitness",
//     currentTitle: "",
//     suggestedTitle:
//       "Smartwatch Pro Fitness | GPS Integrado | Monitoreo Cardíaco | 7 Días Batería",
//     currentDescription: "",
//     suggestedDescription:
//       "Smartwatch con GPS integrado, monitoreo cardíaco 24/7, más de 20 modos deportivos, resistencia al agua 5ATM y batería de 7 días. Compatible con Android e iOS.",
//     status: "error",
//     category: "Electrónica",
//     lastUpdated: "2023-01-05",
//     importance: "media",
//   },
//   {
//     id: 5,
//     name: "Cámara DSLR Profesional",
//     currentTitle: "Cámara DSLR Profesional 24MP | Video 4K | WiFi y Bluetooth",
//     suggestedTitle:
//       "Cámara DSLR Profesional 24MP | Video 4K | WiFi y Bluetooth",
//     currentDescription:
//       "Cámara DSLR profesional con sensor de 24MP, grabación de video en 4K a 60fps, conectividad WiFi y Bluetooth, pantalla táctil abatible y estabilización de imagen de 5 ejes.",
//     suggestedDescription:
//       "Cámara DSLR profesional con sensor de 24MP, grabación de video en 4K a 60fps, conectividad WiFi y Bluetooth, pantalla táctil abatible y estabilización de imagen de 5 ejes.",
//     status: "success",
//     category: "Fotografía",
//     lastUpdated: "2023-05-22",
//     importance: "alta",
//   },
//   {
//     id: 6,
//     name: "Teclado Mecánico Gaming RGB",
//     currentTitle: "Teclado Gaming",
//     suggestedTitle:
//       "Teclado Mecánico Gaming RGB | Switches Blue | N-Key Rollover | Macro Programable",
//     currentDescription: "Teclado para juegos con luces.",
//     suggestedDescription:
//       "Teclado mecánico gaming con switches Blue, iluminación RGB personalizable, N-key rollover, teclas macro programables y reposamuñecas ergonómico. Diseñado para gamers competitivos.",
//     status: "warning",
//     category: "Gaming",
//     lastUpdated: "2023-06-14",
//     importance: "baja",
//   },
//   {
//     id: 7,
//     name: "Zapatillas Running Ultralight",
//     currentTitle: "Zapatillas Running",
//     suggestedTitle:
//       "Zapatillas Running Ultralight | Amortiguación Reactiva | Transpirables | Uso Diario",
//     currentDescription: "Zapatillas para correr ligeras.",
//     suggestedDescription:
//       "Zapatillas de running ultraligeras con sistema de amortiguación reactiva, material transpirable, plantilla anatómica y suela de alta tracción. Ideales para corredores de media y larga distancia.",
//     status: "warning",
//     category: "Deportes",
//     lastUpdated: "2023-04-30",
//     importance: "media",
//   },
//   {
//     id: 8,
//     name: 'Monitor Curvo Gaming 32"',
//     currentTitle:
//       "Monitor Curvo Gaming 32 pulgadas 144Hz | 1ms | QHD | HDR | FreeSync Premium",
//     suggestedTitle:
//       'Monitor Curvo Gaming 32" | 144Hz | 1ms | QHD | HDR | FreeSync Premium',
//     currentDescription:
//       "Monitor curvo gaming de 32 pulgadas con tasa de refresco de 144Hz, tiempo de respuesta de 1ms, resolución QHD, HDR y tecnología FreeSync Premium para una experiencia de juego inmersiva y fluida.",
//     suggestedDescription:
//       "Monitor curvo gaming de 32 pulgadas con tasa de refresco de 144Hz, tiempo de respuesta de 1ms, resolución QHD, HDR y tecnología FreeSync Premium para una experiencia de juego inmersiva y fluida.",
//     status: "success",
//     category: "Gaming",
//     lastUpdated: "2023-06-01",
//     importance: "alta",
//   },
// ];

// // Mock data for statistics
// const statisticsData = {
//   metadatosGenerados: {
//     value: 2670,
//     change: -90.68,
//     previousValue: 28643,
//   },
//   metadatosNoOptimas: 134,
//   urlsEncontradas: {
//     visibles: 36165,
//     noVisibles: 197,
//     inactivos: 21675,
//     total: 219268,
//   },
// };

// // Daily stats data for the line chart
// const dailyStatsData = [
//   {
//     date: "02 ene",
//     productosCreados: 10,
//     urlsActualizadas: 15,
//     urlsGeneradas: 20,
//   },
//   {
//     date: "05 ene",
//     productosCreados: 15,
//     urlsActualizadas: 25,
//     urlsGeneradas: 30,
//   },
//   {
//     date: "08 ene",
//     productosCreados: 20,
//     urlsActualizadas: 40,
//     urlsGeneradas: 45,
//   },
//   {
//     date: "11 ene",
//     productosCreados: 25,
//     urlsActualizadas: 60,
//     urlsGeneradas: 65,
//   },
//   {
//     date: "14 ene",
//     productosCreados: 30,
//     urlsActualizadas: 100,
//     urlsGeneradas: 120,
//   },
//   {
//     date: "17 ene",
//     productosCreados: 25,
//     urlsActualizadas: 150,
//     urlsGeneradas: 170,
//   },
//   {
//     date: "20 ene",
//     productosCreados: 20,
//     urlsActualizadas: 200,
//     urlsGeneradas: 220,
//   },
//   {
//     date: "23 ene",
//     productosCreados: 15,
//     urlsActualizadas: 250,
//     urlsGeneradas: 270,
//   },
//   {
//     date: "26 ene",
//     productosCreados: 10,
//     urlsActualizadas: 300,
//     urlsGeneradas: 320,
//   },
//   {
//     date: "29 ene",
//     productosCreados: 15,
//     urlsActualizadas: 400,
//     urlsGeneradas: 420,
//   },
//   {
//     date: "01 feb",
//     productosCreados: 20,
//     urlsActualizadas: 500,
//     urlsGeneradas: 520,
//   },
//   {
//     date: "04 feb",
//     productosCreados: 25,
//     urlsActualizadas: 600,
//     urlsGeneradas: 620,
//   },
//   {
//     date: "07 feb",
//     productosCreados: 30,
//     urlsActualizadas: 800,
//     urlsGeneradas: 820,
//   },
//   {
//     date: "10 feb",
//     productosCreados: 35,
//     urlsActualizadas: 1000,
//     urlsGeneradas: 1020,
//   },
//   {
//     date: "13 feb",
//     productosCreados: 40,
//     urlsActualizadas: 1200,
//     urlsGeneradas: 1220,
//   },
//   {
//     date: "16 feb",
//     productosCreados: 45,
//     urlsActualizadas: 1400,
//     urlsGeneradas: 1420,
//   },
//   {
//     date: "19 feb",
//     productosCreados: 40,
//     urlsActualizadas: 1200,
//     urlsGeneradas: 1220,
//   },
//   {
//     date: "22 feb",
//     productosCreados: 35,
//     urlsActualizadas: 1000,
//     urlsGeneradas: 1020,
//   },
//   {
//     date: "25 feb",
//     productosCreados: 30,
//     urlsActualizadas: 800,
//     urlsGeneradas: 820,
//   },
//   {
//     date: "28 feb",
//     productosCreados: 25,
//     urlsActualizadas: 600,
//     urlsGeneradas: 620,
//   },
//   {
//     date: "03 mar",
//     productosCreados: 30,
//     urlsActualizadas: 900,
//     urlsGeneradas: 920,
//   },
//   {
//     date: "06 mar",
//     productosCreados: 35,
//     urlsActualizadas: 1200,
//     urlsGeneradas: 1220,
//   },
//   {
//     date: "09 mar",
//     productosCreados: 30,
//     urlsActualizadas: 1000,
//     urlsGeneradas: 1020,
//   },
// ];

// // Available categories for filtering
// const categories = ["Electrónica", "Hogar", "Gaming", "Fotografía", "Deportes"];
// const importanceOptions = ["alta", "media", "baja"];

// function SEOnPage() {
//   const [products, setProducts] = useState(initialProducts);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [showSidebar, setShowSidebar] = useState(false);
//   const [filter, setFilter] = useState("all");
//   const [isAnalyzing, setIsAnalyzing] = useState(false);
//   const [selectedRows, setSelectedRows] = useState([]);
//   const [selectAll, setSelectAll] = useState(false);
//   const [sortBy, setSortBy] = useState(null);
//   const [sortDirection, setSortDirection] = useState("asc");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
//   const [categoryFilter, setCategoryFilter] = useState("all");
//   const [importanceFilter, setImportanceFilter] = useState("all");
//   const [dateFilter, setDateFilter] = useState("all");
//   const [notification, setNotification] = useState(null);

//   // Calculate stats
//   const totalProducts = products.length;
//   const optimalProducts = products.filter((p) => p.status === "success").length;
//   const improvableProducts = products.filter(
//     (p) => p.status === "warning"
//   ).length;
//   const noMetadataProducts = products.filter(
//     (p) => p.status === "error"
//   ).length;

//   // Show notification
//   const showNotification = (message, type = "success") => {
//     setNotification({ message, type });
//     setTimeout(() => {
//       setNotification(null);
//     }, 3000);
//   };

//   // Filter products based on all filters and search term
//   const filteredProducts = products.filter((product) => {
//     // Filter by status
//     const matchesStatusFilter =
//       filter === "all" ||
//       (filter === "optimal" && product.status === "success") ||
//       (filter === "improvable" && product.status === "warning") ||
//       (filter === "noMetadata" && product.status === "error");

//     // Filter by category
//     const matchesCategoryFilter =
//       categoryFilter === "all" || product.category === categoryFilter;

//     // Filter by importance
//     const matchesImportanceFilter =
//       importanceFilter === "all" || product.importance === importanceFilter;

//     // Filter by date (last 30 days, last 90 days, this year)
//     const productDate = new Date(product.lastUpdated);
//     const today = new Date();
//     const thirtyDaysAgo = new Date();
//     thirtyDaysAgo.setDate(today.getDate() - 30);
//     const ninetyDaysAgo = new Date();
//     ninetyDaysAgo.setDate(today.getDate() - 90);
//     const startOfYear = new Date(today.getFullYear(), 0, 1);

//     const matchesDateFilter =
//       dateFilter === "all" ||
//       (dateFilter === "30days" && productDate >= thirtyDaysAgo) ||
//       (dateFilter === "90days" && productDate >= ninetyDaysAgo) ||
//       (dateFilter === "thisYear" && productDate >= startOfYear);

//     // Filter by search term
//     const matchesSearch =
//       product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (product.currentTitle &&
//         product.currentTitle
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())) ||
//       (product.suggestedTitle &&
//         product.suggestedTitle
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())) ||
//       (product.category &&
//         product.category.toLowerCase().includes(searchTerm.toLowerCase()));

//     return (
//       matchesStatusFilter &&
//       matchesCategoryFilter &&
//       matchesImportanceFilter &&
//       matchesDateFilter &&
//       matchesSearch
//     );
//   });

//   // Sort products
//   const sortedProducts = [...filteredProducts].sort((a, b) => {
//     if (!sortBy) return 0;

//     let valueA, valueB;

//     if (sortBy === "name") {
//       valueA = a.name;
//       valueB = b.name;
//     } else if (sortBy === "status") {
//       valueA = a.status;
//       valueB = b.status;
//     } else if (sortBy === "category") {
//       valueA = a.category;
//       valueB = b.category;
//     } else if (sortBy === "lastUpdated") {
//       valueA = new Date(a.lastUpdated);
//       valueB = new Date(b.lastUpdated);
//     } else if (sortBy === "importance") {
//       const importanceRank = { alta: 3, media: 2, baja: 1 };
//       valueA = importanceRank[a.importance] || 0;
//       valueB = importanceRank[b.importance] || 0;
//     }

//     if (valueA < valueB) return sortDirection === "asc" ? -1 : 1;
//     if (valueA > valueB) return sortDirection === "asc" ? 1 : -1;
//     return 0;
//   });

//   // Handle row selection
//   const toggleRowSelection = (id) => {
//     if (selectedRows.includes(id)) {
//       setSelectedRows(selectedRows.filter((rowId) => rowId !== id));
//     } else {
//       setSelectedRows([...selectedRows, id]);
//     }
//   };

//   // Toggle select all
//   const toggleSelectAll = () => {
//     if (selectAll) {
//       setSelectedRows([]);
//     } else {
//       setSelectedRows(filteredProducts.map((product) => product.id));
//     }
//     setSelectAll(!selectAll);
//   };

//   // Handle sort
//   const handleSort = (field) => {
//     if (sortBy === field) {
//       setSortDirection(sortDirection === "asc" ? "desc" : "asc");
//     } else {
//       setSortBy(field);
//       setSortDirection("asc");
//     }
//   };

//   // Analyze products (mock)
//   const startAnalysis = () => {
//     setIsAnalyzing(true);
//     setTimeout(() => {
//       setIsAnalyzing(false);
//       showNotification(
//         "¡Análisis completado con éxito! Se han optimizado los metadatos.",
//         "success"
//       );
//     }, 2000);
//   };

//   // Apply suggested metadata to selected products
//   const applyToSelected = () => {
//     setProducts(
//       products.map((product) => {
//         if (selectedRows.includes(product.id)) {
//           return {
//             ...product,
//             currentTitle: product.suggestedTitle,
//             currentDescription: product.suggestedDescription,
//             status: "success",
//           };
//         }
//         return product;
//       })
//     );
//     setSelectedRows([]);
//     setSelectAll(false);
//     showNotification(
//       `¡Gracias! Se han aplicado los cambios a ${selectedRows.length} productos seleccionados.`,
//       "success"
//     );
//   };

//   // Apply all suggestions
//   const applyAllSuggestions = () => {
//     const nonOptimalCount = products.filter(
//       (p) => p.status !== "success"
//     ).length;
//     setProducts(
//       products.map((product) => {
//         if (product.status !== "success") {
//           return {
//             ...product,
//             currentTitle: product.suggestedTitle,
//             currentDescription: product.suggestedDescription,
//             status: "success",
//           };
//         }
//         return product;
//       })
//     );
//     showNotification(
//       `¡Gracias por confiar en nosotros! Se han optimizado ${nonOptimalCount} productos con IA.`,
//       "success"
//     );
//   };

//   // Apply changes to a single product
//   const applySuggestion = (id) => {
//     setProducts(
//       products.map((product) => {
//         if (product.id === id) {
//           return {
//             ...product,
//             currentTitle: product.suggestedTitle,
//             currentDescription: product.suggestedDescription,
//             status: "success",
//           };
//         }
//         return product;
//       })
//     );
//     setShowSidebar(false);
//     showNotification(
//       "¡Gracias! Los metadatos han sido aplicados con éxito.",
//       "success"
//     );
//   };

//   // Regenerate suggestion for a single product
//   const regenerateSuggestion = (id) => {
//     // This would call AI in a real implementation
//     // Here we'll just simulate a short delay
//     setIsAnalyzing(true);
//     setTimeout(() => {
//       setIsAnalyzing(false);
//       showNotification("¡Nueva sugerencia generada con éxito!", "success");
//     }, 1000);
//   };

//   // Reset all filters
//   const resetFilters = () => {
//     setFilter("all");
//     setCategoryFilter("all");
//     setImportanceFilter("all");
//     setDateFilter("all");
//     setSearchTerm("");
//     showNotification("Filtros restablecidos", "info");
//   };

//   // Get status icon
//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "success":
//         return <CheckCircle2 className="text-emerald-500" size={18} />;
//       case "warning":
//         return <AlertCircle className="text-amber-500" size={18} />;
//       case "error":
//         return <XCircle className="text-red-500" size={18} />;
//       default:
//         return null;
//     }
//   };

//   // Get status label
//   const getStatusLabel = (status) => {
//     switch (status) {
//       case "success":
//         return "Óptimo";
//       case "warning":
//         return "Mejorable";
//       case "error":
//         return "Sin metadatos";
//       default:
//         return "";
//     }
//   };

//   // Get notification style based on type
//   const getNotificationStyle = (type) => {
//     switch (type) {
//       case "success":
//         return "bg-green-50 text-green-800 border-green-300";
//       case "error":
//         return "bg-red-50 text-red-800 border-red-300";
//       case "warning":
//         return "bg-amber-50 text-amber-800 border-amber-300";
//       case "info":
//         return "bg-blue-50 text-blue-800 border-blue-300";
//       default:
//         return "bg-gray-50 text-gray-800 border-gray-300";
//     }
//   };

//   // Effect to update selectAll state when selectedRows changes
//   useEffect(() => {
//     if (
//       filteredProducts.length > 0 &&
//       selectedRows.length === filteredProducts.length
//     ) {
//       setSelectAll(true);
//     } else {
//       setSelectAll(false);
//     }
//   }, [selectedRows, filteredProducts]);

//   return (
//     <div className="flex flex-col">
//       {/* Notification */}
//       {notification && (
//         <div
//           className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-md border ${getNotificationStyle(notification.type)} flex items-center`}
//         >
//           <ThumbsUp className="mr-2 h-5 w-5" />
//           <span>{notification.message}</span>
//           <button
//             className="ml-4 text-gray-500 hover:text-gray-700"
//             onClick={() => setNotification(null)}
//           >
//             <X className="h-4 w-4" />
//           </button>
//         </div>
//       )}

//       {/* Main content */}
//       <main className="flex-grow py-6 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           {/* Stats Overview */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//             {/* Stats - Left panel */}
//             <div className="bg-white rounded-lg overflow-hidden shadow">
//               <div className="p-5">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-sm font-medium text-slate-300 uppercase">
//                     Resumen SEO
//                   </h3>
//                   <div className="bg-slate-700 rounded-md p-1">
//                     <PieChart className="h-5 w-5 text-slate-400" />
//                   </div>
//                 </div>

//                 <div className="space-y-4">
//                   <div>
//                     <div className="flex justify-between items-center mb-1">
//                       <span className="text-sm text-slate-400">
//                         Optimizados
//                       </span>
//                       <span className="text-sm font-medium text-slate-300">
//                         {optimalProducts}/{totalProducts}
//                       </span>
//                     </div>
//                     <div className="w-full bg-white rounded-full h-2.5">
//                       <div
//                         className="bg-emerald-500 h-2.5 rounded-full"
//                         style={{
//                           width: `${(optimalProducts / totalProducts) * 100}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </div>

//                   <div>
//                     <div className="flex justify-between items-center mb-1">
//                       <span className="text-sm text-slate-400">Mejorables</span>
//                       <span className="text-sm font-medium text-slate-300">
//                         {improvableProducts}/{totalProducts}
//                       </span>
//                     </div>
//                     <div className="w-full bg-white rounded-full h-2.5">
//                       <div
//                         className="bg-amber-500 h-2.5 rounded-full"
//                         style={{
//                           width: `${(improvableProducts / totalProducts) * 100}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </div>

//                   <div>
//                     <div className="flex justify-between items-center mb-1">
//                       <span className="text-sm text-slate-400">
//                         Sin metadatos
//                       </span>
//                       <span className="text-sm font-medium text-slate-300">
//                         {noMetadataProducts}/{totalProducts}
//                       </span>
//                     </div>
//                     <div className="w-full bg-white rounded-full h-2.5">
//                       <div
//                         className="bg-red-500 h-2.5 rounded-full"
//                         style={{
//                           width: `${(noMetadataProducts / totalProducts) * 100}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 mt-6">
//                   <div className="bg-white rounded-md p-4">
//                     <div className="flex justify-between items-center mb-2">
//                       <Activity className="h-5 w-5 text-indigo-400" />
//                       <span className="text-xs text-slate-400">Metadatos</span>
//                     </div>
//                     <div className="text-xl font-semibold text-white">
//                       {statisticsData.metadatosGenerados.value.toLocaleString()}
//                     </div>
//                     <div className="flex items-center mt-1 text-xs text-red-400">
//                       <TrendingDown className="h-3 w-3 mr-1" />
//                       {Math.abs(statisticsData.metadatosGenerados.change)}%
//                     </div>
//                   </div>

//                   <div className="bg-white rounded-md p-4">
//                     <div className="flex justify-between items-center mb-2">
//                       <Layers className="h-5 w-5 text-amber-400" />
//                       <span className="text-xs text-slate-400">No Óptimas</span>
//                     </div>
//                     <div className="text-xl font-semibold text-white">
//                       {statisticsData.metadatosNoOptimas.toLocaleString()}
//                     </div>
//                     <div className="mt-1 text-xs text-slate-400">
//                       Pendientes
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Traffic Overview - Middle panel */}
//             <div className="bg-white rounded-lg overflow-hidden shadow">
//               <div className="p-5">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-sm font-medium text-slate-300 uppercase">
//                     Análisis de URLs
//                   </h3>
//                   <div className="bg-whit rounded-md p-1">
//                     <LineChart className="h-5 w-5 text-slate-400" />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 gap-3">
//                   <div className="bg-white rounded-md p-3">
//                     <div className="flex items-center justify-between mb-2">
//                       <div className="flex items-center">
//                         <div className="h-3 w-3 rounded-full bg-emerald-500 mr-2"></div>
//                         <span className="text-xs text-slate-300">Visibles</span>
//                       </div>
//                       <span className="text-sm font-medium text-slate-300">
//                         {statisticsData.urlsEncontradas.visibles.toLocaleString()}
//                       </span>
//                     </div>
//                     <div className="w-full bg-white rounded-full h-1.5">
//                       <div
//                         className="bg-emerald-500 h-1.5 rounded-full"
//                         style={{
//                           width: `${(statisticsData.urlsEncontradas.visibles / statisticsData.urlsEncontradas.total) * 100}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </div>

//                   <div className="bg-white rounded-md p-3">
//                     <div className="flex items-center justify-between mb-2">
//                       <div className="flex items-center">
//                         <div className="h-3 w-3 rounded-full bg-red-500 mr-2"></div>
//                         <span className="text-xs text-slate-300">
//                           No Visibles
//                         </span>
//                       </div>
//                       <span className="text-sm font-medium text-slate-300">
//                         {statisticsData.urlsEncontradas.noVisibles.toLocaleString()}
//                       </span>
//                     </div>
//                     <div className="w-full bg-slate-600 rounded-full h-1.5">
//                       <div
//                         className="bg-red-500 h-1.5 rounded-full"
//                         style={{
//                           width: `${(statisticsData.urlsEncontradas.noVisibles / statisticsData.urlsEncontradas.total) * 100}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </div>

//                   <div className="bg-white rounded-md p-3">
//                     <div className="flex items-center justify-between mb-2">
//                       <div className="flex items-center">
//                         <div className="h-3 w-3 rounded-full bg-amber-500 mr-2"></div>
//                         <span className="text-xs text-slate-300">
//                           Inactivos
//                         </span>
//                       </div>
//                       <span className="text-sm font-medium text-slate-300">
//                         {statisticsData.urlsEncontradas.inactivos.toLocaleString()}
//                       </span>
//                     </div>
//                     <div className="w-full bg-slate-600 rounded-full h-1.5">
//                       <div
//                         className="bg-amber-500 h-1.5 rounded-full"
//                         style={{
//                           width: `${(statisticsData.urlsEncontradas.inactivos / statisticsData.urlsEncontradas.total) * 100}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-700">
//                   <span className="text-sm text-slate-400">URLs Totales</span>
//                   <span className="text-lg font-semibold text-white">
//                     {statisticsData.urlsEncontradas.total.toLocaleString()}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Activity Chart - Right panel */}
//             <div className="bg-white rounded-lg overflow-hidden shadow">
//               <div className="p-5">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-sm font-medium text-slate-300 uppercase">
//                     Actividad Reciente
//                   </h3>
//                   <div className="bg-slate-700 rounded-md p-1">
//                     <BarChart className="h-5 w-5 text-gray-200" />
//                   </div>
//                 </div>

//                 <div className="relative h-40">
//                   {/* Simplified chart for activity */}
//                   <svg
//                     className="w-full h-full"
//                     viewBox="0 0 300 100"
//                     preserveAspectRatio="none"
//                   >
//                     {/* Green line - Created */}
//                     <path
//                       d="M0,90 C30,80 60,85 90,70 C120,60 150,40 180,30 C210,20 270,25 300,15"
//                       fill="none"
//                       stroke="#10B981"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                     />

//                     {/* Purple line - Generated */}
//                     <path
//                       d="M0,80 C30,70 60,60 90,50 C120,40 150,30 180,20 C210,10 270,5 300,10"
//                       fill="none"
//                       stroke="#8B5CF6"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                     />

//                     {/* Red line - Updated */}
//                     <path
//                       d="M0,70 C30,80 60,90 90,80 C120,70 150,50 180,40 C210,30 270,10 300,20"
//                       fill="none"
//                       stroke="#EF4444"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                     />
//                   </svg>

//                   {/* Chart overlay with gradient */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-slate-800 to-transparent opacity-30"></div>
//                 </div>

//                 <div className="flex justify-center mt-4 space-x-6 text-xs">
//                   <div className="flex items-center">
//                     <span className="h-2 w-2 bg-emerald-500 rounded-full mr-2"></span>
//                     <span className="text-slate-400">Creados</span>
//                   </div>
//                   <div className="flex items-center">
//                     <span className="h-2 w-2 bg-red-500 rounded-full mr-2"></span>
//                     <span className="text-slate-400">Actualizados</span>
//                   </div>
//                   <div className="flex items-center">
//                     <span className="h-2 w-2 bg-purple-500 rounded-full mr-2"></span>
//                     <span className="text-slate-400">Generados</span>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-700">
//                   <div className="text-center">
//                     <div className="text-2xl font-bold text-emerald-500">
//                       21
//                     </div>
//                     <div className="text-xs text-slate-400">Hoy</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-2xl font-bold text-indigo-500">
//                       148
//                     </div>
//                     <div className="text-xs text-slate-400">Semana</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-2xl font-bold text-amber-500">643</div>
//                     <div className="text-xs text-slate-400">Mes</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Action buttons & status */}
//           <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//             <div className="bg-white rounded-lg shadow p-4 flex-grow">
//               <div className="flex items-center">
//                 <div className="bg-indigo-500 bg-opacity-20 p-3 rounded-md mr-4">
//                   <Zap className="h-6 w-6 text-indigo-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-lg font-medium text-white">
//                     Optimización inteligente
//                   </h3>
//                   <p className="text-sm text-slate-400">
//                     Mejora automáticamente tus productos con metadatos
//                     optimizados para SEO.
//                   </p>
//                 </div>
//               </div>
//               <div className="mt-4 flex space-x-3">
//                 <button
//                   className="flex-grow inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500"
//                   onClick={applyAllSuggestions}
//                 >
//                   <Wand2 className="mr-2 h-4 w-4" />
//                   Optimizar todos con IA
//                 </button>
//                 {selectedRows.length > 0 && (
//                   <button
//                     className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-emerald-500"
//                     onClick={applyToSelected}
//                   >
//                     <Check className="mr-2 h-4 w-4" />
//                     Aplicar a seleccionados ({selectedRows.length})
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Search & filters */}
//           <div className="bg-white rounded-lg shadow p-4 mb-6">
//             <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//               <div className="relative flex-grow">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Search className="h-5 w-5 text-slate-500" />
//                 </div>
//                 <input
//                   type="text"
//                   className="block w-full pl-10 pr-3 py-2 border border-slate-600 rounded-md leading-5 bg-slate-700 placeholder-slate-400 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
//                   placeholder="Buscar productos..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//               </div>

//               <div className="flex space-x-3">
//                 <select
//                   className="block pl-3 pr-10 py-2 text-base border border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-slate-700 text-slate-200"
//                   value={filter}
//                   onChange={(e) => setFilter(e.target.value)}
//                 >
//                   <option value="all">Todos</option>
//                   <option value="optimal">Óptimos</option>
//                   <option value="improvable">Mejorables</option>
//                   <option value="noMetadata">Sin metadatos</option>
//                 </select>

//                 <button
//                   className="px-3 py-2 inline-flex items-center text-sm font-medium rounded-md text-slate-300 hover:text-white hover:bg-slate-700"
//                   onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
//                 >
//                   <Filter className="h-4 w-4 mr-1" />
//                   {showAdvancedFilters ? "Ocultar filtros" : "Filtros"}
//                   {showAdvancedFilters ? (
//                     <ChevronUp className="h-4 w-4 ml-1" />
//                   ) : (
//                     <ChevronDown className="h-4 w-4 ml-1" />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* Advanced filters */}
//             {showAdvancedFilters && (
//               <div className="mt-4 pt-4 border-t border-slate-700 grid grid-cols-1 gap-4 sm:grid-cols-4">
//                 <div>
//                   <label
//                     htmlFor="category-filter"
//                     className="block text-sm font-medium text-slate-300 mb-1"
//                   >
//                     <Tag className="inline h-4 w-4 mr-1" />
//                     Categoría
//                   </label>
//                   <select
//                     id="category-filter"
//                     className="block w-full pl-3 pr-10 py-2 text-base border border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-slate-700 text-slate-200"
//                     value={categoryFilter}
//                     onChange={(e) => setCategoryFilter(e.target.value)}
//                   >
//                     <option value="all">Todas las categorías</option>
//                     {categories.map((category) => (
//                       <option key={category} value={category}>
//                         {category}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label
//                     htmlFor="importance-filter"
//                     className="block text-sm font-medium text-slate-300 mb-1"
//                   >
//                     <SlidersHorizontal className="inline h-4 w-4 mr-1" />
//                     Importancia
//                   </label>
//                   <select
//                     id="importance-filter"
//                     className="block w-full pl-3 pr-10 py-2 text-base border border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-slate-700 text-slate-200"
//                     value={importanceFilter}
//                     onChange={(e) => setImportanceFilter(e.target.value)}
//                   >
//                     <option value="all">Todas las prioridades</option>
//                     <option value="alta">Alta</option>
//                     <option value="media">Media</option>
//                     <option value="baja">Baja</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label
//                     htmlFor="date-filter"
//                     className="block text-sm font-medium text-slate-300 mb-1"
//                   >
//                     <Calendar className="inline h-4 w-4 mr-1" />
//                     Fecha de actualización
//                   </label>
//                   <select
//                     id="date-filter"
//                     className="block w-full pl-3 pr-10 py-2 text-base border border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-slate-700 text-slate-200"
//                     value={dateFilter}
//                     onChange={(e) => setDateFilter(e.target.value)}
//                   >
//                     <option value="all">Cualquier fecha</option>
//                     <option value="30days">Últimos 30 días</option>
//                     <option value="90days">Últimos 90 días</option>
//                     <option value="thisYear">Este año</option>
//                   </select>
//                 </div>
//                 <div className="flex items-end">
//                   <button
//                     className="w-full inline-flex justify-center items-center px-4 py-2 border border-slate-600 shadow-sm text-sm font-medium rounded-md text-slate-300 bg-slate-700 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500"
//                     onClick={resetFilters}
//                   >
//                     <X className="mr-1 h-4 w-4" />
//                     Limpiar filtros
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Table (desktop) */}
//           <div className="overflow-x-auto rounded-lg shadow-sm hidden sm:block bg-white border border-gray-200">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th
//                     scope="col"
//                     className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     <div className="flex items-center">
//                       <input
//                         type="checkbox"
//                         className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
//                         checked={selectAll}
//                         onChange={toggleSelectAll}
//                       />
//                     </div>
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     <div
//                       className="flex items-center cursor-pointer"
//                       onClick={() => handleSort("status")}
//                     >
//                       Estado SEO
//                       <ArrowUpDown className="ml-1 h-4 w-4" />
//                     </div>
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     <div
//                       className="flex items-center cursor-pointer"
//                       onClick={() => handleSort("name")}
//                     >
//                       Producto
//                       <ArrowUpDown className="ml-1 h-4 w-4" />
//                     </div>
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     <div
//                       className="flex items-center cursor-pointer"
//                       onClick={() => handleSort("category")}
//                     >
//                       Categoría
//                       <ArrowUpDown className="ml-1 h-4 w-4" />
//                     </div>
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Título SEO
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Descripción SEO
//                   </th>
//                   <th
//                     scope="col"
//                     className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                   >
//                     Acción
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {sortedProducts.map((product) => (
//                   <tr
//                     key={product.id}
//                     className="hover:bg-gray-50 cursor-pointer"
//                     onClick={() => {
//                       setSelectedProduct(product);
//                       setShowSidebar(true);
//                     }}
//                   >
//                     <td
//                       className="px-3 py-4 whitespace-nowrap"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         toggleRowSelection(product.id);
//                       }}
//                     >
//                       <div className="flex items-center">
//                         <input
//                           type="checkbox"
//                           className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
//                           checked={selectedRows.includes(product.id)}
//                           onChange={() => {}}
//                         />
//                       </div>
//                     </td>
//                     <td className="px-3 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         {getStatusIcon(product.status)}
//                         <span className="ml-1 text-sm text-gray-500">
//                           {getStatusLabel(product.status)}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="px-3 py-4">
//                       <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
//                         {product.name}
//                       </div>
//                     </td>
//                     <td className="px-3 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-500">
//                         {product.category}
//                       </div>
//                       <div className="text-xs text-gray-400">
//                         {product.importance === "alta"
//                           ? "Alta prioridad"
//                           : product.importance === "media"
//                             ? "Media prioridad"
//                             : "Baja prioridad"}
//                       </div>
//                     </td>
//                     <td className="px-3 py-4">
//                       <div className="text-sm text-gray-900 max-w-xs truncate">
//                         {product.currentTitle || (
//                           <span className="text-gray-400 italic">
//                             Sin título
//                           </span>
//                         )}
//                       </div>
//                       {product.status !== "success" && (
//                         <div className="text-xs text-green-600 max-w-xs truncate mt-1">
//                           {product.suggestedTitle}
//                         </div>
//                       )}
//                     </td>
//                     <td className="px-3 py-4">
//                       <div className="text-sm text-gray-900 max-w-xs truncate">
//                         {product.currentDescription || (
//                           <span className="text-gray-400 italic">
//                             Sin descripción
//                           </span>
//                         )}
//                       </div>
//                       {product.status !== "success" && (
//                         <div className="text-xs text-green-600 max-w-xs truncate mt-1">
//                           {product.suggestedDescription.substring(0, 80)}...
//                         </div>
//                       )}
//                     </td>
//                     <td
//                       className="px-3 py-4 whitespace-nowrap text-sm font-medium"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       {product.status !== "success" ? (
//                         <div className="flex space-x-2">
//                           <button
//                             className="inline-flex items-center px-2 py-1 text-xs font-medium rounded text-green-700 bg-green-100 hover:bg-green-200"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               applySuggestion(product.id);
//                             }}
//                           >
//                             <Check className="mr-1 h-3 w-3" />
//                             Aplicar
//                           </button>
//                           <button
//                             className="inline-flex items-center px-2 py-1 text-xs font-medium rounded text-gray-700 bg-gray-100 hover:bg-gray-200"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSelectedProduct(product);
//                               setShowSidebar(true);
//                             }}
//                           >
//                             <FileEdit className="mr-1 h-3 w-3" />
//                             Editar
//                           </button>
//                         </div>
//                       ) : (
//                         <span className="text-green-600 text-xs">
//                           Optimizado
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//                 {sortedProducts.length === 0 && (
//                   <tr>
//                     <td
//                       colSpan={7}
//                       className="px-6 py-10 text-center text-sm text-gray-500"
//                     >
//                       No se encontraron productos con los filtros actuales
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* Mobile cards */}
//           <div className="sm:hidden space-y-4">
//             {sortedProducts.map((product) => (
//               <div
//                 key={product.id}
//                 className="bg-white shadow-sm rounded-lg overflow-hidden border border-gray-200"
//               >
//                 <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center">
//                   <div className="flex items-center">
//                     <input
//                       type="checkbox"
//                       className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mr-3"
//                       checked={selectedRows.includes(product.id)}
//                       onChange={() => toggleRowSelection(product.id)}
//                     />
//                     <div className="flex items-center">
//                       {getStatusIcon(product.status)}
//                       <span className="ml-1 text-sm text-gray-500">
//                         {getStatusLabel(product.status)}
//                       </span>
//                     </div>
//                   </div>
//                   <button
//                     className="text-gray-400 hover:text-gray-500"
//                     onClick={() => {
//                       setSelectedProduct(product);
//                       setShowSidebar(true);
//                     }}
//                   >
//                     <FileEdit className="h-5 w-5" />
//                   </button>
//                 </div>
//                 <div className="px-4 py-3">
//                   <h3 className="text-sm font-medium text-gray-900">
//                     {product.name}
//                   </h3>
//                   <div className="mt-1 flex items-center">
//                     <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
//                       {product.category}
//                     </span>
//                     <span
//                       className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
//                         product.importance === "alta"
//                           ? "bg-red-100 text-red-700"
//                           : product.importance === "media"
//                             ? "bg-amber-100 text-amber-700"
//                             : "bg-blue-100 text-blue-700"
//                       }`}
//                     >
//                       {product.importance === "alta"
//                         ? "Alta"
//                         : product.importance === "media"
//                           ? "Media"
//                           : "Baja"}
//                     </span>
//                   </div>

//                   <div className="mt-3">
//                     <h4 className="text-xs font-medium text-gray-500 uppercase">
//                       Título SEO
//                     </h4>
//                     <p className="mt-1 text-sm text-gray-900">
//                       {product.currentTitle || (
//                         <span className="text-gray-400 italic">Sin título</span>
//                       )}
//                     </p>
//                     {product.status !== "success" && (
//                       <p className="mt-1 text-xs text-green-600">
//                         {product.suggestedTitle}
//                       </p>
//                     )}
//                   </div>

//                   <div className="mt-3">
//                     <h4 className="text-xs font-medium text-gray-500 uppercase">
//                       Descripción SEO
//                     </h4>
//                     <p className="mt-1 text-sm text-gray-900 line-clamp-2">
//                       {product.currentDescription || (
//                         <span className="text-gray-400 italic">
//                           Sin descripción
//                         </span>
//                       )}
//                     </p>
//                     {product.status !== "success" && (
//                       <p className="mt-1 text-xs text-green-600 line-clamp-2">
//                         {product.suggestedDescription}
//                       </p>
//                     )}
//                   </div>

//                   {product.status !== "success" && (
//                     <div className="mt-4 flex space-x-3">
//                       <button
//                         className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
//                         onClick={() => applySuggestion(product.id)}
//                       >
//                         <Check className="mr-1 h-4 w-4" />
//                         Aplicar
//                       </button>
//                       <button
//                         className="flex-1 inline-flex justify-center items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-gray-700 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
//                         onClick={() => {
//                           setSelectedProduct(product);
//                           setShowSidebar(true);
//                         }}
//                       >
//                         <FileEdit className="mr-1 h-4 w-4" />
//                         Editar
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//             {sortedProducts.length === 0 && (
//               <div className="bg-white shadow-sm rounded-lg p-6 text-center text-sm text-gray-500 border border-gray-200">
//                 No se encontraron productos con los filtros actuales
//               </div>
//             )}
//           </div>
//         </div>
//       </main>

//       {/* Sidebar for product details */}
//       {showSidebar && selectedProduct && (
//         <div className="fixed inset-0 overflow-hidden z-50">
//           <div className="absolute inset-0 overflow-hidden">
//             <div
//               className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
//               onClick={() => setShowSidebar(false)}
//             ></div>
//             <section className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
//               <div className="relative w-screen max-w-md">
//                 <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
//                   <div className="px-4 py-6 sm:px-6 border-b border-gray-200">
//                     <div className="flex items-start justify-between">
//                       <h2 className="text-lg font-medium text-gray-900">
//                         Detalles del producto
//                       </h2>
//                       <button
//                         className="h-7 w-7 bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                         onClick={() => setShowSidebar(false)}
//                       >
//                         <span className="sr-only">Cerrar panel</span>
//                         <X className="h-6 w-6" />
//                       </button>
//                     </div>
//                   </div>
//                   <div className="flex-1 px-4 sm:px-6 py-6">
//                     <div className="space-y-6">
//                       <div>
//                         <div className="flex items-center justify-between">
//                           <h3 className="text-sm font-medium text-gray-900">
//                             {selectedProduct.name}
//                           </h3>
//                           <div className="flex items-center">
//                             {getStatusIcon(selectedProduct.status)}
//                             <span className="ml-1 text-sm text-gray-500">
//                               {getStatusLabel(selectedProduct.status)}
//                             </span>
//                           </div>
//                         </div>
//                         <div className="mt-2 flex items-center">
//                           <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
//                             {selectedProduct.category}
//                           </span>
//                           <span
//                             className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
//                               selectedProduct.importance === "alta"
//                                 ? "bg-red-100 text-red-700"
//                                 : selectedProduct.importance === "media"
//                                   ? "bg-amber-100 text-amber-700"
//                                   : "bg-blue-100 text-blue-700"
//                             }`}
//                           >
//                             {selectedProduct.importance === "alta"
//                               ? "Alta prioridad"
//                               : selectedProduct.importance === "media"
//                                 ? "Media prioridad"
//                                 : "Baja prioridad"}
//                           </span>
//                           <span className="ml-2 text-xs text-gray-500">
//                             <Clock className="inline h-3 w-3 mr-1" />
//                             {selectedProduct.lastUpdated}
//                           </span>
//                         </div>
//                       </div>

//                       {/* Preview */}
//                       <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
//                         <h4 className="text-xs font-medium text-gray-500 uppercase mb-2">
//                           Vista previa en buscadores
//                         </h4>
//                         <div className="p-3 bg-white rounded border border-gray-200">
//                           <div className="text-xl text-blue-600 hover:underline cursor-pointer">
//                             {(
//                               selectedProduct.suggestedTitle ||
//                               selectedProduct.currentTitle ||
//                               selectedProduct.name
//                             ).substring(0, 60)}
//                             {(
//                               selectedProduct.suggestedTitle ||
//                               selectedProduct.currentTitle ||
//                               selectedProduct.name
//                             ).length > 60 && "..."}
//                           </div>
//                           <div className="text-sm text-green-700 mt-1">
//                             www.tusitio.com/productos/
//                             {selectedProduct.name
//                               .toLowerCase()
//                               .replace(/ /g, "-")}
//                           </div>
//                           <div className="text-sm text-gray-600 mt-1">
//                             {(
//                               selectedProduct.suggestedDescription ||
//                               selectedProduct.currentDescription ||
//                               "Sin descripción"
//                             ).substring(0, 160)}
//                             {(
//                               selectedProduct.suggestedDescription ||
//                               selectedProduct.currentDescription ||
//                               ""
//                             ).length > 160 && "..."}
//                           </div>
//                         </div>
//                       </div>

//                       {/* Título */}
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700">
//                           Título SEO
//                           <div className="mt-1 flex items-center text-xs text-gray-500">
//                             <span
//                               className={`mr-2 ${selectedProduct.suggestedTitle.length > 70 ? "text-red-500" : selectedProduct.suggestedTitle.length > 60 ? "text-amber-500" : "text-green-500"}`}
//                             >
//                               {selectedProduct.suggestedTitle.length}/70
//                             </span>
//                             <HelpCircle className="h-3 w-3 text-gray-400" />
//                             <span className="ml-1">
//                               Recomendado: 50-60 caracteres
//                             </span>
//                           </div>
//                         </label>
//                         <div className="mt-2">
//                           <div className="mb-2">
//                             <h5 className="text-xs font-medium text-gray-500">
//                               Actual:
//                             </h5>
//                             <div className="px-3 py-2 bg-gray-100 rounded text-sm text-gray-800">
//                               {selectedProduct.currentTitle || (
//                                 <span className="text-gray-400 italic">
//                                   Sin título
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                           <div>
//                             <h5 className="text-xs font-medium text-gray-500">
//                               Sugerido:
//                             </h5>
//                             <textarea
//                               rows={2}
//                               className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
//                               defaultValue={selectedProduct.suggestedTitle}
//                             />
//                           </div>
//                         </div>
//                       </div>

//                       {/* Descripción */}
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700">
//                           Descripción SEO
//                           <div className="mt-1 flex items-center text-xs text-gray-500">
//                             <span
//                               className={`mr-2 ${selectedProduct.suggestedDescription.length > 160 ? "text-red-500" : selectedProduct.suggestedDescription.length > 140 ? "text-amber-500" : "text-green-500"}`}
//                             >
//                               {selectedProduct.suggestedDescription.length}/160
//                             </span>
//                             <HelpCircle className="h-3 w-3 text-gray-400" />
//                             <span className="ml-1">
//                               Recomendado: 120-158 caracteres
//                             </span>
//                           </div>
//                         </label>
//                         <div className="mt-2">
//                           <div className="mb-2">
//                             <h5 className="text-xs font-medium text-gray-500">
//                               Actual:
//                             </h5>
//                             <div className="px-3 py-2 bg-gray-100 rounded text-sm text-gray-800">
//                               {selectedProduct.currentDescription || (
//                                 <span className="text-gray-400 italic">
//                                   Sin descripción
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                           <div>
//                             <h5 className="text-xs font-medium text-gray-500">
//                               Sugerido:
//                             </h5>
//                             <textarea
//                               rows={4}
//                               className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
//                               defaultValue={
//                                 selectedProduct.suggestedDescription
//                               }
//                             />
//                           </div>
//                         </div>
//                       </div>

//                       {/* Métricas */}
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-900 mb-3">
//                           Métricas SEO
//                         </h3>
//                         <div className="space-y-2">
//                           <div className="flex items-center justify-between">
//                             <div className="flex items-center">
//                               <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
//                               <span className="text-sm text-gray-600">
//                                 Longitud óptima del título
//                               </span>
//                             </div>
//                           </div>
//                           <div className="flex items-center justify-between">
//                             <div className="flex items-center">
//                               <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
//                               <span className="text-sm text-gray-600">
//                                 Palabras clave incluidas
//                               </span>
//                             </div>
//                           </div>
//                           <div className="flex items-center justify-between">
//                             <div className="flex items-center">
//                               <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
//                               <span className="text-sm text-gray-600">
//                                 Longitud óptima de descripción
//                               </span>
//                             </div>
//                           </div>
//                           <div className="flex items-center justify-between">
//                             <div className="flex items-center">
//                               <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
//                               <span className="text-sm text-gray-600">
//                                 Tono atractivo para clientes
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex-shrink-0 px-4 py-4 border-t border-gray-200 sm:px-6">
//                     <div className="flex justify-between space-x-3">
//                       <button
//                         type="button"
//                         className="inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//                         onClick={() => setShowSidebar(false)}
//                       >
//                         Cancelar
//                       </button>
//                       <div className="flex space-x-3">
//                         <button
//                           type="button"
//                           className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//                           onClick={() =>
//                             regenerateSuggestion(selectedProduct.id)
//                           }
//                         >
//                           <Wand2 className="mr-1 h-4 w-4" />
//                           Regenerar con IA
//                         </button>
//                         <button
//                           type="button"
//                           className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
//                           onClick={() => applySuggestion(selectedProduct.id)}
//                         >
//                           <Check className="mr-1 h-4 w-4" />
//                           Aplicar metadatos
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
