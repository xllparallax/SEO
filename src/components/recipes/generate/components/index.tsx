// /* eslint-disable @typescript-eslint/no-explicit-any */
// import {
//   AlertCircle,
//   AlignJustify,
//   ArrowRight,
//   Award,
//   BookOpen,
//   Bot,
//   Calendar,
//   Check,
//   CheckCircle,
//   ChevronDown,
//   ChevronRight,
//   Clock,
//   Coffee,
//   Cpu,
//   Eye,
//   FileImage,
//   Filter,
//   Grid,
//   Heart,
//   Info,
//   Layers,
//   Layout,
//   Leaf,
//   MilkOff,
//   Minus,
//   Monitor,
//   Plus,
//   PlusCircle,
//   RefreshCw,
//   Search,
//   Share2,
//   ShoppingBag,
//   ShoppingBasket,
//   ShoppingCart,
//   Smartphone,
//   Sparkles,
//   Star,
//   ThumbsUp,
//   Upload,
//   Users,
//   Utensils,
//   Video,
//   Volume2,
//   Wheat,
//   Workflow,
//   X,
//   XCircle,
// } from "lucide-react";
// import { useEffect, useRef, useState } from "react";

// export function TemplateStep({
//   formData,
//   setFormData,
// }: {
//   formData: any;
//   setFormData: any;
// }) {
//   const templates = [
//     {
//       id: "standard",
//       name: "Estándar",
//       description: "Una imagen principal con detalles básicos de la receta",
//       imageCount: 1,
//       icon: <Layout size={32} />,
//     },
//     {
//       id: "featured",
//       name: "Destacada",
//       description:
//         "Dos imágenes (principal y detalle) con información destacada",
//       imageCount: 2,
//       icon: <Layers size={32} />,
//     },
//     {
//       id: "gallery",
//       name: "Galería",
//       description:
//         "Múltiples imágenes en formato galería para mostrar el proceso",
//       imageCount: 3,
//       icon: <Grid size={32} />,
//     },
//   ];

//   return (
//     <div className="space-y-6 bg-white rounded-lg p-4">
//       <div>
//         <h3 className="text-xl font-semibold text-gray-800">
//           Selecciona una plantilla
//         </h3>
//         <p className="text-gray-500 mt-1">
//           Elige cómo quieres que se visualice tu receta
//         </p>
//       </div>

//       <div className="space-y-5">
//         {templates.map((template) => (
//           <div
//             key={template.id}
//             onClick={() => setFormData({ ...formData, template: template.id })}
//             className={`cursor-pointer rounded-lg overflow-hidden border transition-all ${
//               formData.template === template.id
//                 ? "border-indigo-300 ring-2 ring-indigo-100"
//                 : "border-gray-200 hover:border-indigo-200"
//             }`}
//           >
//             <div className="flex flex-col md:flex-row">
//               <div className="bg-gray-50 p-5 md:w-1/2 flex items-center justify-center">
//                 <div className="flex flex-col items-center space-y-2">
//                   {template.id === "standard" && (
//                     <div className="bg-white shadow rounded-lg p-3 w-full max-w-xs">
//                       <div className="aspect-video bg-gray-200 rounded mb-3"></div>
//                       <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//                       <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
//                       <div className="h-3 bg-gray-200 rounded w-5/6"></div>
//                     </div>
//                   )}
//                   {template.id === "featured" && (
//                     <div className="bg-white shadow rounded-lg p-3 w-full max-w-xs">
//                       <div className="flex space-x-2 mb-3">
//                         <div className="aspect-video bg-gray-200 rounded w-3/4"></div>
//                         <div className="w-1/4 flex flex-col space-y-2">
//                           <div className="aspect-square bg-gray-200 rounded"></div>
//                         </div>
//                       </div>
//                       <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//                       <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
//                       <div className="h-3 bg-gray-200 rounded w-5/6"></div>
//                     </div>
//                   )}
//                   {template.id === "gallery" && (
//                     <div className="bg-white shadow rounded-lg p-3 w-full max-w-xs">
//                       <div className="flex space-x-2 mb-3">
//                         <div className="aspect-video bg-gray-200 rounded-lg w-1/2"></div>
//                         <div className="w-1/2 flex flex-col space-y-2">
//                           <div className="aspect-[4/3] bg-gray-200 rounded-lg"></div>
//                           <div className="aspect-[4/3] bg-gray-200 rounded-lg"></div>
//                         </div>
//                       </div>
//                       <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
//                       <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
//                       <div className="h-3 bg-gray-200 rounded w-5/6"></div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Información de la plantilla */}
//               <div className="p-5 md:w-1/2 flex flex-col justify-between">
//                 <div>
//                   <div className="flex items-center justify-between">
//                     <h4 className="text-lg font-medium text-gray-800 flex items-center">
//                       <span className="mr-2">{template.icon}</span>
//                       {template.name}
//                     </h4>

//                     {formData.template === template.id && (
//                       <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-medium">
//                         Seleccionada
//                       </span>
//                     )}
//                   </div>

//                   <p className="text-gray-600 mt-2">{template.description}</p>

//                   <div className="mt-4">
//                     <div className="text-sm text-gray-700 mb-1">
//                       Características:
//                     </div>
//                     <div className="flex items-center space-x-2 text-sm text-gray-600">
//                       <div className="flex items-center">
//                         <FileImage size={14} className="mr-1" />
//                         <span>
//                           {template.imageCount}{" "}
//                           {template.imageCount === 1 ? "imagen" : "imágenes"}
//                         </span>
//                       </div>
//                       <span>•</span>
//                       <div className="flex items-center">
//                         <Sparkles size={14} className="mr-1" />
//                         <span>
//                           {template.id === "standard"
//                             ? "Básica"
//                             : template.id === "featured"
//                               ? "Destacada"
//                               : "Avanzada"}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-5">
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       setFormData({ ...formData, template: template.id });
//                     }}
//                     className={`w-full py-2 rounded text-sm font-medium transition-all ${
//                       formData.template === template.id
//                         ? "bg-indigo-600 text-white"
//                         : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                     }`}
//                   >
//                     {formData.template === template.id
//                       ? "Seleccionada"
//                       : "Seleccionar"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // Componentes para cada paso
// export function CategoryStep({
//   formData,
//   setFormData,
// }: {
//   formData: any;
//   setFormData: any;
// }) {
//   const updateRecipeData = (data: any) => {};

//   const recipeData = {
//     category: "",
//   };

//   const categories = [
//     {
//       id: "breakfast",
//       name: "Desayunos",
//       emoji: "🍳",
//       description: "Recetas ideales para comenzar el día",
//     },
//     {
//       id: "main-dishes",
//       name: "Platos fuertes",
//       emoji: "🍲",
//       description: "Platos principales y contundentes",
//     },
//     {
//       id: "healthy",
//       name: "Saludables",
//       emoji: "🥗",
//       description: "Opciones nutritivas y equilibradas",
//     },
//     {
//       id: "desserts",
//       name: "Postres",
//       emoji: "🍰",
//       description: "Dulces, pasteles y delicias",
//     },
//     {
//       id: "drinks",
//       name: "Bebidas",
//       emoji: "🍹",
//       description: "Bebidas, cócteles y refrescos",
//     },
//   ];

//   return (
//     <div className="space-y-6">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">
//           ¿Qué tipo de receta vas a crear?
//         </h2>
//         <p className="text-gray-600 mb-6">
//           Selecciona la categoría que mejor representa tu receta.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         {categories.map((category) => (
//           <button
//             key={category.id}
//             onClick={() => updateRecipeData({ category: category.id })}
//             className={`group flex flex-col p-5 rounded-xl transition-all ${
//               recipeData.category === category.id
//                 ? "bg-indigo-50 border-2 border-indigo-200 shadow-sm"
//                 : "bg-white border-2 border-gray-100 hover:border-indigo-100 hover:shadow-sm"
//             }`}
//           >
//             <div className="flex items-center">
//               <span className="text-3xl mr-3">{category.emoji}</span>
//               <div className="text-left">
//                 <h3
//                   className={`font-medium ${
//                     recipeData.category === category.id
//                       ? "text-indigo-700"
//                       : "text-gray-800 group-hover:text-indigo-600"
//                   }`}
//                 >
//                   {category.name}
//                 </h3>
//                 <p className="text-sm text-gray-500">{category.description}</p>
//               </div>
//             </div>
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// export function NameStep() {
//   const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
//   const [isGenerating, setIsGenerating] = useState(false);
//   const [seoScore, setSeoScore] = useState<number | null>(null);

//   const updateRecipeData = (data: any) => {};

//   const recipeData = {
//     name: "",
//     ingredients: [],
//   };

//   // Función para evaluar nombre de la receta
//   const evaluateRecipeName = (name: string) => {
//     if (!name) {
//       setSeoScore(null);
//       return;
//     }

//     // Algoritmo simple para evaluar el nombre:
//     // - Longitud óptima: entre 5 y 10 palabras
//     // - Contiene palabras clave de comida o método de cocción
//     // - Es descriptivo

//     const words = name.split(" ");
//     let score = 0;

//     // Longitud
//     if (words.length >= 3 && words.length <= 8) {
//       score += 30;
//     } else if (words.length > 0) {
//       score += 15;
//     }

//     // Palabras clave comunes en recetas populares
//     const keywordsList = [
//       "casero",
//       "fácil",
//       "rápido",
//       "saludable",
//       "tradicional",
//       "cremoso",
//       "crujiente",
//       "delicioso",
//       "aromático",
//     ];
//     const foundKeywords = keywordsList.filter((keyword) =>
//       name.toLowerCase().includes(keyword.toLowerCase())
//     );

//     score += foundKeywords.length * 10;

//     // Si incluye el tipo de plato
//     const dishTypes = [
//       "sopa",
//       "ensalada",
//       "pasta",
//       "arroz",
//       "tarta",
//       "pastel",
//       "galletas",
//       "pollo",
//       "carne",
//       "pescado",
//       "postre",
//       "salsa",
//     ];
//     const hasDishType = dishTypes.some((type) =>
//       name.toLowerCase().includes(type.toLowerCase())
//     );

//     if (hasDishType) {
//       score += 20;
//     }

//     // Descriptivo (longitud mínima)
//     if (name.length > 15) {
//       score += 20;
//     }

//     // Limitar a 100
//     setSeoScore(Math.min(score, 100));
//   };

//   // Función para generar sugerencias con IA
//   const generateNameSuggestions = () => {
//     setIsGenerating(true);

//     // Categorías y tipos de platos de ejemplo
//     const categories = [
//       "italiana",
//       "mexicana",
//       "española",
//       "japonesa",
//       "tailandesa",
//       "peruana",
//       "mediterránea",
//     ];
//     const dishTypes = [
//       "ensalada",
//       "pasta",
//       "arroz",
//       "guiso",
//       "sopa",
//       "tarta",
//       "pastel",
//       "galletas",
//       "hamburguesa",
//     ];
//     const adjectives = [
//       "deliciosa",
//       "cremosa",
//       "crujiente",
//       "aromática",
//       "casera",
//       "tradicional",
//       "gourmet",
//       "ligera",
//       "sabrosa",
//     ];

//     // Extraer ingredientes principales de la receta
//     const mainIngredients = recipeData.ingredients
//       .map((ing) => ing.name)
//       .filter((name) => name.trim().length > 0)
//       .slice(0, 3);

//     // Si no hay ingredientes, usar datos genéricos
//     const ingredientsToUse =
//       mainIngredients.length > 0
//         ? mainIngredients
//         : ["pollo", "arroz", "verduras"];

//     // Seleccionar aleatoriamente elementos para construir nombres
//     const randomCategory =
//       categories[Math.floor(Math.random() * categories.length)];
//     const randomDishType =
//       dishTypes[Math.floor(Math.random() * dishTypes.length)];
//     const randomAdjective =
//       adjectives[Math.floor(Math.random() * adjectives.length)];

//     // Construir sugerencias más elaboradas
//     const suggestions = [
//       `${ingredientsToUse[0] || "Plato"} ${randomAdjective} estilo ${randomCategory}`,
//       `${randomDishType} de ${ingredientsToUse[0] || "vegetales"} con ${ingredientsToUse[1] || "especias"}`,
//       `${randomDishType} ${randomAdjective} de ${ingredientsToUse[0] || "vegetales"}`,
//       `${ingredientsToUse[0] || "Plato"} ${randomAdjective} con ${ingredientsToUse[1] || "vegetales"} y ${ingredientsToUse[2] || "hierbas"}`,
//       `${randomDishType} ${randomCategory} de ${ingredientsToUse[0] || "vegetales"}`,
//     ];

//     // Simular tiempo de procesamiento de IA
//     setTimeout(() => {
//       setAiSuggestions(
//         suggestions.map((s) => s.charAt(0).toUpperCase() + s.slice(1))
//       );
//       setIsGenerating(false);
//     }, 1500);
//   };

//   const useSuggestion = (suggestion: string) => {
//     updateRecipeData({ name: suggestion });
//     evaluateRecipeName(suggestion);
//   };

//   // Evaluar el nombre cuando cambia
//   const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const newName = e.target.value;
//     updateRecipeData({ name: newName });
//     evaluateRecipeName(newName);
//   };

//   // Evaluar nombre al montar el componente si ya existe
//   useEffect(() => {
//     if (recipeData.name) {
//       evaluateRecipeName(recipeData.name);
//     }
//   }, [recipeData.name]);

//   return (
//     <div className="space-y-8 bg-white rounded-lg p-4">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">
//           Nombra tu receta
//         </h2>
//         <p className="text-gray-600 mb-6">
//           Elige un nombre atractivo y descriptivo para tu creación culinaria.
//         </p>
//       </div>

//       <div className="space-y-2">
//         <div className="flex justify-between items-center">
//           <label
//             htmlFor="recipe-name"
//             className="block text-sm font-medium text-gray-700"
//           >
//             Nombre de la receta
//           </label>
//           {seoScore !== null && (
//             <div className="flex items-center">
//               <span className="text-sm mr-2">Potencial SEO:</span>
//               <div className="flex items-center">
//                 <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
//                   <div
//                     className={`h-full ${
//                       seoScore >= 70
//                         ? "bg-green-500"
//                         : seoScore >= 40
//                           ? "bg-yellow-500"
//                           : "bg-red-500"
//                     }`}
//                     style={{ width: `${seoScore}%` }}
//                   ></div>
//                 </div>
//                 <span className="ml-2 text-sm font-medium text-gray-700">
//                   {seoScore >= 70 ? "Alto" : seoScore >= 40 ? "Medio" : "Bajo"}
//                 </span>
//               </div>
//             </div>
//           )}
//         </div>
//         <div className="relative">
//           <input
//             id="recipe-name"
//             type="text"
//             placeholder="Ej. Risotto cremoso de champiñones y queso parmesano"
//             value={recipeData.name}
//             onChange={handleNameChange}
//             className="block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200 focus:ring-opacity-50 focus:border-indigo-500 focus:outline-none transition-colors"
//           />
//           {seoScore !== null && seoScore < 40 && (
//             <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500">
//               <AlertCircle size={20} />
//             </div>
//           )}
//           {seoScore !== null && seoScore >= 70 && (
//             <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500">
//               <ThumbsUp size={20} />
//             </div>
//           )}
//         </div>

//         {seoScore !== null && seoScore < 40 && (
//           <p className="text-sm text-red-500 mt-1">
//             Este nombre podría mejorarse para tener mejor visibilidad en
//             buscadores.
//           </p>
//         )}

//         {seoScore !== null && seoScore >= 70 && (
//           <p className="text-sm text-green-600 mt-1">
//             ¡Excelente nombre! Es descriptivo y con buen potencial para SEO.
//           </p>
//         )}

//         <p className="text-sm text-gray-500 mt-2">
//           Un buen nombre de receta suele incluir el plato principal y algún
//           detalle distintivo.
//         </p>
//       </div>

//       {/* Sugerencias de IA */}
//       <div className="bg-indigo-50 rounded-lg p-4">
//         <div className="flex items-center justify-between mb-4">
//           <h3 className="font-medium text-indigo-800 flex items-center">
//             <Sparkles size={18} className="mr-2 text-indigo-600" />
//             Sugerencias inteligentes
//           </h3>
//           <button
//             onClick={generateNameSuggestions}
//             disabled={isGenerating}
//             className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors text-sm flex items-center"
//           >
//             {isGenerating ? (
//               <>
//                 <div className="animate-spin h-4 w-4 border-2 border-indigo-600 border-t-transparent rounded-full mr-2"></div>
//                 Generando...
//               </>
//             ) : (
//               <>
//                 <Sparkles size={16} className="mr-1.5" />
//                 Generar sugerencias
//               </>
//             )}
//           </button>
//         </div>

//         {aiSuggestions.length > 0 && (
//           <div className="space-y-2">
//             <p className="text-sm text-indigo-700 mb-2">
//               Selecciona una de nuestras sugerencias o úsalas como inspiración:
//             </p>
//             <div className="grid grid-cols-1 gap-2">
//               {aiSuggestions.map((suggestion, index) => (
//                 <button
//                   key={index}
//                   onClick={() => useSuggestion(suggestion)}
//                   className="text-left px-4 py-2 bg-white border border-indigo-100 rounded-lg hover:bg-indigo-50 transition-colors text-indigo-800 font-medium"
//                 >
//                   {suggestion}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {!aiSuggestions.length && !isGenerating && (
//           <p className="text-sm text-indigo-700">
//             ¿No sabes qué nombre darle a tu receta? Usa nuestro generador
//             inteligente para obtener sugerencias basadas en los ingredientes y
//             categoría.
//           </p>
//         )}
//       </div>

//       <div className="bg-indigo-50 rounded-lg p-4 text-indigo-800 text-sm mt-6">
//         <p className="font-medium mb-1">Consejos para nombrar tu receta:</p>
//         <ul className="list-disc list-inside space-y-1 text-indigo-700">
//           <li>Sé descriptivo pero conciso (ideal entre 3-7 palabras)</li>
//           <li>Incluye el ingrediente principal o la técnica distintiva</li>
//           <li>
//             Añade un adjetivo que lo haga destacar (cremoso, crujiente,
//             aromático...)
//           </li>
//           <li>
//             Considera mencionar la región o el estilo si es relevante
//             (mediterráneo, asiático...)
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// }

// interface FoodItem {
//   name: string;
//   category: string;
//   nutritionPer100g: {
//     calories: number;
//     protein: number;
//     carbs: number;
//     fat: number;
//   };
//   alternativeFor?: string[];
// }

// const foodDatabase: FoodItem[] = [
//   {
//     name: "arroz",
//     category: "granos",
//     nutritionPer100g: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3 },
//     alternativeFor: ["quinoa", "bulgur", "cuscús"],
//   },
//   {
//     name: "pollo",
//     category: "carnes",
//     nutritionPer100g: { calories: 165, protein: 31, carbs: 0, fat: 3.6 },
//   },
//   {
//     name: "champiñones",
//     category: "vegetales",
//     nutritionPer100g: { calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3 },
//   },
//   {
//     name: "zanahorias",
//     category: "vegetales",
//     nutritionPer100g: { calories: 41, protein: 0.9, carbs: 9.6, fat: 0.2 },
//   },
//   {
//     name: "aceite de oliva",
//     category: "aceites",
//     nutritionPer100g: { calories: 884, protein: 0, carbs: 0, fat: 100 },
//   },
//   {
//     name: "parmesano",
//     category: "lácteos",
//     nutritionPer100g: { calories: 431, protein: 38, carbs: 3.2, fat: 29 },
//   },
//   {
//     name: "leche",
//     category: "lácteos",
//     nutritionPer100g: { calories: 42, protein: 3.4, carbs: 5, fat: 1 },
//   },
//   {
//     name: "tomate",
//     category: "vegetales",
//     nutritionPer100g: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2 },
//   },
//   {
//     name: "quinoa",
//     category: "granos",
//     nutritionPer100g: { calories: 120, protein: 4.4, carbs: 21.3, fat: 1.9 },
//   },
// ];

// export function IngredientsStep() {
//   const [suggestions, setSuggestions] = useState<string[]>([]);
//   const [currentFocus, setCurrentFocus] = useState<number | null>(null);
//   const [alternativeIngredients, setAlternativeIngredients] = useState<
//     { index: number; alternatives: string[] }[]
//   >([]);
//   const [showNutritionPreview, setShowNutritionPreview] = useState(false);
//   const [nutritionInfo, setNutritionInfo] = useState<{
//     calories: number;
//     protein: number;
//     carbs: number;
//     fat: number;
//   }>({
//     calories: 0,
//     protein: 0,
//     carbs: 0,
//     fat: 0,
//   });

//   const recipeData = {
//     ingredients: [{ name: "", quantity: "", unit: "" }],
//     category: "",
//   };

//   const unitOptions = [
//     { value: "g", label: "gramos (g)" },
//     { value: "kg", label: "kilogramos (kg)" },
//     { value: "ml", label: "mililitros (ml)" },
//     { value: "l", label: "litros (l)" },
//     { value: "cup", label: "taza(s)" },
//     { value: "tbsp", label: "cucharada(s)" },
//     { value: "tsp", label: "cucharadita(s)" },
//     { value: "pinch", label: "pizca(s)" },
//     { value: "unit", label: "unidad(es)" },
//     { value: "to-taste", label: "al gusto" },
//   ];

//   // Generar sugerencias basadas en el texto ingresado
//   const generateSuggestions = (text: string, index: number) => {
//     if (!text.trim()) {
//       setSuggestions([]);
//       return;
//     }

//     const matches = foodDatabase
//       .filter((food) => food.name.toLowerCase().includes(text.toLowerCase()))
//       .map((food) => food.name);

//     setSuggestions(matches);
//     setCurrentFocus(index);
//   };

//   // Buscar alternativas para ingredientes poco comunes o mostrar opciones saludables
//   const findAlternatives = () => {
//     const alternatives: { index: number; alternatives: string[] }[] = [];

//     recipeData.ingredients.forEach((ingredient, index) => {
//       if (!ingredient.name.trim()) return;

//       // Buscar en la base de datos
//       const foodItem = foodDatabase.find(
//         (item) => item.name.toLowerCase() === ingredient.name.toLowerCase()
//       );

//       if (foodItem?.alternativeFor) {
//         alternatives.push({
//           index,
//           alternatives: foodItem.alternativeFor,
//         });
//       }
//     });

//     setAlternativeIngredients(alternatives);
//   };

//   // Calcular información nutricional aproximada
//   const calculateNutrition = () => {
//     // Solo calcular si hay ingredientes con cantidades
//     const hasValidIngredients = recipeData.ingredients.some(
//       (ing) => ing.name && ing.quantity && !isNaN(parseFloat(ing.quantity))
//     );

//     if (!hasValidIngredients) {
//       setShowNutritionPreview(false);
//       return;
//     }

//     let totalCalories = 0;
//     let totalProtein = 0;
//     let totalCarbs = 0;
//     let totalFat = 0;

//     recipeData.ingredients.forEach((ingredient) => {
//       if (!ingredient.name || !ingredient.quantity) return;

//       const foodItem = foodDatabase.find(
//         (item) => item.name.toLowerCase() === ingredient.name.toLowerCase()
//       );

//       if (!foodItem) return;

//       // Convertir cantidad a gramos para cálculo
//       let grams = 0;
//       const quantity = parseFloat(ingredient.quantity);

//       if (isNaN(quantity)) return;

//       switch (ingredient.unit) {
//         case "g":
//           grams = quantity;
//           break;
//         case "kg":
//           grams = quantity * 1000;
//           break;
//         case "cup": // Aproximación
//           grams = quantity * 240;
//           break;
//         case "tbsp": // Aproximación
//           grams = quantity * 15;
//           break;
//         case "tsp": // Aproximación
//           grams = quantity * 5;
//           break;
//         case "unit": // Aproximación
//           grams = quantity * 100;
//           break;
//         default:
//           grams = quantity;
//       }

//       // Calcular nutrición proporcional
//       const multiplier = grams / 100;
//       totalCalories += foodItem.nutritionPer100g.calories * multiplier;
//       totalProtein += foodItem.nutritionPer100g.protein * multiplier;
//       totalCarbs += foodItem.nutritionPer100g.carbs * multiplier;
//       totalFat += foodItem.nutritionPer100g.fat * multiplier;
//     });

//     setNutritionInfo({
//       calories: Math.round(totalCalories),
//       protein: Math.round(totalProtein),
//       carbs: Math.round(totalCarbs),
//       fat: Math.round(totalFat),
//     });

//     setShowNutritionPreview(true);
//   };

//   // Recalcular sugerencias y nutrición cuando cambian los ingredientes
//   useEffect(() => {
//     findAlternatives();
//     calculateNutrition();
//   }, [recipeData.ingredients]);

//   // Generar ingredientes con IA (simulado)
//   const generateIngredientsWithAI = () => {
//     // Dependiendo de la categoría de la receta, generaríamos diferentes sets de ingredientes
//     // Aquí usamos data simulada pero en producción utilizaríamos una API de IA

//     const category = recipeData.category || "platos-fuertes";
//     let suggestedIngredients: {
//       name: string;
//       quantity: string;
//       unit: string;
//     }[] = [];

//     if (category === "desayunos") {
//       suggestedIngredients = [
//         { name: "Huevos", quantity: "2", unit: "unit" },
//         { name: "Leche", quantity: "200", unit: "ml" },
//         { name: "Harina", quantity: "150", unit: "g" },
//         { name: "Mantequilla", quantity: "30", unit: "g" },
//         { name: "Azúcar", quantity: "15", unit: "g" },
//       ];
//     } else if (category === "postres") {
//       suggestedIngredients = [
//         { name: "Harina", quantity: "250", unit: "g" },
//         { name: "Azúcar", quantity: "200", unit: "g" },
//         { name: "Huevos", quantity: "3", unit: "unit" },
//         { name: "Mantequilla", quantity: "100", unit: "g" },
//         { name: "Leche", quantity: "150", unit: "ml" },
//       ];
//     } else if (category === "bebidas") {
//       suggestedIngredients = [
//         { name: "Agua", quantity: "500", unit: "ml" },
//         { name: "Limón", quantity: "2", unit: "unit" },
//         { name: "Azúcar", quantity: "50", unit: "g" },
//         { name: "Hielo", quantity: "200", unit: "g" },
//       ];
//     } else {
//       // Platos fuertes por defecto
//       suggestedIngredients = [
//         { name: "Arroz", quantity: "250", unit: "g" },
//         { name: "Pollo", quantity: "500", unit: "g" },
//         { name: "Cebolla", quantity: "1", unit: "unit" },
//         { name: "Ajo", quantity: "2", unit: "unit" },
//         { name: "Aceite de oliva", quantity: "2", unit: "tbsp" },
//         { name: "Sal", quantity: "", unit: "to-taste" },
//         { name: "Pimienta", quantity: "", unit: "to-taste" },
//       ];
//     }

//     // Reemplazar ingredientes existentes o agregar nuevos
//     let newIngredients = [...suggestedIngredients];
//     updateRecipeData({ ingredients: newIngredients });
//   };

//   // Función de apoyo para actualizar el contexto
//   const updateRecipeData = (data: any) => {
//     // Esta función simula la actualización de datos de receta desde el componente
//     // En un caso real, llamaríamos a una función del contexto directamente

//     // Reemplazar los ingredientes
//     if (data.ingredients) {
//       // Eliminar ingredientes existentes
//       while (recipeData.ingredients.length > 0) {
//         // removeIngredient(0);
//       }

//       // Agregar nuevos ingredientes
//       data.ingredients.forEach((ingredient: any) => {
//         // addIngredient();
//         // const index = recipeData.ingredients.length - 1;
//         // updateIngredient(index, "name", ingredient.name);
//         // updateIngredient(index, "quantity", ingredient.quantity);
//         // updateIngredient(index, "unit", ingredient.unit);
//       });
//     }
//   };

//   // Seleccionar una sugerencia de ingrediente
//   const selectSuggestion = (suggestion: string) => {
//     if (currentFocus !== null) {
//       //   updateIngredient(currentFocus, "name", suggestion);
//       setSuggestions([]);
//       setCurrentFocus(null);
//     }
//   };

//   return (
//     <div className="space-y-8 bg-white rounded-lg p-4">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">
//           Ingredientes
//         </h2>
//         <p className="text-gray-600 mb-6">
//           Detalla los ingredientes necesarios para elaborar tu receta.
//         </p>
//       </div>

//       {/* AI Suggestion Button */}
//       <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-6">
//         <div className="flex items-start">
//           <Sparkles
//             size={20}
//             className="text-indigo-600 mt-1 mr-3 flex-shrink-0"
//           />
//           <div className="flex-1">
//             <h3 className="font-medium text-indigo-900 mb-2">
//               ¿Necesitas ayuda con los ingredientes?
//             </h3>
//             <p className="text-indigo-700 text-sm mb-3">
//               Nuestro asistente inteligente puede sugerir ingredientes basados
//               en el tipo de receta que estás creando.
//             </p>
//             <button
//               onClick={generateIngredientsWithAI}
//               className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors text-sm inline-flex items-center"
//             >
//               <BookOpen size={16} className="mr-2" />
//               Sugerir ingredientes para {recipeData.category || "esta receta"}
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="space-y-4">
//         {recipeData.ingredients.map((ingredient, index) => (
//           <div key={index} className="space-y-2">
//             <div className="grid grid-cols-12 gap-3">
//               <div className="col-span-6 relative">
//                 <input
//                   type="text"
//                   placeholder="Nombre del ingrediente"
//                   value={ingredient.name}
//                   onChange={(e) => {
//                     // updateIngredient(index, "name", e.target.value);
//                     generateSuggestions(e.target.value, index);
//                   }}
//                   className="block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200 focus:ring-opacity-50 focus:border-indigo-500 focus:outline-none transition-colors"
//                 />

//                 {/* Sugerencias de autocompletado */}
//                 {currentFocus === index && suggestions.length > 0 && (
//                   <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
//                     {suggestions.map((suggestion, i) => (
//                       <div
//                         key={i}
//                         onClick={() => selectSuggestion(suggestion)}
//                         className="px-4 py-2 cursor-pointer hover:bg-indigo-50 transition-colors"
//                       >
//                         {suggestion}
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               <div className="col-span-3">
//                 <input
//                   type="text"
//                   placeholder="Cantidad"
//                   value={ingredient.quantity}
//                   //   onChange={(e) =>
//                   //     // updateIngredient(index, "quantity", e.target.value)
//                   //   }
//                   className="block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200 focus:ring-opacity-50 focus:border-indigo-500 focus:outline-none transition-colors"
//                 />
//               </div>

//               <div className="col-span-3">
//                 <select
//                   value={ingredient.unit}
//                   //   onChange={(e) =>
//                   //     // updateIngredient(index, "unit", e.target.value)
//                   //   }
//                   className="block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200 focus:ring-opacity-50 focus:border-indigo-500 focus:outline-none transition-colors"
//                 >
//                   <option value="" disabled>
//                     Unidad
//                   </option>
//                   {unitOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             {/* Mostrar alternativas si existen para este ingrediente */}
//             {alternativeIngredients.find((alt) => alt.index === index) && (
//               <div className="ml-2 p-2 bg-amber-50 rounded-lg text-sm text-amber-800 flex items-start">
//                 <AlertCircle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
//                 <div>
//                   <span className="font-medium">Alternativas: </span>
//                   {alternativeIngredients
//                     .find((alt) => alt.index === index)
//                     ?.alternatives.join(", ")}
//                 </div>
//               </div>
//             )}
//           </div>
//         ))}

//         <div className="flex space-x-3 mt-6">
//           <button
//             type="button"
//             // onClick={addIngredient}
//             className="flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors"
//           >
//             <Plus size={18} className="mr-1" />
//             Añadir ingrediente
//           </button>

//           {recipeData.ingredients.length > 1 && (
//             <button
//               type="button"
//               //   onClick={() =>
//               //     // removeIngredient(recipeData.ingredients.length - 1)
//               //   }
//               className="flex items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
//             >
//               <Minus size={18} className="mr-1" />
//               Eliminar último
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Información nutricional */}
//       {showNutritionPreview && (
//         <div className="bg-green-50 rounded-lg p-4 mt-6">
//           <h3 className="font-medium text-green-800 mb-2">
//             Información nutricional estimada (por receta)
//           </h3>
//           <div className="grid grid-cols-4 gap-4">
//             <div className="bg-white rounded-lg p-3 text-center">
//               <span className="block text-xl font-bold text-green-700">
//                 {nutritionInfo.calories}
//               </span>
//               <span className="text-sm text-green-600">Calorías</span>
//             </div>
//             <div className="bg-white rounded-lg p-3 text-center">
//               <span className="block text-xl font-bold text-green-700">
//                 {nutritionInfo.protein}g
//               </span>
//               <span className="text-sm text-green-600">Proteínas</span>
//             </div>
//             <div className="bg-white rounded-lg p-3 text-center">
//               <span className="block text-xl font-bold text-green-700">
//                 {nutritionInfo.carbs}g
//               </span>
//               <span className="text-sm text-green-600">Carbohidratos</span>
//             </div>
//             <div className="bg-white rounded-lg p-3 text-center">
//               <span className="block text-xl font-bold text-green-700">
//                 {nutritionInfo.fat}g
//               </span>
//               <span className="text-sm text-green-600">Grasas</span>
//             </div>
//           </div>
//           <p className="text-xs text-green-700 mt-2 text-center">
//             Valores aproximados basados en ingredientes identificados. La
//             información nutricional varía según la preparación.
//           </p>
//         </div>
//       )}

//       <div className="bg-indigo-50 rounded-lg p-4 text-indigo-800 text-sm mt-6">
//         <p className="font-medium mb-1">Consejos para los ingredientes:</p>
//         <ul className="list-disc list-inside space-y-1 text-indigo-700">
//           <li>Ordena los ingredientes por orden de uso en la receta</li>
//           <li>
//             Sé preciso con las cantidades para obtener resultados consistentes
//           </li>
//           <li>Indica si un ingrediente es opcional</li>
//           <li>
//             Para ingredientes especiales, considera añadir alternativas comunes
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// }

// export function RestrictionsStep() {
//   const recipeData = {
//     restrictions: [],
//   };

//   const toggleRestriction = (restriction: string) => {
//     const currentRestrictions = [...recipeData.restrictions];

//     if (currentRestrictions.includes(restriction)) {
//       // Remove the restriction
//       //   updateRecipeData({
//       //     restrictions: currentRestrictions.filter((r) => r !== restriction),
//       //   });
//     } else {
//       // Add the restriction
//       //   updateRecipeData({
//       //     restrictions: [...currentRestrictions, restriction],
//       //   });
//     }
//   };

//   const restrictions = [
//     {
//       id: "gluten",
//       name: "Gluten",
//       icon: "🌾",
//       description: "Trigo, cebada, centeno, etc.",
//     },
//     {
//       id: "lactose",
//       name: "Lactosa",
//       icon: "🥛",
//       description: "Leche y derivados lácteos",
//     },
//     {
//       id: "nuts",
//       name: "Frutos secos",
//       icon: "🥜",
//       description: "Cacahuetes, almendras, nueces, etc.",
//     },
//     {
//       id: "eggs",
//       name: "Huevos",
//       icon: "🥚",
//       description: "Huevos y productos derivados",
//     },
//     {
//       id: "soy",
//       name: "Soja",
//       icon: "🫘",
//       description: "Soja y productos derivados",
//     },
//     {
//       id: "seafood",
//       name: "Mariscos",
//       icon: "🦐",
//       description: "Crustáceos y moluscos",
//     },
//     {
//       id: "fish",
//       name: "Pescado",
//       icon: "🐟",
//       description: "Pescado y derivados",
//     },
//     {
//       id: "alcohol",
//       name: "Alcohol",
//       icon: "🍷",
//       description: "Bebidas alcohólicas y aditivos",
//     },
//   ];

//   return (
//     <div className="space-y-8 bg-white rounded-lg p-4">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">
//           Restricciones y alérgenos
//         </h2>
//         <p className="text-gray-600 mb-6">
//           Selecciona los alérgenos o ingredientes que contiene esta receta. Esto
//           ayudará a alertar a usuarios con restricciones alimentarias.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         {restrictions.map((restriction) => (
//           <button
//             key={restriction.id}
//             onClick={() => toggleRestriction(restriction.id)}
//             className={`group flex items-center p-4 rounded-xl border-2 transition-all ${
//               recipeData.restrictions.includes(restriction.id)
//                 ? "bg-red-50 border-red-200 shadow-sm"
//                 : "bg-white border-gray-100 hover:border-red-100 hover:shadow-sm"
//             }`}
//             type="button"
//           >
//             <div
//               className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
//                 recipeData.restrictions.includes(restriction.id)
//                   ? "bg-red-100"
//                   : "bg-gray-100"
//               }`}
//             >
//               <span className="text-xl">{restriction.icon}</span>
//             </div>
//             <div className="text-left">
//               <h3
//                 className={`font-medium ${
//                   recipeData.restrictions.includes(restriction.id)
//                     ? "text-red-700"
//                     : "text-gray-800"
//                 }`}
//               >
//                 {restriction.name}
//               </h3>
//               <p className="text-sm text-gray-500">{restriction.description}</p>
//             </div>
//           </button>
//         ))}
//       </div>

//       <div className="bg-indigo-50 rounded-lg p-4 text-indigo-800 text-sm mt-6">
//         <p className="font-medium mb-1">¿Por qué es importante?</p>
//         <p className="text-indigo-700">
//           Identificar correctamente los alérgenos es crucial para la seguridad
//           alimentaria. Asegúrate de considerar también los ingredientes ocultos
//           o trazas que puedan estar presentes en productos procesados.
//         </p>
//       </div>
//     </div>
//   );
// }

// export function DifficultyStep() {
//   const recipeData = {
//     difficulty: "easy",
//   };

//   const difficulties = [
//     {
//       id: "easy",
//       name: "Fácil",
//       emoji: "😊",
//       description:
//         "Pocos pasos e ingredientes comunes. Ideal para principiantes.",
//       examples: "Ensaladas, sándwiches, batidos.",
//     },
//     {
//       id: "medium",
//       name: "Media",
//       emoji: "😌",
//       description:
//         "Requiere algo de experiencia, técnicas e ingredientes accesibles.",
//       examples: "Arroces, pasta fresca, panes básicos.",
//     },
//     {
//       id: "hard",
//       name: "Difícil",
//       emoji: "😎",
//       description:
//         "Técnicas avanzadas, tiempos precisos o ingredientes especiales.",
//       examples: "Soufflés, pasteles elaborados, platos gourmet.",
//     },
//   ];

//   return (
//     <div className="space-y-8 bg-white rounded-lg p-4">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">
//           Nivel de dificultad
//         </h2>
//         <p className="text-gray-600 mb-6">
//           ¿Qué nivel de experiencia culinaria requiere esta receta?
//         </p>
//       </div>

//       <div className="grid grid-cols-1 gap-4">
//         {difficulties.map((difficulty) => (
//           <button
//             key={difficulty.id}
//             // onClick={() =>
//             //   updateRecipeData({ difficulty: difficulty.id as any })
//             // }
//             className={`group flex flex-col p-6 rounded-xl transition-all ${
//               recipeData.difficulty === difficulty.id
//                 ? "bg-indigo-50 border-2 border-indigo-200 shadow-sm"
//                 : "bg-white border-2 border-gray-100 hover:border-indigo-100 hover:shadow-sm"
//             }`}
//           >
//             <div className="flex items-center mb-2">
//               <span className="text-3xl mr-3">{difficulty.emoji}</span>
//               <h3
//                 className={`font-medium text-lg ${
//                   recipeData.difficulty === difficulty.id
//                     ? "text-indigo-700"
//                     : "text-gray-800"
//                 }`}
//               >
//                 {difficulty.name}
//               </h3>
//             </div>

//             <div className="text-left pl-11">
//               <p className="text-gray-600 mb-1">{difficulty.description}</p>
//               <p className="text-sm text-gray-500">
//                 Ejemplos: {difficulty.examples}
//               </p>
//             </div>
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// export function PortionsStep() {
//   //   const { recipeData, updateRecipeData } = useRecipe();

//   const recipeData = {
//     portions: 4,
//   };

//   const incrementPortions = () => {
//     // updateRecipeData({ portions: recipeData.portions + 1 });
//   };

//   const decrementPortions = () => {
//     if (recipeData.portions > 1) {
//       //   updateRecipeData({ portions: recipeData.portions - 1 });
//     }
//   };

//   const portionTypes = [
//     { id: "serving", label: "Porciones" },
//     { id: "people", label: "Personas" },
//     { id: "units", label: "Unidades" },
//   ];

//   return (
//     <div className="space-y-8 bg-white rounded-lg p-4">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">Porciones</h2>
//         <p className="text-gray-600 mb-6">
//           ¿Para cuántas personas o porciones está pensada esta receta?
//         </p>
//       </div>

//       <div className="space-y-6">
//         <div className="flex flex-col items-center justify-center">
//           <div className="flex items-center">
//             <button
//               onClick={decrementPortions}
//               disabled={recipeData.portions <= 1}
//               className="w-12 h-12 rounded-l-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               <Minus size={24} />
//             </button>

//             <div className="h-12 w-24 flex items-center justify-center text-4xl font-bold text-indigo-700 bg-indigo-50 border-y border-indigo-100">
//               {recipeData.portions}
//             </div>

//             <button
//               onClick={incrementPortions}
//               className="w-12 h-12 rounded-r-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
//             >
//               <Plus size={24} />
//             </button>
//           </div>

//           <div className="mt-4 flex space-x-2">
//             {portionTypes.map((type) => (
//               <button
//                 key={type.id}
//                 onClick={() => {
//                   /* Would update portion type if needed */
//                 }}
//                 className={`px-4 py-2 rounded-lg transition-colors ${
//                   type.id === "serving"
//                     ? "bg-indigo-100 text-indigo-700 font-medium"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                 }`}
//               >
//                 {type.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="bg-indigo-50 rounded-lg p-4 text-indigo-800 text-sm">
//           <p className="text-indigo-700">
//             Recuerda que las cantidades de los ingredientes se refieren a esta
//             cantidad de porciones. Si más adelante el usuario quiere ajustar las
//             porciones, los ingredientes se recalcularán automáticamente.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export function TimeStep() {
//   //   const { recipeData, updateRecipeData } = useRecipe();

//   const recipeData = {
//     preparationTime: 15,
//     cookingTime: 30,
//     totalTime: 45,
//   };

//   // Calculate total time whenever prep or cooking time changes
//   useEffect(() => {
//     const totalTime = recipeData.preparationTime + recipeData.cookingTime;
//     // updateRecipeData({ totalTime });
//   }, [recipeData.preparationTime, recipeData.cookingTime]);

//   // Convert minutes to human-readable format
//   const formatTime = (minutes: number): string => {
//     if (minutes === 0) return "0 minutos";

//     const hours = Math.floor(minutes / 60);
//     const mins = minutes % 60;

//     if (hours === 0) return `${mins} minutos`;
//     if (mins === 0) return `${hours} ${hours === 1 ? "hora" : "horas"}`;

//     return `${hours} ${hours === 1 ? "hora" : "horas"} y ${mins} minutos`;
//   };

//   return (
//     <div className="space-y-8 bg-white rounded-lg p-4">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">
//           Tiempos de preparación
//         </h2>
//         <p className="text-gray-600 mb-6">
//           Define cuánto tiempo toma preparar y cocinar esta receta.
//         </p>
//       </div>

//       <div className="space-y-6">
//         {/* Preparation Time */}
//         <div className="space-y-3">
//           <label
//             htmlFor="prep-time"
//             className="block text-sm font-medium text-gray-700"
//           >
//             Tiempo de preparación
//           </label>
//           <div className="flex gap-4 items-center">
//             <input
//               id="prep-time"
//               type="number"
//               min="0"
//               value={recipeData.preparationTime}
//               //   onChange={(e) =>
//               //     updateRecipeData({
//               //       preparationTime: parseInt(e.target.value) || 0,
//               //     })
//               //   }
//               className="w-20 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200 focus:ring-opacity-50 focus:border-indigo-500 focus:outline-none transition-colors"
//             />
//             <span className="text-gray-500">minutos</span>
//           </div>
//           <p className="text-sm text-gray-500">
//             Tiempo necesario para preparar todos los ingredientes antes de
//             cocinar.
//           </p>
//         </div>

//         {/* Cooking Time */}
//         <div className="space-y-3">
//           <label
//             htmlFor="cooking-time"
//             className="block text-sm font-medium text-gray-700"
//           >
//             Tiempo de cocción
//           </label>
//           <div className="flex gap-4 items-center">
//             <input
//               id="cooking-time"
//               type="number"
//               min="0"
//               value={recipeData.cookingTime}
//               //   onChange={(e) =>
//               //     updateRecipeData({ cookingTime: parseInt(e.target.value) || 0 })
//               //   }
//               className="w-20 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-indigo-200 focus:ring-opacity-50 focus:border-indigo-500 focus:outline-none transition-colors"
//             />
//             <span className="text-gray-500">minutos</span>
//           </div>
//           <p className="text-sm text-gray-500">
//             Tiempo total de cocción, incluyendo horneado, fritura, etc.
//           </p>
//         </div>

//         {/* Total Time */}
//         <div className="bg-indigo-50 rounded-lg p-4 flex items-start">
//           <Clock className="text-indigo-600 mt-1 mr-3" size={20} />
//           <div>
//             <p className="font-medium text-indigo-800">Tiempo total:</p>
//             <p className="text-indigo-700 text-lg">
//               {formatTime(recipeData.totalTime)}
//             </p>
//             <p className="text-sm text-indigo-600 mt-1">
//               (Preparación + Cocción)
//             </p>
//           </div>
//         </div>

//         <div className="bg-amber-50 rounded-lg p-4 text-amber-800 text-sm">
//           <p className="font-medium mb-1">Consejo:</p>
//           <p className="text-amber-700">
//             Incluye tiempos de descanso, marinado o refrigeración en el tiempo
//             de preparación. El tiempo de cocción debe reflejar solo el tiempo
//             activo de cocción a fuego/horno.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export function PreferencesStep() {
//   //   const { recipeData, updateRecipeData } = useRecipe();

//   const recipeData = {
//     time: { prep: 15, cook: 30, rest: 0 },
//     preferences: {
//       vegan: false,
//       vegetarian: false,
//       glutenFree: false,
//       lactoseFree: false,
//     },
//   };

//   const togglePreference = (
//     preference: keyof typeof recipeData.preferences
//   ) => {
//     // updateRecipeData({
//     //   preferences: {
//     //     ...recipeData.preferences,
//     //     [preference]: !recipeData.preferences[preference],
//     //   },
//     // });
//   };

//   const preferences = [
//     {
//       id: "vegan",
//       name: "Vegano",
//       icon: <Leaf className="text-green-600" size={24} />,
//       description:
//         "No contiene ningún producto de origen animal (carne, pescado, huevos, lácteos, miel, etc.)",
//       active: recipeData.preferences.vegan,
//     },
//     {
//       id: "vegetarian",
//       name: "Vegetariano",
//       icon: <Leaf className="text-emerald-600" size={24} />,
//       description:
//         "No contiene carne ni pescado, pero puede incluir huevos o lácteos",
//       active: recipeData.preferences.vegetarian,
//     },
//     {
//       id: "glutenFree",
//       name: "Sin gluten",
//       icon: <Wheat className="text-amber-600" size={24} />,
//       description:
//         "No contiene trigo, cebada, centeno ni otros cereales con gluten",
//       active: recipeData.preferences.glutenFree,
//     },
//     {
//       id: "lactoseFree",
//       name: "Sin lactosa",
//       icon: <MilkOff className="text-blue-600" size={24} />,
//       description: "No contiene leche ni derivados lácteos con lactosa",
//       active: recipeData.preferences.lactoseFree,
//     },
//   ];

//   return (
//     <div className="space-y-8 bg-white rounded-lg p-4">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">
//           Preferencias dietéticas
//         </h2>
//         <p className="text-gray-600 mb-6">
//           Indica si esta receta es adecuada para alguna de las siguientes
//           preferencias alimentarias.
//         </p>
//       </div>

//       <div className="space-y-4">
//         {preferences.map((preference) => (
//           <button
//             key={preference.id}
//             onClick={() =>
//               togglePreference(
//                 preference.id as keyof typeof recipeData.preferences
//               )
//             }
//             className={`w-full group flex items-center p-4 rounded-xl border-2 transition-all ${
//               preference.active
//                 ? "bg-green-50 border-green-200 shadow-sm"
//                 : "bg-white border-gray-100 hover:border-green-100 hover:shadow-sm"
//             }`}
//             type="button"
//           >
//             <div
//               className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
//                 preference.active ? "bg-green-100" : "bg-gray-100"
//               }`}
//             >
//               {preference.icon}
//             </div>
//             <div className="text-left">
//               <h3
//                 className={`font-medium ${
//                   preference.active ? "text-green-700" : "text-gray-800"
//                 }`}
//               >
//                 {preference.name}
//               </h3>
//               <p className="text-sm text-gray-500">{preference.description}</p>
//             </div>
//             <div className="ml-auto">
//               <div
//                 className={`w-6 h-6 rounded-full border flex items-center justify-center ${
//                   preference.active
//                     ? "border-green-500 bg-green-500"
//                     : "border-gray-300"
//                 }`}
//               >
//                 {preference.active && (
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-4 w-4 text-white"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M5 13l4 4L19 7"
//                     />
//                   </svg>
//                 )}
//               </div>
//             </div>
//           </button>
//         ))}
//       </div>

//       <div className="bg-indigo-50 rounded-lg p-4 text-indigo-800 text-sm mt-6">
//         <p className="font-medium mb-1">Consideraciones importantes:</p>
//         <ul className="list-disc list-inside space-y-1 text-indigo-700">
//           <li>
//             Verifica todos los ingredientes y su procedencia para asegurar que
//             cumplen con las preferencias marcadas.
//           </li>
//           <li>
//             Si la receta es vegana, también es automáticamente vegetariana.
//           </li>
//           <li>
//             Para recetas sin gluten, asegúrate de que no haya contaminación
//             cruzada.
//           </li>
//           <li>
//             Si tienes dudas sobre algún ingrediente, investiga su composición o
//             deja sin marcar la preferencia.
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// }

// export function ImagesStep({ formData, setFormData }) {
//   //   const { recipeData, updateRecipeData } = useRecipe();

//   const recipeData = {
//     images: {
//       mobile: null,
//       mobilePreview: null,
//       desktop: null,
//       desktopPreview: null,
//     },
//     category: "esta receta",
//   };

//   const mobileInputRef = useRef<HTMLInputElement>(null);
//   const desktopInputRef = useRef<HTMLInputElement>(null);
//   const [mobileError, setMobileError] = useState<string | null>(null);
//   const [desktopError, setDesktopError] = useState<string | null>(null);
//   const [imageQuality, setImageQuality] = useState<{
//     mobile: number | null;
//     desktop: number | null;
//   }>({
//     mobile: null,
//     desktop: null,
//   });
//   const [showAIGenerator, setShowAIGenerator] = useState(false);
//   const [generatingAIImage, setGeneratingAIImage] = useState(false);
//   const [aiStyleOptions] = useState([
//     "Fotografía profesional",
//     "Estilo minimalista",
//     "Aspecto vintage",
//     "Iluminación brillante",
//     "Fondo oscuro",
//   ]);
//   const [selectedAIStyle, setSelectedAIStyle] = useState(
//     "Fotografía profesional"
//   );

//   const handleMobileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0] || null;
//     handleImageValidation(file, "mobile");
//   };

//   const handleDesktopImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0] || null;
//     handleImageValidation(file, "desktop");
//   };

//   const handleImageValidation = (
//     file: File | null,
//     type: "mobile" | "desktop"
//   ) => {
//     if (!file) return;

//     // Reset error state
//     if (type === "mobile") {
//       setMobileError(null);
//     } else {
//       setDesktopError(null);
//     }

//     // Basic validation (file type and size)
//     if (!file.type.startsWith("image/")) {
//       const error = "El archivo debe ser una imagen (JPG, PNG, etc.)";
//       //   type === "mobile" ? setMobileError(error) : setDesktopError(error);
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       // 5MB limit
//       const error = "La imagen no debe superar los 5MB";
//       //   type === "mobile" ? setMobileError(error) : setDesktopError(error);
//       return;
//     }

//     // Create image preview
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       const preview = e.target?.result as string;

//       // Image dimension validation via a temporary Image object
//       const img = new Image();
//       img.onload = () => {
//         // Evaluate image quality (very simple algorithm based on dimensions)
//         const imgQuality = evaluateImageQuality(
//           img.width,
//           img.height,
//           file.size
//         );

//         if (type === "mobile") {
//           setImageQuality((prev) => ({ ...prev, mobile: imgQuality }));

//           // For mobile: validate portrait orientation
//           if (img.width > img.height) {
//             setMobileError(
//               "La imagen para móvil debe tener orientación vertical (altura > anchura)"
//             );
//             return;
//           }

//           if (img.width < 320 || img.height < 480) {
//             setMobileError("Resolución mínima recomendada: 320x480px");
//             return;
//           }

//           //   updateRecipeData({
//           //     images: {
//           //       ...recipeData.images,
//           //       mobile: file,
//           //       mobilePreview: preview,
//           //     },
//           //   });
//         }
//         // For desktop: validate landscape orientation
//         else {
//           setImageQuality((prev) => ({ ...prev, desktop: imgQuality }));

//           if (img.width < img.height) {
//             setDesktopError(
//               "La imagen para desktop debe tener orientación horizontal (anchura > altura)"
//             );
//             return;
//           }

//           if (img.width < 1024 || img.height < 576) {
//             setDesktopError("Resolución mínima recomendada: 1024x576px");
//             return;
//           }

//           //   updateRecipeData({
//           //     images: {
//           //       ...recipeData.images,
//           //       desktop: file,
//           //       desktopPreview: preview,
//           //     },
//           //   });
//         }
//       };

//       img.src = preview;
//     };

//     reader.readAsDataURL(file);
//   };

//   // Simple function to evaluate image quality
//   const evaluateImageQuality = (
//     width: number,
//     height: number,
//     fileSize: number
//   ): number => {
//     let score = 0;

//     // Dimension score (60% of total)
//     const pixelCount = width * height;
//     if (pixelCount > 2000000)
//       score += 60; // > 2MP
//     else if (pixelCount > 1000000)
//       score += 45; // > 1MP
//     else if (pixelCount > 500000)
//       score += 30; // > 0.5MP
//     else score += 15;

//     // Size efficiency score (40% of total)
//     // Bytes per pixel - lower is better (more compression efficiency)
//     const bytesPerPixel = fileSize / pixelCount;
//     if (bytesPerPixel < 0.5) score += 40;
//     else if (bytesPerPixel < 1) score += 30;
//     else if (bytesPerPixel < 2) score += 20;
//     else score += 10;

//     return Math.min(100, score);
//   };

//   const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     e.currentTarget.classList.add("border-indigo-500", "bg-indigo-50");
//   };

//   const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
//     e.currentTarget.classList.remove("border-indigo-500", "bg-indigo-50");
//   };

//   const handleDrop = (
//     e: React.DragEvent<HTMLDivElement>,
//     type: "mobile" | "desktop"
//   ) => {
//     e.preventDefault();
//     e.currentTarget.classList.remove("border-indigo-500", "bg-indigo-50");

//     const file = e.dataTransfer.files?.[0] || null;
//     if (file) {
//       handleImageValidation(file, type);
//     }
//   };

//   const handleRemoveImage = (type: "mobile" | "desktop") => {
//     if (type === "mobile") {
//       //   updateRecipeData({
//       //     images: {
//       //       ...recipeData.images,
//       //       mobile: null,
//       //       mobilePreview: "",
//       //     },
//       //   });
//       if (mobileInputRef.current) mobileInputRef.current.value = "";
//       setMobileError(null);
//       setImageQuality((prev) => ({ ...prev, mobile: null }));
//     } else {
//       //   updateRecipeData({
//       //     images: {
//       //       ...recipeData.images,
//       //       desktop: null,
//       //       desktopPreview: "",
//       //     },
//       //   });
//       if (desktopInputRef.current) desktopInputRef.current.value = "";
//       setDesktopError(null);
//       setImageQuality((prev) => ({ ...prev, desktop: null }));
//     }
//   };

//   // Toggle AI Image Generator UI
//   const toggleAIGenerator = () => {
//     setShowAIGenerator(!showAIGenerator);
//   };

//   // Generate image with AI (simulated)
//   const generateImageWithAI = (type: "mobile" | "desktop") => {
//     setGeneratingAIImage(true);

//     // In a real app, this would call an AI image generation API
//     // Here we simulate with a delay and placeholder images
//     setTimeout(() => {
//       // Use a placeholder image from Unsplash based on the recipe
//       let imageUrl;

//       // Select image based on recipe category (this would be AI-generated in production)
//       if (
//         recipeData.category === "breakfast" ||
//         recipeData.category === "desayunos"
//       ) {
//         imageUrl =
//           "https://images.unsplash.com/photo-1533089860892-a9b969df67f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80";
//       } else if (
//         recipeData.category === "main-dishes" ||
//         recipeData.category === "platos-fuertes"
//       ) {
//         imageUrl =
//           "https://images.unsplash.com/photo-1546549032-9571cd6b27df?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80";
//       } else if (
//         recipeData.category === "desserts" ||
//         recipeData.category === "postres"
//       ) {
//         imageUrl =
//           "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80";
//       } else if (
//         recipeData.category === "drinks" ||
//         recipeData.category === "bebidas"
//       ) {
//         imageUrl =
//           "https://images.unsplash.com/photo-1604085792782-8d92f276d7d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80";
//       } else {
//         imageUrl =
//           "https://images.unsplash.com/photo-1576402187878-974f70c890a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80";
//       }

//       // "Download" the image and create a simulated File object
//       fetch(imageUrl)
//         .then((response) => response.blob())
//         .then((blob) => {
//           const file = new File([blob], `ai-generated-${type}.jpg`, {
//             type: "image/jpeg",
//           });
//           handleImageValidation(file, type);
//           setGeneratingAIImage(false);
//           setShowAIGenerator(false);
//         })
//         .catch(() => {
//           setGeneratingAIImage(false);
//           //   type === "mobile"
//           //     ? setMobileError("Error al generar la imagen. Inténtalo de nuevo.")
//           //     : setDesktopError(
//           //         "Error al generar la imagen. Inténtalo de nuevo."
//           //       );
//         });
//     }, 2500);
//   };

//   return (
//     <div className="space-y-8 bg-white rounded-lg p-4">
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800 mb-1">
//           Imágenes de la receta
//         </h2>
//         <p className="text-gray-600 mb-6">
//           Sube imágenes atractivas de tu receta para que se vean perfectamente
//           en diferentes dispositivos.
//         </p>
//       </div>

//       {/* AI Image Generator Toggle Button */}
//       <div className="flex justify-end mb-2">
//         <button
//           onClick={toggleAIGenerator}
//           className="flex items-center px-3 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity text-sm"
//         >
//           <Sparkles size={16} className="mr-2" />
//           {showAIGenerator ? "Ocultar generador IA" : "Generar imágenes con IA"}
//         </button>
//       </div>

//       {/* AI Image Generator UI */}
//       {showAIGenerator && (
//         <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6 mb-6 border border-indigo-100">
//           <h3 className="text-lg font-semibold text-indigo-800 mb-4 flex items-center">
//             <Sparkles size={20} className="mr-2 text-indigo-600" />
//             Generador de imágenes con IA
//           </h3>

//           <p className="text-indigo-700 mb-4">
//             Usa nuestro generador de imágenes con IA para crear atractivas
//             visualizaciones de tu receta sin necesidad de fotografía.
//           </p>

//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-indigo-700 mb-2">
//                 Estilo visual
//               </label>
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
//                 {aiStyleOptions.map((style) => (
//                   <button
//                     key={style}
//                     onClick={() => setSelectedAIStyle(style)}
//                     className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
//                       selectedAIStyle === style
//                         ? "bg-indigo-100 border-indigo-300 text-indigo-800"
//                         : "bg-white border-gray-200 text-gray-700 hover:bg-indigo-50"
//                     }`}
//                   >
//                     {style}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row gap-4 pt-2">
//               <button
//                 onClick={() => generateImageWithAI("mobile")}
//                 disabled={generatingAIImage}
//                 className="flex-1 flex items-center justify-center px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//               >
//                 {generatingAIImage ? (
//                   <>
//                     <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
//                     Generando imagen...
//                   </>
//                 ) : (
//                   <>
//                     <Smartphone size={18} className="mr-2" />
//                     Generar para móvil
//                   </>
//                 )}
//               </button>

//               <button
//                 onClick={() => generateImageWithAI("desktop")}
//                 disabled={generatingAIImage}
//                 className="flex-1 flex items-center justify-center px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//               >
//                 {generatingAIImage ? (
//                   <>
//                     <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
//                     Generando imagen...
//                   </>
//                 ) : (
//                   <>
//                     <Monitor size={18} className="mr-2" />
//                     Generar para escritorio
//                   </>
//                 )}
//               </button>
//             </div>

//             <p className="text-sm text-indigo-600 mt-2">
//               Nota: Las imágenes generadas por IA son para uso visual solamente.
//               Recomendamos usar fotografías reales para la versión final.
//             </p>
//           </div>
//         </div>
//       )}

//       <div className="grid md:grid-cols-2 gap-8">
//         {/* Mobile Image Upload */}
//         <div className="space-y-3">
//           <div className="flex items-center gap-2 mb-2">
//             <Smartphone size={20} className="text-indigo-600" />
//             <h3 className="font-medium text-gray-800">
//               Imagen para dispositivos móviles
//             </h3>
//           </div>

//           <div
//             className={`relative border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center bg-gray-50 transition-colors ${
//               mobileError
//                 ? "border-red-300"
//                 : "border-gray-300 hover:border-indigo-300"
//             } ${recipeData.images.mobilePreview ? "p-0 overflow-hidden" : "h-64"}`}
//             onDragOver={handleDragOver}
//             onDragLeave={handleDragLeave}
//             onDrop={(e) => handleDrop(e, "mobile")}
//           >
//             {recipeData.images.mobilePreview ? (
//               <>
//                 <img
//                   src={recipeData.images.mobilePreview}
//                   alt="Vista previa para móvil"
//                   className="w-full h-64 object-cover"
//                 />
//                 <div className="absolute top-2 right-2 flex space-x-2">
//                   <button
//                     onClick={() => handleRemoveImage("mobile")}
//                     className="bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
//                   >
//                     <X size={18} className="text-gray-600" />
//                   </button>

//                   {imageQuality.mobile !== null && (
//                     <div
//                       className="bg-white rounded-full p-1 shadow-md cursor-help"
//                       title="Calidad de imagen"
//                     >
//                       <div
//                         className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium"
//                         style={{
//                           backgroundColor:
//                             imageQuality.mobile >= 70
//                               ? "#10b981"
//                               : imageQuality.mobile >= 40
//                                 ? "#f59e0b"
//                                 : "#ef4444",
//                           color: "white",
//                         }}
//                       >
//                         {imageQuality.mobile}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </>
//             ) : (
//               <>
//                 <div className="smartphone-mockup bg-white w-16 h-32 rounded-lg border-4 border-gray-300 mb-4"></div>
//                 <Upload size={24} className="text-gray-400 mb-2" />
//                 <p className="text-sm text-gray-600 mb-1">
//                   Arrastra y suelta una imagen o
//                 </p>
//                 <button
//                   onClick={() => mobileInputRef.current?.click()}
//                   className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
//                 >
//                   Selecciona un archivo
//                 </button>
//                 <p className="text-xs text-gray-500 mt-2">
//                   Formato vertical (9:16) • JPG, PNG • Máx. 5MB
//                 </p>
//                 <input
//                   ref={mobileInputRef}
//                   type="file"
//                   accept="image/*"
//                   onChange={handleMobileImageUpload}
//                   className="hidden"
//                 />
//               </>
//             )}
//           </div>

//           {mobileError && (
//             <div className="flex items-start text-xs text-red-600 mt-1">
//               <AlertCircle size={14} className="mr-1 flex-shrink-0 mt-0.5" />
//               <span>{mobileError}</span>
//             </div>
//           )}

//           {imageQuality.mobile !== null &&
//             imageQuality.mobile < 60 &&
//             !mobileError && (
//               <div className="flex items-start text-xs text-amber-600 mt-1">
//                 <AlertCircle size={14} className="mr-1 flex-shrink-0 mt-0.5" />
//                 <span>
//                   La calidad de esta imagen es baja. Considera usar una imagen
//                   con mayor resolución.
//                 </span>
//               </div>
//             )}
//         </div>

//         {/* Desktop Image Upload */}
//         <div className="space-y-3">
//           <div className="flex items-center gap-2 mb-2">
//             <Monitor size={20} className="text-indigo-600" />
//             <h3 className="font-medium text-gray-800">
//               Imagen para dispositivos de escritorio
//             </h3>
//           </div>

//           <div
//             className={`relative border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center bg-gray-50 transition-colors ${
//               desktopError
//                 ? "border-red-300"
//                 : "border-gray-300 hover:border-indigo-300"
//             } ${recipeData.images.desktopPreview ? "p-0 overflow-hidden" : "h-64"}`}
//             onDragOver={handleDragOver}
//             onDragLeave={handleDragLeave}
//             onDrop={(e) => handleDrop(e, "desktop")}
//           >
//             {recipeData.images.desktopPreview ? (
//               <>
//                 <img
//                   src={recipeData.images.desktopPreview}
//                   alt="Vista previa para escritorio"
//                   className="w-full h-64 object-cover"
//                 />
//                 <div className="absolute top-2 right-2 flex space-x-2">
//                   <button
//                     onClick={() => handleRemoveImage("desktop")}
//                     className="bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
//                   >
//                     <X size={18} className="text-gray-600" />
//                   </button>

//                   {imageQuality.desktop !== null && (
//                     <div
//                       className="bg-white rounded-full p-1 shadow-md cursor-help"
//                       title="Calidad de imagen"
//                     >
//                       <div
//                         className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium"
//                         style={{
//                           backgroundColor:
//                             imageQuality.desktop >= 70
//                               ? "#10b981"
//                               : imageQuality.desktop >= 40
//                                 ? "#f59e0b"
//                                 : "#ef4444",
//                           color: "white",
//                         }}
//                       >
//                         {imageQuality.desktop}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </>
//             ) : (
//               <>
//                 <div className="desktop-mockup bg-white w-32 h-18 rounded-lg border-4 border-gray-300 mb-4"></div>
//                 <Upload size={24} className="text-gray-400 mb-2" />
//                 <p className="text-sm text-gray-600 mb-1">
//                   Arrastra y suelta una imagen o
//                 </p>
//                 <button
//                   onClick={() => desktopInputRef.current?.click()}
//                   className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
//                 >
//                   Selecciona un archivo
//                 </button>
//                 <p className="text-xs text-gray-500 mt-2">
//                   Formato horizontal (16:9) • JPG, PNG • Máx. 5MB
//                 </p>
//                 <input
//                   ref={desktopInputRef}
//                   type="file"
//                   accept="image/*"
//                   onChange={handleDesktopImageUpload}
//                   className="hidden"
//                 />
//               </>
//             )}
//           </div>

//           {desktopError && (
//             <div className="flex items-start text-xs text-red-600 mt-1">
//               <AlertCircle size={14} className="mr-1 flex-shrink-0 mt-0.5" />
//               <span>{desktopError}</span>
//             </div>
//           )}

//           {imageQuality.desktop !== null &&
//             imageQuality.desktop < 60 &&
//             !desktopError && (
//               <div className="flex items-start text-xs text-amber-600 mt-1">
//                 <AlertCircle size={14} className="mr-1 flex-shrink-0 mt-0.5" />
//                 <span>
//                   La calidad de esta imagen es baja. Considera usar una imagen
//                   con mayor resolución.
//                 </span>
//               </div>
//             )}
//         </div>
//       </div>

//       {/* Preview how images will appear */}
//       {(recipeData.images.mobilePreview ||
//         recipeData.images.desktopPreview) && (
//         <div className="mt-6 bg-white border border-gray-200 rounded-lg p-4">
//           <div className="flex items-center mb-4">
//             <Eye size={20} className="text-indigo-600 mr-2" />
//             <h3 className="font-medium text-gray-800">Previsualización</h3>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {recipeData.images.mobilePreview && (
//               <div className="flex flex-col items-center">
//                 <p className="text-sm text-gray-600 mb-2">Vista en móvil</p>
//                 <div className="w-32 h-64 bg-gray-800 rounded-lg p-1 overflow-hidden">
//                   <div className="w-full h-full rounded-md overflow-hidden">
//                     <img
//                       src={recipeData.images.mobilePreview}
//                       alt="Mobile preview"
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}

//             {recipeData.images.desktopPreview && (
//               <div className="flex flex-col items-center col-span-1 md:col-span-2">
//                 <p className="text-sm text-gray-600 mb-2">
//                   Vista en escritorio
//                 </p>
//                 <div className="w-full max-w-md bg-gray-800 rounded-lg p-1 overflow-hidden">
//                   <div className="w-full aspect-video rounded-md overflow-hidden">
//                     <img
//                       src={recipeData.images.desktopPreview}
//                       alt="Desktop preview"
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       <div className="bg-indigo-50 rounded-lg p-4 text-indigo-800 text-sm mt-6">
//         <p className="font-medium mb-1">Recomendaciones:</p>
//         <ul className="list-disc list-inside space-y-1 text-indigo-700">
//           <li>
//             Utiliza imágenes de alta calidad, bien iluminadas y que muestren
//             claramente el resultado final.
//           </li>
//           <li>
//             Para móvil: orientación vertical (9:16), resolución mínima
//             320x480px.
//           </li>
//           <li>
//             Para escritorio: orientación horizontal (16:9), resolución mínima
//             1024x576px.
//           </li>
//           <li>
//             Evita imágenes con texto superpuesto o marcas de agua que
//             distraigan.
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// }

// export function VideoStep({ formData, setFormData }) {
//   const [videoType, setVideoType] = useState(formData.video.type || "link");

//   const handleVideoTypeChange = (type: string) => {
//     setVideoType(type);
//     setFormData({
//       ...formData,
//       video: {
//         ...formData.video,
//         type: type,
//         url: "",
//         file: null,
//         thumbnail: null,
//       },
//     });
//   };

//   const handleLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({
//       ...formData,
//       video: {
//         ...formData.video,
//         url: e.target.value,
//       },
//     });
//   };

//   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       const videoFile = e.target.files[0];

//       setFormData({
//         ...formData,
//         video: {
//           ...formData.video,
//           file: {
//             name: videoFile.name,
//             size: videoFile.size,
//             type: videoFile.type,
//           },
//         },
//       });
//     }
//   };

//   const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       const thumbnailFile = e.target.files[0];

//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setFormData({
//           ...formData,
//           video: {
//             ...formData.video,
//             thumbnail: {
//               preview: reader.result,
//               name: thumbnailFile.name,
//             },
//           },
//         });
//       };
//       reader.readAsDataURL(thumbnailFile);
//     }
//   };

//   const isValidVideoLink = () => {
//     if (!formData.video.url) return false;
//     return (
//       formData.video.url.includes("youtube.com") ||
//       formData.video.url.includes("youtu.be") ||
//       formData.video.url.includes("vimeo.com")
//     );
//   };

//   // Estado de progreso simulado para subida de archivo
//   const uploadProgress = formData.video.file ? 100 : 0;

//   return (
//     <div className="space-y-6">
//       <div>
//         <h3 className="text-xl font-semibold text-gray-800">Vídeo</h3>
//         <p className="text-gray-500 mt-1">
//           Añade un vídeo para mostrar la preparación de tu receta
//         </p>
//       </div>

//       <div className="bg-white rounded-lg border border-gray-200 p-5">
//         <div className="flex mb-5">
//           <button
//             onClick={() => handleVideoTypeChange("link")}
//             className={`flex-1 px-4 py-2 text-sm font-medium text-center rounded-l-lg border-y border-l transition-colors ${
//               videoType === "link"
//                 ? "bg-indigo-50 text-indigo-600 border-indigo-200"
//                 : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
//             }`}
//           >
//             Enlace de video
//           </button>
//           <button
//             onClick={() => handleVideoTypeChange("file")}
//             className={`flex-1 px-4 py-2 text-sm font-medium text-center rounded-r-lg border transition-colors ${
//               videoType === "file"
//                 ? "bg-indigo-50 text-indigo-600 border-indigo-200"
//                 : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
//             }`}
//           >
//             Subir archivo
//           </button>
//         </div>

//         {videoType === "link" ? (
//           <div className="space-y-5">
//             <div>
//               <label
//                 htmlFor="video-url"
//                 className="block text-sm font-medium text-gray-700 mb-1"
//               >
//                 URL del video (YouTube o Vimeo)
//               </label>
//               <input
//                 id="video-url"
//                 type="text"
//                 value={formData.video.url || ""}
//                 onChange={handleLinkChange}
//                 placeholder="https://www.youtube.com/watch?v=..."
//                 className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
//               />

//               {formData.video.url && !isValidVideoLink() && (
//                 <p className="mt-1 text-sm text-red-500">
//                   Por favor, introduce un enlace válido de YouTube o Vimeo.
//                 </p>
//               )}
//             </div>

//             {isValidVideoLink() && (
//               <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
//                 <h4 className="text-sm font-medium text-gray-700 mb-2">
//                   Vista previa
//                 </h4>
//                 <div className="aspect-video bg-gray-200 rounded flex items-center justify-center">
//                   <p className="text-gray-500">
//                     Vista previa del video de{" "}
//                     {formData.video.url.includes("youtube")
//                       ? "YouTube"
//                       : "Vimeo"}
//                   </p>
//                 </div>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div className="space-y-5">
//             {!formData.video.file ? (
//               <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
//                 <div className="flex flex-col items-center justify-center">
//                   <Upload size={24} className="text-gray-400 mb-2" />
//                   <p className="text-sm text-gray-600 mb-1">
//                     Arrastra o haz clic para subir
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     MP4, MOV o WEBM (máx. 100MB)
//                   </p>
//                 </div>
//                 <input
//                   type="file"
//                   accept="video/mp4,video/webm,video/quicktime"
//                   className="hidden"
//                   onChange={handleFileUpload}
//                 />
//               </label>
//             ) : (
//               <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
//                 <div className="flex items-center justify-between mb-3">
//                   <h4 className="text-sm font-medium text-gray-700">
//                     Archivo de video
//                   </h4>
//                   <button
//                     onClick={() =>
//                       setFormData({
//                         ...formData,
//                         video: { ...formData.video, file: null },
//                       })
//                     }
//                     className="text-gray-400 hover:text-red-500 transition-colors"
//                   >
//                     <X size={18} />
//                   </button>
//                 </div>

//                 <div className="flex items-center">
//                   <Video size={24} className="text-gray-500 mr-3" />
//                   <div className="flex-1">
//                     <p className="text-sm font-medium text-gray-700">
//                       {formData.video.file.name}
//                     </p>
//                     <p className="text-xs text-gray-500">
//                       {Math.round(
//                         (formData.video.file.size / (1024 * 1024)) * 10
//                       ) / 10}{" "}
//                       MB
//                     </p>
//                   </div>
//                   <Check size={18} className="text-green-500" />
//                 </div>

//                 <div className="mt-3">
//                   <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-green-500 rounded-full transition-all"
//                       style={{ width: `${uploadProgress}%` }}
//                     ></div>
//                   </div>
//                   <div className="flex justify-between text-xs text-gray-500 mt-1">
//                     <span>
//                       {uploadProgress === 100 ? "Completado" : "Subiendo..."}
//                     </span>
//                     <span>{uploadProgress}%</span>
//                   </div>
//                 </div>
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Miniatura personalizada (opcional)
//               </label>

//               {!formData.video.thumbnail ? (
//                 <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer aspect-video">
//                   <div className="flex flex-col items-center justify-center">
//                     <FileImage size={24} className="text-gray-400 mb-2" />
//                     <p className="text-sm text-gray-600">Subir miniatura</p>
//                   </div>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     className="hidden"
//                     onChange={handleThumbnailUpload}
//                   />
//                 </label>
//               ) : (
//                 <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
//                   <img
//                     src={formData.video.thumbnail.preview}
//                     alt="Miniatura"
//                     className="w-full h-full object-cover"
//                   />
//                   <button
//                     onClick={() =>
//                       setFormData({
//                         ...formData,
//                         video: { ...formData.video, thumbnail: null },
//                       })
//                     }
//                     className="absolute top-2 right-2 p-1 rounded-full bg-white text-red-500 hover:bg-red-100 transition-colors"
//                   >
//                     <X size={18} />
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Panel informativo sobre transcripción */}
//       {(videoType === "link" && isValidVideoLink()) ||
//       (videoType === "file" && formData.video.file) ? (
//         <div className="bg-green-50 rounded-lg border border-green-100 p-4">
//           <div className="flex items-center mb-2">
//             <Volume2 size={16} className="text-green-600 mr-2" />
//             <h4 className="text-sm font-medium text-green-700">
//               Transcripción automática
//             </h4>
//           </div>
//           <p className="text-sm text-green-600">
//             Generaremos automáticamente una transcripción del video para mejorar
//             el SEO de tu receta. Esta transcripción estará disponible en la
//             previsualización.
//           </p>
//         </div>
//       ) : null}
//     </div>
//   );
// }

// export function MetadataStep({ formData, setFormData }) {
//   const handleChange = (field: string, value: string | string[]) => {
//     setFormData({
//       ...formData,
//       metadata: {
//         ...formData.metadata,
//         [field]: value,
//       },
//     });
//   };

//   const handleKeywordAdd = (keyword: string) => {
//     if (keyword && !formData.metadata.keywords.includes(keyword)) {
//       handleChange("keywords", [...formData.metadata.keywords, keyword]);
//     }
//   };

//   const handleKeywordRemove = (keyword: string) => {
//     handleChange(
//       "keywords",
//       formData.metadata.keywords.filter((k: string) => k !== keyword)
//     );
//   };

//   const suggestedKeywords = [
//     "receta",
//     "cocina",
//     "comida",
//     "fácil",
//     "rápido",
//     "casero",
//     "saludable",
//     "vegetariano",
//     "vegano",
//     "sin gluten",
//     "postre",
//     "cena",
//     "almuerzo",
//   ];

//   // Máximos recomendados
//   const seoTitleMaxLength = 60;
//   const seoDescriptionMaxLength = 160;

//   return (
//     <div className="space-y-6 bg-white rounded-lg p-4">
//       <div>
//         <h3 className="text-xl font-semibold text-gray-800">Metadatos SEO</h3>
//         <p className="text-gray-500 mt-1">
//           Optimiza tu receta para motores de búsqueda
//         </p>
//       </div>

//       <div className="space-y-5">
//         <div>
//           <div className="flex justify-between mb-1">
//             <label
//               htmlFor="seo-title"
//               className="block text-sm font-medium text-gray-700"
//             >
//               Título SEO
//             </label>
//             <span
//               className={`text-xs ${
//                 formData.metadata.seoTitle.length > seoTitleMaxLength
//                   ? "text-red-500"
//                   : "text-gray-500"
//               }`}
//             >
//               {formData.metadata.seoTitle.length}/{seoTitleMaxLength}
//             </span>
//           </div>
//           <input
//             id="seo-title"
//             type="text"
//             value={formData.metadata.seoTitle}
//             onChange={(e) => handleChange("seoTitle", e.target.value)}
//             placeholder={
//               formData.name
//                 ? formData.name + " | Receta fácil y deliciosa"
//                 : "Título optimizado para SEO"
//             }
//             className={`w-full px-4 py-2 rounded-lg border focus:ring transition-all ${
//               formData.metadata.seoTitle.length > seoTitleMaxLength
//                 ? "border-red-300 focus:border-red-400 focus:ring-red-200"
//                 : "border-gray-200 focus:border-indigo-300 focus:ring-indigo-200 focus:ring-opacity-50"
//             }`}
//           />
//           {formData.metadata.seoTitle.length > seoTitleMaxLength && (
//             <p className="mt-1 text-sm text-red-500">
//               El título es demasiado largo y se cortará en Google.
//             </p>
//           )}
//         </div>

//         <div>
//           <div className="flex justify-between mb-1">
//             <label
//               htmlFor="seo-description"
//               className="block text-sm font-medium text-gray-700"
//             >
//               Descripción SEO
//             </label>
//             <span
//               className={`text-xs ${
//                 formData.metadata.seoDescription.length >
//                 seoDescriptionMaxLength
//                   ? "text-red-500"
//                   : "text-gray-500"
//               }`}
//             >
//               {formData.metadata.seoDescription.length}/
//               {seoDescriptionMaxLength}
//             </span>
//           </div>
//           <textarea
//             id="seo-description"
//             rows={3}
//             value={formData.metadata.seoDescription}
//             onChange={(e) => handleChange("seoDescription", e.target.value)}
//             placeholder="Escribe una descripción atractiva para resultados de búsqueda..."
//             className={`w-full px-4 py-2 rounded-lg border focus:ring transition-all ${
//               formData.metadata.seoDescription.length > seoDescriptionMaxLength
//                 ? "border-red-300 focus:border-red-400 focus:ring-red-200"
//                 : "border-gray-200 focus:border-indigo-300 focus:ring-indigo-200 focus:ring-opacity-50"
//             }`}
//           ></textarea>
//           {formData.metadata.seoDescription.length >
//             seoDescriptionMaxLength && (
//             <p className="mt-1 text-sm text-red-500">
//               La descripción es demasiado larga y se cortará en Google.
//             </p>
//           )}
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Palabras clave
//           </label>

//           <div className="mb-3">
//             <div className="flex flex-wrap gap-2 mb-2">
//               {formData.metadata.keywords.map((keyword: string) => (
//                 <div
//                   key={keyword}
//                   className="flex items-center bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm"
//                 >
//                   {keyword}
//                   <button
//                     onClick={() => handleKeywordRemove(keyword)}
//                     className="ml-1 text-indigo-400 hover:text-indigo-600"
//                   >
//                     <X size={14} />
//                   </button>
//                 </div>
//               ))}
//               {formData.metadata.keywords.length === 0 && (
//                 <div className="text-sm text-gray-500">
//                   No hay palabras clave añadidas
//                 </div>
//               )}
//             </div>

//             <div className="flex">
//               <input
//                 type="text"
//                 id="keyword-input"
//                 placeholder="Añade una palabra clave y presiona enter"
//                 className="flex-1 px-4 py-2 rounded-l-lg border border-gray-200 focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter") {
//                     e.preventDefault();
//                     const target = e.target as HTMLInputElement;
//                     handleKeywordAdd(target.value);
//                     target.value = "";
//                   }
//                 }}
//               />
//               <button
//                 onClick={() => {
//                   const input = document.getElementById(
//                     "keyword-input"
//                   ) as HTMLInputElement;
//                   handleKeywordAdd(input.value);
//                   input.value = "";
//                 }}
//                 className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-r-lg transition-colors"
//               >
//                 Añadir
//               </button>
//             </div>
//           </div>

//           <div>
//             <h4 className="text-sm font-medium text-gray-700 mb-2">
//               Sugerencias
//             </h4>
//             <div className="flex flex-wrap gap-2">
//               {suggestedKeywords.map((keyword) => (
//                 <button
//                   key={keyword}
//                   onClick={() => handleKeywordAdd(keyword)}
//                   disabled={formData.metadata.keywords.includes(keyword)}
//                   className={`px-3 py-1 rounded-full text-sm border transition-colors ${
//                     formData.metadata.keywords.includes(keyword)
//                       ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
//                       : "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-600"
//                   }`}
//                 >
//                   {keyword}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Vista previa de Google */}
//       <div className="mt-6">
//         <h4 className="text-sm font-medium text-gray-700 mb-3">
//           Vista previa en Google
//         </h4>
//         <div className="bg-white rounded-lg border border-gray-200 p-4">
//           <div className="text-[#1a0dab] text-xl mb-1 truncate">
//             {formData.metadata.seoTitle ||
//               (formData.name
//                 ? formData.name + " | Receta"
//                 : "Título de tu receta")}
//           </div>
//           <div className="text-[#006621] text-sm mb-1">
//             www.tusrecetas.com › recetas ›{" "}
//             {formData.name
//               ? formData.name.toLowerCase().replace(/\s+/g, "-")
//               : "tu-receta"}
//           </div>
//           <div className="text-sm text-gray-600 line-clamp-2">
//             {formData.metadata.seoDescription ||
//               "Añade una descripción para mostrar información relevante en los resultados de búsqueda."}
//           </div>
//           <div className="mt-1 text-xs text-gray-500 flex items-center">
//             <Calendar size={12} className="mr-1" />
//             {new Date().toLocaleDateString()}
//           </div>
//         </div>
//       </div>

//       {/* Vista previa OpenGraph */}
//       <div>
//         <h4 className="text-sm font-medium text-gray-700 mb-3">
//           Vista previa en redes sociales
//         </h4>
//         <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
//           <div className="h-48 bg-gray-200 flex items-center justify-center">
//             {formData.images.desktop ? (
//               <img
//                 src={formData.images.desktop.preview}
//                 alt="Vista previa"
//                 className="w-full h-full object-cover"
//               />
//             ) : (
//               <p className="text-gray-500 text-sm">
//                 Sin imagen de previsualización
//               </p>
//             )}
//           </div>
//           <div className="p-4">
//             <p className="text-xs text-gray-500">tusrecetas.com</p>
//             <h5 className="text-base font-semibold text-gray-800 my-1 line-clamp-1">
//               {formData.metadata.seoTitle ||
//                 (formData.name ? formData.name : "Título de tu receta")}
//             </h5>
//             <p className="text-sm text-gray-600 line-clamp-3">
//               {formData.metadata.seoDescription ||
//                 "Añade una descripción para mostrar información relevante cuando compartas en redes sociales."}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Schema JSON-LD */}
//       <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
//         <div className="flex items-center justify-between mb-3">
//           <div className="flex items-center">
//             <Cpu size={16} className="text-gray-600 mr-2" />
//             <h4 className="text-sm font-medium text-gray-700">
//               Schema.org Recipe Markup
//             </h4>
//           </div>
//           <button className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 px-2 py-1 rounded transition-colors">
//             Copiar
//           </button>
//         </div>
//         <div className="bg-gray-900 rounded p-3 overflow-auto max-h-32">
//           <pre className="text-green-400 text-xs">
//             {`{
//       "@context": "https://schema.org",
//       "@type": "Recipe",
//       "name": "${formData.name || "Título de la receta"}",
//       "description": "${formData.metadata.seoDescription || "Descripción de la receta"}",
//       "keywords": "${formData.metadata.keywords.join(", ")}",
//       "author": {
//         "@type": "Person",
//         "name": "Tu Nombre"
//       },
//       "datePublished": "${new Date().toISOString().split("T")[0]}",
//       "prepTime": "PT${formData.preparationTime || 0}M",
//       "cookTime": "PT${formData.cookingTime || 0}M",
//       "totalTime": "PT${formData.totalTime || 0}M",
//       "recipeYield": "${formData.portions || 0} porciones"
//     }`}
//           </pre>
//         </div>
//       </div>
//     </div>
//   );
// }

// export function ReviewStep({ formData }) {
//   // Calcular el porcentaje de completitud
//   const calculateCompleteness = () => {
//     let completedItems = 0;
//     let totalItems = 0;

//     // Verificar cada campo principal
//     if (formData.category) completedItems++;
//     totalItems++;

//     if (formData.name) completedItems++;
//     totalItems++;

//     if (formData.ingredients.length > 0 && formData.ingredients[0].name)
//       completedItems++;
//     totalItems++;

//     // Solo contará como completado si hay al menos una restricción seleccionada
//     if (Object.values(formData.restrictions).some((value) => value === true))
//       completedItems++;
//     totalItems++;

//     if (formData.difficulty) completedItems++;
//     totalItems++;

//     if (formData.portions > 0) completedItems++;
//     totalItems++;

//     if (formData.preparationTime > 0 || formData.cookingTime > 0)
//       completedItems++;
//     totalItems++;

//     if (Object.values(formData.preferences).some((value) => value !== ""))
//       completedItems++;
//     totalItems++;

//     if (formData.images.mobile || formData.images.desktop) completedItems++;
//     totalItems++;

//     if (
//       (formData.video.type === "link" && formData.video.url) ||
//       (formData.video.type === "file" && formData.video.file)
//     )
//       completedItems++;
//     totalItems++;

//     if (
//       formData.metadata.seoTitle ||
//       formData.metadata.seoDescription ||
//       formData.metadata.keywords.length > 0
//     )
//       completedItems++;
//     totalItems++;

//     return Math.round((completedItems / totalItems) * 100);
//   };

//   const completenessPercentage = calculateCompleteness();

//   // Verificar elementos cruciales que faltan
//   const getMissingItems = () => {
//     const missing = [];

//     if (!formData.name) missing.push("Nombre de la receta");
//     if (formData.ingredients.length === 0 || !formData.ingredients[0].name)
//       missing.push("Ingredientes");
//     if (!formData.images.mobile && !formData.images.desktop)
//       missing.push("Imágenes");
//     if (!formData.metadata.seoTitle) missing.push("Título SEO");
//     if (!formData.metadata.seoDescription) missing.push("Descripción SEO");

//     return missing;
//   };

//   const missingItems = getMissingItems();

//   // Obtener recomendaciones de mejora
//   const getRecommendations = () => {
//     const recommendations = [];

//     if (formData.metadata.seoTitle && formData.metadata.seoTitle.length < 30) {
//       recommendations.push(
//         "El título SEO es demasiado corto, considera añadir más detalles."
//       );
//     }

//     if (
//       formData.metadata.seoDescription &&
//       formData.metadata.seoDescription.length < 70
//     ) {
//       recommendations.push(
//         "La descripción SEO es demasiado corta, ofrece más información."
//       );
//     }

//     if (formData.metadata.keywords.length < 3) {
//       recommendations.push(
//         "Añade más palabras clave para mejorar la visibilidad."
//       );
//     }

//     if (!formData.video.url && !formData.video.file) {
//       recommendations.push(
//         "Considera añadir un video para aumentar el engagement."
//       );
//     }

//     return recommendations;
//   };

//   const recommendations = getRecommendations();

//   return (
//     <div className="space-y-6 bg-white rounded-lg p-4">
//       <div>
//         <h3 className="text-xl font-semibold text-gray-800">Revisión</h3>
//         <p className="text-gray-500 mt-1">
//           Revisa tu receta antes de la previsualización final
//         </p>
//       </div>

//       {/* Estado general */}
//       <div className="bg-white rounded-lg border border-gray-200 p-5">
//         <div className="flex items-center justify-between mb-4">
//           <h4 className="font-medium text-gray-800">Estado de completitud</h4>
//           <span
//             className={`text-sm font-medium ${
//               completenessPercentage < 70
//                 ? "text-red-600"
//                 : completenessPercentage < 90
//                   ? "text-amber-600"
//                   : "text-green-600"
//             }`}
//           >
//             {completenessPercentage}%
//           </span>
//         </div>

//         <div className="h-2 bg-gray-100 rounded-full mb-4">
//           <div
//             className={`h-full rounded-full transition-all duration-300 ${
//               completenessPercentage < 70
//                 ? "bg-red-500"
//                 : completenessPercentage < 90
//                   ? "bg-amber-500"
//                   : "bg-green-500"
//             }`}
//             style={{ width: `${completenessPercentage}%` }}
//           ></div>
//         </div>

//         {/* Elementos que faltan */}
//         {missingItems.length > 0 && (
//           <div className="mb-4">
//             <h5 className="text-sm font-medium text-red-600 mb-2">
//               Elementos pendientes:
//             </h5>
//             <ul className="space-y-1">
//               {missingItems.map((item, index) => (
//                 <li key={index} className="flex items-start text-sm">
//                   <X
//                     size={16}
//                     className="text-red-500 mt-0.5 mr-2 flex-shrink-0"
//                   />
//                   <span>{item}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {/* Recomendaciones */}
//         {recommendations.length > 0 && (
//           <div>
//             <h5 className="text-sm font-medium text-amber-600 mb-2">
//               Recomendaciones:
//             </h5>
//             <ul className="space-y-1">
//               {recommendations.map((recommendation, index) => (
//                 <li key={index} className="flex items-start text-sm">
//                   <Info
//                     size={16}
//                     className="text-amber-500 mt-0.5 mr-2 flex-shrink-0"
//                   />
//                   <span>{recommendation}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {/* Todo completado */}
//         {missingItems.length === 0 && recommendations.length === 0 && (
//           <div className="flex items-center justify-center p-4">
//             <div className="flex items-center space-x-2 text-green-600">
//               <Award size={20} />
//               <span className="font-medium">¡Todo listo para publicar!</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Resumen de la receta */}
//       <div className="bg-white rounded-lg border border-gray-200 p-5">
//         <h4 className="font-medium text-gray-800 mb-4">Resumen de la receta</h4>

//         <div className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <p className="text-sm text-gray-500">Nombre</p>
//               <p className="font-medium">
//                 {formData.name || "(No especificado)"}
//               </p>
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Categoría</p>
//               <p className="font-medium">
//                 {formData.category || "(No especificada)"}
//               </p>
//             </div>
//           </div>

//           <div className="grid grid-cols-3 gap-4">
//             <div>
//               <p className="text-sm text-gray-500">Dificultad</p>
//               <p className="font-medium capitalize">
//                 {formData.difficulty || "(No especificada)"}
//               </p>
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Porciones</p>
//               <p className="font-medium">{formData.portions || 0}</p>
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Tiempo total</p>
//               <p className="font-medium">{formData.totalTime || 0} min</p>
//             </div>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500">Ingredientes</p>
//             {formData.ingredients.length > 0 && formData.ingredients[0].name ? (
//               <ul className="list-disc list-inside text-sm mt-1">
//                 {formData.ingredients.map(
//                   (ingredient: any, index: number) =>
//                     ingredient.name && (
//                       <li key={index}>
//                         {ingredient.name} {ingredient.quantity}{" "}
//                         {ingredient.unit}
//                       </li>
//                     )
//                 )}
//               </ul>
//             ) : (
//               <p className="text-sm text-red-500">(No especificados)</p>
//             )}
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <p className="text-sm text-gray-500">Restricciones</p>
//               {Object.entries(formData.restrictions).some(
//                 ([_, value]) => value === true
//               ) ? (
//                 <ul className="list-disc list-inside text-sm mt-1">
//                   {Object.entries(formData.restrictions).map(
//                     ([key, value]) =>
//                       value === true && (
//                         <li key={key}>
//                           {key === "isVegan"
//                             ? "Vegano"
//                             : key === "isVegetarian"
//                               ? "Vegetariano"
//                               : key === "isGlutenFree"
//                                 ? "Sin gluten"
//                                 : key === "isLactoseFree"
//                                   ? "Sin lactosa"
//                                   : key === "isNutFree"
//                                     ? "Sin frutos secos"
//                                     : key}
//                         </li>
//                       )
//                   )}
//                 </ul>
//               ) : (
//                 <p className="text-sm">(Ninguna)</p>
//               )}
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Palabras clave</p>
//               {formData.metadata.keywords.length > 0 ? (
//                 <div className="flex flex-wrap gap-1 mt-1">
//                   {formData.metadata.keywords.map(
//                     (keyword: string, index: number) => (
//                       <span
//                         key={index}
//                         className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-0.5 rounded"
//                       >
//                         {keyword}
//                       </span>
//                     )
//                   )}
//                 </div>
//               ) : (
//                 <p className="text-sm">(Ninguna)</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Estado SEO */}
//       <div className="bg-white rounded-lg border border-gray-200 p-5">
//         <div className="flex items-center justify-between mb-4">
//           <h4 className="font-medium text-gray-800">Estado SEO</h4>

//           <div className="flex items-center space-x-2">
//             <span className="inline-block w-3 h-3 rounded-full bg-red-400"></span>
//             <span className="inline-block w-3 h-3 rounded-full bg-yellow-400"></span>
//             <span className="inline-block w-3 h-3 rounded-full bg-green-500"></span>
//           </div>
//         </div>

//         <div className="space-y-3">
//           <div className="flex items-center justify-between">
//             <p className="text-sm">Título SEO</p>
//             {formData.metadata.seoTitle ? (
//               formData.metadata.seoTitle.length < 30 ? (
//                 <span className="text-xs text-amber-600">Demasiado corto</span>
//               ) : formData.metadata.seoTitle.length > 60 ? (
//                 <span className="text-xs text-red-600">Demasiado largo</span>
//               ) : (
//                 <span className="text-xs text-green-600">✓ Perfecto</span>
//               )
//             ) : (
//               <span className="text-xs text-red-600">Falta</span>
//             )}
//           </div>

//           <div className="flex items-center justify-between">
//             <p className="text-sm">Descripción SEO</p>
//             {formData.metadata.seoDescription ? (
//               formData.metadata.seoDescription.length < 70 ? (
//                 <span className="text-xs text-amber-600">Demasiado corta</span>
//               ) : formData.metadata.seoDescription.length > 160 ? (
//                 <span className="text-xs text-red-600">Demasiado larga</span>
//               ) : (
//                 <span className="text-xs text-green-600">✓ Perfecta</span>
//               )
//             ) : (
//               <span className="text-xs text-red-600">Falta</span>
//             )}
//           </div>

//           <div className="flex items-center justify-between">
//             <p className="text-sm">Palabras clave</p>
//             {formData.metadata.keywords.length === 0 ? (
//               <span className="text-xs text-red-600">Faltan</span>
//             ) : formData.metadata.keywords.length < 3 ? (
//               <span className="text-xs text-amber-600">
//                 Pocas palabras clave
//               </span>
//             ) : (
//               <span className="text-xs text-green-600">✓ Buena cantidad</span>
//             )}
//           </div>

//           <div className="flex items-center justify-between">
//             <p className="text-sm">Structured Data</p>
//             <span className="text-xs text-green-600">✓ Schema.org Recipe</span>
//           </div>

//           <div className="flex items-center justify-between">
//             <p className="text-sm">Imágenes optimizadas</p>
//             {formData.images.mobile || formData.images.desktop ? (
//               <span className="text-xs text-green-600">
//                 ✓ Con atributos alt
//               </span>
//             ) : (
//               <span className="text-xs text-red-600">Faltan imágenes</span>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export function PreviewStep({ formData }) {
//   const [previewType, setPreviewType] = useState("web");

//   return (
//     <div className="space-y-6">
//       <div>
//         <h3 className="text-xl font-semibold text-gray-800">
//           Previsualización
//         </h3>
//         <p className="text-gray-500 mt-1">Así se verá tu receta publicada</p>
//       </div>

//       <div className="bg-white rounded-lg border border-gray-200 p-4">
//         <div className="flex mb-4 border-b">
//           <button
//             onClick={() => setPreviewType("web")}
//             className={`px-4 py-2 text-sm transition-colors ${
//               previewType === "web"
//                 ? "text-indigo-600 border-b-2 border-indigo-600"
//                 : "text-gray-500"
//             }`}
//           >
//             Web
//           </button>
//           <button
//             onClick={() => setPreviewType("search")}
//             className={`px-4 py-2 text-sm transition-colors ${
//               previewType === "search"
//                 ? "text-indigo-600 border-b-2 border-indigo-600"
//                 : "text-gray-500"
//             }`}
//           >
//             Búsqueda
//           </button>
//           <button
//             onClick={() => setPreviewType("social")}
//             className={`px-4 py-2 text-sm transition-colors ${
//               previewType === "social"
//                 ? "text-indigo-600 border-b-2 border-indigo-600"
//                 : "text-gray-500"
//             }`}
//           >
//             Redes sociales
//           </button>
//         </div>

//         {previewType === "web" && (
//           <div className="bg-white rounded-lg border border-gray-200">
//             {/* Simulación de vista web */}
//             <div className="aspect-video bg-gray-100">
//               {formData.images.desktop ? (
//                 <img
//                   src={formData.images.desktop.preview}
//                   alt={formData.name || "Receta"}
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="w-full h-full flex items-center justify-center text-gray-400">
//                   <FileImage size={48} />
//                 </div>
//               )}
//             </div>

//             <div className="p-6">
//               <h1 className="text-2xl font-bold text-gray-800 mb-2">
//                 {formData.name || "Título de la receta"}
//               </h1>

//               <div className="flex flex-wrap items-center text-sm text-gray-500 mb-4 gap-x-4 gap-y-2">
//                 <div className="flex items-center">
//                   <Clock size={16} className="mr-1" />
//                   <span>{formData.totalTime || 0} min</span>
//                 </div>
//                 <div className="flex items-center">
//                   <Users size={16} className="mr-1" />
//                   <span>{formData.portions || 0} porciones</span>
//                 </div>
//                 <div className="flex items-center">
//                   <Coffee size={16} className="mr-1" />
//                   <span className="capitalize">
//                     {formData.difficulty || "Dificultad no especificada"}
//                   </span>
//                 </div>
//                 {Object.entries(formData.restrictions).some(
//                   ([_, value]) => value === true
//                 ) && (
//                   <div className="flex items-center">
//                     <Utensils size={16} className="mr-1" />
//                     <span>
//                       {formData.restrictions.isVegan
//                         ? "Vegano"
//                         : formData.restrictions.isVegetarian
//                           ? "Vegetariano"
//                           : formData.restrictions.isGlutenFree
//                             ? "Sin Gluten"
//                             : "Dieta especial"}
//                     </span>
//                   </div>
//                 )}
//               </div>

//               <div className="mb-6">
//                 <p className="text-gray-600">
//                   {formData.metadata.seoDescription ||
//                     "Descripción de la receta..."}
//                 </p>
//               </div>

//               <div className="mb-6">
//                 <h2 className="text-lg font-semibold text-gray-800 mb-3">
//                   Ingredientes
//                 </h2>
//                 <ul className="space-y-2">
//                   {formData.ingredients.length > 0 &&
//                   formData.ingredients[0].name ? (
//                     formData.ingredients.map(
//                       (ingredient: any, index: number) =>
//                         ingredient.name && (
//                           <li key={index} className="flex items-center">
//                             <div className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></div>
//                             <span>
//                               {ingredient.name} {ingredient.quantity}{" "}
//                               {ingredient.unit}
//                             </span>
//                           </li>
//                         )
//                     )
//                   ) : (
//                     <li className="text-gray-500">
//                       No hay ingredientes especificados
//                     </li>
//                   )}
//                 </ul>
//               </div>

//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold text-gray-800 mb-3">
//                   Video
//                 </h2>
//                 {formData.video.url || formData.video.file ? (
//                   <div className="aspect-video bg-gray-100 flex items-center justify-center rounded-lg">
//                     {formData.video.thumbnail ? (
//                       <div className="relative w-full h-full">
//                         <img
//                           src={formData.video.thumbnail.preview}
//                           alt="Miniatura del video"
//                           className="w-full h-full object-cover rounded-lg"
//                         />
//                         <div className="absolute inset-0 flex items-center justify-center">
//                           <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center">
//                             <div className="w-0 h-0 border-y-8 border-y-transparent border-l-12 border-l-indigo-600 ml-1"></div>
//                           </div>
//                         </div>
//                       </div>
//                     ) : (
//                       <div className="text-gray-400 flex flex-col items-center">
//                         <Video size={32} className="mb-2" />
//                         <span className="text-sm">Vista previa de video</span>
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <div className="bg-gray-100 rounded-lg p-4 text-center text-gray-500">
//                     No hay video disponible
//                   </div>
//                 )}
//               </div>

//               <div className="flex flex-wrap gap-2 mt-6">
//                 {formData.metadata.keywords.map((keyword: string) => (
//                   <span
//                     key={keyword}
//                     className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
//                   >
//                     #{keyword}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}

//         {previewType === "search" && (
//           <div className="space-y-4">
//             {/* Simulación de resultado de Google */}
//             <div className="p-4 bg-white border border-gray-200 rounded-lg">
//               <div className="text-[#1a0dab] text-xl mb-1 truncate">
//                 {formData.metadata.seoTitle ||
//                   (formData.name
//                     ? formData.name + " | Receta"
//                     : "Título de tu receta")}
//               </div>
//               <div className="text-[#006621] text-sm mb-1">
//                 www.tusrecetas.com › recetas ›{" "}
//                 {formData.name
//                   ? formData.name.toLowerCase().replace(/\s+/g, "-")
//                   : "tu-receta"}
//               </div>
//               <div className="text-sm text-gray-600 line-clamp-2">
//                 {formData.metadata.seoDescription ||
//                   "Añade una descripción para mostrar información relevante en los resultados de búsqueda."}
//               </div>

//               {/* Rich Snippet */}
//               <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
//                 <span className="flex items-center">
//                   <Clock size={12} className="mr-1" />
//                   {formData.totalTime || 0} min
//                 </span>
//                 <span className="flex items-center">
//                   <Utensils size={12} className="mr-1" />
//                   {formData.portions || 0} porciones
//                 </span>
//                 <span className="flex items-center">
//                   <span className="text-yellow-400 mr-1">★★★★☆</span>
//                   4.2 (86 reseñas)
//                 </span>
//               </div>
//             </div>

//             {/* Schema.org */}
//             <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
//               <div className="flex items-center justify-between mb-3">
//                 <div className="flex items-center">
//                   <Cpu size={16} className="text-gray-600 mr-2" />
//                   <h4 className="text-sm font-medium text-gray-700">
//                     Schema.org Recipe Markup
//                   </h4>
//                 </div>
//               </div>
//               <p className="text-xs text-gray-500 mb-2">
//                 Este markup se incluye automáticamente en tu página para mejorar
//                 los resultados de búsqueda.
//               </p>
//               <div className="bg-gray-900 rounded p-3 overflow-auto max-h-32">
//                 <pre className="text-green-400 text-xs">
//                   {`{
//       "@context": "https://schema.org",
//       "@type": "Recipe",
//       "name": "${formData.name || "Título de la receta"}",
//       "description": "${formData.metadata.seoDescription || "Descripción de la receta"}",
//       "keywords": "${formData.metadata.keywords.join(", ")}",
//       "author": {
//         "@type": "Person",
//         "name": "Tu Nombre"
//       },
//       "datePublished": "${new Date().toISOString().split("T")[0]}",
//       "prepTime": "PT${formData.preparationTime || 0}M",
//       "cookTime": "PT${formData.cookingTime || 0}M",
//       "totalTime": "PT${formData.totalTime || 0}M",
//       "recipeYield": "${formData.portions || 0} porciones"
//     }`}
//                 </pre>
//               </div>
//             </div>
//           </div>
//         )}

//         {previewType === "social" && (
//           <div className="space-y-4">
//             {/* Facebook */}
//             <div className="border border-gray-200 rounded-lg overflow-hidden">
//               <div className="bg-[#f0f2f5] py-2 px-3 flex items-center border-b border-gray-300">
//                 <div className="w-6 h-6 bg-blue-600 rounded-full text-white flex items-center justify-center text-xs font-bold mr-2">
//                   f
//                 </div>
//                 <span className="text-sm font-medium">Facebook</span>
//               </div>

//               <div>
//                 <div className="p-3 border-b border-gray-200">
//                   <div className="flex items-center mb-2">
//                     <div className="w-10 h-10 bg-gray-300 rounded-full mr-2"></div>
//                     <div>
//                       <p className="font-medium text-sm">Tu Nombre</p>
//                       <p className="text-xs text-gray-500">Hace 2 horas · 🌍</p>
//                     </div>
//                   </div>
//                   <p className="text-sm mb-2">
//                     ¡He preparado esta deliciosa receta! 👨‍🍳
//                   </p>
//                 </div>

//                 <div className="bg-white overflow-hidden">
//                   {formData.images.desktop ? (
//                     <img
//                       src={formData.images.desktop.preview}
//                       alt="Receta"
//                       className="w-full aspect-[1.91/1] object-cover"
//                     />
//                   ) : (
//                     <div className="w-full aspect-[1.91/1] bg-gray-100 flex items-center justify-center">
//                       <FileImage size={32} className="text-gray-400" />
//                     </div>
//                   )}

//                   <div className="p-3">
//                     <p className="text-xs text-gray-500 uppercase">
//                       tusrecetas.com
//                     </p>
//                     <h3 className="font-medium text-sm line-clamp-1">
//                       {formData.metadata.seoTitle ||
//                         formData.name ||
//                         "Título de la receta"}
//                     </h3>
//                     <p className="text-xs text-gray-500 line-clamp-2 mt-1">
//                       {formData.metadata.seoDescription ||
//                         "Descripción de la receta..."}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="px-3 py-2 border-t border-gray-200">
//                   <div className="flex justify-between text-gray-500 text-sm">
//                     <span>14 Me gusta</span>
//                     <span>3 comentarios</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Instagram */}
//             <div className="border border-gray-200 rounded-lg overflow-hidden">
//               <div className="py-2 px-3 flex items-center justify-between border-b border-gray-200">
//                 <div className="flex items-center">
//                   <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 p-0.5 mr-2">
//                     <div className="w-full h-full bg-white rounded-full"></div>
//                   </div>
//                   <span className="text-sm font-medium">Instagram</span>
//                 </div>
//                 <div className="text-lg">⋯</div>
//               </div>

//               {formData.images.mobile ? (
//                 <img
//                   src={formData.images.mobile.preview}
//                   alt="Receta"
//                   className="w-full aspect-square object-cover"
//                 />
//               ) : (
//                 <div className="w-full aspect-square bg-gray-100 flex items-center justify-center">
//                   <FileImage size={32} className="text-gray-400" />
//                 </div>
//               )}

//               <div className="p-3">
//                 <div className="flex items-center mb-2 space-x-4">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="24"
//                     height="24"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   >
//                     <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
//                   </svg>
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="24"
//                     height="24"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   >
//                     <path d="m3 21 9-9" />
//                     <path d="M12 12a3.5 3.5 0 0 0 5.003-4.983 3.5 3.5 0 1 0-4.95 4.95" />
//                     <path d="m18 22 3-3" />
//                     <path d="M19.5 15.5 22 13" />
//                     <path d="M15.5 19.5 13 22" />
//                   </svg>
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="24"
//                     height="24"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   >
//                     <line x1="22" x2="11" y1="2" y2="13" />
//                     <polygon points="22 2 15 22 11 13 2 9 22 2" />
//                   </svg>
//                 </div>

//                 <p className="text-sm font-medium mb-1">42 Me gusta</p>

//                 <p className="text-sm">
//                   <span className="font-medium">tunombre</span>{" "}
//                   {formData.name || "Título de la receta"} 🔥
//                   {formData.metadata.keywords
//                     .map((keyword: string) => `#${keyword}`)
//                     .join(" ")}
//                 </p>

//                 <p className="text-xs text-gray-500 mt-1">
//                   Ver los 6 comentarios
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Sección de publicación */}
//       <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 text-center">
//         <h4 className="text-lg font-semibold text-gray-800 mb-2">
//           ¡Tu receta está lista para publicarse!
//         </h4>
//         <p className="text-gray-600 mb-6">
//           Has completado todos los pasos necesarios. Tu receta tiene toda la
//           información requerida y está optimizada para SEO.
//         </p>

//         <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors inline-flex items-center">
//           <Check size={18} className="mr-2" />
//           Publicar receta
//         </button>

//         <p className="text-sm text-gray-500 mt-4">
//           También puedes guardarla como borrador o programar su publicación para
//           más tarde.
//         </p>
//       </div>
//     </div>
//   );
// }

// export function GenerateRecipeStep({ formData, setFormData }) {
//   const [isGenerating, setIsGenerating] = useState(false);
//   const [showRecipe, setShowRecipe] = useState(false);

//   const generateRecipeWithAI = () => {
//     setIsGenerating(true);

//     // Simulación de generación con IA
//     setTimeout(() => {
//       const generatedRecipe = {
//         title: formData.name,
//         introduction: `Esta deliciosa receta de ${formData.name} es perfecta para ${
//           formData.preferences.occasion === "everyday"
//             ? "el día a día"
//             : formData.preferences.occasion === "special"
//               ? "ocasiones especiales"
//               : formData.preferences.occasion === "holiday"
//                 ? "festividades"
//                 : formData.preferences.occasion === "party"
//                   ? "fiestas"
//                   : formData.preferences.occasion === "romantic"
//                     ? "cenas románticas"
//                     : "cualquier ocasión"
//         }. Con un tiempo de preparación de ${formData.preparationTime} minutos y ${formData.cookingTime} minutos de cocción, es una opción ${
//           formData.difficulty === "easy"
//             ? "fácil y rápida"
//             : formData.difficulty === "medium"
//               ? "de dificultad media"
//               : "elaborada pero que vale la pena"
//         }.`,
//         ingredients: formData.ingredients
//           .map((ing: any) =>
//             ing.name ? `${ing.quantity} ${ing.unit} de ${ing.name}` : null
//           )
//           .filter(Boolean),
//         steps: [
//           "Primero, prepara todos los ingredientes y utensilios necesarios.",
//           `Calienta ${formData.ingredients.some((i: any) => i.name?.toLowerCase().includes("aceite")) ? "el aceite" : "una sartén"} a fuego medio.`,
//           `Añade ${formData.ingredients[0]?.name || "el ingrediente principal"} y cocina durante unos minutos.`,
//           `Incorpora el resto de ingredientes y cocina durante ${Math.round(formData.cookingTime / 2)} minutos más.`,
//           `Sirve caliente y decora con ${formData.ingredients[formData.ingredients.length - 1]?.name || "hierbas frescas"}.`,
//           "¡Disfruta de tu deliciosa receta!",
//         ],
//         tips: [
//           `Esta receta es ideal para servir a ${formData.portions} personas.`,
//           formData.restrictions.isVegetarian
//             ? "Puedes sustituir algunos ingredientes para hacerla completamente vegana."
//             : "",
//           "Puedes preparar algunos elementos con antelación para ahorrar tiempo.",
//           "Conserva en la nevera hasta 3 días en un recipiente hermético.",
//         ].filter(Boolean),
//         nutritionalInfo: {
//           calories: "320 kcal",
//           protein: "12 g",
//           carbs: "42 g",
//           fat: "9 g",
//         },
//       };

//       setFormData({
//         ...formData,
//         generatedRecipe,
//       });

//       setIsGenerating(false);
//       setShowRecipe(true);
//     }, 3000);
//   };

//   return (
//     <div className="space-y-6 bg-white rounded-lg p-4">
//       <div>
//         <h3 className="text-xl font-semibold text-gray-800">
//           Generar Receta Completa
//         </h3>
//         <p className="text-gray-500 mt-1">
//           Usa IA para crear el contenido completo de tu receta
//         </p>
//       </div>

//       {!showRecipe && !formData.generatedRecipe && (
//         <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
//           <Bot size={48} className="mx-auto text-indigo-500 mb-4" />
//           <h4 className="text-lg font-medium text-gray-800 mb-2">
//             Generación Inteligente de Receta
//           </h4>
//           <p className="text-gray-600 mb-8 max-w-md mx-auto">
//             Basándonos en los ingredientes, tiempos de preparación y todos los
//             datos que has proporcionado, podemos generar una receta completa
//             optimizada.
//           </p>

//           {isGenerating ? (
//             <div className="flex flex-col items-center">
//               <div className="flex items-center space-x-2 mb-4">
//                 <div
//                   className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"
//                   style={{ animationDelay: "0ms" }}
//                 ></div>
//                 <div
//                   className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"
//                   style={{ animationDelay: "150ms" }}
//                 ></div>
//                 <div
//                   className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"
//                   style={{ animationDelay: "300ms" }}
//                 ></div>
//               </div>
//               <p className="text-indigo-600 font-medium">
//                 Generando tu receta...
//               </p>
//             </div>
//           ) : (
//             <button
//               onClick={generateRecipeWithAI}
//               className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors inline-flex items-center"
//             >
//               <Workflow size={18} className="mr-2" />
//               Generar receta ahora
//             </button>
//           )}
//         </div>
//       )}

//       {(showRecipe || formData.generatedRecipe) && formData.generatedRecipe && (
//         <div className="bg-white rounded-lg border border-gray-200 p-6">
//           <div className="flex items-center justify-between mb-4">
//             <h4 className="text-lg font-medium text-gray-800">
//               Receta generada
//             </h4>
//             <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//               <Check size={12} className="mr-1" />
//               Generado con IA
//             </span>
//           </div>

//           <div className="prose max-w-none">
//             <h2 className="text-2xl font-bold text-gray-900 mb-3">
//               {formData.generatedRecipe.title}
//             </h2>

//             <p className="text-gray-700 mb-6">
//               {formData.generatedRecipe.introduction}
//             </p>

//             <div className="flex flex-wrap gap-4 mb-6">
//               <div className="flex items-center text-gray-600">
//                 <Clock size={18} className="mr-1" />
//                 <span>Total: {formData.totalTime} min</span>
//               </div>
//               <div className="flex items-center text-gray-600">
//                 <Users size={18} className="mr-1" />
//                 <span>Rinde: {formData.portions} porciones</span>
//               </div>
//               <div className="flex items-center text-gray-600">
//                 <Coffee size={18} className="mr-1" />
//                 <span className="capitalize">
//                   Dificultad:{" "}
//                   {formData.difficulty === "easy"
//                     ? "Fácil"
//                     : formData.difficulty === "medium"
//                       ? "Media"
//                       : "Difícil"}
//                 </span>
//               </div>
//             </div>

//             <h3 className="text-xl font-semibold text-gray-800 mb-3">
//               Ingredientes
//             </h3>
//             <ul className="space-y-2 mb-6">
//               {formData.generatedRecipe.ingredients.map(
//                 (ingredient: string, index: number) => (
//                   <li key={index} className="flex items-center">
//                     <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2.5"></div>
//                     {ingredient}
//                   </li>
//                 )
//               )}
//             </ul>

//             <h3 className="text-xl font-semibold text-gray-800 mb-3">
//               Preparación
//             </h3>
//             <ol className="list-decimal list-inside space-y-3 mb-6">
//               {formData.generatedRecipe.steps.map(
//                 (step: string, index: number) => (
//                   <li key={index} className="pl-2">
//                     {step}
//                   </li>
//                 )
//               )}
//             </ol>

//             <h3 className="text-xl font-semibold text-gray-800 mb-3">
//               Consejos y recomendaciones
//             </h3>
//             <ul className="space-y-2 mb-6">
//               {formData.generatedRecipe.tips.map(
//                 (tip: string, index: number) => (
//                   <li key={index} className="flex items-start">
//                     <Sparkles
//                       size={16}
//                       className="text-amber-500 mt-1 mr-2 flex-shrink-0"
//                     />
//                     {tip}
//                   </li>
//                 )
//               )}
//             </ul>

//             <h3 className="text-xl font-semibold text-gray-800 mb-3">
//               Información nutricional (por porción)
//             </h3>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
//               <div className="p-3 bg-gray-50 rounded-lg text-center">
//                 <p className="text-sm text-gray-500">Calorías</p>
//                 <p className="text-lg font-semibold">
//                   {formData.generatedRecipe.nutritionalInfo.calories}
//                 </p>
//               </div>
//               <div className="p-3 bg-gray-50 rounded-lg text-center">
//                 <p className="text-sm text-gray-500">Proteínas</p>
//                 <p className="text-lg font-semibold">
//                   {formData.generatedRecipe.nutritionalInfo.protein}
//                 </p>
//               </div>
//               <div className="p-3 bg-gray-50 rounded-lg text-center">
//                 <p className="text-sm text-gray-500">Carbohidratos</p>
//                 <p className="text-lg font-semibold">
//                   {formData.generatedRecipe.nutritionalInfo.carbs}
//                 </p>
//               </div>
//               <div className="p-3 bg-gray-50 rounded-lg text-center">
//                 <p className="text-sm text-gray-500">Grasas</p>
//                 <p className="text-lg font-semibold">
//                   {formData.generatedRecipe.nutritionalInfo.fat}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="flex justify-end mt-4">
//             <button className="flex items-center text-indigo-600 font-medium text-sm hover:text-indigo-800 transition-colors">
//               <RefreshCw size={16} className="mr-1" />
//               Regenerar receta
//             </button>
//           </div>
//         </div>
//       )}

//       <div className="bg-blue-50 rounded-lg border border-blue-100 p-4">
//         <div className="flex items-center mb-2">
//           <Info size={18} className="text-blue-600 mr-2" />
//           <h4 className="text-sm font-medium text-blue-700">
//             Verificación importante
//           </h4>
//         </div>
//         <p className="text-sm text-blue-600">
//           En el siguiente paso podrás relacionar tus ingredientes con productos
//           para compra, y luego revisar todos los elementos de tu receta antes de
//           la previsualización final.
//         </p>
//       </div>

//       {/* Nueva sección de navegación al siguiente paso */}
//       {formData.generatedRecipe && (
//         <div className="mt-8 bg-indigo-50 rounded-lg border border-indigo-100 p-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <h4 className="text-sm font-medium text-indigo-700 mb-1">
//                 Siguiente paso desbloqueado
//               </h4>
//               <p className="text-xs text-indigo-600">
//                 Ahora puedes continuar al paso de Productos
//               </p>
//             </div>
//             <button
//               onClick={() => setCurrentStep(13)}
//               className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors inline-flex items-center"
//             >
//               Ir a Productos
//               <ChevronRight size={16} className="ml-1" />
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export function ProductsStep({ formData, setFormData, availableProducts }) {
//   // Estados para la selección de productos
//   const [activeTab, setActiveTab] = useState("ingredientes");
//   const [selectedIngredient, setSelectedIngredient] = useState(
//     formData.generatedRecipe.ingredients.map((ingredient: string) => {
//       const match = ingredient.match(/([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+)/);
//       return match ? match[0].trim() : ingredient;
//     }) || ""
//   );
//   const [searchTerm, setSearchTerm] = useState("");
//   const [showFilters, setShowFilters] = useState(false);
//   const [priceRange, setPriceRange] = useState("todos");
//   const [sortBy, setSortBy] = useState("relevancia");
//   const [viewMode, setViewMode] = useState("grid");
//   const [selectedStore, setSelectedStore] = useState("todas");

//   if (!formData.generatedRecipe) {
//     return (
//       <div className="space-y-6">
//         <div>
//           <h3 className="text-xl font-semibold text-gray-800">
//             Productos recomendados
//           </h3>
//           <p className="text-gray-500 mt-1">
//             Relaciona los ingredientes de tu receta con productos
//           </p>
//         </div>

//         <div className="bg-amber-50 rounded-lg border border-amber-200 p-8 text-center">
//           <div className="flex flex-col items-center">
//             <ShoppingBag size={48} className="text-amber-500 mb-4" />
//             <h4 className="text-lg font-medium text-amber-800 mb-2">
//               Paso bloqueado
//             </h4>
//             <p className="text-amber-700 mb-4">
//               Debes generar la receta primero antes de poder relacionar
//               productos.
//             </p>
//             <p className="text-sm text-amber-600">
//               Ve al paso "Generar Receta" para desbloquear esta funcionalidad.
//             </p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Filtrar productos basados en búsqueda y otros filtros
//   const getFilteredProducts = () => {
//     let filtered = [...availableProducts];

//     // Filtrar por término de búsqueda
//     if (searchTerm) {
//       filtered = filtered.filter(
//         (product) =>
//           product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           product.description
//             .toLowerCase()
//             .includes(searchTerm.toLowerCase()) ||
//           product.tags.some((tag) =>
//             tag.toLowerCase().includes(searchTerm.toLowerCase())
//           )
//       );
//     }

//     // Filtrar por rango de precio
//     if (priceRange !== "todos") {
//       if (priceRange === "menos5") {
//         filtered = filtered.filter((product) => product.price < 5);
//       } else if (priceRange === "entre5y10") {
//         filtered = filtered.filter(
//           (product) => product.price >= 5 && product.price <= 10
//         );
//       } else if (priceRange === "mas10") {
//         filtered = filtered.filter((product) => product.price > 10);
//       }
//     }

//     // Filtrar por tienda
//     if (selectedStore !== "todas") {
//       filtered = filtered.filter((product) => product.store === selectedStore);
//     }

//     // Ordenar resultados
//     if (sortBy === "precio-asc") {
//       filtered.sort((a, b) => a.price - b.price);
//     } else if (sortBy === "precio-desc") {
//       filtered.sort((a, b) => b.price - a.price);
//     } else if (sortBy === "rating") {
//       filtered.sort((a, b) => b.rating - a.rating);
//     } else if (sortBy === "relevancia") {
//       // Por defecto ya está ordenado por relevancia
//     }

//     return filtered;
//   };

//   const filteredProducts = getFilteredProducts();

//   // Gestión de productos seleccionados
//   const addProductToIngredient = (
//     ingredientName: string,
//     productId: string
//   ) => {
//     const newProducts = [...(formData.products || [])];
//     const productExists = newProducts.some(
//       (p) => p.productId === productId && p.ingredientName === ingredientName
//     );

//     if (!productExists && ingredientName) {
//       newProducts.push({
//         ingredientName: ingredientName,
//         productId: productId,
//       });

//       setFormData({ ...formData, products: newProducts });
//     }
//   };

//   const removeProductRelation = (ingredientName: string, productId: string) => {
//     const newProducts = formData.products.filter(
//       (p: any) =>
//         !(p.ingredientName === ingredientName && p.productId === productId)
//     );
//     setFormData({ ...formData, products: newProducts });
//   };

//   // Obtener productos relacionados para un ingrediente
//   const getRelatedProducts = (ingredientName: string) => {
//     return (formData.products || [])
//       .filter((p: any) => p.ingredientName === ingredientName)
//       .map((p: any) =>
//         availableProducts.find((product) => product.id === p.productId)
//       )
//       .filter(Boolean);
//   };

//   // Calcular si un ingrediente ya tiene productos asociados
//   const getIngredientStatus = (ingredientName: string) => {
//     const relatedProducts = getRelatedProducts(ingredientName);
//     return relatedProducts.length > 0;
//   };

//   // Calcular totales del carrito
//   const getCartTotals = () => {
//     const products = (formData.products || [])
//       .map((p: any) =>
//         availableProducts.find((product) => product.id === p.productId)
//       )
//       .filter(Boolean);

//     const subtotal = products.reduce(
//       (sum: number, product: any) => sum + product.price,
//       0
//     );
//     const shipping = products.length > 0 ? 3.99 : 0;
//     const total = subtotal + shipping;
//     const savings = products.reduce(
//       (sum: number, product: any) =>
//         sum + (product.originalPrice - product.price),
//       0
//     );

//     return { subtotal, shipping, total, savings, itemCount: products.length };
//   };

//   const cartTotals = getCartTotals();

//   // Obtener un array con las tiendas disponibles
//   const getStores = () => {
//     const stores = availableProducts.map((p) => p.store);
//     return ["todas", ...Array.from(new Set(stores))];
//   };

//   const stores = getStores();

//   // Extraer ingredientes de la receta generada
//   const recipeIngredients = formData.generatedRecipe.ingredients.map(
//     (ingredient: string) => {
//       // Extraer el nombre del ingrediente (primeras palabras antes de cantidad)
//       const match = ingredient.match(/([a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+)/);
//       return match ? match[0].trim() : ingredient;
//     }
//   );

//   return (
//     <div className="space-y-6">
//       <div>
//         <h3 className="text-xl font-semibold text-gray-800">
//           Relacionar productos con ingredientes
//         </h3>
//         <p className="text-gray-500 mt-1">
//           Conecta los ingredientes de tu receta con productos para comprar
//         </p>
//       </div>

//       {/* Vista de ingredientes */}
//       {activeTab === "ingredientes" && (
//         <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
//           {/* Cabecera con título y búsqueda */}
//           <div className="border-b border-gray-200 p-4">
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//               <h4 className="text-lg font-medium text-gray-800">
//                 Ingredientes de tu receta
//               </h4>

//               <div className="relative w-full md:w-auto md:min-w-[320px]">
//                 <input
//                   type="text"
//                   placeholder="Buscar productos..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 text-sm"
//                 />
//                 <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
//                   <Search size={16} />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Panel de filtros avanzados (expandible) */}
//           <div className="border-b border-gray-200 px-4 py-3 flex justify-between items-center bg-gray-50">
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className="flex items-center text-sm text-gray-600 hover:text-indigo-600 transition-colors"
//             >
//               <Filter size={16} className="mr-2" />
//               Filtros
//               <ChevronDown
//                 size={16}
//                 className={`ml-1 transition-transform duration-200 ${showFilters ? "rotate-180" : ""}`}
//               />
//             </button>

//             <div className="flex items-center gap-3">
//               <div className="flex border rounded overflow-hidden">
//                 <button
//                   onClick={() => setViewMode("grid")}
//                   className={`p-1.5 ${viewMode === "grid" ? "bg-indigo-50 text-indigo-600" : "bg-white text-gray-500"}`}
//                 >
//                   <Grid size={16} />
//                 </button>
//                 <button
//                   onClick={() => setViewMode("list")}
//                   className={`p-1.5 ${viewMode === "list" ? "bg-indigo-50 text-indigo-600" : "bg-white text-gray-500"}`}
//                 >
//                   <AlignJustify size={16} />
//                 </button>
//               </div>

//               <div className="text-sm flex items-center">
//                 <span className="text-gray-500 mr-2 hidden md:inline">
//                   Ordenar por:
//                 </span>
//                 <select
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                   className="border-gray-200 rounded py-1 text-sm"
//                 >
//                   <option value="relevancia">Relevancia</option>
//                   <option value="precio-asc">Precio: menor a mayor</option>
//                   <option value="precio-desc">Precio: mayor a menor</option>
//                   <option value="rating">Mejor valorados</option>
//                 </select>
//               </div>
//             </div>
//           </div>

//           {/* Panel expandible de filtros */}
//           {showFilters && (
//             <div className="p-4 border-b border-gray-200 bg-gray-50">
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Rango de precio
//                   </label>
//                   <select
//                     value={priceRange}
//                     onChange={(e) => setPriceRange(e.target.value)}
//                     className="w-full border-gray-200 rounded py-2 text-sm"
//                   >
//                     <option value="todos">Todos los precios</option>
//                     <option value="menos5">Menos de $5</option>
//                     <option value="entre5y10">Entre $5 y $10</option>
//                     <option value="mas10">Más de $10</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Tienda
//                   </label>
//                   <select
//                     value={selectedStore}
//                     onChange={(e) => setSelectedStore(e.target.value)}
//                     className="w-full border-gray-200 rounded py-2 text-sm"
//                   >
//                     {stores.map((store) => (
//                       <option key={store} value={store}>
//                         {store === "todas" ? "Todas las tiendas" : store}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div className="flex items-end">
//                   <button
//                     onClick={() => {
//                       setPriceRange("todos");
//                       setSelectedStore("todas");
//                       setSortBy("relevancia");
//                       setSearchTerm("");
//                     }}
//                     className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center py-2"
//                   >
//                     <RefreshCw size={14} className="mr-1" />
//                     Limpiar filtros
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}

//           <div className="flex h-[500px] overflow-hidden">
//             {/* Panel lateral de lista de ingredientes */}
//             <div className="w-1/4 min-w-[180px] border-r border-gray-200 overflow-y-auto">
//               <div className="p-2 sticky top-0 bg-white border-b border-gray-200">
//                 <h5 className="text-xs font-medium text-gray-500 uppercase tracking-wider px-2 py-1">
//                   Ingredientes
//                 </h5>
//               </div>

//               <div className="space-y-1 p-2">
//                 {recipeIngredients.map((ingredient: string, index: number) => (
//                   <button
//                     key={index}
//                     onClick={() => setSelectedIngredient(ingredient)}
//                     className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
//                       selectedIngredient === ingredient
//                         ? "bg-indigo-50 text-indigo-600"
//                         : "text-gray-700 hover:bg-gray-50"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between">
//                       <span className="truncate pr-1">{ingredient}</span>
//                       {getIngredientStatus(ingredient) ? (
//                         <CheckCircle
//                           size={14}
//                           className="text-green-500 flex-shrink-0"
//                         />
//                       ) : (
//                         <XCircle
//                           size={14}
//                           className="text-gray-300 flex-shrink-0"
//                         />
//                       )}
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Panel principal de productos */}
//             <div className="flex-1 overflow-y-auto p-4">
//               {selectedIngredient ? (
//                 <div className="space-y-6">
//                   {/* Productos ya seleccionados para este ingrediente */}
//                   <div className="space-y-3">
//                     <div className="flex items-center justify-between">
//                       <h5 className="font-medium text-gray-800">
//                         Productos seleccionados para "{selectedIngredient}"
//                       </h5>
//                       <span className="text-xs text-gray-500">
//                         {getRelatedProducts(selectedIngredient).length}{" "}
//                         producto(s)
//                       </span>
//                     </div>

//                     {getRelatedProducts(selectedIngredient).length > 0 ? (
//                       <div className="space-y-3">
//                         {getRelatedProducts(selectedIngredient).map(
//                           (product: any) => (
//                             <div
//                               key={product.id}
//                               className="flex bg-indigo-50 border border-indigo-100 rounded-lg overflow-hidden"
//                             >
//                               <div className="w-20 h-20 bg-white flex-shrink-0">
//                                 <img
//                                   src={product.image}
//                                   alt={product.name}
//                                   className="w-full h-full object-cover"
//                                 />
//                               </div>
//                               <div className="flex-1 p-3 min-w-0">
//                                 <div className="flex items-start justify-between">
//                                   <div>
//                                     <h6 className="font-medium text-gray-800 truncate">
//                                       {product.name}
//                                     </h6>
//                                     <p className="text-xs text-gray-500 truncate">
//                                       {product.brand}
//                                     </p>
//                                   </div>
//                                   <button
//                                     onClick={() =>
//                                       removeProductRelation(
//                                         selectedIngredient,
//                                         product.id
//                                       )
//                                     }
//                                     className="p-1 text-red-500 hover:bg-red-50 rounded-full transition-colors"
//                                   >
//                                     <X size={16} />
//                                   </button>
//                                 </div>
//                                 <div className="flex items-center justify-between mt-1">
//                                   <div className="flex items-center text-sm">
//                                     <span className="font-medium text-indigo-600">
//                                       ${product.price.toFixed(2)}
//                                     </span>
//                                     {product.originalPrice > product.price && (
//                                       <span className="text-xs text-gray-400 line-through ml-1">
//                                         ${product.originalPrice.toFixed(2)}
//                                       </span>
//                                     )}
//                                   </div>
//                                   <div className="flex items-center">
//                                     <div className="flex text-yellow-400">
//                                       <Star
//                                         size={12}
//                                         className="fill-current"
//                                       />
//                                       <span className="text-xs text-gray-600 ml-1">
//                                         {product.rating}
//                                       </span>
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           )
//                         )}
//                       </div>
//                     ) : (
//                       <div className="bg-gray-50 rounded-lg p-4 text-center text-sm text-gray-500">
//                         No has seleccionado ningún producto para este
//                         ingrediente.
//                       </div>
//                     )}
//                   </div>

//                   {/* Catálogo de productos disponibles */}
//                   <div className="space-y-3">
//                     <div className="flex items-center justify-between">
//                       <h5 className="font-medium text-gray-800">
//                         Productos recomendados
//                       </h5>
//                       <span className="text-xs text-gray-500">
//                         {filteredProducts.length} producto(s) disponible(s)
//                       </span>
//                     </div>

//                     {viewMode === "grid" ? (
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         {filteredProducts
//                           .filter(
//                             (product) =>
//                               !getRelatedProducts(selectedIngredient).some(
//                                 (p) => p.id === product.id
//                               )
//                           )
//                           .map((product) => (
//                             <div
//                               key={product.id}
//                               className="border border-gray-200 rounded-lg overflow-hidden hover:border-indigo-200 hover:shadow-sm transition-all bg-white"
//                             >
//                               <div className="aspect-video bg-gray-50 relative overflow-hidden">
//                                 <img
//                                   src={product.image}
//                                   alt={product.name}
//                                   className="w-full h-full object-cover"
//                                 />
//                                 {product.organic && (
//                                   <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
//                                     Orgánico
//                                   </span>
//                                 )}
//                                 {product.originalPrice > product.price && (
//                                   <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
//                                     -
//                                     {Math.round(
//                                       (1 -
//                                         product.price / product.originalPrice) *
//                                         100
//                                     )}
//                                     %
//                                   </span>
//                                 )}
//                               </div>
//                               <div className="p-3">
//                                 <div className="flex items-start justify-between">
//                                   <div>
//                                     <h6 className="font-medium text-gray-800">
//                                       {product.name}
//                                     </h6>
//                                     <p className="text-xs text-gray-500">
//                                       {product.brand}
//                                     </p>
//                                   </div>
//                                   <div className="flex text-yellow-400">
//                                     <Star size={14} className="fill-current" />
//                                     <span className="text-xs text-gray-600 ml-1">
//                                       {product.rating}
//                                     </span>
//                                   </div>
//                                 </div>
//                                 <p className="text-xs text-gray-600 mt-2 line-clamp-2">
//                                   {product.description}
//                                 </p>
//                                 <div className="flex items-center justify-between mt-3">
//                                   <div className="flex items-center">
//                                     <span className="font-medium text-indigo-600">
//                                       ${product.price.toFixed(2)}
//                                     </span>
//                                     {product.originalPrice > product.price && (
//                                       <span className="text-xs text-gray-400 line-through ml-1">
//                                         ${product.originalPrice.toFixed(2)}
//                                       </span>
//                                     )}
//                                   </div>
//                                   <button
//                                     onClick={() =>
//                                       addProductToIngredient(
//                                         selectedIngredient,
//                                         product.id
//                                       )
//                                     }
//                                     className="text-sm bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-3 py-1 rounded-full transition-colors flex items-center"
//                                   >
//                                     <PlusCircle size={14} className="mr-1" />
//                                     Añadir
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           ))}
//                       </div>
//                     ) : (
//                       <div className="space-y-3">
//                         {filteredProducts
//                           .filter(
//                             (product) =>
//                               !getRelatedProducts(selectedIngredient).some(
//                                 (p) => p.id === product.id
//                               )
//                           )
//                           .map((product) => (
//                             <div
//                               key={product.id}
//                               className="flex border border-gray-200 rounded-lg overflow-hidden hover:border-indigo-200 hover:shadow-sm transition-all bg-white"
//                             >
//                               <div className="w-24 h-24 bg-gray-50 relative flex-shrink-0">
//                                 <img
//                                   src={product.image}
//                                   alt={product.name}
//                                   className="w-full h-full object-cover"
//                                 />
//                                 {product.organic && (
//                                   <span className="absolute top-1 left-1 bg-green-500 text-white text-[10px] px-1 py-0.5 rounded-sm">
//                                     Bio
//                                   </span>
//                                 )}
//                               </div>
//                               <div className="flex-1 p-3 min-w-0">
//                                 <div className="flex items-start justify-between">
//                                   <div>
//                                     <h6 className="font-medium text-gray-800 truncate">
//                                       {product.name}
//                                     </h6>
//                                     <div className="flex items-center text-xs text-gray-500">
//                                       <span>{product.brand}</span>
//                                       <span className="mx-1">•</span>
//                                       <span>{product.weight}</span>
//                                       <span className="mx-1">•</span>
//                                       <span>{product.store}</span>
//                                     </div>
//                                   </div>
//                                   <div className="flex text-yellow-400">
//                                     <Star size={14} className="fill-current" />
//                                     <span className="text-xs text-gray-600 ml-1">
//                                       {product.rating}
//                                     </span>
//                                   </div>
//                                 </div>
//                                 <div className="flex items-center justify-between mt-3">
//                                   <div className="flex items-center">
//                                     <span className="font-medium text-indigo-600">
//                                       ${product.price.toFixed(2)}
//                                     </span>
//                                     {product.originalPrice > product.price && (
//                                       <div className="flex items-center ml-2">
//                                         <span className="text-xs text-gray-400 line-through">
//                                           ${product.originalPrice.toFixed(2)}
//                                         </span>
//                                         <span className="text-xs text-red-500 ml-1">
//                                           -
//                                           {Math.round(
//                                             (1 -
//                                               product.price /
//                                                 product.originalPrice) *
//                                               100
//                                           )}
//                                           %
//                                         </span>
//                                       </div>
//                                     )}
//                                   </div>
//                                   <button
//                                     onClick={() =>
//                                       addProductToIngredient(
//                                         selectedIngredient,
//                                         product.id
//                                       )
//                                     }
//                                     className="text-sm bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-3 py-1 rounded-full transition-colors flex items-center"
//                                   >
//                                     <PlusCircle size={14} className="mr-1" />
//                                     Añadir
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           ))}
//                       </div>
//                     )}

//                     {filteredProducts.filter(
//                       (product) =>
//                         !getRelatedProducts(selectedIngredient).some(
//                           (p) => p.id === product.id
//                         )
//                     ).length === 0 && (
//                       <div className="bg-gray-50 rounded-lg p-8 text-center">
//                         <Search
//                           size={24}
//                           className="mx-auto text-gray-400 mb-2"
//                         />
//                         <p className="text-gray-600 mb-1">
//                           No se encontraron productos que coincidan con tu
//                           búsqueda.
//                         </p>
//                         <p className="text-sm text-gray-500">
//                           Prueba con otros términos o limpia los filtros
//                           aplicados.
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ) : (
//                 <div className="h-full flex items-center justify-center">
//                   <div className="text-center p-8">
//                     <Utensils
//                       size={32}
//                       className="mx-auto text-gray-300 mb-4"
//                     />
//                     <h5 className="text-gray-700 font-medium mb-2">
//                       Selecciona un ingrediente
//                     </h5>
//                     <p className="text-sm text-gray-500">
//                       Elige un ingrediente de la lista de la izquierda para ver
//                       los productos recomendados.
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Vista de carrito */}
//       {activeTab === "carrito" && (
//         <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
//           <div className="border-b border-gray-200 p-4">
//             <h4 className="text-lg font-medium text-gray-800 flex items-center">
//               <ShoppingCart size={20} className="mr-2" />
//               Carrito de compra
//             </h4>
//           </div>

//           <div className="p-6">
//             {cartTotals.itemCount > 0 ? (
//               <div className="grid md:grid-cols-3 gap-6">
//                 {/* Lista de productos en el carrito */}
//                 <div className="md:col-span-2 space-y-4">
//                   <div className="flex justify-between items-center pb-2 border-b border-gray-100">
//                     <h5 className="font-medium text-gray-700">
//                       Productos seleccionados
//                     </h5>
//                     <span className="text-sm text-gray-500">
//                       {cartTotals.itemCount} producto(s)
//                     </span>
//                   </div>

//                   <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
//                     {formData.products.map(
//                       (productRelation: any, index: number) => {
//                         const product = availableProducts.find(
//                           (p) => p.id === productRelation.productId
//                         );
//                         if (!product) return null;

//                         return (
//                           <div
//                             key={index}
//                             className="flex border border-gray-200 rounded-lg overflow-hidden bg-white"
//                           >
//                             <div className="w-24 h-24 bg-gray-50 flex-shrink-0">
//                               <img
//                                 src={product.image}
//                                 alt={product.name}
//                                 className="w-full h-full object-cover"
//                               />
//                             </div>
//                             <div className="flex-1 p-3 min-w-0">
//                               <div className="flex items-start justify-between">
//                                 <div>
//                                   <h6 className="font-medium text-gray-800 truncate">
//                                     {product.name}
//                                   </h6>
//                                   <p className="text-xs text-gray-500">
//                                     Para:{" "}
//                                     <span className="text-indigo-600">
//                                       {productRelation.ingredientName}
//                                     </span>
//                                   </p>
//                                 </div>
//                                 <button
//                                   onClick={() =>
//                                     removeProductRelation(
//                                       productRelation.ingredientName,
//                                       product.id
//                                     )
//                                   }
//                                   className="p-1 text-red-500 hover:bg-red-50 rounded-full transition-colors"
//                                 >
//                                   <X size={16} />
//                                 </button>
//                               </div>
//                               <div className="flex items-center justify-between mt-2">
//                                 <div className="flex items-center">
//                                   <span className="font-medium text-indigo-600">
//                                     ${product.price.toFixed(2)}
//                                   </span>
//                                   {product.originalPrice > product.price && (
//                                     <span className="text-xs text-gray-400 line-through ml-1">
//                                       ${product.originalPrice.toFixed(2)}
//                                     </span>
//                                   )}
//                                 </div>
//                                 <div className="flex items-center text-sm text-gray-500">
//                                   <span className="mr-2">Cant:</span>
//                                   <select className="border border-gray-200 rounded-md px-1 py-0.5 text-xs">
//                                     <option>1</option>
//                                     <option>2</option>
//                                     <option>3</option>
//                                     <option>4</option>
//                                     <option>5</option>
//                                   </select>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         );
//                       }
//                     )}
//                   </div>
//                 </div>

//                 {/* Resumen del carrito */}
//                 <div className="space-y-4">
//                   <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
//                     <h5 className="font-medium text-gray-800 pb-3 border-b border-gray-200">
//                       Resumen del pedido
//                     </h5>

//                     <div className="space-y-3 py-3">
//                       <div className="flex justify-between text-sm">
//                         <span className="text-gray-600">Subtotal:</span>
//                         <span className="font-medium">
//                           ${cartTotals.subtotal.toFixed(2)}
//                         </span>
//                       </div>

//                       <div className="flex justify-between text-sm">
//                         <span className="text-gray-600">Envío estimado:</span>
//                         <span className="font-medium">
//                           ${cartTotals.shipping.toFixed(2)}
//                         </span>
//                       </div>

//                       {cartTotals.savings > 0 && (
//                         <div className="flex justify-between text-sm text-green-600">
//                           <span>Ahorras:</span>
//                           <span className="font-medium">
//                             ${cartTotals.savings.toFixed(2)}
//                           </span>
//                         </div>
//                       )}

//                       <div className="pt-2 border-t border-gray-200 flex justify-between">
//                         <span className="font-medium">Total:</span>
//                         <span className="font-bold text-indigo-600">
//                           ${cartTotals.total.toFixed(2)}
//                         </span>
//                       </div>
//                     </div>

//                     <button className="w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-lg mt-3 transition-colors">
//                       <ShoppingCart size={18} className="mr-2" />
//                       Proceder al pago
//                     </button>

//                     <div className="mt-3 text-center">
//                       <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center mx-auto">
//                         <Share2 size={14} className="mr-1" />
//                         Compartir lista de compra
//                       </button>
//                     </div>
//                   </div>

//                   <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
//                     <h5 className="font-medium text-gray-800 pb-2 mb-2 border-b border-gray-200 flex items-center">
//                       <Heart size={16} className="mr-2 text-red-500" />
//                       Recetas relacionadas
//                     </h5>

//                     <div className="space-y-3">
//                       <div className="flex items-center">
//                         <div className="w-12 h-12 rounded-md bg-gray-200 flex-shrink-0 mr-3">
//                           <img
//                             src="https://images.unsplash.com/photo-1476718406336-bb5a9690ba2a?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
//                             alt="Receta de pasta"
//                             className="w-full h-full object-cover rounded-md"
//                           />
//                         </div>
//                         <div>
//                           <p className="text-sm font-medium text-gray-800">
//                             Risotto de setas silvestres
//                           </p>
//                           <p className="text-xs text-gray-500">
//                             12 ingredientes
//                           </p>
//                         </div>
//                       </div>

//                       <div className="flex items-center">
//                         <div className="w-12 h-12 rounded-md bg-gray-200 flex-shrink-0 mr-3">
//                           <img
//                             src="https://images.unsplash.com/photo-1505935428862-770b6f24f629?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
//                             alt="Receta de pasta"
//                             className="w-full h-full object-cover rounded-md"
//                           />
//                         </div>
//                         <div>
//                           <p className="text-sm font-medium text-gray-800">
//                             Paella valenciana
//                           </p>
//                           <p className="text-xs text-gray-500">
//                             15 ingredientes
//                           </p>
//                         </div>
//                       </div>

//                       <div className="text-center mt-2">
//                         <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center mx-auto">
//                           <ArrowRight size={14} className="mr-1" />
//                           Ver más recetas
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="py-10 px-4 text-center">
//                 <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
//                   <ShoppingCart size={32} className="text-gray-400" />
//                 </div>
//                 <h5 className="text-lg font-medium text-gray-800 mb-2">
//                   Tu carrito está vacío
//                 </h5>
//                 <p className="text-gray-600 mb-6 max-w-md mx-auto">
//                   Selecciona productos para los ingredientes de tu receta para
//                   completar tu lista de compra.
//                 </p>
//                 <button
//                   onClick={() => setActiveTab("ingredientes")}
//                   className="inline-flex items-center justify-center px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
//                 >
//                   <ShoppingBag size={18} className="mr-2" />
//                   Explorar productos
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Panel de ingredientes no relacionados */}
//       {formData.products && formData.products.length > 0 && (
//         <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
//           <div className="flex items-start">
//             <Info
//               size={18}
//               className="text-amber-500 mt-0.5 mr-3 flex-shrink-0"
//             />
//             <div>
//               <h4 className="font-medium text-amber-800 mb-1">
//                 Ingredientes sin productos
//               </h4>
//               <p className="text-sm text-amber-700 mb-2">
//                 Los siguientes ingredientes todavía no tienen productos
//                 relacionados:
//               </p>
//               <div className="flex flex-wrap gap-2 mb-2">
//                 {recipeIngredients
//                   .filter((ingredient) => !getIngredientStatus(ingredient))
//                   .map((ingredient, index) => (
//                     <button
//                       key={index}
//                       onClick={() => {
//                         setSelectedIngredient(ingredient);
//                         setActiveTab("ingredientes");
//                       }}
//                       className="bg-white text-amber-700 text-xs px-2 py-1 rounded border border-amber-200 hover:bg-amber-100 transition-colors"
//                     >
//                       {ingredient}
//                     </button>
//                   ))}
//               </div>
//               {recipeIngredients.filter(
//                 (ingredient) => !getIngredientStatus(ingredient)
//               ).length === 0 && (
//                 <p className="text-sm text-green-600 flex items-center">
//                   <CheckCircle size={16} className="mr-1" />
//                   ¡Todos los ingredientes tienen productos relacionados!
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Panel informativo */}
//       <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4">
//         <div className="flex items-start">
//           <ShoppingBasket
//             size={18}
//             className="text-indigo-500 mt-0.5 mr-3 flex-shrink-0"
//           />
//           <div>
//             <h4 className="font-medium text-indigo-800 mb-1">
//               Compras inteligentes
//             </h4>
//             <p className="text-sm text-indigo-700 mb-3">
//               Esta función te permite relacionar fácilmente los ingredientes de
//               tu receta con productos reales que puedes comprar. Beneficios:
//             </p>
//             <ul className="space-y-1 text-sm text-indigo-700">
//               <li className="flex items-center">
//                 <Check size={14} className="mr-2 text-green-500" />
//                 Ahorra tiempo al crear listas de compra automáticamente
//               </li>
//               <li className="flex items-center">
//                 <Check size={14} className="mr-2 text-green-500" />
//                 Encuentra sustitutos y alternativas para ingredientes difíciles
//                 de conseguir
//               </li>
//               <li className="flex items-center">
//                 <Check size={14} className="mr-2 text-green-500" />
//                 Compara precios y encuentra las mejores ofertas
//               </li>
//               <li className="flex items-center">
//                 <Check size={14} className="mr-2 text-green-500" />
//                 Integración con tiendas online para comprar directamente
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
