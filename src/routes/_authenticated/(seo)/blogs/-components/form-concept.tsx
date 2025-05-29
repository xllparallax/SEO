// import { useEffect, useState } from "react";
// import { FormGenerateBlogProps } from "./form-generate";
// import {
//   X,
//   Check,
//   Target,
//   Popcorn,
//   FileText,
//   BookOpen,
//   Briefcase,
//   BadgeAlert,
//   PencilRuler,
//   ChevronRight,
//   MessageCircle,
// } from "lucide-react";
// import { Button } from "../../../../../components/ui/button";
// import { Label } from "../../../../../components/ui/label";
// import { Select } from "../../../../../components/ui/select";
// import { InfoTooltip } from "../../../../../components/ui/info-tooltip";
// import { IaButtonAbsolute } from "../../../../../components/ia-button";
// import { Textarea } from "../../../../../components/ui/text-area";
// import { KeywordInput } from "../../../../../components/ui/keyword-input";
// import { useBlogIdeaGenerator } from "../../../seo/content/generate/-hooks/use-idea-generator";

// interface OptionsProps {
//   id: string;
//   name: string;
//   icon: React.ReactNode;
//   color: string;
//   bgColor: string;
// }

// export function FormConceptBlog({
//   step,
//   setStep,
//   blog,
//   handleOnChangeBlog,
// }: FormGenerateBlogProps) {
//   const { generateConceptBlog } = useBlogIdeaGenerator();

//   const selectedStyle = blog.tone;

//   const [animating, setAnimating] = useState<boolean>(false);
//   const [showGeneratedText, setShowGeneratedText] = useState<boolean>(false);

//   useEffect(() => {
//     if (generateConceptBlog.isSuccess && generateConceptBlog.data?.blogIdea) {
//       setShowGeneratedText(true);
//     }
//   }, [generateConceptBlog.isSuccess, generateConceptBlog.data]);

//   const [hoveredStyle, setHoveredStyle] = useState<string | null>(null);

//   const options: OptionsProps[] = [
//     {
//       id: "professional",
//       name: "Profesional",
//       icon: <Briefcase size={15} className="text-blue-500" />,
//       color: "bg-blue-100",
//       bgColor: "bg-blue-500/5",
//     },
//     {
//       id: "conversational",
//       name: "Conversacional",
//       icon: <MessageCircle size={15} className="text-green-500" />,
//       color: "bg-green-100",
//       bgColor: "bg-green-500/5",
//     },
//     {
//       id: "instructive",
//       name: "Instructivo",
//       icon: <BookOpen size={15} className="text-yellow-500" />,
//       color: "bg-yellow-100",
//       bgColor: "bg-yellow-500/5",
//     },
//     {
//       id: "informative",
//       name: "Informativo",
//       icon: <FileText size={15} className="text-orange-500" />,
//       color: "bg-orange-100",
//       bgColor: "bg-orange-500/5",
//     },
//     {
//       id: "persuasive",
//       name: "Persuasivo",
//       icon: <Target size={15} className="text-red-500" />,
//       color: "bg-red-100",
//       bgColor: "bg-red-500/5",
//     },
//     {
//       id: "entertaining",
//       name: "Entretenido",
//       icon: <Popcorn size={15} className="text-purple-500" />,
//       color: "bg-purple-100",
//       bgColor: "bg-purple-500/5",
//     },
//     {
//       id: "creative",
//       name: "Creativo",
//       icon: <PencilRuler size={15} className="text-pink-500" />,
//       color: "bg-pink-100",
//       bgColor: "bg-pink-500/5",
//     },
//     {
//       id: "formal",
//       name: "Formal",
//       icon: <BadgeAlert size={15} className="text-gray-500" />,
//       color: "bg-gray-100",
//       bgColor: "bg-gray-500/5",
//     },
//   ];

//   const handleStyleSelect = (styleId: string) => {
//     setAnimating(true);

//     handleOnChangeBlog({ name: "tone", value: styleId });

//     setTimeout(() => {
//       setAnimating(false);
//     }, 600);
//   };

//   const getStyleButtonClass = (styleId: string) => {
//     if (selectedStyle === styleId) {
//       return "bg-indigo-50";
//     }
//     return "bg-white hover:bg-gray-50";
//   };

//   const handleChangeLanguage = (value: string) => {
//     handleOnChangeBlog({ name: "language", value });
//   };

//   const handleAddKeyword = (keyword: string) => {
//     if (!blog.keywords.includes(keyword)) {
//       handleOnChangeBlog({
//         name: "keywords",
//         value: [...blog.keywords, keyword],
//       });
//     }
//   };

//   const handleDeleteKeyword = (keyword: string) => {
//     const updatedKeywords = blog.keywords.filter((k: string) => k !== keyword);
//     handleOnChangeBlog({ name: "keywords", value: updatedKeywords });
//   };

//   return (
//     <div className="flex flex-col w-full h-full px-8 py-4 gap-10">
//       <div className="flex items-center justify-between pb-5 border-b border-gray-100">
//         <div className="flex items-center justify-start gap-6">
//           <div className="w-1 h-12 bg-yellow-200 rounded" />
//           <div className="flex flex-col gap-1">
//             <h2 className="font-semibold text-gray-600 text-md">
//               Concepto del Contenido
//             </h2>
//             <span className="text-xs text-gray-500 leading-relaxed">
//               Establece el núcleo conceptual de tu blog para crear contenido de
//               alto impacto que resuene con tu audiencia y mejore el
//               posicionamiento SEO.
//             </span>
//           </div>
//         </div>
//         <Button
//           disabled={
//             !blog.concept || blog.concept.length < 30 || blog.tone === ""
//           }
//           onClick={() => setStep(step + 1)}
//           className="flex items-center justify-center bg-transparent hover:bg-indigo-50"
//         >
//           <div className="flex items-center justify-center gap-2">
//             <span className="text-xs text-indigo-500">Siguiente</span>
//             <ChevronRight size={16} className="text-indigo-500" />
//           </div>
//         </Button>
//       </div>
//       <div className="flex gap-6 w-full h-full">
//         {/* LEFT SIDE */}
//         <div className="flex-3 flex flex-col h-full w-full gap-8">
//           <div className="w-full">
//             <div className="flex items-center gap-2">
//               <Label className="text-xs">Describe tu blog *</Label>
//               <InfoTooltip message="Un buen concepto explica claramente el propósito y enfoque del blog, ayudando a generar contenido más relevante." />
//             </div>
//             <div className="relative flex gap-2">
//               <div className="relative flex flex-col w-full items-end gap-2">
//                 {blog.concept.length >= 30 && blog.tone !== "" && (
//                   <IaButtonAbsolute
//                     onClick={() =>
//                       generateConceptBlog.mutate({
//                         prompt:
//                           "Crea una idea conceptual original para un blog que sea innovadora, provocadora y capaz de generar reflexión profunda, evitando lugares comunes y explorando perspectivas únicas.",
//                         content: blog?.concept,
//                         tone: blog?.tone,
//                         keywords: blog?.keywords,
//                         language: blog?.language,
//                       })
//                     }
//                     isLoading={generateConceptBlog.isPending}
//                     onSuccess={showGeneratedText}
//                     generatedText={generateConceptBlog.data?.blogIdea}
//                     onAccept={() =>
//                       handleOnChangeBlog({
//                         name: "concept",
//                         value: generateConceptBlog.data?.blogIdea || "",
//                       })
//                     }
//                     onClose={() => {
//                       setShowGeneratedText(false);
//                     }}
//                   />
//                 )}
//                 <Textarea
//                   value={blog.concept}
//                   name="concept"
//                   onChange={handleOnChangeBlog}
//                   className="border-none bg-gray-50 text-xs text-gray-700 h-60 resize-none"
//                   placeholder="Escribe tu concepto..."
//                   style={{ lineHeight: "1.6", scrollbarWidth: "none" }}
//                 />
//                 <span className="flex items-center gap-3 text-xs text-gray-500">
//                   {blog.concept.length >= 30 && blog.tone !== "" ? (
//                     <Check
//                       size={15}
//                       className="text-green-500 p-0.5 bg-green-100 rounded-full"
//                     />
//                   ) : (
//                     <X
//                       size={15}
//                       className="text-red-500 p-0.5 bg-red-100 rounded-full"
//                     />
//                   )}
//                   Se necesitan 30 palabras mínimas para la ayuda de IA y un tono
//                   seleccionado.
//                 </span>
//               </div>
//             </div>
//           </div>
//           <div className="w-full grid grid-cols-3 gap-10">
//             <KeywordInput
//               onAddKeyword={handleAddKeyword}
//               onRemoveKeyword={handleDeleteKeyword}
//               keywords={blog.keywords}
//               placeholder="Agregar keywords (opcional)..."
//               label="Keywords para Contenido"
//             />
//             <div className="flex flex-col">
//               <div className="flex items-center gap-2">
//                 <Label className="text-xs">Idioma</Label>
//                 <InfoTooltip message="El idioma principal del blog, ayudando a generar contenido más relevante." />
//               </div>
//               <Select
//                 value={blog.language}
//                 placeholder="Seleccionar un idioma"
//                 options={[
//                   { value: "es", label: "Español" },
//                   { value: "en", label: "Inglés" },
//                 ]}
//                 onChange={handleChangeLanguage}
//                 className="w-52 bg-gray-50 text-xs"
//               />
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="w-80 flex-shrink-0 flex flex-col gap-4">
//           <div className="flex flex-col gap-4 rounded-lg p-4 border border-gray-100">
//             <div className="flex items-center justify-start bg-white px-0 py-1 rounded-lg gap-4">
//               <p className="text-xs font-semibold text-gray-500">
//                 Tono y estilo
//               </p>
//             </div>
//             <div className="grid grid-cols-1 gap-3">
//               {options.map((option) => (
//                 <button
//                   key={option.id}
//                   onClick={() => handleStyleSelect(option.id)}
//                   onMouseEnter={() => setHoveredStyle(option.id)}
//                   onMouseLeave={() => setHoveredStyle(null)}
//                   className={`
//                     relative flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200
//                     ${getStyleButtonClass(option.id)}
//                     text-left cursor-pointer overflow-hidden
//                   `}
//                 >
//                   <div className="flex items-center justify-between w-full relative z-10">
//                     <div
//                       className={`
//                         flex items-center gap-3 transition-transform duration-300 ease-in-out
//                         ${
//                           hoveredStyle === option.id
//                             ? "transform translate-x-2"
//                             : ""
//                         }
//                       `}
//                     >
//                       <div
//                         className={`flex items-center justify-center p-1 rounded-lg ${option.color}`}
//                       >
//                         {option.icon}
//                       </div>
//                       <span
//                         className={`text-xs font-medium ${
//                           selectedStyle === option.id
//                             ? "text-indigo-600"
//                             : "text-gray-600"
//                         }`}
//                       >
//                         {option.name}
//                       </span>
//                     </div>
//                   </div>

//                   {selectedStyle === option.id && (
//                     <>
//                       <div
//                         className={`
//                           absolute inset-0 transition-all duration-500 ease-in-out
//                           ${
//                             animating
//                               ? "scale-105 opacity-0"
//                               : "scale-100 opacity-100"
//                           }
//                           ${option.bgColor}
//                         `}
//                       />
//                     </>
//                   )}
//                 </button>
//               ))}
//             </div>
//           </div>
//           {/* <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-lg overflow-hidden shadow-sm">
//             <div className="px-4 py-3 border-b border-blue-200 flex items-center gap-2 bg-white/60">
//               <Info className="text-indigo-500" size={16} />
//               <h3 className="text-sm font-medium text-indigo-700">
//                 Recomendaciones SEO para blogs exitosos
//               </h3>
//             </div>
//             <div className="p-4">
//               <ul className="space-y-3">
//                 <li className="flex items-start gap-2">
//                   <span className="flex-shrink-0 mt-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
//                     <span className="text-white text-[10px]">1</span>
//                   </span>
//                   <span className="text-indigo-800 text-xs">
//                     <span className="font-medium">
//                       Incluye palabras clave relevantes
//                     </span>{" "}
//                     en el título, subtítulos y primeros párrafos (↑45%
//                     visibilidad en buscadores)
//                   </span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="flex-shrink-0 mt-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
//                     <span className="text-white text-[10px]">2</span>
//                   </span>
//                   <span className="text-indigo-800 text-xs">
//                     <span className="font-medium">
//                       Estructura el contenido con H2 y H3
//                     </span>{" "}
//                     para mejorar la jerarquía y facilitar la lectura (↑38%
//                     tiempo de permanencia)
//                   </span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="flex-shrink-0 mt-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
//                     <span className="text-white text-[10px]">3</span>
//                   </span>
//                   <span className="text-indigo-800 text-xs">
//                     <span className="font-medium">
//                       Utiliza formatos variados:
//                     </span>{" "}
//                     listas, imágenes, gráficos y bloques de citas para aumentar
//                     el engagement (↑62% CTR)
//                   </span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="flex-shrink-0 mt-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
//                     <span className="text-white text-[10px]">4</span>
//                   </span>
//                   <span className="text-indigo-800 text-xs">
//                     <span className="font-medium">
//                       Crea títulos en formato pregunta
//                     </span>{" "}
//                     o que solucionen problemas específicos (↑27% tasa de clics)
//                   </span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="flex-shrink-0 mt-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
//                     <span className="text-white text-[10px]">5</span>
//                   </span>
//                   <span className="text-indigo-800 text-xs">
//                     <span className="font-medium">
//                       Desarrolla contenido extenso y valioso
//                     </span>{" "}
//                     - los artículos de +1,500 palabras obtienen 2.5× más tráfico
//                     y enlaces
//                   </span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="flex-shrink-0 mt-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
//                     <span className="text-white text-[10px]">6</span>
//                   </span>
//                   <span className="text-indigo-800 text-xs">
//                     <span className="font-medium">
//                       Optimiza la experiencia móvil
//                     </span>{" "}
//                     - más del 60% de las búsquedas se realizan desde
//                     dispositivos móviles
//                   </span>
//                 </li>
//                 <li className="flex items-start gap-2">
//                   <span className="flex-shrink-0 mt-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
//                     <span className="text-white text-[10px]">7</span>
//                   </span>
//                   <span className="text-indigo-800 text-xs">
//                     <span className="font-medium">
//                       Incluye enlaces internos y externos
//                     </span>{" "}
//                     de calidad para aumentar la autoridad y mejorar el SEO
//                     on-page
//                   </span>
//                 </li>
//               </ul>
//             </div>
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// }
