import { createFileRoute } from '@tanstack/react-router'
// import { useState } from "react";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Check,
//   Coffee,
//   Utensils,
//   BookOpen,
//   Clock,
//   Sparkles,
//   FileImage,
//   Video,
//   Tag,
//   ListChecks,
//   Eye,
//   Users,
//   AlignJustify,
//   Layout,
//   Bot,
//   ShoppingBag,
// } from "lucide-react";

export const Route = createFileRoute('/_authenticated/(seo)/recipes/generate')({
  component: () => {
    return <div>hello world</div>
  },
})

// const availableProducts = [
//   {
//     id: "product1",
//     name: "Arroz Arborio Premium",
//     brand: "GourmetRice",
//     image:
//       "https://images.unsplash.com/photo-1586201375761-83865001e8ac?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 3.99,
//     originalPrice: 4.5,
//     rating: 4.7,
//     votes: 128,
//     store: "SuperMarket",
//     inStock: true,
//     organic: true,
//     description:
//       "Arroz italiano de grano corto, perfecto para risottos cremosos.",
//     weight: "500g",
//     tags: ["gourmet", "importado", "italiano"],
//   },
//   {
//     id: "product2",
//     name: "Champiñones Portobello Frescos",
//     brand: "FreshMushrooms",
//     image:
//       "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 2.49,
//     originalPrice: 2.99,
//     rating: 4.5,
//     votes: 89,
//     store: "MarketFresh",
//     inStock: true,
//     organic: true,
//     description:
//       "Champiñones portobello de cultivo ecológico, frescos y aromáticos.",
//     weight: "250g",
//     tags: ["fresco", "bio", "local"],
//   },
//   {
//     id: "product3",
//     name: "Queso Parmesano Reggiano",
//     brand: "ItalianCheese",
//     image:
//       "https://images.unsplash.com/photo-1452195100486-9cc805987862?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 4.5,
//     originalPrice: 5.25,
//     rating: 4.9,
//     votes: 256,
//     store: "GourmetMarket",
//     inStock: true,
//     organic: false,
//     description:
//       "Parmesano Reggiano DOP, envejecido 24 meses. Sabor intenso y cristalizado.",
//     weight: "200g",
//     tags: ["importado", "DOP", "premium"],
//   },
//   {
//     id: "product4",
//     name: "Caldo de Verduras Natural",
//     brand: "OrganicBroth",
//     image:
//       "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 2.99,
//     originalPrice: 3.25,
//     rating: 4.2,
//     votes: 74,
//     store: "NaturalFoods",
//     inStock: true,
//     organic: true,
//     description:
//       "Caldo casero elaborado con verduras frescas. Sin conservantes ni aditivos.",
//     weight: "500ml",
//     tags: ["orgánico", "sin aditivos", "casero"],
//   },
//   {
//     id: "product5",
//     name: "Aceite de Oliva Extra Virgen",
//     brand: "MediterraneanOil",
//     image:
//       "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 8.99,
//     originalPrice: 10.5,
//     rating: 4.8,
//     votes: 312,
//     store: "GourmetMarket",
//     inStock: true,
//     organic: true,
//     description:
//       "Aceite de oliva español de primera presión en frío. Sabor afrutado intenso.",
//     weight: "500ml",
//     tags: ["premium", "español", "gourmet"],
//   },
//   {
//     id: "product6",
//     name: "Sal Marina Fina",
//     brand: "SeaSalt",
//     image:
//       "https://images.unsplash.com/photo-1518110925495-49e95e919b7b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 1.99,
//     originalPrice: 2.25,
//     rating: 4.3,
//     votes: 156,
//     store: "SuperMarket",
//     inStock: true,
//     organic: false,
//     description: "Sal marina natural recolectada a mano. Sabor suave y puro.",
//     weight: "250g",
//     tags: ["natural", "artesanal", "gourmet"],
//   },
//   {
//     id: "product7",
//     name: "Mantequilla con Sal",
//     brand: "FarmFresh",
//     image:
//       "https://images.unsplash.com/photo-1589985270958-ad4b0308861b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 2.29,
//     originalPrice: 2.5,
//     rating: 4.6,
//     votes: 98,
//     store: "MarketFresh",
//     inStock: true,
//     organic: false,
//     description:
//       "Mantequilla cremosa elaborada con leche de vacas alimentadas con pasto.",
//     weight: "250g",
//     tags: ["lácteo", "tradicional", "cremoso"],
//   },
//   {
//     id: "product8",
//     name: "Vino Blanco Chardonnay",
//     brand: "VineyardSelect",
//     image:
//       "https://images.unsplash.com/photo-1616331915721-3c170b7a1d5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 12.99,
//     originalPrice: 14.99,
//     rating: 4.7,
//     votes: 187,
//     store: "GourmetMarket",
//     inStock: true,
//     organic: false,
//     description:
//       "Vino blanco seco con notas frutales y cítricas. Perfecto para cocinar risotto.",
//     weight: "750ml",
//     tags: ["alcohólico", "premium", "cocina"],
//   },
//   {
//     id: "product9",
//     name: "Tomates Orgánicos",
//     brand: "FarmFresh",
//     image:
//       "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 3.49,
//     originalPrice: 3.99,
//     rating: 4.8,
//     votes: 145,
//     store: "MarketFresh",
//     inStock: true,
//     organic: true,
//     description:
//       "Tomates cultivados orgánicamente, perfectos para ensaladas y salsas caseras.",
//     weight: "500g",
//     tags: ["orgánico", "local", "fresco"],
//   },
//   {
//     id: "product10",
//     name: "Cebolla Dulce",
//     brand: "FarmFresh",
//     image:
//       "https://images.unsplash.com/photo-1518977956812-cd3e53e54a38?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 1.29,
//     originalPrice: 1.49,
//     rating: 4.3,
//     votes: 87,
//     store: "SuperMarket",
//     inStock: true,
//     organic: false,
//     description:
//       "Cebolla dulce con sabor suave, ideal para sofritos y recetas que requieren un toque menos intenso.",
//     weight: "350g",
//     tags: ["fresco", "local", "vegetal"],
//   },
//   {
//     id: "product11",
//     name: "Miel Orgánica de Flores",
//     brand: "BeeNatural",
//     image:
//       "https://images.unsplash.com/photo-1587049633312-d628ae20a4fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 6.99,
//     originalPrice: 7.49,
//     rating: 4.9,
//     votes: 232,
//     store: "NaturalFoods",
//     inStock: true,
//     organic: true,
//     description:
//       "Miel pura de flores silvestres recolectada de forma tradicional. Sabor rico y complejo.",
//     weight: "400g",
//     tags: ["orgánico", "natural", "dulce"],
//   },
//   {
//     id: "product12",
//     name: "Ajo Fresco",
//     brand: "FarmFresh",
//     image:
//       "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
//     price: 0.99,
//     originalPrice: 1.19,
//     rating: 4.2,
//     votes: 68,
//     store: "SuperMarket",
//     inStock: true,
//     organic: false,
//     description:
//       "Dientes de ajo frescos con sabor intenso, base imprescindible para muchas recetas.",
//     weight: "150g",
//     tags: ["básico", "fresco", "condimento"],
//   },
// ];

// const steps = [
//   { id: 0, name: "Plantilla", icon: <Layout size={20} /> },
//   { id: 1, name: "Categoría", icon: <Tag size={20} /> },
//   { id: 2, name: "Nombre", icon: <BookOpen size={20} /> },
//   { id: 3, name: "Ingredientes", icon: <Utensils size={20} /> },
//   { id: 4, name: "Restricciones", icon: <AlignJustify size={20} /> },
//   { id: 5, name: "Dificultad", icon: <Coffee size={20} /> },
//   { id: 6, name: "Porciones", icon: <Users size={20} /> },
//   { id: 7, name: "Tiempo", icon: <Clock size={20} /> },
//   { id: 8, name: "Preferencias", icon: <Sparkles size={20} /> },
//   { id: 9, name: "Imágenes", icon: <FileImage size={20} /> },
//   { id: 10, name: "Video", icon: <Video size={20} /> },
//   { id: 11, name: "Metadatos", icon: <Tag size={20} /> },
//   { id: 12, name: "Generar Receta", icon: <Bot size={20} /> },
//   { id: 13, name: "Productos", icon: <ShoppingBag size={20} /> },
//   { id: 14, name: "Revisión", icon: <ListChecks size={20} /> },
//   { id: 15, name: "Previsualización", icon: <Eye size={20} /> },
// ];

// function GenereateRecipePage() {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [formData, setFormData] = useState({
//     template: "standard",
//     category: "platos-fuertes",
//     name: "Risotto de Champiñones y Parmesano",
//     ingredients: [
//       { name: "Arroz Arborio", quantity: "300", unit: "g" },
//       { name: "Champiñones", quantity: "250", unit: "g" },
//       { name: "Cebolla", quantity: "1", unit: "unit" },
//       { name: "Ajo", quantity: "2", unit: "unit" },
//       { name: "Caldo de verduras", quantity: "1", unit: "l" },
//       { name: "Vino blanco", quantity: "100", unit: "ml" },
//       { name: "Queso parmesano", quantity: "50", unit: "g" },
//       { name: "Aceite de oliva", quantity: "2", unit: "tbsp" },
//       { name: "Sal", quantity: "1", unit: "tsp" },
//       { name: "Pimienta", quantity: "1/2", unit: "tsp" },
//     ],
//     products: [
//       { ingredientName: "Arroz Arborio", productId: "product1" },
//       { ingredientName: "Champiñones", productId: "product2" },
//       { ingredientName: "Queso parmesano", productId: "product3" },
//       { ingredientName: "Caldo de verduras", productId: "product4" },
//       { ingredientName: "Aceite de oliva", productId: "product5" },
//       { ingredientName: "Sal", productId: "product6" },
//       { ingredientName: "Cebolla", productId: "product10" },
//       { ingredientName: "Ajo", productId: "product12" },
//     ],
//     restrictions: {
//       isVegan: false,
//       isVegetarian: true,
//       isGlutenFree: false,
//       isLactoseFree: false,
//       isNutFree: true,
//     },
//     difficulty: "medium",
//     portions: 4,
//     preparationTime: 20,
//     cookingTime: 35,
//     totalTime: 55,
//     preferences: {
//       target: "blog",
//       occasion: "everyday",
//       season: "all-year",
//     },
//     images: {
//       mobile: null,
//       desktop: null,
//       additional: [], // Para plantillas con múltiples imágenes
//     },
//     video: {
//       type: "link",
//       url: "",
//       file: null,
//       thumbnail: null,
//     },
//     metadata: {
//       seoTitle: "Risotto de Champiñones y Parmesano | Receta Cremosa y Fácil",
//       seoDescription:
//         "Aprende a preparar un delicioso risotto de champiñones y parmesano cremoso en menos de una hora. Receta vegetariana perfecta para cualquier ocasión.",
//       keywords: [
//         "risotto",
//         "champiñones",
//         "parmesano",
//         "vegetariano",
//         "italiano",
//         "arroz",
//       ],
//     },
//     generatedRecipe: {
//       title: "Risotto de Champiñones y Parmesano",
//       introduction:
//         "Este delicioso Risotto de Champiñones y Parmesano es perfecto para el día a día. Con un tiempo de preparación de 20 minutos y 35 minutos de cocción, es una opción de dificultad media que te dejará con un plato digno de restaurante.",
//       ingredients: [
//         "300 g de Arroz Arborio",
//         "250 g de Champiñones",
//         "1 Cebolla",
//         "2 dientes de Ajo",
//         "1 l de Caldo de verduras",
//         "100 ml de Vino blanco",
//         "50 g de Queso parmesano",
//         "2 cucharadas de Aceite de oliva",
//         "1 cucharadita de Sal",
//         "1/2 cucharadita de Pimienta",
//       ],
//       steps: [
//         "Primero, prepara todos los ingredientes: pica finamente la cebolla y el ajo, y corta los champiñones en láminas.",
//         "Calienta el caldo de verduras en una olla aparte y mantenlo a fuego lento.",
//         "En una sartén grande, calienta el aceite de oliva a fuego medio y saltea la cebolla hasta que esté transparente (3-4 minutos).",
//         "Añade el ajo y cocina por 1 minuto más. Agrega los champiñones y cocina hasta que suelten su agua y comiencen a dorarse (5-7 minutos).",
//         "Incorpora el arroz y mezcla bien para que se impregne con los aceites y sabores. Cocina por 2 minutos.",
//         "Vierte el vino blanco y revuelve hasta que se evapore casi por completo.",
//         "Añade el caldo caliente, un cucharón a la vez, esperando a que el arroz lo absorba antes de añadir más. Revuelve constantemente.",
//         "Continúa este proceso durante unos 18-20 minutos, hasta que el arroz esté cremoso pero aún con un poco de firmeza (al dente).",
//         "Retira del fuego, añade el queso parmesano rallado, sal y pimienta. Mezcla bien hasta incorporar.",
//         "Deja reposar tapado durante 2 minutos antes de servir. ¡Disfruta tu risotto cremoso!",
//       ],
//       tips: [
//         "Esta receta es ideal para servir a 4 personas.",
//         "Puedes sustituir el queso parmesano por levadura nutricional para hacerla vegana.",
//         "Para un toque extra de sabor, añade unas hojas de tomillo fresco al final.",
//         "Conserva en la nevera hasta 2 días en un recipiente hermético, añade un poco de caldo al recalentar para recuperar la cremosidad.",
//       ],
//       nutritionalInfo: {
//         calories: "380 kcal",
//         protein: "10 g",
//         carbs: "56 g",
//         fat: "12 g",
//       },
//     },
//   });

//   const nextStep = () => {
//     if (currentStep < steps.length) {
//       setCurrentStep(currentStep + 1);
//       // Simular guardado automático
//       console.log("Guardando progreso...", formData);
//     }
//   };

//   const prevStep = () => {
//     if (currentStep > 1) {
//       setCurrentStep(currentStep - 1);
//     }
//   };

//   // Cálculo del progreso general
//   const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

//   const renderStepContent = () => {
//     switch (currentStep) {
//       case 0:
//         return <TemplateStep formData={formData} setFormData={setFormData} />;
//       case 1:
//         return <CategoryStep formData={formData} setFormData={setFormData} />;
//       case 2:
//         return <NameStep />;
//       case 3:
//         return <IngredientsStep />;
//       case 4:
//         return <RestrictionsStep />;
//       case 5:
//         return <DifficultyStep />;
//       case 6:
//         return <PortionsStep />;
//       case 7:
//         return <TimeStep />;
//       case 8:
//         return <PreferencesStep />;
//       case 9:
//         return <ImagesStep formData={formData} setFormData={setFormData} />;
//       case 10:
//         return <VideoStep formData={formData} setFormData={setFormData} />;
//       case 11:
//         return <MetadataStep formData={formData} setFormData={setFormData} />;
//       case 12:
//         return (
//           <GenerateRecipeStep formData={formData} setFormData={setFormData} />
//         );
//       case 13:
//         return (
//           <ProductsStep
//             formData={formData}
//             setFormData={setFormData}
//             availableProducts={availableProducts}
//           />
//         );
//       case 14:
//         return <ReviewStep formData={formData} />;
//       case 15:
//         return <PreviewStep formData={formData} />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="bg-[#f9fafc] flex">
//       {/* Sidebar de navegación */}
//       <div className="hidden md:flex w-64 bg-white border-r border-gray-100 flex-col">
//         <div className="p-6">
//           <h1 className="text-xl font-semibold text-gray-800">
//             Generación de Receta
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">Completa todos los pasos</p>
//         </div>

//         <div className="flex-1 overflow-y-auto px-4">
//           {steps.map((step) => (
//             <button
//               key={step.id}
//               onClick={() => {
//                 if (step.id === 13 && !formData.generatedRecipe) {
//                   return;
//                 }
//                 setCurrentStep(step.id);
//               }}
//               className={`w-full flex items-center px-3 py-3 mb-1 rounded-lg text-left transition-all ${
//                 currentStep === step.id
//                   ? "bg-indigo-50 text-indigo-600"
//                   : currentStep > step.id
//                     ? "text-gray-500 hover:bg-gray-50"
//                     : step.id === 13 && !formData.generatedRecipe
//                       ? "text-gray-300 cursor-not-allowed"
//                       : "text-gray-400 hover:bg-gray-50"
//               }`}
//             >
//               <div
//                 className={`flex items-center justify-center h-7 w-7 rounded-full mr-3 ${
//                   currentStep === step.id
//                     ? "bg-indigo-100 text-indigo-600"
//                     : currentStep > step.id
//                       ? "bg-green-100 text-green-600"
//                       : step.id === 13 && !formData.generatedRecipe
//                         ? "bg-gray-100 text-gray-300"
//                         : "bg-gray-100 text-gray-400"
//                 }`}
//               >
//                 {currentStep > step.id ? (
//                   <Check size={14} />
//                 ) : (
//                   <span className="text-sm">{step.id}</span>
//                 )}
//               </div>
//               <div className="flex items-center">
//                 <span className="mr-2">{step.icon}</span>
//                 <span className="text-sm font-medium">{step.name}</span>
//                 {/* {step.id === 13 && !formData.generatedRecipe && (
//                     <span className="ml-2 text-xs text-gray-400">
//                       (Bloqueado)
//                     </span>
//                   )} */}
//               </div>
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="flex-1 flex flex-col">
//         <div className="md:hidden bg-white border-b border-gray-100 p-4">
//           <div className="flex justify-between items-center">
//             <h1 className="text-lg font-semibold text-gray-800">
//               Creación de Receta
//             </h1>
//             <div className="text-sm text-gray-500">
//               Paso {currentStep} de {steps.length}
//             </div>
//           </div>
//           <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
//             <div
//               className="h-full bg-indigo-500 rounded-full transition-all duration-300"
//               style={{ width: `${progressPercentage}%` }}
//             ></div>
//           </div>
//         </div>

//         <div className="hidden md:block bg-white border-b border-gray-100 p-4">
//           <div className="flex justify-between items-center">
//             <h2 className="text-lg font-semibold text-gray-800">
//               {currentStep}. {steps[currentStep].name}
//             </h2>
//             <div className="flex items-center space-x-2">
//               <span className="text-sm text-gray-500">
//                 {currentStep} de {steps.length}
//               </span>
//               <div className="w-40 h-1.5 bg-gray-100 rounded-full overflow-hidden">
//                 <div
//                   className="h-full bg-indigo-500 rounded-full transition-all duration-300"
//                   style={{ width: `${progressPercentage}%` }}
//                 ></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Contenido del paso */}
//         <div className="flex-1 overflow-y-auto p-6">
//           <div className="max-w-4xl mx-auto">{renderStepContent()}</div>
//         </div>

//         {/* Botones de navegación */}
//         <div className="bg-white border-t border-gray-100 p-4">
//           <div className="max-w-4xl mx-auto flex justify-between">
//             <button
//               onClick={prevStep}
//               disabled={currentStep === 1}
//               className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
//                 currentStep === 1
//                   ? "text-gray-300 cursor-not-allowed"
//                   : "text-gray-600 hover:bg-gray-50"
//               }`}
//             >
//               <ChevronLeft size={16} className="mr-1" />
//               Anterior
//             </button>

//             <button
//               onClick={nextStep}
//               className="flex items-center px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-all"
//             >
//               {currentStep === steps.length
//                 ? "Finalizar"
//                 : "Guardar y continuar"}
//               {currentStep !== steps.length && (
//                 <ChevronRight size={16} className="ml-1" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
