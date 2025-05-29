// import { useState, useEffect, useRef } from "react";
// import { FormGenerateBlogProps } from "./form-generate";
// import {
//   useSensor,
//   useSensors,
//   DndContext,
//   DragEndEvent,
//   closestCenter,
//   PointerSensor,
//   KeyboardSensor,
// } from "@dnd-kit/core";
// import {
//   arrayMove,
//   useSortable,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";
// import { Plus, Edit, Trash, GripVertical, ChevronRight } from "lucide-react";
// import { InputText } from "../../../../../components/ui/input-text";
// import { Button } from "../../../../../components/ui/button";
// import { IaButton, IaButton2 } from "../../../../../components/ia-button";
// import { Skeleton } from "../../../../../components/ui/skeleton";
// import { useBlogGenerador } from "../../../seo/content/generate/-hooks/use-blog-generator";

// interface Section {
//   id: number;
//   title: string;
// }

// interface SectionItemProps {
//   id: string;
//   section: Section;
//   editingSectionId: number | null;
//   editingTitle: string;
//   setEditingTitle: (title: string) => void;
//   startEditing: (section: Section) => void;
//   saveEdit: () => void;
//   deleteSection: (id: number) => void;
// }

// const SectionItem = ({
//   id,
//   section,
//   editingSectionId,
//   editingTitle,
//   setEditingTitle,
//   startEditing,
//   saveEdit,
//   deleteSection,
// }: SectionItemProps) => {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//     isDragging,
//   } = useSortable({ id });

//   const style = {
//     transform: transform
//       ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
//       : undefined,
//     transition,
//     zIndex: isDragging ? 1 : 0,
//     opacity: isDragging ? 0.8 : 1,
//   };

//   return (
//     <div
//       ref={setNodeRef}
//       style={style}
//       className={`group flex items-center gap-3 p-3 bg-white border ${
//         isDragging ? "border-purple-300 shadow-md" : "border-gray-200"
//       } rounded-md hover:border-purple-200 transition-colors`}
//     >
//       <div
//         {...attributes}
//         {...listeners}
//         className="cursor-grab active:cursor-grabbing"
//       >
//         <GripVertical size={16} className="text-gray-400" />
//       </div>
//       <div className="flex-1">
//         {editingSectionId === section.id ? (
//           <div className="flex gap-2">
//             <InputText
//               type="text"
//               value={editingTitle}
//               onChange={(e) => setEditingTitle(e.target.value)}
//               className="flex-1 text-xs border-none bg-gray-50 rounded-md p-1.5"
//               autoFocus
//             />
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={saveEdit}
//               className="text-xs py-1 px-2"
//             >
//               Guardar
//             </Button>
//           </div>
//         ) : (
//           <div className="flex items-center gap-2">
//             <span className="inline-block px-2 py-1 text-xs font-medium text-purple-600 bg-purple-50 rounded-md">
//               H2
//             </span>
//             <span className="text-sm text-gray-700">{section.title}</span>
//           </div>
//         )}
//       </div>
//       {editingSectionId !== section.id && (
//         <div className="flex gap-2">
//           <Button
//             variant="secondary"
//             size="sm"
//             onClick={() => startEditing(section)}
//             className="opacity-0 group-hover:opacity-100 transition-opacity"
//           >
//             <Edit size={14} className="text-gray-500 hover:text-indigo-500" />
//           </Button>
//           <Button
//             variant="secondary"
//             size="sm"
//             onClick={() => deleteSection(section.id)}
//             className="opacity-0 group-hover:opacity-100 transition-opacity"
//           >
//             <Trash size={14} className="text-gray-500 hover:text-red-500" />
//           </Button>
//         </div>
//       )}
//     </div>
//   );
// };

// export function FormSchemaBlog({
//   blog,
//   handleOnChangeBlog,
//   step,
//   setStep,
// }: FormGenerateBlogProps) {
//   const { schemaGenerator } = useBlogGenerador();
//   const [newSectionTitle, setNewSectionTitle] = useState("");
//   const [editingSectionId, setEditingSectionId] = useState<number | null>(null);
//   const [editingTitle, setEditingTitle] = useState("");

//   const [sectionRecommendations, setSectionRecommendations] = useState<
//     Section[]
//   >([]);

//   const isRequestingRef = useRef(false);
//   const currentRequestSignatureRef = useRef<string | null>(null);

//   useEffect(() => {
//     if (!blog.sections) {
//       handleOnChangeBlog({
//         name: "sections",
//         value: [],
//       });
//     }
//   }, [blog, handleOnChangeBlog]);

//   useEffect(() => {
//     if (!blog.concept || !blog.title) return;

//     const requestSignature = `${blog.concept.substring(
//       0,
//       100
//     )}_${blog.title.substring(0, 50)}`;

//     if (isRequestingRef.current) return;

//     if (requestSignature === currentRequestSignatureRef.current) return;

//     isRequestingRef.current = true;

//     const fetchSchema = async () => {
//       try {
//         console.log("Realizando petición para generar estructura...");

//         const response = await schemaGenerator.mutateAsync({
//           concept: blog.concept,
//           title: blog.title,
//           description: blog.description || "",
//         });

//         if (response?.sectionsData) {
//           // Guardar las recomendaciones
//           if (
//             response.sectionsData.recommendations &&
//             response.sectionsData.recommendations.length > 0
//           ) {
//             setSectionRecommendations(response.sectionsData.recommendations);
//           }

//           if (!blog.sections || blog.sections.length === 0) {
//             if (
//               response.sectionsData.sections &&
//               response.sectionsData.sections.length > 0
//             ) {
//               handleOnChangeBlog({
//                 name: "sections",
//                 value: response.sectionsData.sections,
//               });
//             }
//           }

//           currentRequestSignatureRef.current = requestSignature;
//         }
//       } catch (error) {
//         console.error("Error al generar estructura:", error);
//       } finally {
//         isRequestingRef.current = false;
//       }
//     };

//     fetchSchema();
//   }, [
//     blog.concept,
//     blog.title,
//     blog.description,
//     blog.sections,
//     handleOnChangeBlog,
//     schemaGenerator,
//   ]);

//   const sensors = useSensors(
//     useSensor(PointerSensor, {
//       activationConstraint: {
//         distance: 8,
//       },
//     }),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     })
//   );

//   const handleDragEnd = (event: DragEndEvent) => {
//     const { active, over } = event;

//     if (over && active.id !== over.id) {
//       const oldIndex = blog.sections.findIndex(
//         (s) => s.id.toString() === active.id
//       );
//       const newIndex = blog.sections.findIndex(
//         (s) => s.id.toString() === over.id
//       );

//       const newSections = arrayMove(blog.sections, oldIndex, newIndex);

//       handleOnChangeBlog({
//         name: "sections",
//         value: newSections,
//       });
//     }
//   };

//   const addSection = () => {
//     if (newSectionTitle.trim() !== "") {
//       const newId =
//         blog.sections && blog.sections.length > 0
//           ? Math.max(...blog.sections.map((s) => s.id)) + 1
//           : 1;

//       const newSections = [
//         ...(blog.sections || []),
//         { id: newId, title: newSectionTitle },
//       ];

//       handleOnChangeBlog({
//         name: "sections",
//         value: newSections,
//       });

//       setNewSectionTitle("");
//     }
//   };

//   const deleteSection = (id: number) => {
//     const newSections = (blog.sections || []).filter(
//       (section) => section.id !== id
//     );

//     handleOnChangeBlog({
//       name: "sections",
//       value: newSections,
//     });
//   };

//   const startEditing = (section: Section) => {
//     setEditingSectionId(section.id);
//     setEditingTitle(section.title);
//   };

//   const saveEdit = () => {
//     if (editingSectionId !== null && editingTitle.trim() !== "") {
//       const newSections = (blog.sections || []).map((section) =>
//         section.id === editingSectionId
//           ? { ...section, title: editingTitle }
//           : section
//       );

//       handleOnChangeBlog({
//         name: "sections",
//         value: newSections,
//       });

//       setEditingSectionId(null);
//       setEditingTitle("");
//     }
//   };

//   const addRecommendation = (recommendation: Section) => {
//     const newId =
//       blog.sections && blog.sections.length > 0
//         ? Math.max(...blog.sections.map((s) => s.id)) + 1
//         : 1;

//     const newSections = [
//       ...(blog.sections || []),
//       { id: newId, title: recommendation.title },
//     ];

//     handleOnChangeBlog({
//       name: "sections",
//       value: newSections,
//     });
//   };

//   const regenerateStructure = async () => {
//     if (!blog.concept || !blog.title || isRequestingRef.current) return;

//     isRequestingRef.current = true;

//     try {
//       const response = await schemaGenerator.mutateAsync({
//         concept: blog.concept,
//         title: blog.title,
//         description: blog.description || "",
//       });

//       if (response?.sectionsData) {
//         if (
//           response.sectionsData.recommendations &&
//           response.sectionsData.recommendations.length > 0
//         ) {
//           setSectionRecommendations(response.sectionsData.recommendations);
//         }
//       }
//     } catch (error) {
//       console.error("Error al regenerar estructura:", error);
//     } finally {
//       isRequestingRef.current = false;
//     }
//   };

//   return (
//     <div className="flex flex-col w-full h-full px-8 py-4 gap-8">
//       <div className="flex items-center justify-between pb-5 border-b border-gray-100">
//         <div className="flex items-center justify-start gap-6">
//           <div className="w-1 h-12 bg-purple-200 rounded" />
//           <div className="flex flex-col gap-1">
//             <h2 className="font-semibold text-gray-600 text-md">
//               Estructura del Contenido
//             </h2>
//             <span className="text-xs text-gray-500 leading-relaxed">
//               Define la estructura de tu blog con secciones claras para mejorar
//               la comprensión del lector y el posicionamiento en buscadores.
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
//           <div className="flex justify-between items-center">
//             <h3 className="text-xs font-semibold text-gray-700">
//               Estructura del Blog
//             </h3>
//             <IaButton
//               text="Reordenar Estructura"
//               onClick={regenerateStructure}
//             />
//           </div>

//           <div className="flex flex-col gap-3">
//             {!blog.sections || blog.sections.length === 0 ? (
//               <div className="flex flex-col items-center justify-center h-32 bg-gray-50 rounded-lg">
//                 <p className="text-sm text-gray-500">
//                   {schemaGenerator.isPending
//                     ? "Generando estructura del blog..."
//                     : "Agrega secciones para tu blog o utiliza las recomendaciones"}
//                 </p>
//               </div>
//             ) : (
//               <DndContext
//                 sensors={sensors}
//                 collisionDetection={closestCenter}
//                 onDragEnd={handleDragEnd}
//               >
//                 <SortableContext
//                   items={blog.sections.map((section) => section.id.toString())}
//                   strategy={verticalListSortingStrategy}
//                 >
//                   {blog.sections.map((section) => (
//                     <SectionItem
//                       key={section.id}
//                       id={section.id.toString()}
//                       section={section}
//                       editingSectionId={editingSectionId}
//                       editingTitle={editingTitle}
//                       setEditingTitle={setEditingTitle}
//                       startEditing={startEditing}
//                       saveEdit={saveEdit}
//                       deleteSection={deleteSection}
//                     />
//                   ))}
//                 </SortableContext>
//               </DndContext>
//             )}
//           </div>

//           <div className="flex gap-2 mt-2">
//             <InputText
//               type="text"
//               placeholder="Título de la sección..."
//               value={newSectionTitle}
//               onChange={(e) => setNewSectionTitle(e.target.value)}
//               className="flex-1 text-xs border-none bg-gray-50 rounded-md p-3"
//             />
//             <Button
//               onClick={addSection}
//               icon={<Plus size={14} />}
//               className="flex items-center gap-1.5 bg-white hover:bg-indigo-50 text-indigo-600"
//             >
//               <span className="text-xs">Añadir</span>
//             </Button>
//           </div>

//           <div className="flex flex-col gap-3 mt-4">
//             <h3 className="text-xs font-semibold text-gray-700">
//               Vista Previa de Estructura
//             </h3>
//             <div className="flex flex-col gap-3 border-2 border-gray-50 rounded-lg p-6">
//               <div className="flex flex-col items-start gap-2 mb-4">
//                 <h2 className="text-sm font-medium text-purple-600 mb-1">
//                   {blog?.title || "Título del blog"}
//                 </h2>
//                 <p className="w-2/3 text-xs text-gray-500">
//                   {blog?.description || "Descripción del blog..."}
//                 </p>
//               </div>
//               {blog.sections &&
//                 blog.sections.map((section) => (
//                   <div key={section.id} className="flex flex-col gap-3">
//                     <h2 className="text-xs text-gray-600 mb-1">
//                       {section.title}
//                     </h2>
//                     <div className="flex flex-col gap-1">
//                       <Skeleton w="100%" h="1rem" />
//                       <Skeleton w="100%" h="1rem" />
//                       <Skeleton w="70%" h="1rem" />
//                     </div>
//                   </div>
//                 ))}
//             </div>
//           </div>
//         </div>

//         <div className="w-80 flex-shrink-0 flex flex-col gap-4">
//           <div className="flex flex-col gap-5">
//             <div className="flex items-center justify-between">
//               <span className="text-balance text-xs font-medium text-gray-700">
//                 Recomendaciones
//               </span>
//               <div className="flex items-center gap-2">
//                 <IaButton2 />
//               </div>
//             </div>
//             <div className="flex flex-col gap-3 w-full">
//               {schemaGenerator.isPending &&
//               sectionRecommendations.length === 0 ? (
//                 <div className="flex flex-col gap-4 py-2">
//                   {[1, 2, 3, 4, 5].map((_, index) => (
//                     <div
//                       key={index}
//                       className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm"
//                       style={{
//                         opacity: 0,
//                         transform: "translateY(8px)",
//                         animation: `fadeIn 0.4s ease-out forwards ${
//                           index * 0.08
//                         }s`,
//                       }}
//                     >
//                       <div className="flex items-center gap-2 mb-2">
//                         <div className="flex items-center justify-center w-7 h-7 bg-purple-50 rounded-lg">
//                           <div className="w-4 h-4 bg-purple-200 rounded-sm"></div>
//                         </div>
//                         <div className="w-[80%] h-4 bg-gray-50 rounded-md overflow-hidden">
//                           <div
//                             className="h-full bg-purple-50"
//                             style={{
//                               width: "30%",
//                               animation: `loadingBar 2s infinite ease-in-out ${
//                                 index * 0.1
//                               }s`,
//                             }}
//                           ></div>
//                         </div>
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
//               ) : sectionRecommendations.length > 0 ? (
//                 sectionRecommendations.map((recommendation, index) => (
//                   <div
//                     key={index}
//                     className="relative p-0.5 bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 rounded-lg cursor-pointer transition-all duration-300 overflow-hidden hover:shadow-md"
//                     onClick={() => addRecommendation(recommendation)}
//                   >
//                     <div className="flex flex-col gap-2 bg-white p-3 rounded-lg w-full h-full">
//                       <div className="flex items-center gap-2">
//                         <span className="inline-block px-2 py-0.5 text-xs font-medium text-purple-600 bg-purple-50 rounded-md">
//                           H2
//                         </span>
//                       </div>
//                       <p className="text-xs text-gray-700">
//                         {recommendation.title}
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="text-center py-6">
//                   <p className="text-sm text-gray-500">
//                     {schemaGenerator.isError
//                       ? "Error al generar estructura. Intenta de nuevo."
//                       : "No hay recomendaciones generadas aún."}
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
//             <h4 className="text-blue-700 font-medium text-sm mb-3">
//               Consejos para una buena estructura:
//             </h4>
//             <ul className="space-y-2.5">
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Mantén una jerarquía lógica (H2 → H3 → H4)
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Incluye palabras clave en los títulos de sección
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Usa entre 4 y 7 secciones principales
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Mantén los títulos concisos y descriptivos
//                 </span>
//               </li>
//               <li className="flex items-start gap-2">
//                 <span className="text-blue-600 font-bold text-xs">•</span>
//                 <span className="text-blue-700 text-xs">
//                   Equilibra la longitud de tus secciones
//                 </span>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
