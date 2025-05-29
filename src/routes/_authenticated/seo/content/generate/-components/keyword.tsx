// import React, { useState } from "react";
// import {
//   Search,
//   ArrowRight,
//   ChefHat,
//   ShoppingBag,
//   Newspaper,
//   Book,
//   Sparkles,
//   FileText,
// } from "lucide-react";
// import { ContentType } from "../-types";
// import { mockSERPData } from "../-mock";
// import {
//   Card,
//   CardContent,
//   CardHeader,
// } from "../../../../../../components/ui/card";
// import { InputText } from "../../../../../../components/ui/input-text";
// import { Button } from "../../../../../../components/ui/button";
// import { useContent } from "../-context";

// export const KeywordInputStep: React.FC = () => {
//   const {
//     keywordData,
//     setKeywordData,
//     setSerpData,
//     setCurrentStep,
//     setSelectedContentType,
//   } = useContent();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState("");

//   const contentTypeCards = [
//     {
//       type: "recipe" as ContentType,
//       icon: ChefHat,
//       label: "Recipe",
//       description: "Create a detailed recipe with ingredients and steps",
//       gradient: "from-orange-50 to-red-50",
//       iconColor: "text-orange-500",
//     },
//     {
//       type: "landing" as ContentType,
//       icon: ShoppingBag,
//       label: "Collection",
//       description: "Showcase and sell your products",
//       gradient: "from-purple-50 to-pink-50",
//       iconColor: "text-purple-500",
//     },
//     {
//       type: "blog" as ContentType,
//       icon: Newspaper,
//       label: "Blog Post",
//       description: "Write an engaging blog article",
//       gradient: "from-blue-50 to-cyan-50",
//       iconColor: "text-blue-500",
//     },
//     {
//       type: "guide" as ContentType,
//       icon: Book,
//       label: "Guide",
//       description: "Create a comprehensive guide",
//       gradient: "from-emerald-50 to-teal-50",
//       iconColor: "text-emerald-500",
//     },
//   ];

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!keywordData.keyword.trim()) {
//       setError("Please enter a keyword");
//       return;
//     }

//     setError("");
//     setIsLoading(true);

//     try {
//       setTimeout(() => {
//         const data =
//           mockSERPData[keywordData.keyword.toLowerCase()] ||
//           mockSERPData["content marketing"];
//         setSerpData(data);
//         setIsLoading(false);
//         setCurrentStep(1);
//       }, 1500);
//     } catch (err) {
//       setError("Failed to analyze keyword. Please try again.");
//       setIsLoading(false);
//     }
//   };

//   const handleDirectContentType = (type: ContentType) => {
//     setSelectedContentType(type);
//     setCurrentStep(2);
//   };

//   return (
//     <div className="max-w-4xl mx-auto space-y-6">
//       <Card>
//         <CardHeader className="text-center">
//           <div className="flex items-center justify-center space-x-3 mb-4">
//             <Sparkles className="w-10 h-10 text-blue-500" />
//             <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
//               AI Content Generator
//             </h2>
//           </div>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//             Create SEO-optimized content in minutes with the power of artificial
//             intelligence
//           </p>
//         </CardHeader>

//         <CardContent>
//           <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-xl mb-8 shadow-sm">
//             <div className="max-w-2xl mx-auto">
//               <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
//                 <Search className="w-6 h-6 mr-2 text-blue-500" />
//                 Analyze Your Keyword
//               </h3>
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <InputText
//                   placeholder="e.g., best coffee makers, vegan pasta recipes, digital marketing services"
//                   icon={<Search size={20} />}
//                   value={keywordData.keyword}
//                   onChange={(e) =>
//                     setKeywordData({ ...keywordData, keyword: e.target.value })
//                   }
//                   error={error}
//                   helperText="We'll analyze the intent and suggest the best content structure"
//                   required
//                   className="text-lg"
//                 />
//                 <Button
//                   onClick={handleSubmit}
//                   isLoading={isLoading}
//                   icon={<ArrowRight size={18} />}
//                   className="w-full md:w-auto"
//                 >
//                   Analyze with AI
//                 </Button>
//               </form>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       <Card>
//         <CardContent className="p-8">
//           <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
//             <FileText className="w-6 h-6 mr-2 text-purple-500" />
//             Quick Start: Choose Your Content Type
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {contentTypeCards.map(
//               ({
//                 type,
//                 icon: Icon,
//                 label,
//                 description,
//                 gradient,
//                 iconColor,
//               }) => (
//                 <button
//                   key={type}
//                   onClick={() => handleDirectContentType(type)}
//                   className={`group relative bg-gradient-to-r ${gradient} p-6 rounded-xl hover:shadow-md transition-all duration-300 text-left`}
//                 >
//                   <div className="flex items-start">
//                     <Icon className={`w-8 h-8 ${iconColor}`} />
//                     <div className="ml-4">
//                       <h4 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
//                         {label}
//                       </h4>
//                       <p className="text-gray-600">{description}</p>
//                     </div>
//                   </div>
//                   <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
//                     <ArrowRight className="w-5 h-5 text-gray-400" />
//                   </div>
//                 </button>
//               )
//             )}
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };
