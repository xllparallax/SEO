import { createFileRoute } from "@tanstack/react-router";
// import { createElement, useState } from "react";

export const Route = createFileRoute("/_seo/(recipes)/seo/recipes/generate")({
  component: () => {
    return <div>hello world</div>;
  },
});

// // @ts-check

// import {
//   ChevronLeft,
//   Tag,
//   Info,
//   Utensils,
//   Ban,
//   Scale,
//   Users,
//   Timer,
//   Heart,
//   Image as ImageIcon,
//   Youtube,
//   Settings,
//   Eye,
//   Upload,
//   Link,
//   Video,
//   Trash2,
//   ExternalLink,
//   CheckCircle2,
//   Plus,
//   X,
//   Search,
//   ShoppingCart,
//   FileText,
// } from "lucide-react";
// // import type { Recipe, Ingredient } from "../types/recipe";

// const steps = [
//   { id: "categoria", icon: Tag, label: "Categoría" },
//   { id: "nombre", icon: Info, label: "Nombre" },
//   { id: "ingredientes", icon: Utensils, label: "Ingredientes" },
//   { id: "restricciones", icon: Ban, label: "Restricciones" },
//   { id: "dificultad", icon: Scale, label: "Dificultad" },
//   { id: "porciones", icon: Users, label: "Porciones" },
//   { id: "tiempo", icon: Timer, label: "Tiempo" },
//   { id: "preferencias", icon: Heart, label: "Preferencias" },
//   { id: "imagen", icon: ImageIcon, label: "Imagen" },
//   { id: "video", icon: Youtube, label: "Video" },
//   { id: "metadatos", icon: Settings, label: "Meta Datos" },
//   { id: "preview", icon: FileText, label: "Vista Previa" },
//   { id: "productos", icon: ShoppingCart, label: "Productos" },
//   { id: "revision", icon: Eye, label: "Revisión" },
// ];

// // Mock marketplace products for demo
// const mockProducts = [
//   { id: "1", name: "Harina de Trigo", brand: "La Selecta", price: 2.99 },
//   { id: "2", name: "Huevos Orgánicos", brand: "Granja Feliz", price: 4.5 },
//   { id: "3", name: "Leche Entera", brand: "La Vaquita", price: 1.99 },
//   { id: "4", name: "Azúcar Blanca", brand: "Dulce Caña", price: 2.49 },
//   { id: "5", name: "Mantequilla", brand: "La Cremosa", price: 3.99 },
// ];

// function RecipeForm() {
//   const [currentStep, setCurrentStep] = useState("categoria");
//   const [completedSteps, setCompletedSteps] = useState<string[]>([]);
//   const [recipe, setRecipe] = useState<Partial<any>>({
//     name: "",
//     description: "",
//     category: "",
//     difficulty: "",
//     portions: 4,
//     time: 30,
//     ingredients: [],
//     preparation: [
//       {
//         step: 1,
//         title: "Preparación inicial",
//         description: ["Paso 1 de la preparación"],
//       },
//     ],
//     nutritionalInformation: {
//       proteins: { amount: 0, percentage: 0, unit: "g" },
//       fats: { amount: 0, percentage: 0, unit: "g" },
//       carbohydrates: { amount: 0, percentage: 0, unit: "g" },
//       calories: { amount: 0, percentage: 0, unit: "kcal" },
//     },
//   });
//   const [selectedImages, setSelectedImages] = useState<string[]>([]);
//   const [videoType, setVideoType] = useState<"upload" | "url">("url");
//   const [videoUrl, setVideoUrl] = useState("");
//   const [keywords, setKeywords] = useState<string[]>([]);
//   const [newKeyword, setNewKeyword] = useState("");
//   const [metaTitle, setMetaTitle] = useState("");
//   const [metaDescription, setMetaDescription] = useState("");

//   // New state for ingredients
//   const [newIngredient, setNewIngredient] = useState("");
//   const [newQuantity, setNewQuantity] = useState("");
//   const [ingredients, setIngredients] = useState<any[]>([]);
//   const [selectedIngredient, setSelectedIngredient] = useState<any | null>(
//     null
//   );
//   const [searchTerm, setSearchTerm] = useState("");

//   const isStepCompleted = (stepId: string) => completedSteps.includes(stepId);

//   const markStepAsCompleted = (stepId: string) => {
//     if (!completedSteps.includes(stepId)) {
//       setCompletedSteps([...completedSteps, stepId]);
//     }
//   };

//   const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files;
//     if (files) {
//       const newImages = Array.from(files).map((file) =>
//         URL.createObjectURL(file)
//       );
//       setSelectedImages([...selectedImages, ...newImages]);
//     }
//   };

//   const removeImage = (index: number) => {
//     setSelectedImages(selectedImages.filter((_, i) => i !== index));
//   };

//   const addKeyword = () => {
//     if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
//       setKeywords([...keywords, newKeyword.trim()]);
//       setNewKeyword("");
//       generateMetadata([...keywords, newKeyword.trim()]);
//     }
//   };

//   const removeKeyword = (keyword: string) => {
//     const updatedKeywords = keywords.filter((k) => k !== keyword);
//     setKeywords(updatedKeywords);
//     generateMetadata(updatedKeywords);
//   };

//   const generateMetadata = (currentKeywords: string[]) => {
//     if (currentKeywords.length > 0) {
//       const titleKeywords = currentKeywords.slice(0, 3).join(", ");
//       const newMetaTitle = `Receta de ${titleKeywords} | Nebula SEO`;
//       setMetaTitle(newMetaTitle.slice(0, 60));

//       const descKeywords = currentKeywords.join(", ");
//       const newMetaDescription = `Descubre esta deliciosa receta de ${descKeywords}. Aprende a preparar los mejores platos con ingredientes frescos y técnicas profesionales.`;
//       setMetaDescription(newMetaDescription.slice(0, 160));
//     } else {
//       setMetaTitle("");
//       setMetaDescription("");
//     }
//   };

//   const addIngredient = () => {
//     if (newIngredient.trim() && newQuantity.trim()) {
//       const ingredient: any = {
//         id: Date.now().toString(),
//         ingredient: newIngredient.trim(),
//         quantity: newQuantity.trim(),
//       };
//       setIngredients([...ingredients, ingredient]);
//       setNewIngredient("");
//       setNewQuantity("");
//     }
//   };

//   const removeIngredient = (id: string) => {
//     setIngredients(ingredients.filter((ing) => ing.id !== id));
//   };

//   const linkProductToIngredient = (
//     ingredient: any,
//     product: (typeof mockProducts)[0]
//   ) => {
//     const updatedIngredients = ingredients.map((ing) => {
//       if (ing.id === ingredient.id) {
//         return {
//           ...ing,
//           marketplaceProduct: {
//             id: product.id,
//             name: product.name,
//             url: `https://marketplace.com/products/${product.id}`,
//           },
//         };
//       }
//       return ing;
//     });
//     setIngredients(updatedIngredients);
//     setSelectedIngredient(null);
//   };

//   const filteredProducts = mockProducts.filter((product) =>
//     product.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const renderStepContent = (stepId: string) => {
//     switch (stepId) {
//       case "categoria":
//         return (
//           <div className="space-y-4">
//             <input
//               type="text"
//               className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
//               placeholder="Ej: Postres, Plato Principal, Bebidas..."
//               value={recipe.category || ""}
//               onChange={(e) =>
//                 setRecipe((prev) => ({ ...prev, category: e.target.value }))
//               }
//             />
//           </div>
//         );

//       case "ingredientes":
//         return (
//           <div className="space-y-6">
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Ingrediente
//                 </label>
//                 <input
//                   type="text"
//                   value={newIngredient}
//                   onChange={(e) => setNewIngredient(e.target.value)}
//                   placeholder="Ej: Harina"
//                   className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Cantidad
//                 </label>
//                 <input
//                   type="text"
//                   value={newQuantity}
//                   onChange={(e) => setNewQuantity(e.target.value)}
//                   placeholder="Ej: 2 tazas"
//                   className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                 />
//               </div>
//             </div>

//             <button
//               onClick={addIngredient}
//               disabled={!newIngredient.trim() || !newQuantity.trim()}
//               className="w-full py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
//             >
//               Agregar Ingrediente
//             </button>

//             <div className="mt-8">
//               <h3 className="text-lg font-medium mb-4">
//                 Lista de Ingredientes
//               </h3>
//               <div className="space-y-3">
//                 {ingredients.map((ing) => (
//                   <div
//                     key={ing.id}
//                     className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
//                   >
//                     <div>
//                       <p className="font-medium">{ing.ingredient}</p>
//                       <p className="text-sm text-gray-600">{ing.quantity}</p>
//                     </div>
//                     <button
//                       onClick={() => removeIngredient(ing.id)}
//                       className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
//                     >
//                       <Trash2 className="w-5 h-5" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         );

//       case "productos":
//         return (
//           <div className="space-y-6">
//             <div className="grid grid-cols-2 gap-8">
//               {/* Ingredients List */}
//               <div>
//                 <h3 className="text-lg font-medium mb-4">Ingredientes</h3>
//                 <div className="space-y-3">
//                   {ingredients.map((ing) => (
//                     <button
//                       key={ing.id}
//                       onClick={() => setSelectedIngredient(ing)}
//                       className={`w-full p-4 rounded-xl text-left transition-colors ${
//                         selectedIngredient?.id === ing.id
//                           ? "bg-indigo-50 border-2 border-indigo-500"
//                           : "bg-gray-50 hover:bg-gray-100"
//                       }`}
//                     >
//                       <div className="flex justify-between items-start">
//                         <div>
//                           <p className="font-medium">{ing.ingredient}</p>
//                           <p className="text-sm text-gray-600">
//                             {ing.quantity}
//                           </p>
//                         </div>
//                         {ing.marketplaceProduct && (
//                           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                             Vinculado
//                           </span>
//                         )}
//                       </div>
//                       {ing.marketplaceProduct && (
//                         <div className="mt-2 p-2 bg-white rounded-lg">
//                           <p className="text-sm text-gray-600">
//                             Producto: {ing.marketplaceProduct.name}
//                           </p>
//                         </div>
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Products Search */}
//               <div>
//                 <h3 className="text-lg font-medium mb-4">
//                   Productos del Marketplace
//                 </h3>
//                 <div className="relative mb-4">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Buscar productos..."
//                     className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                   />
//                 </div>

//                 <div className="space-y-3">
//                   {filteredProducts.map((product) => (
//                     <button
//                       key={product.id}
//                       onClick={() =>
//                         selectedIngredient &&
//                         linkProductToIngredient(selectedIngredient, product)
//                       }
//                       disabled={!selectedIngredient}
//                       className="w-full p-4 bg-white border border-gray-200 rounded-xl text-left transition-colors hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       <div className="flex justify-between items-center">
//                         <div>
//                           <p className="font-medium">{product.name}</p>
//                           <p className="text-sm text-gray-600">
//                             {product.brand}
//                           </p>
//                         </div>
//                         <p className="text-lg font-semibold">
//                           ${product.price}
//                         </p>
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         );

//       case "imagen":
//         return (
//           <div className="space-y-6">
//             <div className="grid grid-cols-2 gap-4">
//               {selectedImages.map((image, index) => (
//                 <div key={index} className="relative group">
//                   <img
//                     src={image}
//                     alt={`Imagen ${index + 1}`}
//                     className="w-full h-48 object-cover rounded-lg"
//                   />
//                   <button
//                     onClick={() => removeImage(index)}
//                     className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
//                   >
//                     <Trash2 className="w-4 h-4" />
//                   </button>
//                 </div>
//               ))}
//               <label className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 h-48 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 transition-colors duration-200">
//                 <Upload className="w-8 h-8 text-gray-400 mb-2" />
//                 <span className="text-sm text-gray-500">Subir imagen</span>
//                 <input
//                   type="file"
//                   className="hidden"
//                   accept="image/*"
//                   multiple
//                   onChange={handleImageUpload}
//                 />
//               </label>
//             </div>
//             <p className="text-sm text-gray-500">
//               Formatos soportados: JPG, PNG, WebP. Tamaño máximo: 5MB
//             </p>
//           </div>
//         );

//       case "video":
//         return (
//           <div className="space-y-6">
//             <div className="flex gap-4 mb-6">
//               <button
//                 onClick={() => setVideoType("url")}
//                 className={`flex-1 py-3 px-4 rounded-lg flex items-center justify-center gap-2 ${
//                   videoType === "url"
//                     ? "bg-indigo-500 text-white"
//                     : "bg-gray-100 text-gray-600 hover:bg-gray-200"
//                 } transition-colors duration-200`}
//               >
//                 <Link className="w-5 h-5" />
//                 URL del Video
//               </button>
//               <button
//                 onClick={() => setVideoType("upload")}
//                 className={`flex-1 py-3 px-4 rounded-lg flex items-center justify-center gap-2 ${
//                   videoType === "upload"
//                     ? "bg-indigo-500 text-white"
//                     : "bg-gray-100 text-gray-600 hover:bg-gray-200"
//                 } transition-colors duration-200`}
//               >
//                 <Video className="w-5 h-5" />
//                 Subir Video
//               </button>
//             </div>

//             {videoType === "url" ? (
//               <div className="space-y-4">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     className="w-full px-4 py-3 pl-10 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
//                     placeholder="https://youtube.com/watch?v=..."
//                     value={videoUrl}
//                     onChange={(e) => setVideoUrl(e.target.value)}
//                   />
//                   <Youtube className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
//                 </div>
//                 <div className="flex items-center gap-2 text-sm text-gray-500">
//                   <ExternalLink className="w-4 h-4" />
//                   Plataformas soportadas: YouTube, Vimeo
//                 </div>
//               </div>
//             ) : (
//               <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
//                 <div className="flex flex-col items-center">
//                   <Upload className="w-12 h-12 text-gray-400 mb-4" />
//                   <p className="text-gray-600 mb-2">
//                     Arrastra y suelta tu video aquí
//                   </p>
//                   <p className="text-sm text-gray-500 mb-4">
//                     MP4, WebM • Máximo 100MB
//                   </p>
//                   <label className="px-4 py-2 bg-indigo-500 text-white rounded-lg cursor-pointer hover:bg-indigo-600 transition-colors duration-200">
//                     Seleccionar Video
//                     <input type="file" className="hidden" accept="video/*" />
//                   </label>
//                 </div>
//               </div>
//             )}
//           </div>
//         );

//       case "metadatos":
//         return (
//           <div className="space-y-8">
//             {/* Keywords Input */}
//             <div className="space-y-4">
//               <label className="block text-sm font-medium text-gray-700">
//                 Palabras clave
//               </label>
//               <div className="flex gap-2">
//                 <div className="flex-1 relative">
//                   <input
//                     type="text"
//                     value={newKeyword}
//                     onChange={(e) => setNewKeyword(e.target.value)}
//                     onKeyPress={(e) => e.key === "Enter" && addKeyword()}
//                     placeholder="Añade palabras clave..."
//                     className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
//                   />
//                 </div>
//                 <button
//                   onClick={addKeyword}
//                   className="p-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-colors"
//                 >
//                   <Plus className="w-5 h-5" />
//                 </button>
//               </div>

//               {/* Keywords Tags */}
//               <div className="flex flex-wrap gap-2">
//                 {keywords.map((keyword, index) => (
//                   <div
//                     key={index}
//                     className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full"
//                   >
//                     <span>{keyword}</span>
//                     <button
//                       onClick={() => removeKeyword(keyword)}
//                       className="hover:text-indigo-900"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Generated Meta Title */}
//             <div className="space-y-4">
//               <label className="block text-sm font-medium text-gray-700">
//                 Meta Título
//                 <span className="ml-2 text-sm text-gray-500">
//                   ({metaTitle.length}/60 caracteres)
//                 </span>
//               </label>
//               <div className="p-4 bg-gray-50 rounded-xl">
//                 <p
//                   className={`font-medium ${metaTitle.length > 60 ? "text-red-500" : "text-gray-800"}`}
//                 >
//                   {metaTitle ||
//                     "El título se generará automáticamente al añadir palabras clave"}
//                 </p>
//               </div>
//             </div>

//             {/* Generated Meta Description */}
//             <div className="space-y-4">
//               <label className="block text-sm font-medium text-gray-700">
//                 Meta Descripción
//                 <span className="ml-2 text-sm text-gray-500">
//                   ({metaDescription.length}/160 caracteres)
//                 </span>
//               </label>
//               <div className="p-4 bg-gray-50 rounded-xl">
//                 <p
//                   className={`${metaDescription.length > 160 ? "text-red-500" : "text-gray-600"}`}
//                 >
//                   {metaDescription ||
//                     "La descripción se generará automáticamente al añadir palabras clave"}
//                 </p>
//               </div>
//             </div>
//           </div>
//         );

//       case "preview":
//         return (
//           <div className="space-y-6">
//             <div className="prose max-w-none">
//               <div className="bg-gray-50 p-6 rounded-xl space-y-6">
//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Información General
//                   </h3>
//                   <div className="mt-2 space-y-2">
//                     <p>
//                       <strong>Nombre:</strong>{" "}
//                       {recipe.name || "No especificado"}
//                     </p>
//                     <p>
//                       <strong>Categoría:</strong>{" "}
//                       {recipe.category || "No especificada"}
//                     </p>
//                     <p>
//                       <strong>Dificultad:</strong>{" "}
//                       {recipe.difficulty || "No especificada"}
//                     </p>
//                     <p>
//                       <strong>Porciones:</strong> {recipe.portions || 0}
//                     </p>
//                     <p>
//                       <strong>Tiempo de preparación:</strong> {recipe.time || 0}{" "}
//                       minutos
//                     </p>
//                   </div>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Ingredientes
//                   </h3>
//                   <ul className="mt-2 list-disc pl-5 space-y-1">
//                     {ingredients.map((ing) => (
//                       <li key={ing.id}>
//                         {ing.quantity} de {ing.ingredient}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Preparación
//                   </h3>
//                   <div className="mt-2 space-y-4">
//                     {recipe.preparation?.map((step) => (
//                       <div key={step.step}>
//                         <h4 className="font-medium">
//                           Paso {step.step}: {step.title}
//                         </h4>
//                         <ul className="list-disc pl-5 space-y-1">
//                           {step.description.map((desc, i) => (
//                             <li key={i}>{desc}</li>
//                           ))}
//                         </ul>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Información Nutricional
//                   </h3>
//                   <div className="mt-2 grid grid-cols-2 gap-4">
//                     <div>
//                       <p>
//                         <strong>Proteínas:</strong>{" "}
//                         {recipe.nutritionalInformation?.proteins.amount}
//                         {recipe.nutritionalInformation?.proteins.unit}
//                       </p>
//                       <p>
//                         <strong>Grasas:</strong>{" "}
//                         {recipe.nutritionalInformation?.fats.amount}
//                         {recipe.nutritionalInformation?.fats.unit}
//                       </p>
//                     </div>
//                     <div>
//                       <p>
//                         <strong>Carbohidratos:</strong>{" "}
//                         {recipe.nutritionalInformation?.carbohydrates.amount}
//                         {recipe.nutritionalInformation?.carbohydrates.unit}
//                       </p>
//                       <p>
//                         <strong>Calorías:</strong>{" "}
//                         {recipe.nutritionalInformation?.calories.amount}
//                         {recipe.nutritionalInformation?.calories.unit}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div>
//                   <h3 className="text-lg font-semibold text-gray-900">
//                     Meta Datos
//                   </h3>
//                   <div className="mt-2">
//                     <p>
//                       <strong>Título:</strong> {metaTitle || "No especificado"}
//                     </p>
//                     <p>
//                       <strong>Descripción:</strong>{" "}
//                       {metaDescription || "No especificada"}
//                     </p>
//                     <div className="mt-2">
//                       <strong>Palabras clave:</strong>
//                       <div className="flex flex-wrap gap-2 mt-1">
//                         {keywords.map((keyword, index) => (
//                           <span
//                             key={index}
//                             className="px-2 py-1 bg-gray-200 rounded-full text-sm"
//                           >
//                             {keyword}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         );

//       default:
//         return (
//           <div className="p-4 bg-gray-50 rounded-xl">
//             <p className="text-gray-500">Contenido en desarrollo...</p>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="p-8">
//       <div className="flex items-center gap-4 mb-8">
//         <button
//           //   onClick={onBack}
//           className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//         >
//           <ChevronLeft className="w-5 h-5" />
//         </button>
//         <h1 className="text-2xl font-semibold">Nueva Receta</h1>
//       </div>

//       <div className="flex gap-8">
//         {/* Navigation Panel */}
//         <div className="w-72 bg-white rounded-2xl shadow-xl p-6 h-fit sticky top-8">
//           <h2 className="text-lg font-semibold mb-6">Pasos de la Receta</h2>
//           <div className="space-y-2">
//             {steps.map((step) => {
//               const Icon = step.icon;
//               const isActive = currentStep === step.id;
//               const isCompleted = isStepCompleted(step.id);

//               return (
//                 <button
//                   key={step.id}
//                   onClick={() => setCurrentStep(step.id)}
//                   className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
//                     isActive
//                       ? "bg-indigo-50 text-indigo-500"
//                       : isCompleted
//                         ? "text-gray-600 hover:bg-gray-50"
//                         : "text-gray-400 hover:bg-gray-50"
//                   }`}
//                 >
//                   <Icon className="w-5 h-5" />
//                   <span className="flex-1 text-left">{step.label}</span>
//                   {isCompleted && (
//                     <CheckCircle2 className="w-4 h-4 text-green-500" />
//                   )}
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="flex-1 bg-white rounded-2xl shadow-xl p-8">
//           <div className="max-w-3xl mx-auto">
//             <div className="flex items-center gap-3 mb-8">
//               {steps.find((s) => s.id === currentStep)?.icon && (
//                 <div className="p-3 bg-indigo-100 rounded-xl">
//                   {createElement(
//                     steps.find((s) => s.id === currentStep)!.icon,
//                     {
//                       className: "w-6 h-6 text-indigo-500",
//                     }
//                   )}
//                 </div>
//               )}
//               <h2 className="text-2xl font-semibold">
//                 {steps.find((s) => s.id === currentStep)?.label}
//               </h2>
//             </div>

//             {renderStepContent(currentStep)}

//             <div className="mt-8 flex justify-between items-center pt-8 border-t">
//               <button
//                 onClick={() => {
//                   const currentIndex = steps.findIndex(
//                     (s) => s.id === currentStep
//                   );
//                   if (currentIndex > 0) {
//                     setCurrentStep(steps[currentIndex - 1].id);
//                   }
//                 }}
//                 className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
//                 disabled={currentStep === steps[0].id}
//               >
//                 Anterior
//               </button>
//               <button
//                 onClick={() => {
//                   markStepAsCompleted(currentStep);
//                   const currentIndex = steps.findIndex(
//                     (s) => s.id === currentStep
//                   );
//                   if (currentIndex < steps.length - 1) {
//                     setCurrentStep(steps[currentIndex + 1].id);
//                   }
//                 }}
//                 className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors duration-200"
//                 disabled={currentStep === steps[steps.length - 1].id}
//               >
//                 Siguiente
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
