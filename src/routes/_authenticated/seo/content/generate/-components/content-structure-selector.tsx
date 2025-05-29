// import React, { useState, useEffect } from "react";
// import { Loader2, Pencil, Check, Plus, X } from "lucide-react";
// import { ContentStructure } from "../-types";
// // import { getContentStructures } from "../-api";

// interface ContentStructureSelectorProps {
//   siteId: string;
//   contentType: string;
//   language: string;
//   intent: string;
//   initialSelectedStructureKey?: string;
//   initialCustomStructure?: Record<string, any>;
//   onStructureSelected: (
//     structureKey: string,
//     structureDefinition: Record<string, any>
//   ) => void;
// }

// export const ContentStructureSelector: React.FC<
//   ContentStructureSelectorProps
// > = ({
//   siteId,
//   contentType,
//   language,
//   intent,
//   initialSelectedStructureKey,
//   initialCustomStructure,
//   onStructureSelected,
// }) => {
//   const [isLoadingStructures, setIsLoadingStructures] = useState(false);
//   const [availableStructures, setAvailableStructures] = useState<
//     ContentStructure[]
//   >([]);
//   const [isCustomizing, setIsCustomizing] = useState(!!initialCustomStructure);
//   const [selectedStructureKey, setSelectedStructureKey] = useState(
//     initialSelectedStructureKey || ""
//   );
//   const [currentCustomStructure, setCurrentCustomStructure] = useState<
//     Record<string, any>
//   >(
//     initialCustomStructure || {
//       sections: [
//         { type: "h1", content: "Main Title", id: "title" },
//         { type: "paragraph", content: "Introduction paragraph", id: "intro" },
//       ],
//     }
//   );
//   const [error, setError] = useState<string | null>(null);
//   const [contentTypeOptions] = useState([
//     "blog_post",
//     "product_page",
//     "landing_page",
//     "news_article",
//   ]);

//   useEffect(() => {
//     if (siteId && contentType && language) {
//       loadContentStructures();
//     }
//   }, [siteId, contentType, language]);

//   const loadContentStructures = async () => {
//     setIsLoadingStructures(true);
//     setError(null);

//     try {
//       const structures = await getContentStructures(
//         siteId,
//         contentType,
//         language
//       );

//       // Filter or sort structures based on intent if needed
//       const sortedStructures = structures.sort((a, b) => {
//         // Prioritize structures that match the intent
//         const aMatchesIntent = a.description
//           .toLowerCase()
//           .includes(intent.toLowerCase());
//         const bMatchesIntent = b.description
//           .toLowerCase()
//           .includes(intent.toLowerCase());

//         if (aMatchesIntent && !bMatchesIntent) return -1;
//         if (!aMatchesIntent && bMatchesIntent) return 1;
//         return 0;
//       });

//       setAvailableStructures(sortedStructures);

//       // Auto-select first structure if none is selected
//       if (!selectedStructureKey && sortedStructures.length > 0) {
//         setSelectedStructureKey(sortedStructures[0].key);
//         if (!isCustomizing) {
//           onStructureSelected(
//             sortedStructures[0].key,
//             sortedStructures[0].definition
//           );
//         }
//       }
//     } catch (err) {
//       setError("Failed to load content structures. Please try again.");
//     } finally {
//       setIsLoadingStructures(false);
//     }
//   };

//   const handleStructureSelect = (structure: ContentStructure) => {
//     setSelectedStructureKey(structure.key);
//     setIsCustomizing(false);
//     onStructureSelected(structure.key, structure.definition);
//   };

//   const handleCustomizeStructure = () => {
//     // If a structure is selected, use it as starting point for customization
//     if (selectedStructureKey && !isCustomizing) {
//       const selectedStructure = availableStructures.find(
//         (s) => s.key === selectedStructureKey
//       );
//       if (selectedStructure) {
//         setCurrentCustomStructure(selectedStructure.definition);
//       }
//     }

//     setIsCustomizing(true);
//     setSelectedStructureKey("custom");
//   };

//   const handleAddSection = (type: string) => {
//     const newSection = {
//       id: `section_${Date.now()}`,
//       type,
//       content: type.startsWith("h")
//         ? "New Heading"
//         : type === "list"
//         ? ["List item 1"]
//         : "New paragraph",
//     };

//     setCurrentCustomStructure({
//       ...currentCustomStructure,
//       sections: [...currentCustomStructure.sections, newSection],
//     });
//   };

//   const handleRemoveSection = (index: number) => {
//     const updatedSections = [...currentCustomStructure.sections];
//     updatedSections.splice(index, 1);

//     setCurrentCustomStructure({
//       ...currentCustomStructure,
//       sections: updatedSections,
//     });
//   };

//   const handleSectionChange = (index: number, field: string, value: any) => {
//     const updatedSections = [...currentCustomStructure.sections];
//     updatedSections[index] = {
//       ...updatedSections[index],
//       [field]: value,
//     };

//     setCurrentCustomStructure({
//       ...currentCustomStructure,
//       sections: updatedSections,
//     });
//   };

//   const handleSaveCustomStructure = () => {
//     onStructureSelected("custom", currentCustomStructure);
//   };

//   const handleContentTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     // In a real application, this would trigger a reload of structures
//     console.log("Content type changed to:", e.target.value);
//   };

//   const moveSectionUp = (index: number) => {
//     if (index === 0) return;
//     const updatedSections = [...currentCustomStructure.sections];
//     const temp = updatedSections[index];
//     updatedSections[index] = updatedSections[index - 1];
//     updatedSections[index - 1] = temp;

//     setCurrentCustomStructure({
//       ...currentCustomStructure,
//       sections: updatedSections,
//     });
//   };

//   const moveSectionDown = (index: number) => {
//     if (index === currentCustomStructure.sections.length - 1) return;
//     const updatedSections = [...currentCustomStructure.sections];
//     const temp = updatedSections[index];
//     updatedSections[index] = updatedSections[index + 1];
//     updatedSections[index + 1] = temp;

//     setCurrentCustomStructure({
//       ...currentCustomStructure,
//       sections: updatedSections,
//     });
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md p-6 w-4xl mx-auto">
//       <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//         Choose Content Structure
//       </h2>

//       <div className="mb-6">
//         <label
//           htmlFor="content-type"
//           className="block text-sm font-medium text-gray-700 mb-2"
//         >
//           Content Type
//         </label>
//         <select
//           id="content-type"
//           value={contentType}
//           onChange={handleContentTypeChange}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//         >
//           {contentTypeOptions.map((type) => (
//             <option key={type} value={type}>
//               {type
//                 .split("_")
//                 .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//                 .join(" ")}
//             </option>
//           ))}
//         </select>
//       </div>

//       {error && (
//         <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md flex items-start">
//           <p className="text-sm text-red-700">{error}</p>
//         </div>
//       )}

//       {isLoadingStructures ? (
//         <div className="flex justify-center py-12">
//           <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
//         </div>
//       ) : (
//         <>
//           {/* Template Cards */}
//           {!isCustomizing && (
//             <div className="mb-8">
//               <h3 className="text-lg font-medium text-gray-800 mb-4">
//                 Available Templates
//               </h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {availableStructures.map((structure) => (
//                   <div
//                     key={structure.key}
//                     onClick={() => handleStructureSelect(structure)}
//                     className={`
//                       p-4 border rounded-lg cursor-pointer transition-all
//                       ${
//                         selectedStructureKey === structure.key
//                           ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
//                           : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
//                       }
//                     `}
//                   >
//                     <div className="flex items-start">
//                       <div
//                         className={`
//                         w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0
//                         ${
//                           selectedStructureKey === structure.key
//                             ? "bg-blue-500"
//                             : "border border-gray-300"
//                         }
//                       `}
//                       >
//                         {selectedStructureKey === structure.key && (
//                           <Check className="h-3 w-3 text-white" />
//                         )}
//                       </div>
//                       <div>
//                         <h4 className="font-medium text-gray-800">
//                           {structure.name}
//                         </h4>
//                         <p className="text-sm text-gray-600 mt-1">
//                           {structure.description}
//                         </p>

//                         <div className="mt-3 text-xs text-gray-500">
//                           {structure.definition.sections && (
//                             <div className="flex flex-wrap gap-1 mt-1">
//                               {structure.definition.sections
//                                 .slice(0, 5)
//                                 .map((section: any, idx: number) => (
//                                   <span
//                                     key={idx}
//                                     className="inline-flex items-center px-2 py-1 rounded bg-gray-100"
//                                   >
//                                     {section.type}
//                                   </span>
//                                 ))}
//                               {structure.definition.sections.length > 5 && (
//                                 <span className="inline-flex items-center px-2 py-1 rounded bg-gray-100">
//                                   +{structure.definition.sections.length - 5}{" "}
//                                   more
//                                 </span>
//                               )}
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Custom Structure Editor */}
//           {isCustomizing ? (
//             <div className="mb-8">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-medium text-gray-800">
//                   Customize Structure
//                 </h3>
//                 <button
//                   type="button"
//                   onClick={() => setIsCustomizing(false)}
//                   className="text-sm text-blue-600 hover:text-blue-800"
//                 >
//                   Back to Templates
//                 </button>
//               </div>

//               <div className="border border-gray-200 rounded-lg p-4 mb-4">
//                 {/* Section Editor */}
//                 {currentCustomStructure.sections.map(
//                   (section: any, index: number) => (
//                     <div
//                       key={index}
//                       className="mb-4 border border-gray-200 rounded-lg p-3 bg-gray-50"
//                     >
//                       <div className="flex items-center justify-between mb-2">
//                         <div className="flex items-center">
//                           <select
//                             value={section.type}
//                             onChange={(e) =>
//                               handleSectionChange(index, "type", e.target.value)
//                             }
//                             className="mr-2 border border-gray-300 rounded-md text-sm p-1"
//                           >
//                             <option value="h1">H1 Heading</option>
//                             <option value="h2">H2 Heading</option>
//                             <option value="h3">H3 Heading</option>
//                             <option value="paragraph">Paragraph</option>
//                             <option value="list">List</option>
//                             <option value="image">Image</option>
//                             <option value="cta">Call-to-Action</option>
//                           </select>
//                           <input
//                             type="text"
//                             value={section.id}
//                             onChange={(e) =>
//                               handleSectionChange(index, "id", e.target.value)
//                             }
//                             placeholder="Section ID"
//                             className="text-xs border border-gray-300 rounded-md p-1 w-32"
//                           />
//                         </div>
//                         <div className="flex items-center space-x-1">
//                           <button
//                             type="button"
//                             onClick={() => moveSectionUp(index)}
//                             disabled={index === 0}
//                             className="p-1 text-gray-500 hover:text-gray-700 disabled:opacity-30"
//                           >
//                             ↑
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => moveSectionDown(index)}
//                             disabled={
//                               index ===
//                               currentCustomStructure.sections.length - 1
//                             }
//                             className="p-1 text-gray-500 hover:text-gray-700 disabled:opacity-30"
//                           >
//                             ↓
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleRemoveSection(index)}
//                             className="p-1 text-red-500 hover:text-red-700"
//                           >
//                             <X className="h-4 w-4" />
//                           </button>
//                         </div>
//                       </div>

//                       {/* Content editor based on section type */}
//                       {(section.type === "h1" ||
//                         section.type === "h2" ||
//                         section.type === "h3" ||
//                         section.type === "paragraph" ||
//                         section.type === "cta") && (
//                         <input
//                           type="text"
//                           value={section.content}
//                           onChange={(e) =>
//                             handleSectionChange(
//                               index,
//                               "content",
//                               e.target.value
//                             )
//                           }
//                           placeholder={`Enter ${section.type} content`}
//                           className="w-full border border-gray-300 rounded-md p-2"
//                         />
//                       )}

//                       {section.type === "list" && (
//                         <div className="space-y-2">
//                           {Array.isArray(section.content) ? (
//                             section.content.map(
//                               (item: string, itemIndex: number) => (
//                                 <div
//                                   key={itemIndex}
//                                   className="flex items-center"
//                                 >
//                                   <input
//                                     type="text"
//                                     value={item}
//                                     onChange={(e) => {
//                                       const newContent = [...section.content];
//                                       newContent[itemIndex] = e.target.value;
//                                       handleSectionChange(
//                                         index,
//                                         "content",
//                                         newContent
//                                       );
//                                     }}
//                                     className="flex-1 border border-gray-300 rounded-md p-2"
//                                     placeholder="List item"
//                                   />
//                                   <button
//                                     type="button"
//                                     onClick={() => {
//                                       const newContent = section.content.filter(
//                                         (_: any, i: number) => i !== itemIndex
//                                       );
//                                       handleSectionChange(
//                                         index,
//                                         "content",
//                                         newContent
//                                       );
//                                     }}
//                                     className="ml-2 text-red-500 hover:text-red-700"
//                                   >
//                                     <X className="h-4 w-4" />
//                                   </button>
//                                 </div>
//                               )
//                             )
//                           ) : (
//                             // Initialize list if content is not an array
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleSectionChange(index, "content", [
//                                   "List item 1",
//                                 ])
//                               }
//                               className="text-blue-600 hover:text-blue-800 text-sm"
//                             >
//                               Initialize list
//                             </button>
//                           )}

//                           {Array.isArray(section.content) && (
//                             <button
//                               type="button"
//                               onClick={() => {
//                                 const newContent = [
//                                   ...section.content,
//                                   "New list item",
//                                 ];
//                                 handleSectionChange(
//                                   index,
//                                   "content",
//                                   newContent
//                                 );
//                               }}
//                               className="flex items-center text-blue-600 hover:text-blue-800 text-sm"
//                             >
//                               <Plus className="h-3 w-3 mr-1" /> Add list item
//                             </button>
//                           )}
//                         </div>
//                       )}

//                       {section.type === "image" && (
//                         <div className="space-y-2">
//                           <div className="p-3 border border-dashed border-gray-300 rounded-md bg-gray-50 flex items-center justify-center">
//                             <span className="text-sm text-gray-500">
//                               Image Placeholder
//                             </span>
//                           </div>
//                           <input
//                             type="text"
//                             value={section.alt || ""}
//                             onChange={(e) =>
//                               handleSectionChange(index, "alt", e.target.value)
//                             }
//                             placeholder="Image alt text"
//                             className="w-full border border-gray-300 rounded-md p-2 text-sm"
//                           />
//                         </div>
//                       )}
//                     </div>
//                   )
//                 )}

//                 {/* Add Section Buttons */}
//                 <div className="flex flex-wrap gap-2 mt-4">
//                   <button
//                     type="button"
//                     onClick={() => handleAddSection("h1")}
//                     className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
//                   >
//                     + H1 Heading
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => handleAddSection("h2")}
//                     className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
//                   >
//                     + H2 Heading
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => handleAddSection("paragraph")}
//                     className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
//                   >
//                     + Paragraph
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => handleAddSection("list")}
//                     className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
//                   >
//                     + List
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => handleAddSection("image")}
//                     className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
//                   >
//                     + Image
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => handleAddSection("cta")}
//                     className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
//                   >
//                     + Call-to-Action
//                   </button>
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <button
//                   type="button"
//                   onClick={handleSaveCustomStructure}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//                 >
//                   Save Custom Structure
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <div className="flex justify-between items-center mb-6">
//               <button
//                 type="button"
//                 onClick={handleCustomizeStructure}
//                 className="inline-flex items-center px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50"
//               >
//                 <Pencil className="h-4 w-4 mr-2" />
//                 Customize Structure
//               </button>

//               <button
//                 type="button"
//                 disabled={!selectedStructureKey}
//                 onClick={() =>
//                   onStructureSelected(
//                     selectedStructureKey,
//                     availableStructures.find(
//                       (s) => s.key === selectedStructureKey
//                     )?.definition || {}
//                   )
//                 }
//                 className={`
//                   px-5 py-2 rounded-md font-medium
//                   ${
//                     !selectedStructureKey
//                       ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//                       : "bg-blue-600 text-white hover:bg-blue-700"
//                   }
//                 `}
//               >
//                 Confirm Structure
//               </button>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// };
