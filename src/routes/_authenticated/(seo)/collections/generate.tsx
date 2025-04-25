// /* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute } from "@tanstack/react-router";

// import React, { useState, useEffect } from "react";
// import {
//   FileText,
//   Package,
//   Image,
//   PanelTop,
//   Search,
//   Link2,
//   Info,
//   Tag,
//   Zap,
//   MessageSquare,
//   Trash2,
//   PlusCircle,
//   X,
//   Upload,
//   Check,
//   AlertCircle,
//   Monitor,
//   Smartphone,
//   ChevronDown,
//   ChevronUp,
//   Sliders,
//   Star,
//   Grid,
//   List,
//   ArrowUpDown,
//   RefreshCw,
//   Save,
//   Plus,
//   ArrowLeft,
//   ArrowRight,
//   ShoppingCart,
//   FileQuestion,
//   HelpCircle,
// } from "lucide-react";
// import { InputText } from "../../../../components/ui/input";

// interface Collection {
//   id: string;
//   name: string;
//   active: boolean;
//   url?: string;
//   searchIntent?: string;
//   contentGenerated: boolean;
//   createdAt: Date;
//   content?: {
//     metaTitle?: string;
//     metaDescription?: string;
//     mainTitle?: string;
//     introduction?: string;
//     voiceSearch?: string;
//     sections?: {
//       title: string;
//       content: string;
//       type: "text" | "bullets" | "steps";
//       items?: string[];
//     }[];
//     snippet?: string;
//     faqs?: {
//       question: string;
//       answer: string;
//     }[];
//     relatedPages?: {
//       title: string;
//       url: string;
//     }[];
//   };
// }

// interface Product {
//   id: number;
//   productId: string;
//   sku: string;
//   name: string;
//   price: string;
//   numericPrice: number;
//   image: string;
//   category?: string;
//   brand?: string;
//   seller?: string;
//   rating?: number;
//   available?: boolean;
//   productClustersIds?: string[];
//   selected?: boolean;
//   discount?: number;
// }

// interface Brand {
//   id: string;
//   name: string;
// }

// interface Seller {
//   id: string;
//   name: string;
// }

// interface Category {
//   id: string;
//   name: string;
// }

export const Route = createFileRoute(
  "/_authenticated/(seo)/collections/generate"
)({
  component: GenereteCollection,
});

function GenereteCollection() {
  return <div></div>;
}

// function GenereteCollection() {
//   const [collections, setCollections] = useState<Collection[]>([
//     {
//       id: "1",
//       name: "Frutas y Verduras",
//       active: true,
//       url: "frutas-verduras",
//       searchIntent: "frutas orgánicas",
//       contentGenerated: false,
//       createdAt: new Date(2025, 3, 9), // 9 abr 2025
//     },
//   ]);

//   const [activeTab, setActiveTab] = useState("info");
//   const [showNewCollectionModal, setShowNewCollectionModal] = useState(false);
//   const [isEditing] = useState(false);

//   // Preview editing states
//   const [editingContent, setEditingContent] = useState<any>(null);

//   // Sample content for generated collection
//   useEffect(() => {
//     if (!collections[0].content && collections[0].contentGenerated) {
//       const updatedCollections = [...collections];
//       updatedCollections[0].content = {
//         metaTitle:
//           "Frutas y Verduras Frescas - Compra Online con Entrega a Domicilio",
//         metaDescription:
//           "Encuentra las mejores frutas y verduras frescas seleccionadas para ti. Amplio catálogo, precios increíbles y entrega a domicilio en 24 horas. ¡Compra ahora!",
//         mainTitle: "FRUTAS Y VERDURAS",
//         introduction:
//           "¿Buscas frutas y verduras de alta calidad a precios irresistibles? Descubre nuestra oferta de productos frescos con tecnología de refrigeración avanzada y la mejor selección. Disfruta de una experiencia inigualable gracias a la calidad de nuestros alimentos frescos. Encuentra los mejores productos para ti en nuestra tienda. ¡Aprovecha estas ofertas ahora!",
//         voiceSearch:
//           "¿Buscas frutas y verduras de alta calidad a precios irresistibles? Descubre nuestra oferta de productos frescos con tecnología de refrigeración avanzada y la mejor selección. Disfruta de una experiencia inigualable gracias a la calidad de nuestros alimentos frescos. Encuentra los mejores productos para ti en nuestra tienda. ¡Aprovecha estas ofertas ahora!",
//         sections: [
//           {
//             title: "Frutas y Verduras: Frescura y Calidad para tu Hogar",
//             content:
//               "Descubre una amplia oferta de frutas y verduras en nuestra tienda, el retailer líder en productos frescos. Con su calidad y frescura garantizada, estos productos brindan una experiencia única para tu hogar.",
//             type: "text",
//           },
//           {
//             title: "¿Qué hace que nuestras frutas y verduras destaquen?",
//             content:
//               "Nuestras frutas y verduras se destacan por su frescura excepcional y su sabor inigualable. Con opciones desde productos locales hasta orgánicos y exóticos, podrás disfrutar de una calidad de alimentos superior. Además, con nuestra tecnología de refrigeración avanzada, podrás estar seguro de que tus productos mantendrán su frescura por más tiempo.",
//             type: "text",
//           },
//           {
//             title: "Características principales de nuestros productos",
//             content: "",
//             type: "bullets",
//             items: [
//               "Selección cuidadosa para garantizar la máxima frescura y sabor",
//               "Productos orgánicos certificados disponibles para una alimentación más saludable",
//               "Sistema de refrigeración avanzado que mantiene los productos en condiciones óptimas",
//               "Variedades exóticas y de temporada para ampliar tus opciones culinarias",
//             ],
//           },
//           {
//             title: "¿Dónde puedo encontrar las mejores frutas y verduras?",
//             content:
//               "Puedes encontrar nuestra amplia selección de frutas y verduras en nuestras tiendas de todo el país. Además, nuestra plataforma online te permite navegar y comprar desde la comodidad de tu hogar con entrega a domicilio.",
//             type: "text",
//           },
//           {
//             title:
//               "¿Cuál es la oferta actual de frutas y verduras en nuestra tienda?",
//             content:
//               "En nuestra tienda, siempre encontrarás ofertas atractivas en frutas y verduras. Ya sea que estés buscando productos frescos locales, orgánicos o exóticos, tenemos opciones para todos los presupuestos y necesidades.",
//             type: "text",
//           },
//           {
//             title: "Cómo comprar frutas y verduras en nuestra tienda",
//             content: "",
//             type: "steps",
//             items: [
//               "Paso 1: Ingresa a nuestro sitio web o visita nuestra tienda física",
//               "Paso 2: Navega por la sección de frutas y verduras",
//               "Paso 3: Selecciona los productos que se ajusten a tus necesidades y agrégalos al carrito",
//               "Paso 4: Completa el proceso de compra y disfruta de tus frutas y verduras frescas",
//             ],
//           },
//           {
//             title: "Conclusión",
//             content:
//               "Las frutas y verduras frescas de nuestra tienda ofrecen calidad y frescura para transformar tu alimentación diaria. Ya sea que estés buscando una alimentación más saludable o ingredientes premium para tus recetas, nuestros productos frescos cumplirán todas tus expectativas.",
//             type: "text",
//           },
//         ],
//         snippet:
//           "Las frutas y verduras frescas son esenciales para una alimentación saludable. Ricas en vitaminas, minerales, fibra y antioxidantes, estos alimentos contribuyen a fortalecer el sistema inmunológico, mejorar la digestión y reducir el riesgo de enfermedades crónicas. Para conservar sus propiedades, es recomendable almacenarlas correctamente y consumirlas en su punto óptimo de maduración.",
//         faqs: [
//           {
//             question:
//               "¿Cuál es la mejor manera de conservar las frutas y verduras?",
//             answer:
//               "Para mantener la frescura de frutas y verduras, es recomendable almacenarlas en el refrigerador dentro de bolsas o recipientes perforados. Algunos productos como plátanos, tomates y aguacates se conservan mejor a temperatura ambiente. Recuerda lavar los productos sólo antes de consumirlos.",
//           },
//           {
//             question: "¿Qué frutas y verduras son las más ricas en vitaminas?",
//             answer:
//               "Entre las frutas y verduras más ricas en vitaminas se encuentran las frutas cítricas (vitamina C), zanahorias y calabazas (vitamina A), vegetales de hoja verde (vitamina K), aguacates (vitamina E) y diversas bayas que son ricas en antioxidantes.",
//           },
//           {
//             question: "¿Ofrecen productos orgánicos certificados?",
//             answer:
//               "Sí, contamos con una amplia selección de frutas y verduras orgánicas certificadas, cultivadas sin pesticidas ni fertilizantes químicos, respetando el medio ambiente y ofreciendo un sabor más auténtico.",
//           },
//         ],
//         relatedPages: [
//           {
//             title: "Consejos para una alimentación saludable",
//             url: "/alimentacion-saludable",
//           },
//           {
//             title: "Recetas con frutas y verduras de temporada",
//             url: "/recetas-temporada",
//           },
//           {
//             title: "Guía de frutas exóticas",
//             url: "/guia-frutas-exoticas",
//           },
//         ],
//       };
//       setCollections(updatedCollections);
//       setEditingContent(updatedCollections[0].content);
//     } else if (
//       collections[0].contentGenerated &&
//       collections[0].content &&
//       !editingContent
//     ) {
//       setEditingContent(collections[0].content);
//     }
//   }, [collections, editingContent]);

//   // Get active collection
//   const activeCollection = collections.find((c) => c.active) || collections[0];
//   const contentGenerated = activeCollection?.contentGenerated || false;

//   const handleGenerateContent = () => {
//     setCollections(
//       collections.map((collection) =>
//         collection.id === activeCollection.id
//           ? { ...collection, contentGenerated: true }
//           : collection
//       )
//     );

//     if (activeTab === "preview") {
//       // If we're already on the preview tab, we need to force a re-render
//       setActiveTab("info");
//       setTimeout(() => setActiveTab("preview"), 10);
//     }
//   };

//   const handleTabClick = (tabId: any) => {
//     if (tabId === "preview" && !contentGenerated) {
//       return; // Prevent switching to preview if content is not generated
//     }
//     setActiveTab(tabId);
//   };

//   const switchCollection = (id: string) => {
//     setCollections(
//       collections.map((collection) => ({
//         ...collection,
//         active: collection.id === id,
//       }))
//     );
//     setActiveTab("info"); // Reset to info tab when switching
//   };

//   const deleteCollection = (id: string, e: React.MouseEvent) => {
//     e.stopPropagation(); // Prevent triggering the switch collection

//     if (collections.length === 1) {
//       alert("No puedes eliminar la única colección. Crea una nueva primero.");
//       return;
//     }

//     const isActive = collections.find((c) => c.id === id)?.active;
//     const filtered = collections.filter((collection) => collection.id !== id);

//     // If we're deleting the active collection, make the first one active
//     if (isActive && filtered.length > 0) {
//       filtered[0].active = true;
//     }

//     setCollections(filtered);
//   };

//   return (
//     <div className="h-full flex flex-col gap-4 p-6">
//       <div className="bg-linear-to-r from-indigo-500 to-indigo-600 rounded-xl">
//         <div className="px-4 gap-3 py-10">
//           <div className="flex items-center mb-1">
//             <Link to="/collections/sponsorship">
//               <ArrowLeft className="w-5 h-5 text-white" />
//             </Link>
//             <h1 className="text-3xl font-bold text-white">
//               Generación de colecciones
//             </h1>
//           </div>
//           <p className="max-w-xl text-white">
//             {isEditing
//               ? "Modifica la configuración y asignación del banner existente."
//               : "Crea un nuevo banner y asígnalo a categorías o colecciones específicas."}
//           </p>
//         </div>
//       </div>

//       <div className="h-full flex flex-col rounded-xl">
//         <div className="flex-1 flex rounded-xl">
//           <div className="w-56 bg-white border-r border-gray-200 flex-shrink-0 flex flex-col">
//             <div className="p-4 border-b border-gray-200">
//               <div className="flex items-center justify-between mb-2">
//                 <h2 className="text-base font-medium text-gray-900">
//                   Mis Colecciones
//                 </h2>
//                 <button
//                   className="p-1 hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-700"
//                   onClick={() => setShowNewCollectionModal(true)}
//                 >
//                   <PlusCircle className="w-5 h-5" />
//                 </button>
//               </div>
//               <p className="text-xs text-gray-500">
//                 Crea y administra múltiples colecciones simultáneamente
//               </p>
//             </div>

//             <div className="flex-1 overflow-y-auto py-2">
//               {collections.map((collection) => (
//                 <div
//                   key={collection.id}
//                   className={`flex items-center px-4 py-3 cursor-pointer ${collection.active ? "bg-indigo-50" : "hover:bg-gray-50"}`}
//                   onClick={() => switchCollection(collection.id)}
//                 >
//                   <div className="flex-shrink-0 mr-3 text-indigo-600">
//                     <MessageSquare className="w-5 h-5" />
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <div className="text-sm font-medium text-gray-900">
//                       {collection.name}
//                     </div>
//                     <div className="text-xs text-gray-500">
//                       {new Intl.DateTimeFormat("es", {
//                         day: "numeric",
//                         month: "short",
//                         year: "numeric",
//                       }).format(collection.createdAt)}
//                     </div>
//                   </div>
//                   <button
//                     className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
//                     onClick={(e) => deleteCollection(collection.id, e)}
//                   >
//                     <Trash2 className="w-4 h-4" />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="flex-1 flex flex-col">
//             <div className="bg-white border-b border-gray-200">
//               <div className="flex" aria-label="Tabs">
//                 {[
//                   {
//                     id: "info",
//                     label: "Información",
//                     icon: <FileText size={16} />,
//                   },
//                   {
//                     id: "products",
//                     label: "Productos",
//                     icon: <Package size={16} />,
//                   },
//                   {
//                     id: "banners",
//                     label: "Banners",
//                     icon: <Image size={16} />,
//                   },
//                   {
//                     id: "preview",
//                     label: "Vista Previa",
//                     icon: <PanelTop size={16} />,
//                     disabled: !contentGenerated,
//                   },
//                 ].map((tab) => (
//                   <button
//                     key={tab.id}
//                     onClick={() => handleTabClick(tab.id)}
//                     disabled={tab.disabled}
//                     className={`flex items-center text-sm space-x-2 p-3 font-medium ${
//                       activeTab === tab.id
//                         ? "text-indigo-600 border-b-2 border-indigo-600"
//                         : "text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                     } ${tab.disabled ? "opacity-50 cursor-not-allowed" : ""}`}
//                   >
//                     {tab.icon}
//                     <span>{tab.label}</span>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <>
//               {activeTab === "info" && <Information />}

//               {activeTab === "products" && <Products />}

//               {activeTab === "banners" && <Banners />}

//               {activeTab === "preview" && <Preview />}
//             </>
//           </div>

//           {/* Contenidos a Generar sidebar */}
//           <div className="w-72 bg-white border-l border-gray-200 overflow-y-auto flex-shrink-0">
//             <div className="p-4">
//               <h2 className="text-base font-medium text-gray-900 mb-4">
//                 Contenidos a Generar
//               </h2>

//               <div className="space-y-4">
//                 <div className="flex items-start">
//                   <div className="flex items-center h-5">
//                     <input
//                       id="meta-contenido"
//                       name="meta-contenido"
//                       type="checkbox"
//                       className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
//                     />
//                   </div>
//                   <div className="ml-3">
//                     <div className="flex items-center">
//                       <label
//                         htmlFor="meta-contenido"
//                         className="text-sm font-medium text-gray-900"
//                       >
//                         Meta Contenido
//                       </label>
//                       <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
//                         SEO
//                       </span>
//                     </div>
//                     <p className="text-sm text-gray-500">
//                       Meta título y meta descripción optimizados para SEO
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start">
//                   <div className="flex items-center h-5">
//                     <input
//                       id="contenido-principal"
//                       name="contenido-principal"
//                       type="checkbox"
//                       className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
//                     />
//                   </div>
//                   <div className="ml-3">
//                     <div className="flex items-center">
//                       <label
//                         htmlFor="contenido-principal"
//                         className="text-sm font-medium text-gray-900"
//                       >
//                         Contenido Principal
//                       </label>
//                       <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
//                         Página
//                       </span>
//                     </div>
//                     <p className="text-sm text-gray-500">
//                       Contenido principal de la página
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start">
//                   <div className="flex items-center h-5">
//                     <input
//                       id="snippet"
//                       name="snippet"
//                       type="checkbox"
//                       className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded"
//                     />
//                   </div>
//                   <div className="ml-3">
//                     <div className="flex items-center">
//                       <label
//                         htmlFor="snippet"
//                         className="text-sm font-medium text-gray-900"
//                       >
//                         Snippet (Posición 0)
//                       </label>
//                       <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-800">
//                         Google
//                       </span>
//                     </div>
//                     <p className="text-sm text-gray-500">
//                       Contenido optimizado para la posición 0 de Google
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 className="mt-6 w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center justify-center text-sm font-medium"
//                 onClick={handleGenerateContent}
//               >
//                 <Zap className="w-4 h-4 mr-2" />
//                 Generar Contenido
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Modal para crear nueva colección */}
//         {showNewCollectionModal && <CreateCollectionModal />}
//       </div>
//     </div>
//   );
// }

// function CreateCollectionModal() {
//   const [newCollectionName, setNewCollectionName] = useState("");

//   return (
//     <div className="fixed inset-0 overflow-y-auto z-20">
//       <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
//         <div className="fixed inset-0 transition-opacity" aria-hidden="true">
//           <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
//         </div>

//         <span
//           className="hidden sm:inline-block sm:align-middle sm:h-screen"
//           aria-hidden="true"
//         >
//           &#8203;
//         </span>

//         <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
//           <div>
//             <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100">
//               <svg
//                 className="h-6 w-6 text-indigo-600"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
//                 />
//               </svg>
//             </div>
//             <div className="mt-3 text-center sm:mt-5">
//               <h3 className="text-lg leading-6 font-medium text-gray-900">
//                 Crear nueva colección
//               </h3>
//               <div className="mt-2">
//                 <p className="text-sm text-gray-500">
//                   Asigna un nombre descriptivo para identificar tu nueva
//                   colección.
//                 </p>
//               </div>
//             </div>

//             <div className="mt-5 sm:mt-6">
//               <InputText label="Nombre de la colección" name="collectionName" />
//             </div>
//           </div>

//           <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3">
//             <button
//               type="button"
//               className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:text-sm"
//               // onClick={() => setShowNewCollectionModal(false)}
//             >
//               Cancelar
//             </button>
//             <button
//               type="button"
//               className="mt-3 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:text-sm"
//               // onClick={createNewCollection}
//               disabled={!newCollectionName.trim()}
//             >
//               Crear
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Information() {
//   const [collection, setCollection] = useState({
//     name: "",
//     url: "",
//     searchIntent: "",
//     category: "",
//     links: [{ link: "", hyperlink: "" }],
//     keywords: [""],
//     metaKeywords: [""],
//     textReference: "",
//   });

//   const handleOnChange = (
//     e:
//       | React.ChangeEvent<HTMLInputElement>
//       | React.ChangeEvent<HTMLTextAreaElement>
//   ) => {
//     setCollection((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   return (
//     <div className="p-4">
//       <div className="flex items-center mb-4">
//         <FileText className="w-5 h-5 text-indigo-600 mr-2" />
//         <h2 className="text-base font-medium text-gray-900">
//           Información de la colección
//         </h2>
//       </div>
//       <p className="text-sm text-gray-500 mb-6">
//         Rellena los datos a continuación para definir tu colección de forma
//         clara y precisa.
//       </p>

//       <div className="space-y-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <InputText
//               name="name"
//               label="Nombre"
//               onChange={handleOnChange}
//               value={collection.name}
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-gray-700 mb-1 flex items-center">
//               Texto de Referencia
//               <button className="ml-1 text-gray-400 hover:text-gray-500">
//                 <Info className="w-3.5 h-3.5" />
//               </button>
//             </label>
//             <textarea
//               name="textReference"
//               className="block w-full py-2 px-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//               onChange={handleOnChange}
//               rows={4}
//               value={collection.textReference}
//               placeholder="Texto de referencia para una generación más precisa..."
//             ></textarea>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <InputText
//               name="URL"
//               icon={<Link2 className="h-4 w-4 text-gray-400" />}
//               className="pl-10"
//               label="URL"
//               value={collection.url}
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium text-gray-700 mb-1 flex items-center">
//               Keywords para Contenido
//               <button className="ml-1 text-gray-400 hover:text-gray-500">
//                 <Info className="w-3.5 h-3.5" />
//               </button>
//             </label>
//             <div className="flex">
//               <div className="relative flex-1">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Tag className="h-4 w-4 text-gray-400" />
//                 </div>
//                 <input
//                   type="text"
//                   className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-l-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   placeholder="Agregar keywords (opcional)..."
//                 />
//               </div>
//               <button className="inline-flex items-center px-3 py-2 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm hover:bg-gray-100">
//                 <svg
//                   className="w-4 h-4"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M12 4v16m8-8H4"
//                   ></path>
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <InputText
//               icon={<Search className="h-4 w-4 text-gray-400" />}
//               className="pl-10"
//               name="searchIntent"
//               label="Intención de Búsqueda"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
//               Keywords para Meta Contenido
//               <button className="ml-1 text-gray-400 hover:text-gray-500">
//                 <Info className="w-3.5 h-3.5" />
//               </button>
//             </label>
//             <div className="flex">
//               <div className="relative flex-1">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Tag className="h-4 w-4 text-gray-400" />
//                 </div>
//                 <input
//                   type="text"
//                   className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-l-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   placeholder="Agregar keywords (opcional)..."
//                 />
//               </div>
//               <button className="inline-flex items-center px-3 py-2 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm hover:bg-gray-100">
//                 <svg
//                   className="w-4 h-4"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M12 4v16m8-8H4"
//                   ></path>
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
//               Árbol de Categorías
//               <button className="ml-1 text-gray-400 hover:text-gray-500">
//                 <Info className="w-3.5 h-3.5" />
//               </button>
//             </label>
//             <select className="block w-full py-2 px-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
//               <option value="">Seleccione la categoría</option>
//               <option value="frutas">Frutas</option>
//               <option value="verduras">Verduras</option>
//               <option value="lacteos">Lácteos</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
//               Links
//               <button className="ml-1 text-gray-400 hover:text-gray-500">
//                 <Info className="w-3.5 h-3.5" />
//               </button>
//             </label>
//             <div className="flex space-x-2">
//               <input
//                 type="text"
//                 className="block w-full py-2 px-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                 placeholder="Agregar hyperlink..."
//               />
//               <input
//                 type="text"
//                 className="block w-full py-2 px-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                 placeholder="Agregar link..."
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Products() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [productIdSearch, setProductIdSearch] = useState("");
//   const [skuSearch, setSkuSearch] = useState("");
//   const [clusterIdSearch, setClusterIdSearch] = useState("");
//   const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
//   const [brandSearch, setBrandSearch] = useState("");
//   const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
//   const [sellerSearch, setSellerSearch] = useState("");
//   const [selectedSellers, setSelectedSellers] = useState<string[]>([]);
//   const [categorySearch, setCategorySearch] = useState("");
//   const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
//   const [minPrice, setMinPrice] = useState<number | null>(null);
//   const [maxPrice, setMaxPrice] = useState<number | null>(null);
//   const [availabilityFilter, setAvailabilityFilter] = useState<boolean | null>(
//     null
//   );
//   const [sortBy, setSortBy] = useState("relevance");
//   const [sortOrder, setSortOrder] = useState("desc");
//   const [viewMode, setViewMode] = useState("grid");

//   const [searchCategory, setSearchCategory] = useState("all");
//   const [searchResults, setSearchResults] = useState<Product[]>([]);
//   const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
//   const [showSearchResults, setShowSearchResults] = useState(false);

//   // Sample product data with enhanced attributes
//   const allProducts: Product[] = [
//     {
//       id: 1,
//       productId: "PRD-001-FR-RED",
//       sku: "SKU001FR",
//       name: "Pimentón Rojo",
//       price: "$ 9.584",
//       numericPrice: 9584,
//       image:
//         "https://images.unsplash.com/photo-1573590330099-d6c7fb0a0705?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "verduras",
//       brand: "Hortifrut",
//       seller: "MercadoFresco",
//       rating: 4.5,
//       available: true,
//       productClustersIds: ["CL-VEG-01", "CL-ORGANIC-05"],
//       discount: 20,
//     },
//     {
//       id: 2,
//       productId: "PRD-002-EG-AA30",
//       sku: "SKU002EG",
//       name: "Huevo Kikes Rojo AA X30 Unds",
//       price: "$ 24.500",
//       numericPrice: 24500,
//       image:
//         "https://images.unsplash.com/photo-1598965914211-6ee3c9eb841b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "huevos",
//       brand: "Kikes",
//       seller: "SupermarketOnline",
//       rating: 4.8,
//       available: true,
//       productClustersIds: ["CL-EGG-03"],
//       discount: 15,
//     },
//     {
//       id: 3,
//       productId: "PRD-003-FR-BAN",
//       sku: "SKU003FR",
//       name: "Banano Maduro",
//       price: "$ 2.624",
//       numericPrice: 2624,
//       image:
//         "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "frutas",
//       brand: "FrutiFresh",
//       seller: "MercadoFresco",
//       rating: 4.3,
//       available: true,
//       productClustersIds: ["CL-FRUIT-02", "CL-ORGANIC-05"],
//       discount: 10,
//     },
//     {
//       id: 4,
//       productId: "PRD-004-VEG-TOM",
//       sku: "SKU004VEG",
//       name: "Tomate Rio Grande/Ciruelo",
//       price: "$ 5.984",
//       numericPrice: 5984,
//       image:
//         "https://images.unsplash.com/photo-1561136594-7f68413baa99?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "verduras",
//       brand: "Hortifrut",
//       seller: "EcoMarket",
//       rating: 4.2,
//       available: true,
//       productClustersIds: ["CL-VEG-02", "CL-PROMO-01"],
//       discount: 25,
//     },
//     {
//       id: 5,
//       productId: "PRD-005-HG-BAG",
//       sku: "SKU005HG",
//       name: "Bolsa Compostable No 6 30x55 Cm",
//       price: "$ 520",
//       numericPrice: 520,
//       image:
//         "https://images.unsplash.com/photo-1599032909756-5deb82fea3b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "hogar",
//       brand: "EcoLife",
//       seller: "GreenProducts",
//       rating: 3.9,
//       available: true,
//       productClustersIds: ["CL-HOME-07", "CL-ECO-01"],
//       discount: 5,
//     },
//     {
//       id: 6,
//       productId: "PRD-006-FR-APP",
//       sku: "SKU006FR",
//       name: "Manzana Roja",
//       price: "$ 3.600",
//       numericPrice: 3600,
//       image:
//         "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "frutas",
//       brand: "FrutiFresh",
//       seller: "MercadoFresco",
//       rating: 4.7,
//       available: true,
//       productClustersIds: ["CL-FRUIT-01", "CL-ORGANIC-05"],
//       discount: 30,
//     },
//     {
//       id: 7,
//       productId: "PRD-007-FR-AVO",
//       sku: "SKU007FR",
//       name: "Aguacate Hass",
//       price: "$ 6.800",
//       numericPrice: 6800,
//       image:
//         "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "frutas",
//       brand: "AvoFresh",
//       seller: "OrganicMarket",
//       rating: 4.9,
//       available: false,
//       productClustersIds: ["CL-FRUIT-03", "CL-PREMIUM-01"],
//       discount: 0,
//     },
//     {
//       id: 8,
//       productId: "PRD-008-VEG-LET",
//       sku: "SKU008VEG",
//       name: "Lechuga Crespa Verde",
//       price: "$ 3.100",
//       numericPrice: 3100,
//       image:
//         "https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "verduras",
//       brand: "GreenFarms",
//       seller: "EcoMarket",
//       rating: 4.1,
//       available: true,
//       productClustersIds: ["CL-VEG-03", "CL-ORGANIC-05"],
//       discount: 18,
//     },
//     {
//       id: 9,
//       productId: "PRD-009-FR-LEM",
//       sku: "SKU009FR",
//       name: "Limón Tahití",
//       price: "$ 1.700",
//       numericPrice: 1700,
//       image:
//         "https://images.unsplash.com/photo-1590502593747-42a996133562?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "frutas",
//       brand: "CitricosFresh",
//       seller: "FreshMarket",
//       rating: 4.4,
//       available: true,
//       productClustersIds: ["CL-FRUIT-04", "CL-PROMO-01"],
//       discount: 8,
//     },
//     {
//       id: 10,
//       productId: "PRD-010-VEG-ONI",
//       sku: "SKU010VEG",
//       name: "Cebolla Cabezona Blanca",
//       price: "$ 2.800",
//       numericPrice: 2800,
//       image:
//         "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "verduras",
//       brand: "Hortifrut",
//       seller: "MercadoFresco",
//       rating: 4.0,
//       available: true,
//       productClustersIds: ["CL-VEG-04", "CL-BASIC-01"],
//       discount: 15,
//     },
//     {
//       id: 11,
//       productId: "PRD-011-VEG-CAR",
//       sku: "SKU011VEG",
//       name: "Zanahoria Premium",
//       price: "$ 3.200",
//       numericPrice: 3200,
//       image:
//         "https://images.unsplash.com/photo-1582515073490-39981397c445?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "verduras",
//       brand: "Hortifrut",
//       seller: "EcoMarket",
//       rating: 4.6,
//       available: true,
//       productClustersIds: ["CL-VEG-05", "CL-PREMIUM-01"],
//       discount: 12,
//     },
//     {
//       id: 12,
//       productId: "PRD-012-FR-STR",
//       sku: "SKU012FR",
//       name: "Fresas Frescas 500g",
//       price: "$ 12.900",
//       numericPrice: 12900,
//       image:
//         "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "frutas",
//       brand: "BerriesCo",
//       seller: "PremiumFruits",
//       rating: 4.8,
//       available: false,
//       productClustersIds: ["CL-FRUIT-05", "CL-PREMIUM-01"],
//       discount: 0,
//     },
//     {
//       id: 13,
//       productId: "PRD-013-DA-YOG",
//       sku: "SKU013DA",
//       name: "Yogurt Griego Natural",
//       price: "$ 8.750",
//       numericPrice: 8750,
//       image:
//         "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "lacteos",
//       brand: "Alpina",
//       seller: "SupermarketOnline",
//       rating: 4.5,
//       available: true,
//       productClustersIds: ["CL-DAIRY-01", "CL-HEALTHY-02"],
//       discount: 20,
//     },
//     {
//       id: 14,
//       productId: "PRD-014-ME-CHI",
//       sku: "SKU014ME",
//       name: "Pechuga de Pollo 1kg",
//       price: "$ 18.500",
//       numericPrice: 18500,
//       image:
//         "https://images.unsplash.com/photo-1604503468506-a8da13d82791?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "carnes",
//       brand: "FreshMeat",
//       seller: "CarnesPremium",
//       rating: 4.7,
//       available: true,
//       productClustersIds: ["CL-MEAT-01", "CL-PROTEIN-01"],
//       discount: 10,
//     },
//     {
//       id: 15,
//       productId: "PRD-015-GR-RIC",
//       sku: "SKU015GR",
//       name: "Arroz Premium 1kg",
//       price: "$ 5.300",
//       numericPrice: 5300,
//       image:
//         "https://images.unsplash.com/photo-1586201375761-83865001e8ac?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&h=300&q=80",
//       category: "granos",
//       brand: "GranoCrisp",
//       seller: "SupermarketOnline",
//       rating: 4.3,
//       available: true,
//       productClustersIds: ["CL-GRAIN-01", "CL-BASIC-01"],
//       discount: 5,
//     },
//   ];

//   // Extract unique brands, sellers, and categories for filters
//   const allBrands = Array.from(new Set(allProducts.map((p) => p.brand)))
//     .filter(Boolean)
//     .map((name) => ({
//       id: name?.toLowerCase().replace(/\s+/g, "-") || "",
//       name: name || "",
//     })) as Brand[];

//   const allSellers = Array.from(new Set(allProducts.map((p) => p.seller)))
//     .filter(Boolean)
//     .map((name) => ({
//       id: name?.toLowerCase().replace(/\s+/g, "-") || "",
//       name: name || "",
//     })) as Seller[];

//   const allCategories = Array.from(new Set(allProducts.map((p) => p.category)))
//     .filter(Boolean)
//     .map((name) => ({
//       id: name?.toLowerCase().replace(/\s+/g, "-") || "",
//       name: name?.charAt(0).toUpperCase() + name?.slice(1) || "",
//     })) as Category[];

//   // Initialize selected products
//   useEffect(() => {
//     setSelectedProducts([
//       allProducts[0],
//       allProducts[1],
//       allProducts[2],
//       allProducts[3],
//       allProducts[4],
//     ]);
//   }, []);

//   // Enhanced search with all filters
//   useEffect(() => {
//     if (
//       searchTerm.trim() === "" &&
//       productIdSearch.trim() === "" &&
//       skuSearch.trim() === "" &&
//       clusterIdSearch.trim() === "" &&
//       selectedBrands.length === 0 &&
//       selectedSellers.length === 0 &&
//       selectedCategories.length === 0 &&
//       minPrice === null &&
//       maxPrice === null &&
//       availabilityFilter === null &&
//       !showSearchResults
//     ) {
//       setSearchResults([]);
//       return;
//     }

//     let filtered = [...allProducts];

//     // Filter by name
//     if (searchTerm.trim() !== "") {
//       filtered = filtered.filter((product) =>
//         product.name.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }

//     // Filter by productId
//     if (productIdSearch.trim() !== "") {
//       filtered = filtered.filter((product) =>
//         product.productId.toLowerCase().includes(productIdSearch.toLowerCase())
//       );
//     }

//     // Filter by SKU
//     if (skuSearch.trim() !== "") {
//       filtered = filtered.filter((product) =>
//         product.sku.toLowerCase().includes(skuSearch.toLowerCase())
//       );
//     }

//     // Filter by ClusterIds
//     if (clusterIdSearch.trim() !== "") {
//       filtered = filtered.filter(
//         (product) =>
//           product.productClustersIds?.some((id) =>
//             id.toLowerCase().includes(clusterIdSearch.toLowerCase())
//           ) || false
//       );
//     }

//     // Filter by brands
//     if (selectedBrands.length > 0) {
//       filtered = filtered.filter(
//         (product) => product.brand && selectedBrands.includes(product.brand)
//       );
//     }

//     // Filter by sellers
//     if (selectedSellers.length > 0) {
//       filtered = filtered.filter(
//         (product) => product.seller && selectedSellers.includes(product.seller)
//       );
//     }

//     // Filter by categories
//     if (selectedCategories.length > 0) {
//       filtered = filtered.filter(
//         (product) =>
//           product.category && selectedCategories.includes(product.category)
//       );
//     }

//     // Filter by price range
//     if (minPrice !== null) {
//       filtered = filtered.filter((product) => product.numericPrice >= minPrice);
//     }

//     if (maxPrice !== null) {
//       filtered = filtered.filter((product) => product.numericPrice <= maxPrice);
//     }

//     // Filter by availability
//     if (availabilityFilter !== null) {
//       filtered = filtered.filter(
//         (product) => product.available === availabilityFilter
//       );
//     }

//     // Filter out already selected products
//     filtered = filtered.filter(
//       (product) => !selectedProducts.some((p) => p.id === product.id)
//     );

//     // Sorting
//     if (sortBy === "price") {
//       filtered.sort((a, b) => {
//         return sortOrder === "asc"
//           ? a.numericPrice - b.numericPrice
//           : b.numericPrice - a.numericPrice;
//       });
//     } else if (sortBy === "name") {
//       filtered.sort((a, b) => {
//         return sortOrder === "asc"
//           ? a.name.localeCompare(b.name)
//           : b.name.localeCompare(a.name);
//       });
//     } else if (sortBy === "rating") {
//       filtered.sort((a, b) => {
//         const ratingA = a.rating || 0;
//         const ratingB = b.rating || 0;
//         return sortOrder === "asc" ? ratingA - ratingB : ratingB - ratingA;
//       });
//     }

//     setSearchResults(filtered);
//   }, [
//     searchTerm,
//     productIdSearch,
//     skuSearch,
//     clusterIdSearch,
//     selectedBrands,
//     selectedSellers,
//     selectedCategories,
//     minPrice,
//     maxPrice,
//     availabilityFilter,
//     selectedProducts,
//     showSearchResults,
//     sortBy,
//     sortOrder,
//   ]);

//   return (
//     <div className="h-[calc(100vh-8.5rem)] overflow-y-auto p-4">
//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center">
//           <Package className="w-5 h-5 text-indigo-600 mr-2" />
//           <h2 className="text-base font-medium text-gray-900">
//             Buscador de Productos
//           </h2>
//         </div>
//       </div>
//       <p className="text-sm text-gray-500 mb-6">
//         Busca y selecciona los productos que deseas asociar a esta colección.
//       </p>

//       {/* Buscador mejorado con múltiples filtros */}
//       <div className="bg-white shadow rounded-lg border border-gray-200 mb-6">
//         {/* Cabecera del buscador */}
//         <div className="px-4 py-3 border-b border-gray-200">
//           <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
//             <div className="flex-1 min-w-0">
//               <div className="relative rounded-md">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                   <Search className="h-5 w-5 text-gray-400" />
//                 </div>
//                 <input
//                   type="text"
//                   placeholder="Buscar por nombre de producto..."
//                   className="pl-10 pr-10 py-2 w-full border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
//                   value={searchTerm}
//                   onChange={(e) => {
//                     setSearchTerm(e.target.value);
//                     setShowSearchResults(true);
//                   }}
//                   onFocus={() => setShowSearchResults(true)}
//                 />
//                 {searchTerm && (
//                   <button
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                     onClick={() => {
//                       setSearchTerm("");
//                     }}
//                   >
//                     <X className="h-4 w-4 text-gray-400 hover:text-gray-500" />
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="flex items-center space-x-3">
//               <button
//                 className={`px-3 py-2 rounded-md text-sm flex items-center space-x-1 ${
//                   showAdvancedFilters
//                     ? "bg-indigo-50 text-indigo-700"
//                     : "bg-gray-50 text-gray-700 hover:bg-gray-100"
//                 } border border-gray-300`}
//                 onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
//               >
//                 <Sliders className="w-4 h-4" />
//                 <span>Filtros avanzados</span>
//                 {showAdvancedFilters ? (
//                   <ChevronUp className="w-4 h-4" />
//                 ) : (
//                   <ChevronDown className="w-4 h-4" />
//                 )}
//               </button>

//               <div className="flex border border-gray-300 rounded-md overflow-hidden">
//                 <button
//                   className={`p-2 ${viewMode === "grid" ? "bg-gray-100 text-gray-700" : "bg-white text-gray-500"}`}
//                   onClick={() => setViewMode("grid")}
//                 >
//                   <Grid className="w-4 h-4" />
//                 </button>
//                 <button
//                   className={`p-2 ${viewMode === "list" ? "bg-gray-100 text-gray-700" : "bg-white text-gray-500"}`}
//                   onClick={() => setViewMode("list")}
//                 >
//                   <List className="w-4 h-4" />
//                 </button>
//               </div>

//               {(searchTerm ||
//                 productIdSearch ||
//                 skuSearch ||
//                 clusterIdSearch ||
//                 selectedBrands.length > 0 ||
//                 selectedSellers.length > 0 ||
//                 selectedCategories.length > 0 ||
//                 minPrice !== null ||
//                 maxPrice !== null ||
//                 availabilityFilter !== null) && (
//                 <button
//                   className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-md border border-gray-300"
//                   onClick={clearAllFilters}
//                   title="Limpiar todos los filtros"
//                 >
//                   <RefreshCw className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Filtros básicos */}
//         <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//             <div className="col-span-1">
//               <label className="block text-xs font-medium text-gray-700 mb-1">
//                 Product ID
//               </label>
//               <div className="relative rounded-md">
//                 <input
//                   type="text"
//                   placeholder="Buscar por ID"
//                   className="block w-full pl-3 pr-8 py-1.5 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   value={productIdSearch}
//                   onChange={(e) => {
//                     setProductIdSearch(e.target.value);
//                     setShowSearchResults(true);
//                   }}
//                 />
//                 {productIdSearch && (
//                   <button
//                     className="absolute inset-y-0 right-0 pr-2 flex items-center"
//                     onClick={() => setProductIdSearch("")}
//                   >
//                     <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-500" />
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="col-span-1">
//               <label className="block text-xs font-medium text-gray-700 mb-1">
//                 SKU
//               </label>
//               <div className="relative rounded-md">
//                 <input
//                   type="text"
//                   placeholder="Buscar por SKU"
//                   className="block w-full pl-3 pr-8 py-1.5 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   value={skuSearch}
//                   onChange={(e) => {
//                     setSkuSearch(e.target.value);
//                     setShowSearchResults(true);
//                   }}
//                 />
//                 {skuSearch && (
//                   <button
//                     className="absolute inset-y-0 right-0 pr-2 flex items-center"
//                     onClick={() => setSkuSearch("")}
//                   >
//                     <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-500" />
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="col-span-1">
//               <label className="block text-xs font-medium text-gray-700 mb-1">
//                 Product Clusters
//               </label>
//               <div className="relative rounded-md">
//                 <input
//                   type="text"
//                   placeholder="Buscar por Cluster ID"
//                   className="block w-full pl-3 pr-8 py-1.5 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   value={clusterIdSearch}
//                   onChange={(e) => {
//                     setClusterIdSearch(e.target.value);
//                     setShowSearchResults(true);
//                   }}
//                 />
//                 {clusterIdSearch && (
//                   <button
//                     className="absolute inset-y-0 right-0 pr-2 flex items-center"
//                     onClick={() => setClusterIdSearch("")}
//                   >
//                     <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-500" />
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="col-span-1">
//               <label className="block text-xs font-medium text-gray-700 mb-1">
//                 Ordenar por
//               </label>
//               <div className="flex">
//                 <select
//                   className="block w-full py-1.5 pl-3 pr-8 border border-gray-300 rounded-l-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                 >
//                   <option value="relevance">Relevancia</option>
//                   <option value="name">Nombre</option>
//                   <option value="price">Precio</option>
//                   <option value="rating">Calificación</option>
//                 </select>
//                 <button
//                   className="px-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-md flex items-center justify-center"
//                   // onClick={toggleSortOrder}
//                 >
//                   <ArrowUpDown className="h-4 w-4 text-gray-500" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Filtros avanzados */}
//         {showAdvancedFilters && (
//           <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               {/* Rango de precios */}
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   Rango de precio
//                 </label>
//                 <div className="flex items-center space-x-2">
//                   <div className="relative rounded-md flex-1">
//                     <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
//                       $
//                     </span>
//                     <input
//                       type="number"
//                       placeholder="Min"
//                       className="block w-full pl-7 pr-3 py-1.5 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                       value={minPrice !== null ? minPrice : ""}
//                       onChange={(e) =>
//                         setMinPrice(
//                           e.target.value === "" ? null : Number(e.target.value)
//                         )
//                       }
//                     />
//                   </div>
//                   <span className="text-gray-500">—</span>
//                   <div className="relative rounded-md flex-1">
//                     <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
//                       $
//                     </span>
//                     <input
//                       type="number"
//                       placeholder="Max"
//                       className="block w-full pl-7 pr-3 py-1.5 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                       value={maxPrice !== null ? maxPrice : ""}
//                       onChange={(e) =>
//                         setMaxPrice(
//                           e.target.value === "" ? null : Number(e.target.value)
//                         )
//                       }
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Disponibilidad */}
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   Disponibilidad
//                 </label>
//                 <select
//                   className="block w-full py-1.5 pl-3 pr-10 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                   value={
//                     availabilityFilter === null
//                       ? ""
//                       : availabilityFilter
//                         ? "available"
//                         : "unavailable"
//                   }
//                   onChange={(e) => {
//                     if (e.target.value === "") {
//                       setAvailabilityFilter(null);
//                     } else {
//                       setAvailabilityFilter(e.target.value === "available");
//                     }
//                   }}
//                 >
//                   <option value="">Todos</option>
//                   <option value="available">Disponible</option>
//                   <option value="unavailable">No disponible</option>
//                 </select>
//               </div>

//               {/* Spacer para alinear correctamente la cuadrícula */}
//               <div className="hidden md:block"></div>

//               {/* Buscador de brands */}
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   Marcas
//                   {selectedBrands.length > 0 && (
//                     <span className="ml-1 text-xs text-indigo-600">
//                       ({selectedBrands.length} seleccionadas)
//                     </span>
//                   )}
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Buscar marcas..."
//                     className="block w-full pl-3 pr-8 py-1.5 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                     value={brandSearch}
//                     onChange={(e) => setBrandSearch(e.target.value)}
//                   />
//                   {brandSearch && (
//                     <button
//                       className="absolute inset-y-0 right-0 pr-2 flex items-center"
//                       onClick={() => setBrandSearch("")}
//                     >
//                       <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-500" />
//                     </button>
//                   )}
//                 </div>
//                 {filteredBrands.length > 0 && (
//                   <div className="mt-1 border border-gray-200 rounded-md bg-white max-h-40 overflow-y-auto">
//                     {filteredBrands.map((brand) => (
//                       <div
//                         key={brand.id}
//                         className="flex items-center px-3 py-1.5 hover:bg-gray-50"
//                       >
//                         <input
//                           type="checkbox"
//                           id={`brand-${brand.id}`}
//                           className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
//                           checked={selectedBrands.includes(brand.name)}
//                           onChange={() => toggleBrand(brand.name)}
//                         />
//                         <label
//                           htmlFor={`brand-${brand.id}`}
//                           className="ml-2 block text-sm text-gray-700 cursor-pointer"
//                         >
//                           {brand.name}
//                         </label>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Buscador de sellers */}
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   Vendedores
//                   {selectedSellers.length > 0 && (
//                     <span className="ml-1 text-xs text-indigo-600">
//                       ({selectedSellers.length} seleccionados)
//                     </span>
//                   )}
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Buscar vendedores..."
//                     className="block w-full pl-3 pr-8 py-1.5 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                     value={sellerSearch}
//                     onChange={(e) => setSellerSearch(e.target.value)}
//                   />
//                   {sellerSearch && (
//                     <button
//                       className="absolute inset-y-0 right-0 pr-2 flex items-center"
//                       onClick={() => setSellerSearch("")}
//                     >
//                       <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-500" />
//                     </button>
//                   )}
//                 </div>
//                 {filteredSellers.length > 0 && (
//                   <div className="mt-1 border border-gray-200 rounded-md bg-white max-h-40 overflow-y-auto">
//                     {filteredSellers.map((seller) => (
//                       <div
//                         key={seller.id}
//                         className="flex items-center px-3 py-1.5 hover:bg-gray-50"
//                       >
//                         <input
//                           type="checkbox"
//                           id={`seller-${seller.id}`}
//                           className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
//                           checked={selectedSellers.includes(seller.name)}
//                           onChange={() => toggleSeller(seller.name)}
//                         />
//                         <label
//                           htmlFor={`seller-${seller.id}`}
//                           className="ml-2 block text-sm text-gray-700 cursor-pointer"
//                         >
//                           {seller.name}
//                         </label>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Buscador de categorías */}
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   Categorías principales
//                   {selectedCategories.length > 0 && (
//                     <span className="ml-1 text-xs text-indigo-600">
//                       ({selectedCategories.length} seleccionadas)
//                     </span>
//                   )}
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Buscar categorías..."
//                     className="block w-full pl-3 pr-8 py-1.5 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                     value={categorySearch}
//                     onChange={(e) => setCategorySearch(e.target.value)}
//                   />
//                   {categorySearch && (
//                     <button
//                       className="absolute inset-y-0 right-0 pr-2 flex items-center"
//                       onClick={() => setCategorySearch("")}
//                     >
//                       <X className="h-3.5 w-3.5 text-gray-400 hover:text-gray-500" />
//                     </button>
//                   )}
//                 </div>
//                 {filteredCategories.length > 0 && (
//                   <div className="mt-1 border border-gray-200 rounded-md bg-white max-h-40 overflow-y-auto">
//                     {filteredCategories.map((category) => (
//                       <div
//                         key={category.id}
//                         className="flex items-center px-3 py-1.5 hover:bg-gray-50"
//                       >
//                         <input
//                           type="checkbox"
//                           id={`category-${category.id}`}
//                           className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
//                           checked={selectedCategories.includes(
//                             category.name.toLowerCase()
//                           )}
//                           onChange={() =>
//                             toggleCategory(category.name.toLowerCase())
//                           }
//                         />
//                         <label
//                           htmlFor={`category-${category.id}`}
//                           className="ml-2 block text-sm text-gray-700 cursor-pointer"
//                         >
//                           {category.name}
//                         </label>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}

//         {showSearchResults && (
//           <div className="p-4">
//             {searchResults.length > 0 ? (
//               <div>
//                 <div className="flex items-center justify-between mb-3">
//                   <h3 className="text-sm font-medium text-gray-700">
//                     Resultados ({searchResults.length})
//                   </h3>
//                 </div>

//                 {viewMode === "grid" ? (
//                   <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
//                     {searchResults.map((product) => (
//                       <div
//                         key={product.id}
//                         className="border border-gray-200 rounded-lg overflow-hidden flex flex-col hover:shadow-md transition-shadow"
//                       >
//                         <div className="aspect-square overflow-hidden bg-gray-100 relative group">
//                           {product.discount > 0 && (
//                             <div className="absolute top-2 left-2 z-10">
//                               <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
//                                 -{product.discount}%
//                               </span>
//                             </div>
//                           )}
//                           <img
//                             src={product.image}
//                             alt={product.name}
//                             className="object-cover w-full h-full transition-transform group-hover:scale-105"
//                           />
//                           {!product.available && (
//                             <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
//                               <span className="px-2 py-1 bg-red-600 text-white text-xs font-medium rounded">
//                                 No disponible
//                               </span>
//                             </div>
//                           )}

//                           <button
//                             className="absolute bottom-2 right-2 p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full"
//                             onClick={() => addProduct(product)}
//                           >
//                             <PlusCircle className="w-4 h-4" />
//                           </button>
//                         </div>

//                         <div className="px-3 py-2 flex-1 flex flex-col">
//                           <span className="text-xs text-gray-500 mb-1">
//                             {product.sku}
//                           </span>
//                           <h4 className="text-sm font-medium line-clamp-2 flex-1">
//                             {product.name}
//                           </h4>

//                           <div className="flex items-center mt-1 mb-0.5">
//                             <div className="flex items-center">
//                               {[...Array(5)].map((_, i) => (
//                                 <Star
//                                   key={i}
//                                   fill={
//                                     i < Math.floor(product.rating || 0)
//                                       ? "currentColor"
//                                       : "none"
//                                   }
//                                   className={`w-3 h-3 ${i < Math.floor(product.rating || 0) ? "text-amber-400" : "text-gray-300"}`}
//                                 />
//                               ))}
//                             </div>
//                             <span className="text-xs text-gray-500 ml-1">
//                               {product.rating}
//                             </span>
//                           </div>

//                           <div className="flex justify-between items-center mt-1">
//                             <span className="text-sm font-semibold">
//                               {product.price}
//                             </span>
//                             <span className="text-xs text-gray-500 capitalize">
//                               {product.category}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="border border-gray-200 rounded-lg overflow-hidden divide-y divide-gray-200">
//                     {searchResults.map((product) => (
//                       <div
//                         key={product.id}
//                         className="px-4 py-3 flex items-center hover:bg-gray-50"
//                       >
//                         <div className="relative flex-shrink-0 mr-4">
//                           {product.discount > 0 && (
//                             <div className="absolute -top-1 -left-1 z-10">
//                               <span className="bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
//                                 -{product.discount}%
//                               </span>
//                             </div>
//                           )}
//                           <img
//                             src={product.image}
//                             alt={product.name}
//                             className="w-16 h-16 object-cover rounded-md border border-gray-200"
//                           />
//                           {!product.available && (
//                             <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-md">
//                               <span className="px-1 py-0.5 bg-red-600 text-white text-xs font-medium rounded">
//                                 No disponible
//                               </span>
//                             </div>
//                           )}
//                         </div>

//                         <div className="flex-1 min-w-0">
//                           <div className="flex items-center">
//                             <h4 className="text-sm font-medium text-gray-900 truncate">
//                               {product.name}
//                             </h4>
//                             {product.brand && (
//                               <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
//                                 {product.brand}
//                               </span>
//                             )}
//                           </div>

//                           <div className="mt-1 flex items-center">
//                             <div className="text-xs text-gray-500 mr-3">
//                               <span className="font-medium">ID:</span>{" "}
//                               {product.productId}
//                             </div>
//                             <div className="text-xs text-gray-500 mr-3">
//                               <span className="font-medium">SKU:</span>{" "}
//                               {product.sku}
//                             </div>
//                             <div className="text-xs text-gray-500">
//                               <span className="font-medium">Vendedor:</span>{" "}
//                               {product.seller}
//                             </div>
//                           </div>

//                           <div className="mt-1 flex items-center text-sm">
//                             <span className="font-medium text-gray-900 mr-3">
//                               {product.price}
//                             </span>
//                             <div className="flex items-center mr-3">
//                               {[...Array(5)].map((_, i) => (
//                                 <Star
//                                   key={i}
//                                   fill={
//                                     i < Math.floor(product.rating || 0)
//                                       ? "currentColor"
//                                       : "none"
//                                   }
//                                   className={`w-3 h-3 ${i < Math.floor(product.rating || 0) ? "text-amber-400" : "text-gray-300"}`}
//                                 />
//                               ))}
//                               <span className="text-xs text-gray-500 ml-1">
//                                 {product.rating}
//                               </span>
//                             </div>
//                             {product.category && (
//                               <span className="text-xs bg-gray-100 text-gray-800 px-2 py-0.5 rounded capitalize">
//                                 {product.category}
//                               </span>
//                             )}
//                             {!product.available && (
//                               <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
//                                 No disponible
//                               </span>
//                             )}
//                           </div>
//                         </div>

//                         <button
//                           className="ml-4 flex-shrink-0 p-2 text-indigo-600 hover:bg-indigo-50 rounded-full"
//                           onClick={() => addProduct(product)}
//                         >
//                           <PlusCircle className="w-5 h-5" />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <div className="py-8 px-4 text-center">
//                 <div className="flex flex-col items-center">
//                   <AlertCircle className="w-10 h-10 text-gray-400 mb-3" />
//                   <h3 className="text-sm font-medium text-gray-900 mb-1">
//                     No se encontraron productos
//                   </h3>
//                   <p className="text-xs text-gray-500">
//                     Prueba con otros términos de búsqueda o ajusta los filtros
//                   </p>
//                   {(searchTerm ||
//                     productIdSearch ||
//                     skuSearch ||
//                     clusterIdSearch ||
//                     selectedBrands.length > 0 ||
//                     selectedSellers.length > 0 ||
//                     selectedCategories.length > 0 ||
//                     minPrice !== null ||
//                     maxPrice !== null ||
//                     availabilityFilter !== null) && (
//                     <button
//                       className="mt-3 inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//                       onClick={clearAllFilters}
//                     >
//                       <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
//                       Limpiar filtros
//                     </button>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Lista de productos seleccionados */}
//       <div className="bg-white shadow rounded-lg border border-gray-200">
//         <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
//           <h3 className="text-sm font-medium text-gray-700">
//             Productos seleccionados ({selectedProducts.length})
//           </h3>
//           <div className="text-xs text-gray-500">
//             Arrastra para cambiar el orden
//           </div>
//         </div>

//         <div className="divide-y divide-gray-200">
//           {selectedProducts.length === 0 ? (
//             <div className="p-8 text-center">
//               <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
//                 <Package className="h-6 w-6 text-gray-400" />
//               </div>
//               <h3 className="text-sm font-medium text-gray-900 mb-1">
//                 No hay productos seleccionados
//               </h3>
//               <p className="text-xs text-gray-500">
//                 Usa el buscador de arriba para añadir productos a tu colección
//               </p>
//             </div>
//           ) : (
//             <ul className="max-h-96 overflow-y-auto">
//               {selectedProducts.map((product, index) => (
//                 <li
//                   key={product.id}
//                   className="px-4 py-3 flex items-center hover:bg-gray-50"
//                 >
//                   <button className="mr-3 flex-shrink-0 cursor-move text-gray-400 hover:text-gray-500">
//                     <svg
//                       className="h-5 w-5"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                       xmlns="http://www.w3.org/2000/svg"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M4 8h16M4 16h16"
//                       ></path>
//                     </svg>
//                   </button>
//                   <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-gray-100 text-gray-800 text-xs font-medium mr-3 flex-shrink-0">
//                     {index + 1}
//                   </span>
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     className="h-12 w-12 rounded-md object-cover mr-3 flex-shrink-0"
//                   />
//                   <div className="min-w-0 flex-1">
//                     <div className="flex items-center">
//                       <p className="text-sm font-medium text-gray-900 truncate">
//                         {product.name}
//                       </p>
//                       {product.brand && (
//                         <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
//                           {product.brand}
//                         </span>
//                       )}
//                     </div>
//                     <div className="flex items-center">
//                       <p className="text-sm text-gray-500 mr-2">
//                         {product.price}
//                       </p>
//                       <div className="flex items-center mr-2">
//                         {[...Array(5)].map((_, i) => (
//                           <Star
//                             key={i}
//                             fill={
//                               i < Math.floor(product.rating || 0)
//                                 ? "currentColor"
//                                 : "none"
//                             }
//                             className={`w-3 h-3 ${i < Math.floor(product.rating || 0) ? "text-amber-400" : "text-gray-300"}`}
//                           />
//                         ))}
//                       </div>
//                       {product.category && (
//                         <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 capitalize">
//                           {product.category}
//                         </span>
//                       )}
//                       {!product.available && (
//                         <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
//                           No disponible
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                   <button
//                     className="ml-2 flex-shrink-0 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full"
//                     onClick={() => removeProduct(product.id)}
//                   >
//                     <X className="h-4 w-4" />
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex justify-between">
//           <button
//             className="text-sm text-gray-600 hover:text-gray-800 flex items-center"
//             onClick={() => setShowSearchResults(true)}
//           >
//             <PlusCircle className="w-4 h-4 mr-1" />
//             Agregar más productos
//           </button>

//           {selectedProducts.length > 0 && (
//             <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
//               Guardar orden
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// function Banners() {
//   const [desktopBanner, setDesktopBanner] = useState("");
//   const [mobileBanner, setMobileBanner] = useState("");
//   const [bannerPreviewHover, setBannerPreviewHover] = useState(false);
//   const [activeBannerTab, setActiveBannerTab] = useState("desktop");

//   return (
//     <div className="p-4">
//       <div className="flex items-center mb-4">
//         <Image className="w-5 h-5 text-indigo-600 mr-2" />
//         <h2 className="text-base font-medium text-gray-900">
//           Banners de Colección
//         </h2>
//       </div>
//       <p className="text-sm text-gray-500 mb-6">
//         Personaliza la apariencia de tu colección con banners para diferentes
//         dispositivos.
//       </p>

//       <div className="mb-5 border-b border-gray-200">
//         <nav className="-mb-px flex space-x-6" aria-label="Tabs">
//           {[
//             {
//               id: "desktop",
//               label: "Desktop",
//               icon: <Monitor className="w-4 h-4 mr-1.5" />,
//             },
//             {
//               id: "mobile",
//               label: "Mobile",
//               icon: <Smartphone className="w-4 h-4 mr-1.5" />,
//             },
//           ].map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveBannerTab(tab.id)}
//               className={`flex items-center py-3 px-1 font-medium text-sm border-b-2 ${
//                 activeBannerTab === tab.id
//                   ? "border-indigo-500 text-indigo-600"
//                   : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//               }`}
//             >
//               {tab.icon}
//               {tab.label}
//             </button>
//           ))}
//         </nav>
//       </div>

//       <div className="bg-white rounded-lg overflow-hidden shadow">
//         {activeBannerTab === "desktop" && (
//           <div className="p-5">
//             <div className="flex items-center mb-4">
//               <div className="flex-1">
//                 <h3 className="text-base font-medium text-gray-900">
//                   Banner para Escritorio
//                 </h3>
//                 <p className="text-sm text-gray-500 mt-1">
//                   Se mostrará en la parte superior de la colección en
//                   dispositivos de escritorio.
//                 </p>
//               </div>
//               <span className="inline-flex items-center px-3 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
//                 1920 x 400 px
//               </span>
//             </div>

//             {desktopBanner ? (
//               <div
//                 className="relative group rounded-lg overflow-hidden border border-gray-200"
//                 onMouseEnter={() => setBannerPreviewHover(true)}
//                 onMouseLeave={() => setBannerPreviewHover(false)}
//               >
//                 <img
//                   src={desktopBanner}
//                   alt="Desktop banner preview"
//                   className="w-full h-48 object-cover"
//                 />
//                 <div
//                   className={`absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-200 ${bannerPreviewHover ? "opacity-100" : "opacity-0"}`}
//                 >
//                   <div className="flex space-x-3">
//                     <button className="bg-white rounded-full p-2 text-gray-700 hover:text-gray-900 shadow-md">
//                       <svg
//                         className="h-5 w-5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
//                         />
//                       </svg>
//                     </button>
//                     <button
//                       className="bg-white rounded-full p-2 text-red-600 hover:text-red-700 shadow-md"
//                       onClick={() => removeBanner("desktop")}
//                     >
//                       <svg
//                         className="h-5 w-5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
//                         />
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50">
//                 <div className="flex flex-col items-center justify-center text-center">
//                   <Upload className="mx-auto h-12 w-12 text-gray-400" />
//                   <div className="mt-2">
//                     <p className="text-sm font-medium text-gray-900">
//                       Arrastra una imagen o haz clic para seleccionar
//                     </p>
//                     <p className="text-xs text-gray-500 mt-1">
//                       PNG, JPG o WEBP (máx. 3MB)
//                     </p>
//                   </div>
//                   <button
//                     className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//                     onClick={() => handleBannerUpload("desktop")}
//                   >
//                     <Upload className="mr-2 h-4 w-4" />
//                     Subir imagen
//                   </button>
//                 </div>
//               </div>
//             )}

//             <div className="mt-4 flex items-center justify-between">
//               <div className="flex items-center text-sm text-gray-500">
//                 <Info className="w-4 h-4 mr-1 text-gray-400" />
//                 <span>
//                   Se recomienda usar imágenes de alta calidad para mejor
//                   apariencia
//                 </span>
//               </div>

//               {desktopBanner && (
//                 <span className="inline-flex items-center text-sm text-green-600">
//                   <Check className="w-4 h-4 mr-1" />
//                   Imagen cargada correctamente
//                 </span>
//               )}
//             </div>
//           </div>
//         )}

//         {activeBannerTab === "mobile" && (
//           <div className="p-5">
//             <div className="flex items-center mb-4">
//               <div className="flex-1">
//                 <h3 className="text-base font-medium text-gray-900">
//                   Banner para Móvil
//                 </h3>
//                 <p className="text-sm text-gray-500 mt-1">
//                   Se mostrará en la parte superior de la colección en
//                   dispositivos móviles.
//                 </p>
//               </div>
//               <span className="inline-flex items-center px-3 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
//                 640 x 400 px
//               </span>
//             </div>

//             {mobileBanner ? (
//               <div
//                 className="relative group rounded-lg overflow-hidden border border-gray-200 max-w-xs mx-auto"
//                 onMouseEnter={() => setBannerPreviewHover(true)}
//                 onMouseLeave={() => setBannerPreviewHover(false)}
//               >
//                 <img
//                   src={mobileBanner}
//                   alt="Mobile banner preview"
//                   className="w-full h-48 object-cover"
//                 />
//                 <div
//                   className={`absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-200 ${bannerPreviewHover ? "opacity-100" : "opacity-0"}`}
//                 >
//                   <div className="flex space-x-3">
//                     <button className="bg-white rounded-full p-2 text-gray-700 hover:text-gray-900 shadow-md">
//                       <svg
//                         className="h-5 w-5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
//                         />
//                       </svg>
//                     </button>
//                     <button
//                       className="bg-white rounded-full p-2 text-red-600 hover:text-red-700 shadow-md"
//                       onClick={() => removeBanner("mobile")}
//                     >
//                       <svg
//                         className="h-5 w-5"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
//                         />
//                       </svg>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50 max-w-xs mx-auto">
//                 <div className="flex flex-col items-center justify-center text-center">
//                   <Upload className="mx-auto h-12 w-12 text-gray-400" />
//                   <div className="mt-2">
//                     <p className="text-sm font-medium text-gray-900">
//                       Arrastra una imagen o haz clic para seleccionar
//                     </p>
//                     <p className="text-xs text-gray-500 mt-1">
//                       PNG, JPG o WEBP (máx. 3MB)
//                     </p>
//                   </div>
//                   <button
//                     className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//                     onClick={() => handleBannerUpload("mobile")}
//                   >
//                     <Upload className="mr-2 h-4 w-4" />
//                     Subir imagen
//                   </button>
//                 </div>
//               </div>
//             )}

//             <div className="mt-4 flex items-center justify-between">
//               <div className="flex items-center text-sm text-gray-500">
//                 <Info className="w-4 h-4 mr-1 text-gray-400" />
//                 <span>
//                   Optimiza la imagen para dispositivos móviles para mejor
//                   rendimiento
//                 </span>
//               </div>

//               {mobileBanner && (
//                 <span className="inline-flex items-center text-sm text-green-600">
//                   <Check className="w-4 h-4 mr-1" />
//                   Imagen cargada correctamente
//                 </span>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="px-5 py-4 bg-gray-50 border-t border-gray-200">
//           <div className="flex justify-between items-center">
//             <p className="text-xs text-gray-500">
//               Los banners ayudan a destacar tu colección y mejorar la
//               experiencia visual
//             </p>

//             <div className="flex space-x-3">
//               {(desktopBanner || mobileBanner) && (
//                 <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-md text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
//                   Cancelar
//                 </button>
//               )}

//               <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
//                 Guardar cambios
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Preview() {
//   const [activePreviewTab, setActivePreviewTab] = useState("preview");

//   return (
//     <div className="h-[calc(100vh-8.5rem)] overflow-y-auto p-4">
//       {!contentGenerated ? (
//         <div className="flex flex-col items-center justify-center py-10">
//           <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 mb-4">
//             <svg
//               className="w-8 h-8 text-gray-400"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="1.5"
//                 d="M12 15v2m0 0v2m0-2h2m-2 0H10m9-7h2m0 0v2m0-2v-2m-2 2h-2m5 5v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-10a2 2 0 012-2h8m4 0l3 3m0 0l-3 3m3-3H9"
//               ></path>
//             </svg>
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-2">
//             Vista previa no disponible
//           </h3>
//           <p className="text-sm text-gray-500 text-center max-w-md">
//             Para ver una previsualización del contenido, primero debes generarlo
//             haciendo clic en el botón "Generar Contenido".
//           </p>
//           <button
//             className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm font-medium flex items-center"
//             onClick={handleGenerateContent}
//           >
//             <Zap className="w-4 h-4 mr-2" />
//             Generar Contenido
//           </button>
//         </div>
//       ) : (
//         <div>
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center">
//               <PanelTop className="w-5 h-5 text-indigo-600 mr-2" />
//               <h2 className="text-base font-medium text-gray-900">
//                 Vista Previa del Contenido
//               </h2>
//             </div>
//             <div className="flex space-x-2">
//               <div className="border border-gray-300 rounded-md overflow-hidden flex">
//                 <button
//                   className={`px-3 py-1.5 text-sm ${activePreviewTab === "preview" ? "bg-indigo-600 text-white" : "bg-white text-gray-700"}`}
//                   onClick={() => setActivePreviewTab("preview")}
//                 >
//                   Vista Previa
//                 </button>
//                 <button
//                   className={`px-3 py-1.5 text-sm ${activePreviewTab === "edit" ? "bg-indigo-600 text-white" : "bg-white text-gray-700"}`}
//                   onClick={() => setActivePreviewTab("edit")}
//                 >
//                   Editar
//                 </button>
//               </div>
//               {activePreviewTab === "edit" && editingContent && (
//                 <button
//                   className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
//                   onClick={saveContentEdits}
//                 >
//                   <Save className="w-4 h-4 mr-1.5" />
//                   Guardar Cambios
//                 </button>
//               )}
//             </div>
//           </div>

//           {activePreviewTab === "preview" && (
//             <div className="bg-white shadow rounded-lg overflow-hidden">
//               {/* Simulación del sitio de comercio electrónico */}

//               {/* Banner */}
//               {desktopBanner && (
//                 <div className="w-full h-40 md:h-64 relative">
//                   <img
//                     src={desktopBanner}
//                     alt="Banner de colección"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               )}

//               {/* Título y texto para SEO por voz */}
//               <div className="px-4 py-6 border-b border-gray-200">
//                 <h1 className="text-center text-3xl font-bold text-gray-900 uppercase tracking-wide mb-4">
//                   {editingContent?.mainTitle || "FRUTAS Y VERDURAS"}
//                 </h1>
//                 <p className="text-gray-600 max-w-4xl mx-auto text-base leading-relaxed">
//                   {editingContent?.voiceSearch ||
//                     "¿Buscas frutas y verduras de alta calidad a precios irresistibles? Descubre nuestra oferta de productos frescos con tecnología de refrigeración avanzada y la mejor selección. Disfruta de una experiencia inigualable gracias a la calidad de nuestros alimentos frescos. Encuentra los mejores productos para ti en nuestra tienda. ¡Aprovecha estas ofertas ahora!"}
//                 </p>
//               </div>

//               {/* Productos */}
//               <div className="px-4 py-6 border-b border-gray-200">
//                 <div className="flex justify-between items-center mb-4">
//                   <h2 className="text-lg font-medium text-gray-900">
//                     Productos destacados
//                   </h2>
//                   <div className="flex items-center space-x-2 text-sm">
//                     <span className="text-gray-500">
//                       Mostrando {selectedProducts.length} productos
//                     </span>
//                     <div className="border border-gray-300 rounded-md p-1 flex items-center text-gray-500">
//                       <Grid className="w-4 h-4" />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
//                   {selectedProducts.map((product) => (
//                     <div
//                       key={product.id}
//                       className="border border-gray-200 rounded-lg overflow-hidden flex flex-col hover:shadow-md transition-shadow"
//                     >
//                       <div className="aspect-square overflow-hidden bg-gray-100 relative">
//                         {product.discount > 0 && (
//                           <div className="absolute top-2 left-2 z-10">
//                             <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
//                               -{product.discount}%
//                             </span>
//                           </div>
//                         )}
//                         <img
//                           src={product.image}
//                           alt={product.name}
//                           className="object-cover w-full h-full"
//                         />
//                         {!product.available && (
//                           <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
//                             <span className="px-2 py-1 bg-red-600 text-white text-xs font-medium rounded">
//                               No disponible
//                             </span>
//                           </div>
//                         )}
//                       </div>

//                       <div className="px-3 py-2 flex-1 flex flex-col">
//                         <span className="text-xs text-gray-500 mb-1">
//                           {product.sku}
//                         </span>
//                         <h4 className="text-sm font-medium line-clamp-2 flex-1">
//                           {product.name}
//                         </h4>

//                         <div className="flex items-center mt-1 mb-0.5">
//                           <div className="flex items-center">
//                             {[...Array(5)].map((_, i) => (
//                               <Star
//                                 key={i}
//                                 fill={
//                                   i < Math.floor(product.rating || 0)
//                                     ? "currentColor"
//                                     : "none"
//                                 }
//                                 className={`w-3 h-3 ${i < Math.floor(product.rating || 0) ? "text-amber-400" : "text-gray-300"}`}
//                               />
//                             ))}
//                           </div>
//                         </div>

//                         <div className="flex justify-between items-center mt-1">
//                           <span className="text-sm font-semibold">
//                             {product.price}
//                           </span>
//                           <button className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-full">
//                             <ShoppingCart className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Contenido principal */}
//               <div className="px-6 py-8 border-b border-gray-200">
//                 <div className="max-w-3xl mx-auto">
//                   {editingContent?.sections?.map((section, idx) => (
//                     <div key={idx} className="mb-8">
//                       <h2 className="text-xl font-bold text-gray-900 mb-3">
//                         {section.title}
//                       </h2>
//                       {section.type === "text" && (
//                         <p className="text-gray-600 mb-4 leading-relaxed">
//                           {section.content}
//                         </p>
//                       )}

//                       {section.type === "bullets" && section.items && (
//                         <ul className="list-disc pl-5 space-y-2 text-gray-600">
//                           {section.items.map((item, itemIdx) => (
//                             <li key={itemIdx}>{item}</li>
//                           ))}
//                         </ul>
//                       )}

//                       {section.type === "steps" && section.items && (
//                         <ol className="list-decimal pl-5 space-y-2 text-gray-600">
//                           {section.items.map((item, itemIdx) => (
//                             <li key={itemIdx} className="pl-1">
//                               {item}
//                             </li>
//                           ))}
//                         </ol>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* FAQ */}
//               <div className="px-6 py-8 border-b border-gray-200 bg-gray-50">
//                 <div className="max-w-3xl mx-auto">
//                   <h2 className="text-xl font-bold text-gray-900 mb-6">
//                     Preguntas Frecuentes
//                   </h2>

//                   <div className="space-y-4">
//                     {editingContent?.faqs?.map((faq, idx) => (
//                       <div
//                         key={idx}
//                         className="bg-white p-4 rounded-lg shadow-sm"
//                       >
//                         <h3 className="text-gray-900 font-medium flex items-center">
//                           <FileQuestion className="w-5 h-5 text-indigo-600 mr-2" />
//                           {faq.question}
//                         </h3>
//                         <p className="mt-2 text-gray-600">{faq.answer}</p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Enlaces relacionados */}
//               {editingContent?.relatedPages &&
//                 editingContent.relatedPages.length > 0 && (
//                   <div className="px-6 py-6 border-b border-gray-200">
//                     <div className="max-w-3xl mx-auto">
//                       <h2 className="text-lg font-medium text-gray-900 mb-4">
//                         Páginas Recomendadas
//                       </h2>
//                       <ul className="space-y-2">
//                         {editingContent.relatedPages.map((page, idx) => (
//                           <li key={idx}>
//                             <a
//                               href={page.url}
//                               className="text-indigo-600 hover:text-indigo-800 flex items-center"
//                             >
//                               <ArrowRight className="w-4 h-4 mr-1.5" />
//                               {page.title}
//                             </a>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 )}

//               {/* Snippet / Position 0 */}
//               <div className="px-6 py-6">
//                 <div className="max-w-3xl mx-auto">
//                   <div className="rounded-lg bg-gray-100 p-4 border border-gray-200">
//                     <div className="flex items-start">
//                       <div className="flex-shrink-0 p-1">
//                         <HelpCircle className="h-5 w-5 text-indigo-600" />
//                       </div>
//                       <div className="ml-3">
//                         <h3 className="text-sm font-medium text-gray-900">
//                           Snippet (Posición 0)
//                         </h3>
//                         <div className="mt-2 text-sm text-gray-500">
//                           <p>
//                             {editingContent?.snippet ||
//                               "Las frutas y verduras frescas son esenciales para una alimentación saludable. Ricas en vitaminas, minerales, fibra y antioxidantes, estos alimentos contribuyen a fortalecer el sistema inmunológico, mejorar la digestión y reducir el riesgo de enfermedades crónicas. Para conservar sus propiedades, es recomendable almacenarlas correctamente y consumirlas en su punto óptimo de maduración."}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Meta información (no visible normalmente) */}
//                   <div className="mt-4 rounded-lg bg-gray-100 p-4 border border-gray-200">
//                     <div className="flex items-start">
//                       <div className="flex-shrink-0 p-1">
//                         <FileText className="h-5 w-5 text-indigo-600" />
//                       </div>
//                       <div className="ml-3">
//                         <h3 className="text-sm font-medium text-gray-900">
//                           Meta SEO (No visible para usuarios)
//                         </h3>
//                         <div className="mt-2 space-y-2">
//                           <div>
//                             <span className="text-xs font-medium text-gray-500 block">
//                               Meta Título:
//                             </span>
//                             <p className="text-sm text-gray-900">
//                               {editingContent?.metaTitle ||
//                                 "Frutas y Verduras Frescas - Compra Online con Entrega a Domicilio"}
//                             </p>
//                           </div>
//                           <div>
//                             <span className="text-xs font-medium text-gray-500 block">
//                               Meta Descripción:
//                             </span>
//                             <p className="text-sm text-gray-900">
//                               {editingContent?.metaDescription ||
//                                 "Encuentra las mejores frutas y verduras frescas seleccionadas para ti. Amplio catálogo, precios increíbles y entrega a domicilio en 24 horas. ¡Compra ahora!"}
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {activePreviewTab === "edit" && editingContent && (
//             <div className="space-y-6">
//               {/* Editor para meta información */}
//               <div className="bg-white shadow rounded-lg overflow-hidden">
//                 <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
//                   <h3 className="text-lg font-medium text-gray-900">
//                     Meta SEO
//                   </h3>
//                 </div>
//                 <div className="p-4 space-y-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Meta Título
//                     </label>
//                     <input
//                       type="text"
//                       className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                       value={editingContent.metaTitle || ""}
//                       onChange={(e) =>
//                         handleContentChange("metaTitle", e.target.value)
//                       }
//                     />
//                     <p className="mt-1 text-xs text-gray-500">
//                       Recomendado: 50-60 caracteres
//                     </p>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Meta Descripción
//                     </label>
//                     <textarea
//                       rows={2}
//                       className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                       value={editingContent.metaDescription || ""}
//                       onChange={(e) =>
//                         handleContentChange("metaDescription", e.target.value)
//                       }
//                     ></textarea>
//                     <p className="mt-1 text-xs text-gray-500">
//                       Recomendado: 150-160 caracteres
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Editor para título principal y texto para búsqueda por voz */}
//               <div className="bg-white shadow rounded-lg overflow-hidden">
//                 <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
//                   <h3 className="text-lg font-medium text-gray-900">
//                     Título y Búsqueda por Voz
//                   </h3>
//                 </div>
//                 <div className="p-4 space-y-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Título Principal
//                     </label>
//                     <input
//                       type="text"
//                       className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                       value={editingContent.mainTitle || ""}
//                       onChange={(e) =>
//                         handleContentChange("mainTitle", e.target.value)
//                       }
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Texto para Búsqueda por Voz
//                     </label>
//                     <textarea
//                       rows={4}
//                       className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                       value={editingContent.voiceSearch || ""}
//                       onChange={(e) =>
//                         handleContentChange("voiceSearch", e.target.value)
//                       }
//                     ></textarea>
//                     <p className="mt-1 text-xs text-gray-500">
//                       Este texto está optimizado para consultas de búsqueda por
//                       voz y aparece en la parte superior de la página
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Editor para secciones de contenido */}
//               <div className="bg-white shadow rounded-lg overflow-hidden">
//                 <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
//                   <h3 className="text-lg font-medium text-gray-900">
//                     Secciones de Contenido
//                   </h3>
//                   <button
//                     className="text-sm text-indigo-600 hover:text-indigo-900 flex items-center"
//                     onClick={addNewSection}
//                   >
//                     <Plus className="w-4 h-4 mr-1" />
//                     Añadir sección
//                   </button>
//                 </div>
//                 <div className="divide-y divide-gray-200">
//                   {editingContent.sections?.map((section, index) => (
//                     <div key={index} className="p-4 space-y-4">
//                       <div className="flex justify-between">
//                         <h4 className="text-md font-medium text-gray-900">
//                           Sección {index + 1}
//                         </h4>
//                         <button
//                           className="text-sm text-red-600 hover:text-red-900 flex items-center"
//                           onClick={() => removeSection(index)}
//                         >
//                           <Trash2 className="w-4 h-4 mr-1" />
//                           Eliminar
//                         </button>
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Título de sección
//                         </label>
//                         <input
//                           type="text"
//                           className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                           value={section.title}
//                           onChange={(e) =>
//                             handleSectionChange(index, "title", e.target.value)
//                           }
//                         />
//                       </div>

//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Tipo de contenido
//                         </label>
//                         <select
//                           className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                           value={section.type}
//                           onChange={(e) =>
//                             handleSectionChange(index, "type", e.target.value)
//                           }
//                         >
//                           <option value="text">Texto</option>
//                           <option value="bullets">Lista con viñetas</option>
//                           <option value="steps">Pasos numerados</option>
//                         </select>
//                       </div>

//                       {section.type === "text" && (
//                         <div>
//                           <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Contenido
//                           </label>
//                           <textarea
//                             rows={4}
//                             className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                             value={section.content}
//                             onChange={(e) =>
//                               handleSectionChange(
//                                 index,
//                                 "content",
//                                 e.target.value
//                               )
//                             }
//                           ></textarea>
//                         </div>
//                       )}

//                       {(section.type === "bullets" ||
//                         section.type === "steps") && (
//                         <div>
//                           <div className="flex justify-between items-center mb-2">
//                             <label className="block text-sm font-medium text-gray-700">
//                               Elementos
//                             </label>
//                             <button
//                               className="text-xs text-indigo-600 hover:text-indigo-900 flex items-center"
//                               onClick={() => addSectionItem(index)}
//                             >
//                               <Plus className="w-3 h-3 mr-1" />
//                               Añadir elemento
//                             </button>
//                           </div>
//                           {section.items?.map((item, itemIndex) => (
//                             <div
//                               key={itemIndex}
//                               className="flex items-center space-x-2 mb-2"
//                             >
//                               <input
//                                 type="text"
//                                 className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                                 value={item}
//                                 onChange={(e) =>
//                                   handleSectionItemChange(
//                                     index,
//                                     itemIndex,
//                                     e.target.value
//                                   )
//                                 }
//                               />
//                               <button
//                                 className="p-2 text-red-600 hover:text-red-900 rounded-md hover:bg-red-50"
//                                 onClick={() =>
//                                   removeSectionItem(index, itemIndex)
//                                 }
//                               >
//                                 <X className="w-4 h-4" />
//                               </button>
//                             </div>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Editor para Preguntas Frecuentes */}
//               <div className="bg-white shadow rounded-lg overflow-hidden">
//                 <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
//                   <h3 className="text-lg font-medium text-gray-900">
//                     Preguntas Frecuentes
//                   </h3>
//                   <button
//                     className="text-sm text-indigo-600 hover:text-indigo-900 flex items-center"
//                     onClick={addNewFaq}
//                   >
//                     <Plus className="w-4 h-4 mr-1" />
//                     Añadir FAQ
//                   </button>
//                 </div>
//                 <div className="divide-y divide-gray-200">
//                   {editingContent.faqs?.map((faq, index) => (
//                     <div key={index} className="p-4 space-y-4">
//                       <div className="flex justify-between">
//                         <h4 className="text-md font-medium text-gray-900">
//                           Pregunta {index + 1}
//                         </h4>
//                         <button
//                           className="text-sm text-red-600 hover:text-red-900 flex items-center"
//                           onClick={() => removeFaq(index)}
//                         >
//                           <Trash2 className="w-4 h-4 mr-1" />
//                           Eliminar
//                         </button>
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Pregunta
//                         </label>
//                         <input
//                           type="text"
//                           className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                           value={faq.question}
//                           onChange={(e) =>
//                             handleFaqChange(index, "question", e.target.value)
//                           }
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Respuesta
//                         </label>
//                         <textarea
//                           rows={3}
//                           className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                           value={faq.answer}
//                           onChange={(e) =>
//                             handleFaqChange(index, "answer", e.target.value)
//                           }
//                         ></textarea>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Editor para Enlaces Relacionados */}
//               <div className="bg-white shadow rounded-lg overflow-hidden">
//                 <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
//                   <h3 className="text-lg font-medium text-gray-900">
//                     Páginas Relacionadas
//                   </h3>
//                   <button
//                     className="text-sm text-indigo-600 hover:text-indigo-900 flex items-center"
//                     onClick={addNewRelatedPage}
//                   >
//                     <Plus className="w-4 h-4 mr-1" />
//                     Añadir enlace
//                   </button>
//                 </div>
//                 <div className="divide-y divide-gray-200">
//                   {editingContent.relatedPages?.map((page, index) => (
//                     <div key={index} className="p-4 space-y-4">
//                       <div className="flex justify-between">
//                         <h4 className="text-md font-medium text-gray-900">
//                           Enlace {index + 1}
//                         </h4>
//                         <button
//                           className="text-sm text-red-600 hover:text-red-900 flex items-center"
//                           onClick={() => removeRelatedPage(index)}
//                         >
//                           <Trash2 className="w-4 h-4 mr-1" />
//                           Eliminar
//                         </button>
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Título
//                         </label>
//                         <input
//                           type="text"
//                           className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                           value={page.title}
//                           onChange={(e) =>
//                             handleRelatedPageChange(
//                               index,
//                               "title",
//                               e.target.value
//                             )
//                           }
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           URL
//                         </label>
//                         <input
//                           type="text"
//                           className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                           value={page.url}
//                           onChange={(e) =>
//                             handleRelatedPageChange(
//                               index,
//                               "url",
//                               e.target.value
//                             )
//                           }
//                         />
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Editor para Snippet (Posición 0) */}
//               <div className="bg-white shadow rounded-lg overflow-hidden">
//                 <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
//                   <h3 className="text-lg font-medium text-gray-900">
//                     Snippet (Posición 0)
//                   </h3>
//                 </div>
//                 <div className="p-4">
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Contenido del Snippet
//                   </label>
//                   <textarea
//                     rows={4}
//                     className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                     value={editingContent.snippet || ""}
//                     onChange={(e) =>
//                       handleContentChange("snippet", e.target.value)
//                     }
//                   ></textarea>
//                   <p className="mt-1 text-xs text-gray-500">
//                     Este texto está optimizado para aparecer como "featured
//                     snippet" o "posición 0" en los resultados de búsqueda de
//                     Google.
//                   </p>
//                 </div>
//               </div>

//               {/* Botones de acción */}
//               <div className="flex justify-end space-x-3">
//                 <button
//                   className="px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//                   onClick={() => setActivePreviewTab("preview")}
//                 >
//                   Cancelar
//                 </button>
//                 <button
//                   className="px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//                   // onClick={saveContentEdits}
//                 >
//                   Guardar cambios
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
