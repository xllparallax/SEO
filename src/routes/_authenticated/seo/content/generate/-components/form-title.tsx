// import { Pencil, ChevronRight } from "lucide-react";
// import { FormGenerateBlogProps } from "./form-generate";
// import { useEffect, useRef, useState } from "react";
// import { useBlogGenerador } from "../-hooks/use-blog-generator";
// import { Button } from "../../../../../../components/ui/button";
// import { Textarea } from "../../../../../../components/ui/text-area";
// import { IaButton2 } from "../../../../../../components/ia-button";

// export function FormTitleBlog({
//   blog,
//   handleOnChangeBlog,
//   step,
//   setStep,
// }: FormGenerateBlogProps) {
//   const { titleGenerator } = useBlogGenerador();
//   const [generatedTitles, setGeneratedTitles] = useState<
//     Array<{
//       id: number;
//       title: string;
//       description: string;
//     }>
//   >([]);

//   const [isEditing, setIsEditing] = useState(false);

//   const isRequestingRef = useRef(false);
//   const currentConceptRef = useRef<string | null>(null);

//   useEffect(() => {
//     if (!blog.concept) return;

//     if (isRequestingRef.current) return;

//     if (blog.concept === currentConceptRef.current) return;

//     isRequestingRef.current = true;

//     const fetchTitles = async () => {
//       try {
//         const response = await titleGenerator.mutateAsync({
//           concept: blog.concept,
//         });

//         if (response?.titlesData?.titles?.length > 0) {
//           setGeneratedTitles(response.titlesData.titles);

//           if (!blog.title || currentConceptRef.current !== blog.concept) {
//             handleOnChangeBlog({
//               name: "title",
//               value: response.titlesData.titles[0].title as string,
//             });
//           }

//           currentConceptRef.current = blog.concept;
//         }
//       } catch (error) {
//         console.error("Error al generar títulos:", error);
//       } finally {
//         isRequestingRef.current = false;
//       }
//     };

//     fetchTitles();
//   }, [blog.concept, blog.title, handleOnChangeBlog, titleGenerator]);

//   const handleSelectTitle = (selectedTitle: string) => {
//     handleOnChangeBlog({
//       name: "title",
//       value: selectedTitle,
//     });
//   };

//   return (
//     <div className="flex flex-col w-full h-full px-8 py-4 gap-8">
//       {/* El resto del código se mantiene igual */}
//       <div className="flex items-center justify-between pb-5 border-b border-gray-100">
//         <div className="flex items-center justify-start gap-6">
//           <div className="w-1 h-12 bg-indigo-200 rounded" />
//           <div className="flex flex-col gap-1">
//             <h2 className="font-semibold text-gray-600 text-md">
//               Título del Blog
//             </h2>
//             <span className="text-xs text-gray-500 leading-relaxed">
//               Crea un título impactante que capture la atención de tu audiencia
//               y mejore el posicionamiento en buscadores.
//             </span>
//           </div>
//         </div>
//         <div className="flex items-center gap-3">
//           <Button
//             onClick={() => setStep(step + 1)}
//             className="flex items-center justify-center bg-transparent hover:bg-indigo-50"
//           >
//             <div className="flex items-center justify-center gap-2">
//               <span className="text-xs text-indigo-500">Siguiente</span>
//               <ChevronRight size={16} className="text-indigo-500" />
//             </div>
//           </Button>
//         </div>
//       </div>

//       <div className="flex gap-8 w-full">
//         <div className="flex-1 flex flex-col gap-6">
//           <div className="flex flex-col gap-4">
//             <div className="flex items-center justify-between">
//               <h3 className="text-xs font-medium text-gray-500">
//                 Título Seleccionado
//               </h3>
//               <Button
//                 variant="outline"
//                 icon={<Pencil size={14} />}
//                 className="flex items-center text-xs justify-center gap-1 text-indigo-600 border px-3 py-1.5"
//                 onClick={() => setIsEditing(!isEditing)}
//               >
//                 Editar
//               </Button>
//             </div>

//             {isEditing ? (
//               <div className="relative w-full">
//                 <Textarea
//                   value={blog.title}
//                   onChange={(e) => {
//                     handleOnChangeBlog({
//                       name: "title",
//                       value: e.target.value,
//                     });
//                   }}
//                   className="border-none bg-gray-50 text-xs text-gray-600 h-24 resize-none"
//                 />
//               </div>
//             ) : (
//               <div className="space-y-5 bg-gray-50 p-4 rounded-lg">
//                 <h3 className="text-xs font-medium text-gray-600">
//                   {blog.title}
//                 </h3>
//                 <div className="mt-2 flex items-center gap-2.5">
//                   <div className="relative w-8 h-8">
//                     <svg className="w-8 h-8" viewBox="0 0 36 36">
//                       <path
//                         className="stroke-current text-gray-100"
//                         fill="none"
//                         strokeWidth="2.5"
//                         d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//                       />
//                       <path
//                         className={`stroke-current ${
//                           blog.title?.length < 30
//                             ? "text-red-400"
//                             : blog.title?.length <= 60
//                             ? "text-green-400"
//                             : "text-amber-400"
//                         }`}
//                         fill="none"
//                         strokeWidth="2.5"
//                         strokeDasharray={`${Math.min(
//                           ((blog.title?.length || 0) * 100) / 60,
//                           100
//                         )}, 100`}
//                         d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//                         strokeLinecap="round"
//                         style={{ transition: "stroke-dasharray 0.3s ease" }}
//                       />
//                       <text
//                         x="18"
//                         y="20.5"
//                         className="fill-current text-[10px] text-gray-700 font-medium"
//                         textAnchor="middle"
//                       >
//                         {blog.title?.length || 0}
//                       </text>
//                     </svg>
//                   </div>

//                   <div className="flex items-center">
//                     <span className="text-[10px] text-gray-500">/60</span>
//                     <span
//                       className={`ml-2 text-xs font-medium ${
//                         blog.title?.length < 30
//                           ? "text-red-500"
//                           : blog.title?.length <= 60
//                           ? "text-green-500"
//                           : "text-amber-500"
//                       }`}
//                     >
//                       {blog.title?.length === 0
//                         ? "Sin título"
//                         : blog.title?.length < 30
//                         ? "Corto"
//                         : blog.title?.length <= 60
//                         ? "Ideal"
//                         : "Largo"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//           <div className="flex flex-col gap-3">
//             <div className="flex items-center justify-between">
//               <span className="text-xs font-medium text-gray-500">
//                 Títulos generados en base al concepto del blog
//               </span>
//               <div className="flex items-center gap-2">
//                 <IaButton2 />
//               </div>
//             </div>

//             <div className="flex flex-col gap-3">
//               {titleGenerator.isPending && generatedTitles.length === 0 ? (
//                 <div className="flex flex-col gap-4 py-2">
//                   <div className="flex items-center justify-center mb-2">
//                     <span className="text-xs font-medium text-indigo-600">
//                       Generando títulos optimizados
//                     </span>
//                     <div className="ml-2 flex space-x-1">
//                       <span className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"></span>
//                       <span
//                         className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"
//                         style={{ animationDelay: "300ms" }}
//                       ></span>
//                       <span
//                         className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"
//                         style={{ animationDelay: "600ms" }}
//                       ></span>
//                     </div>
//                   </div>

//                   {[1, 2, 3, 4, 5].map((_, index) => (
//                     <div
//                       key={index}
//                       className="bg-white rounded-lg p-4 shadow-sm"
//                       style={{
//                         opacity: 0,
//                         transform: "translateY(8px)",
//                         animation: `fadeIn 0.4s ease-out forwards ${
//                           index * 0.08
//                         }s`,
//                       }}
//                     >
//                       <div className="w-full h-4 mb-3 bg-gray-50 rounded-md overflow-hidden">
//                         <div
//                           className="h-full bg-indigo-100 rounded-2xl"
//                           style={{
//                             width: "30%",
//                             animation: `loadingBar 2s infinite ease-in-out ${
//                               index * 0.1
//                             }s`,
//                           }}
//                         ></div>
//                       </div>

//                       <div className="space-y-2">
//                         <div className="w-[85%] h-2 bg-gray-50 rounded-md"></div>
//                         <div className="w-[65%] h-2 bg-gray-50 rounded-md"></div>
//                       </div>
//                     </div>
//                   ))}

//                   <style>{`
//                     @keyframes fadeIn {
//                       to {
//                         opacity: 1;
//                         transform: translateY(0);
//                       }
//                     }

//                     @keyframes loadingBar {
//                       0% {
//                         width: 0%;
//                         opacity: 0.5;
//                       }
//                       50% {
//                         width: 50%;
//                         opacity: 0.8;
//                       }
//                       100% {
//                         width: 100%;
//                         opacity: 0.5;
//                       }
//                     }
//                   `}</style>
//                 </div>
//               ) : generatedTitles.length > 0 ? (
//                 generatedTitles.map((genTitle, index) => (
//                   <div
//                     key={index}
//                     className="relative p-0.5 bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 rounded-lg cursor-pointer transition-all duration-300 overflow-hidden"
//                     onClick={() => handleSelectTitle(genTitle.title)}
//                   >
//                     <div className="space-y-1.5 bg-white p-3 rounded-lg w-full h-full">
//                       <h3 className="text-sm text-gray-700">
//                         {genTitle.title}
//                       </h3>
//                       <p className="text-xs text-gray-500 mt-1">
//                         {genTitle.description}
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="text-center py-6">
//                   <p className="text-sm text-gray-500">
//                     {titleGenerator.isError
//                       ? "Error al generar títulos. Intenta de nuevo."
//                       : "No hay títulos generados aún."}
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="flex flex-col gap-3">
//             <span className="text-xs font-medium text-gray-500">
//               Vista Previa en Resultados de Búsqueda
//             </span>

//             <div className="border border-gray-100 rounded-lg p-4">
//               <h3 className="text-base text-blue-600 font-medium mb-1">
//                 {blog.title}
//               </h3>
//               <div className="text-xs text-green-700 mb-1">
//                 www.tusitio.com › blog ›{" "}
//                 {blog.title?.toLowerCase().replace(/ /g, "-").substring(0, 30)}
//                 ...
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="w-80 flex-shrink-0">
//           <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
//             <h4 className="text-blue-700 font-medium text-sm mb-3">
//               Consejos para un título efectivo:
//             </h4>
//             <ul className="space-y-2.5">
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Incluye números específicos para generar más clics (ej: "5
//                   técnicas", "30 días")
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Utiliza palabras clave al inicio para mejor SEO
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Mantén una longitud de 50-60 caracteres para visualización en
//                   Google
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Genera curiosidad o indica claramente el beneficio para el
//                   lector
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Usa términos como "Cómo", "Guía", "Estrategias" para mostrar
//                   valor práctico
//                 </span>
//               </li>
//             </ul>
//           </div>

//           <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mt-4">
//             <h4 className="text-blue-700 font-medium text-sm mb-3">
//               Ejemplos de títulos con buen rendimiento:
//             </h4>
//             <ul className="space-y-2.5">
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   "10 Estrategias de SEO que Nadie te ha Contado"
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   "Cómo Aumenté mi Tráfico Web un 200% en 60 Días"
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   "La Guía Definitiva para Dominar [Tema] en 2025"
//                 </span>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
