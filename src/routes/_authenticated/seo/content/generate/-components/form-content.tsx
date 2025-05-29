// import { FormGenerateBlogProps } from "./form-generate";
// import { useState, useRef, useEffect, useCallback } from "react";
// import {
//   Bold,
//   Italic,
//   ChevronRight,
//   Check,
//   AlertTriangle,
//   TableOfContents,
// } from "lucide-react";
// import { useBlogGenerador } from "../-hooks/use-blog-generator";
// import { Button } from "../../../../../../components/ui/button";
// import { IaButton } from "../../../../../../components/ia-button";

// interface SectionContentState {
//   id: number;
//   title: string;
//   content: string;
//   stats: {
//     wordCount: number;
//     readability: number;
//     keywordCount: number;
//   };
// }

// export function FormContentBlog({
//   blog,
//   handleOnChangeBlog,
//   step,
//   setStep,
// }: FormGenerateBlogProps) {
//   const { contentGenerator } = useBlogGenerador();

//   console.log(blog);

//   const [activeSection, setActiveSection] = useState(0);
//   const editorRef = useRef<HTMLDivElement>(null);
//   const [sectionContents, setSectionContents] = useState<SectionContentState[]>(
//     []
//   );
//   const [isBoldActive, setIsBoldActive] = useState(false);
//   const [isItalicActive, setIsItalicActive] = useState(false);

//   const isUpdatingFromBlogRef = useRef(false);

//   const extractTextFromHTML = useCallback((html: string) => {
//     const tempDiv = document.createElement("div");
//     tempDiv.innerHTML = html;
//     return tempDiv.textContent || tempDiv.innerText || "";
//   }, []);

//   const calculateReadability = useCallback((text: string) => {
//     const words = text.split(/\s+/).filter(Boolean).length;
//     const sentences = text.split(/[.!?]+/).filter(Boolean).length;
//     if (words === 0 || sentences === 0) return 0;
//     const avgWordsPerSentence = words / sentences;
//     return Math.max(0, Math.min(100, 100 - (avgWordsPerSentence - 15) * 5));
//   }, []);

//   const countKeywords = useCallback((text: string, concept: string) => {
//     if (!concept) return 0;

//     const keywords = concept
//       .toLowerCase()
//       .split(/\s+/)
//       .filter((word) => word.length >= 4);

//     if (keywords.length === 0) return 0;

//     const textLower = text.toLowerCase();
//     let count = 0;

//     keywords.forEach((keyword) => {
//       const regex = new RegExp(`\\b${keyword}\\b`, "g");
//       const matches = textLower.match(regex);
//       if (matches) {
//         count += matches.length;
//       }
//     });

//     return count;
//   }, []);

//   const isRequestingRef = useRef(false);
//   const currentRequestSignatureRef = useRef<string | null>(null);

//   // Efecto para generar contenido automáticamente cuando se cargan las secciones
//   useEffect(() => {
//     // Verificamos que tengamos todos los datos necesarios
//     if (
//       !blog.concept ||
//       !blog.title ||
//       !blog.sections ||
//       blog.sections.length === 0
//     )
//       return;

//     // Generamos una firma para esta petición específica
//     const requestSignature = `${blog.concept.substring(
//       0,
//       100
//     )}_${blog.title.substring(0, 50)}_${JSON.stringify(
//       blog.sections.map((s) => s.id)
//     )}`;

//     // Si ya hay una petición en curso, no iniciamos otra
//     if (isRequestingRef.current) return;

//     // Si ya hicimos esta petición exacta, no repetimos
//     if (requestSignature === currentRequestSignatureRef.current) return;

//     // Si ya tenemos contenido generado, no hacemos la petición
//     if (
//       blog.contents &&
//       blog.contents.length > 0 &&
//       blog.contents.some((c) => c.title && c.title.length > 10)
//     ) {
//       currentRequestSignatureRef.current = requestSignature;
//       return;
//     }

//     isRequestingRef.current = true;
//     console.log("Realizando petición para generar contenido...");

//     const fetchContent = async () => {
//       try {
//         const response = await contentGenerator.mutateAsync({
//           concept: blog.concept,
//           title: blog.title,
//           description: blog.description || "",
//           sections: blog.sections,
//         });

//         // Procesamos la respuesta si la recibimos correctamente
//         if (response?.contents && response.contents.length > 0) {
//           // Actualizamos el estado de sectionContents con el contenido generado
//           const updatedContents = response.contents.map((item) => {
//             const plainText = extractTextFromHTML(item.content);

//             return {
//               id: item.sectionId,
//               title:
//                 blog.sections?.find((s) => s.id === item.sectionId)?.title ||
//                 "",
//               content: item.content,
//               stats: {
//                 wordCount: plainText.split(/\s+/).filter(Boolean).length,
//                 readability: calculateReadability(plainText),
//                 keywordCount: countKeywords(plainText, blog.concept),
//               },
//             };
//           });

//           setSectionContents(updatedContents);

//           // Actualizamos también el estado global del blog
//           const contentsForBlog = updatedContents.map((section) => ({
//             sectionId: section.id,
//             title: section.content,
//           }));

//           isUpdatingFromBlogRef.current = true;
//           handleOnChangeBlog({
//             name: "contents",
//             value: contentsForBlog,
//           });

//           setTimeout(() => {
//             isUpdatingFromBlogRef.current = false;
//           }, 0);

//           // Guardamos la referencia de la petición actual
//           currentRequestSignatureRef.current = requestSignature;
//         }
//       } catch (error) {
//         console.error("Error al generar contenido:", error);
//       } finally {
//         isRequestingRef.current = false;
//       }
//     };

//     fetchContent();
//   }, [
//     blog.concept,
//     blog.title,
//     blog.sections,
//     blog.contents,
//     blog.description,
//     contentGenerator,
//     extractTextFromHTML,
//     calculateReadability,
//     countKeywords,
//     handleOnChangeBlog,
//   ]);

//   // No necesitamos este efecto ya que ahora procesamos la respuesta directamente en fetchContent

//   // Efecto para actualizar sectionContents cuando cambian las secciones del blog
//   useEffect(() => {
//     if (isUpdatingFromBlogRef.current) return;

//     if (blog.sections && blog.sections.length > 0) {
//       const needsUpdate =
//         sectionContents.length === 0 ||
//         sectionContents.length !== blog.sections.length ||
//         !sectionContents.every(
//           (content, index) =>
//             index < blog.sections.length &&
//             content.id === blog.sections[index].id &&
//             content.title === blog.sections[index].title
//         );

//       if (needsUpdate) {
//         const initialContents = blog.sections.map((section) => {
//           const existingContent = blog.contents?.find(
//             (content) => content.sectionId === section.id
//           );

//           const existingSectionContent = sectionContents.find(
//             (content) => content.id === section.id
//           );

//           const contentToUse =
//             existingContent?.title || existingSectionContent?.content || "";

//           let stats = existingSectionContent?.stats || {
//             wordCount: 0,
//             readability: 0,
//             keywordCount: 0,
//           };

//           if (contentToUse && !existingSectionContent) {
//             const plainText = extractTextFromHTML(contentToUse);
//             stats = {
//               wordCount: plainText.split(/\s+/).filter(Boolean).length,
//               readability: calculateReadability(plainText),
//               keywordCount: countKeywords(plainText, blog.concept),
//             };
//           }

//           return {
//             id: section.id,
//             title: section.title,
//             content: contentToUse,
//             stats,
//           };
//         });

//         setSectionContents(initialContents);
//       }
//     }
//   }, [
//     blog.sections,
//     blog.contents,
//     blog.concept,
//     sectionContents,
//     extractTextFromHTML,
//     calculateReadability,
//     countKeywords,
//   ]);

//   useEffect(() => {
//     if (sectionContents.length > 0 && activeSection >= sectionContents.length) {
//       setActiveSection(0);
//     }
//   }, [sectionContents, activeSection]);

//   useEffect(() => {
//     if (
//       editorRef.current &&
//       sectionContents.length > 0 &&
//       activeSection < sectionContents.length
//     ) {
//       editorRef.current.innerHTML = sectionContents[activeSection].content;
//     }
//   }, [activeSection, sectionContents]);

//   useEffect(() => {
//     if (isUpdatingFromBlogRef.current || sectionContents.length === 0) return;

//     const contents = sectionContents.map((section) => ({
//       sectionId: section.id,
//       title: section.content,
//     }));

//     const currentContents = blog.contents || [];

//     const contentsChanged =
//       contents.length !== currentContents.length ||
//       contents.some((content, index) => {
//         if (index >= currentContents.length) return true;
//         const currentContent = currentContents[index];
//         return (
//           !currentContent ||
//           content.sectionId !== currentContent.sectionId ||
//           content.title !== currentContent.title
//         );
//       });

//     if (contentsChanged) {
//       isUpdatingFromBlogRef.current = true;
//       handleOnChangeBlog({
//         name: "contents",
//         value: contents,
//       });

//       setTimeout(() => {
//         isUpdatingFromBlogRef.current = false;
//       }, 0);
//     }
//   }, [sectionContents, blog.contents, handleOnChangeBlog]);

//   useEffect(() => {
//     const handleSelectionChange = () => {
//       setIsBoldActive(document.queryCommandState("bold"));
//       setIsItalicActive(document.queryCommandState("italic"));
//     };

//     document.addEventListener("selectionchange", handleSelectionChange);
//     return () => {
//       document.removeEventListener("selectionchange", handleSelectionChange);
//     };
//   }, []);

//   const updateSectionContent = useCallback(() => {
//     if (!editorRef.current || sectionContents.length === 0) return;

//     const content = editorRef.current.innerHTML;
//     const plainText = editorRef.current.textContent || "";

//     const updatedSections = [...sectionContents];
//     updatedSections[activeSection] = {
//       ...updatedSections[activeSection],
//       content,
//       stats: {
//         wordCount: plainText.split(/\s+/).filter(Boolean).length,
//         readability: calculateReadability(plainText),
//         keywordCount: countKeywords(plainText, blog.concept),
//       },
//     };

//     setSectionContents(updatedSections);
//   }, [
//     activeSection,
//     sectionContents,
//     calculateReadability,
//     countKeywords,
//     blog.concept,
//   ]);

//   const execCommand = useCallback(
//     (command: string, value: string = "") => {
//       document.execCommand(command, false, value);
//       editorRef.current?.focus();
//       updateSectionContent();
//     },
//     [updateSectionContent]
//   );

//   const applyBold = useCallback(() => execCommand("bold"), [execCommand]);
//   const applyItalic = useCallback(() => execCommand("italic"), [execCommand]);

//   const generateContent = useCallback(() => {
//     if (
//       !blog.concept ||
//       !blog.title ||
//       !blog.sections ||
//       blog.sections.length === 0
//     ) {
//       return;
//     }

//     if (isRequestingRef.current) return;

//     isRequestingRef.current = true;

//     const regenerateContent = async () => {
//       try {
//         const response = await contentGenerator.mutateAsync({
//           concept: blog.concept,
//           title: blog.title,
//           description: blog.description || "",
//           sections: blog.sections,
//         });

//         if (response?.contents && response.contents.length > 0) {
//           const updatedContents = response.contents.map((item) => {
//             const plainText = extractTextFromHTML(item.content);

//             return {
//               id: item.sectionId,
//               title:
//                 blog.sections?.find((s) => s.id === item.sectionId)?.title ||
//                 "",
//               content: item.content,
//               stats: {
//                 wordCount: plainText.split(/\s+/).filter(Boolean).length,
//                 readability: calculateReadability(plainText),
//                 keywordCount: countKeywords(plainText, blog.concept),
//               },
//             };
//           });

//           setSectionContents(updatedContents);

//           const contentsForBlog = updatedContents.map((section) => ({
//             sectionId: section.id,
//             title: section.content,
//           }));

//           isUpdatingFromBlogRef.current = true;
//           handleOnChangeBlog({
//             name: "contents",
//             value: contentsForBlog,
//           });

//           setTimeout(() => {
//             isUpdatingFromBlogRef.current = false;
//           }, 0);

//           const requestSignature = `${blog.concept.substring(
//             0,
//             100
//           )}_${blog.title.substring(0, 50)}_${JSON.stringify(
//             blog.sections.map((s) => s.id)
//           )}`;
//           currentRequestSignatureRef.current = requestSignature;
//         }
//       } catch (error) {
//         console.error("Error al regenerar contenido:", error);
//       } finally {
//         isRequestingRef.current = false;
//       }
//     };

//     regenerateContent();
//   }, [
//     blog.concept,
//     blog.title,
//     blog.description,
//     blog.sections,
//     contentGenerator,
//     extractTextFromHTML,
//     calculateReadability,
//     countKeywords,
//     handleOnChangeBlog,
//   ]);

//   if (
//     !blog.sections ||
//     blog.sections.length === 0 ||
//     sectionContents.length === 0
//   ) {
//     return (
//       <div className="flex flex-col w-full h-full px-8 py-4 gap-8">
//         <div className="flex items-center justify-between pb-5 border-b border-gray-100">
//           <div className="flex items-center justify-start gap-6">
//             <div className="w-1 h-12 bg-cyan-200 rounded" />
//             <div className="flex flex-col gap-1">
//               <h2 className="font-semibold text-gray-600 text-md">
//                 Editor de Contenido
//               </h2>
//               <span className="text-xs text-gray-500 leading-relaxed">
//                 Desarrolla el contenido para cada sección de tu blog.
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="flex flex-col items-center justify-center h-[25rem] w-full">
//           <div className="flex items-center justify-center mb-4 bg-cyan-50 p-2 rounded-xl">
//             <TableOfContents size={25} className="text-cyan-500" />
//           </div>
//           <p className="text-sm font-medium text-gray-500 text-center text-balance">
//             Primero debes definir la estructura <br /> del blog con secciones en
//             el paso anterior.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col w-full h-full px-8 py-4 gap-8">
//       <div className="flex items-center justify-between pb-5 border-b border-gray-100">
//         <div className="flex items-center justify-start gap-6">
//           <div className="w-1 h-12 bg-cyan-200 rounded" />
//           <div className="flex flex-col gap-1">
//             <h2 className="font-semibold text-gray-600 text-md">
//               Editor de Contenido
//             </h2>
//             <span className="text-xs text-gray-500 leading-relaxed">
//               Desarrolla el contenido para cada sección de tu blog.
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

//       <div className="flex gap-6 h-[calc(100vh-200px)]">
//         <div className="w-56 flex-shrink-0">
//           <h3 className="text-xs font-semibold text-gray-700 mb-4">
//             Secciones
//           </h3>
//           <div className="flex flex-col gap-3">
//             {sectionContents.map((section, index) => (
//               <div
//                 key={section.id}
//                 className={`flex items-center gap-2 p-3 rounded-md cursor-pointer transition-colors ${
//                   activeSection === index ? "bg-indigo-50" : "hover:bg-gray-50"
//                 }`}
//                 onClick={() => setActiveSection(index)}
//               >
//                 <span
//                   className={`text-xs ${
//                     activeSection === index
//                       ? "text-indigo-600 font-medium"
//                       : "text-gray-600"
//                   }`}
//                 >
//                   {section.title}
//                 </span>
//                 {section.stats.wordCount > 0 && (
//                   <span className="ml-auto text-[10px] text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full">
//                     <Check size={10} className="inline-block mr-0.5" />
//                     {section.stats.wordCount}
//                   </span>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="flex-1 flex flex-col">
//           <div className="flex items-center gap-1 mb-2 p-2 rounded-lg">
//             <Button
//               variant="secondary"
//               size="sm"
//               className={`p-2 h-8 w-8 ${
//                 isBoldActive
//                   ? "bg-indigo-50 text-indigo-600"
//                   : "hover:bg-gray-100 text-gray-500"
//               }`}
//               onClick={applyBold}
//               title="Negrita (Ctrl+B)"
//             >
//               <Bold size={14} />
//             </Button>

//             <Button
//               variant="secondary"
//               size="sm"
//               className={`p-2 h-8 w-8 ${
//                 isItalicActive
//                   ? "bg-indigo-50 text-indigo-600"
//                   : "hover:bg-gray-100 text-gray-500"
//               }`}
//               onClick={applyItalic}
//               title="Cursiva (Ctrl+I)"
//             >
//               <Italic size={14} />
//             </Button>

//             <div className="ml-auto">
//               <IaButton
//                 text={
//                   contentGenerator.isPending
//                     ? "Generando..."
//                     : "Generar Contenido"
//                 }
//                 onClick={generateContent}
//               />
//             </div>
//           </div>

//           {contentGenerator.isPending &&
//           sectionContents[activeSection]?.content === "" ? (
//             <div className="flex-1 border border-gray-200 rounded-lg p-4 overflow-y-auto relative bg-gray-50">
//               <div className="flex flex-col gap-4 py-2">
//                 <div className="flex items-center justify-center mb-2">
//                   <span className="text-xs font-medium text-indigo-600">
//                     Generando contenido optimizado
//                   </span>
//                   <div className="ml-2 flex space-x-1">
//                     <span className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"></span>
//                     <span
//                       className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"
//                       style={{ animationDelay: "300ms" }}
//                     ></span>
//                     <span
//                       className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"
//                       style={{ animationDelay: "600ms" }}
//                     ></span>
//                   </div>
//                 </div>
//                 {[1, 2, 3, 4, 5].map((_, index) => (
//                   <div
//                     key={index}
//                     className="bg-white rounded-lg p-4 shadow-sm"
//                     style={{
//                       opacity: 0,
//                       transform: "translateY(8px)",
//                       animation: `fadeIn 0.4s ease-out forwards ${
//                         index * 0.08
//                       }s`,
//                     }}
//                   >
//                     <div className="w-full h-4 mb-3 bg-gray-100 rounded-md overflow-hidden">
//                       <div
//                         className="h-full bg-indigo-100 rounded-2xl"
//                         style={{
//                           width: "30%",
//                           animation: `loadingBar 2s infinite ease-in-out ${
//                             index * 0.1
//                           }s`,
//                         }}
//                       ></div>
//                     </div>

//                     <div className="space-y-2">
//                       <div className="w-[85%] h-2 bg-gray-100 rounded-md"></div>
//                       <div className="w-[65%] h-2 bg-gray-100 rounded-md"></div>
//                     </div>
//                   </div>
//                 ))}

//                 <style>
//                   {`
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
//                   `}
//                 </style>
//               </div>
//             </div>
//           ) : (
//             <div className="flex-1 border border-gray-200 rounded-lg p-4 overflow-y-auto relative">
//               <div
//                 ref={editorRef}
//                 className="w-full h-full min-h-[200px] focus:outline-none text-xs text-gray-700 leading-relaxed"
//                 contentEditable
//                 onInput={updateSectionContent}
//                 onBlur={updateSectionContent}
//                 style={{ lineHeight: "1.6" }}
//               />
//             </div>
//           )}

//           <div className="flex items-center justify-between mt-2 px-2 py-3 bg-gray-50 rounded-lg text-xs">
//             <div className="flex items-center gap-6">
//               <div className="flex items-center gap-2">
//                 <span className="text-gray-600 font-medium">Palabras:</span>
//                 <span className="text-gray-700">
//                   {sectionContents[activeSection]?.stats.wordCount || 0}
//                 </span>
//               </div>
//               <div className="flex flex-col gap-1">
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-600 font-medium">
//                     Legibilidad:
//                   </span>
//                   <span className="text-gray-700">
//                     {sectionContents[activeSection]?.stats.readability || 0}%
//                   </span>
//                 </div>
//                 <div className="h-1.5 bg-gray-200 rounded-full w-36">
//                   <div
//                     className={`h-1.5 rounded-full ${
//                       (sectionContents[activeSection]?.stats.readability ||
//                         0) >= 70
//                         ? "bg-green-500"
//                         : (sectionContents[activeSection]?.stats.readability ||
//                             0) >= 50
//                         ? "bg-yellow-500"
//                         : "bg-orange-500"
//                     }`}
//                     style={{
//                       width: `${
//                         sectionContents[activeSection]?.stats.readability || 0
//                       }%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <span className="text-gray-600 font-medium">
//                   Palabras clave:
//                 </span>
//                 <span className="text-gray-700">
//                   {sectionContents[activeSection]?.stats.keywordCount || 0}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="w-72 flex-shrink-0 flex flex-col gap-4">
//           <h3 className="text-sm font-semibold text-gray-700">
//             Análisis y Sugerencias
//           </h3>
//           <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
//             <h4 className="text-blue-700 font-medium text-sm mb-3">
//               Consejos SEO:
//             </h4>
//             <ul className="space-y-2 text-xs text-blue-700">
//               <li>• Incluye la palabra clave principal al inicio</li>
//               <li>• Utiliza variaciones de palabras clave</li>
//               <li>• Mantén párrafos cortos (3-4 líneas)</li>
//               <li>• Añade enlaces internos y externos</li>
//               <li>• Incluye al menos una imagen relevante</li>
//             </ul>
//           </div>

//           <div className="bg-white border border-gray-200 rounded-lg p-4">
//             <h4 className="text-gray-700 font-medium text-sm mb-3">
//               Análisis de contenido:
//             </h4>
//             <ul className="space-y-2 text-xs text-gray-600">
//               <li className="flex items-start gap-2">
//                 {(sectionContents[activeSection]?.stats.wordCount || 0) >
//                 100 ? (
//                   <Check size={14} className="text-green-500 mt-0.5" />
//                 ) : (
//                   <AlertTriangle size={14} className="text-yellow-500 mt-0.5" />
//                 )}
//                 {(sectionContents[activeSection]?.stats.wordCount || 0) > 100
//                   ? "Longitud de contenido adecuada"
//                   : "Contenido demasiado corto"}
//               </li>
//               <li className="flex items-start gap-2">
//                 {(sectionContents[activeSection]?.stats.keywordCount || 0) >
//                 0 ? (
//                   <Check size={14} className="text-green-500 mt-0.5" />
//                 ) : (
//                   <AlertTriangle size={14} className="text-yellow-500 mt-0.5" />
//                 )}
//                 {(sectionContents[activeSection]?.stats.keywordCount || 0) > 0
//                   ? "Palabras clave presentes"
//                   : "No se encontraron palabras clave"}
//               </li>
//               <li className="flex items-start gap-2">
//                 {(sectionContents[activeSection]?.stats.readability || 0) >=
//                 70 ? (
//                   <Check size={14} className="text-green-500 mt-0.5" />
//                 ) : (
//                   <AlertTriangle size={14} className="text-yellow-500 mt-0.5" />
//                 )}
//                 {(sectionContents[activeSection]?.stats.readability || 0) >= 70
//                   ? "Buena legibilidad"
//                   : "Legibilidad mejorable"}
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
