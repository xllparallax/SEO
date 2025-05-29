// import { createContext, ReactNode, useContext, useState } from "react";
// import { defaultTemplates } from "../-mock";

// interface ContentContextType {
//   currentStep: number;
//   setCurrentStep: (step: number) => void;
//   keywordData: KeywordData;
//   setKeywordData: (data: KeywordData) => void;
//   serpData: SERPData | null;
//   setSerpData: (data: SERPData | null) => void;
//   selectedContentType: ContentType | null;
//   setSelectedContentType: (type: ContentType | null) => void;
//   contentData: ContentData;
//   setContentData: (data: ContentData) => void;
//   updateBlock: (blockId: string, newBlock: ContentBlock) => void;
//   addBlock: (block: ContentBlock, afterId?: string) => void;
//   removeBlock: (blockId: string) => void;
//   moveBlockUp: (blockId: string) => void;
//   moveBlockDown: (blockId: string) => void;
//   assets: Asset[];
//   setAssets: (assets: Asset[]) => void;
//   getTemplateForType: (type: ContentType) => ContentTemplate;
// }

// const defaultContentData: ContentData = {
//   title: "",
//   blocks: [],
//   assets: [],
//   published: false,
// };

// const ContentContext = createContext<ContentContextType | undefined>(undefined);

// export const ContentProvider: React.FC<{ children: ReactNode }> = ({
//   children,
// }) => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [keywordData, setKeywordData] = useState<KeywordData>({ keyword: "" });
//   const [serpData, setSerpData] = useState<SERPData | null>(null);
//   const [selectedContentType, setSelectedContentType] =
//     useState<ContentType | null>(null);
//   const [contentData, setContentData] =
//     useState<ContentData>(defaultContentData);
//   const [assets, setAssets] = useState<Asset[]>([]);

//   const getTemplateForType = (type: ContentType): ContentTemplate => {
//     return (
//       defaultTemplates.find((template) => template.type === type) ||
//       defaultTemplates[0]
//     );
//   };

//   const updateBlock = (blockId: string, newBlock: ContentBlock) => {
//     setContentData((prev) => ({
//       ...prev,
//       blocks: prev.blocks.map((block) =>
//         block.id === blockId ? newBlock : block
//       ),
//     }));
//   };

//   const addBlock = (block: ContentBlock, afterId?: string) => {
//     setContentData((prev) => {
//       const newBlocks = [...prev.blocks];
//       if (afterId) {
//         const index = newBlocks.findIndex((b) => b.id === afterId);
//         if (index !== -1) {
//           newBlocks.splice(index + 1, 0, block);
//         } else {
//           newBlocks.push(block);
//         }
//       } else {
//         newBlocks.push(block);
//       }
//       return {
//         ...prev,
//         blocks: newBlocks,
//       };
//     });
//   };

//   const removeBlock = (blockId: string) => {
//     setContentData((prev) => ({
//       ...prev,
//       blocks: prev.blocks.filter((block) => block.id !== blockId),
//     }));
//   };

//   const moveBlockUp = (blockId: string) => {
//     setContentData((prev) => {
//       const blocks = [...prev.blocks];
//       const index = blocks.findIndex((block) => block.id === blockId);
//       if (index > 0) {
//         [blocks[index - 1], blocks[index]] = [blocks[index], blocks[index - 1]];
//       }
//       return {
//         ...prev,
//         blocks,
//       };
//     });
//   };

//   const moveBlockDown = (blockId: string) => {
//     setContentData((prev) => {
//       const blocks = [...prev.blocks];
//       const index = blocks.findIndex((block) => block.id === blockId);
//       if (index < blocks.length - 1) {
//         [blocks[index], blocks[index + 1]] = [blocks[index + 1], blocks[index]];
//       }
//       return {
//         ...prev,
//         blocks,
//       };
//     });
//   };

//   return (
//     <ContentContext.Provider
//       value={{
//         currentStep,
//         setCurrentStep,
//         keywordData,
//         setKeywordData,
//         serpData,
//         setSerpData,
//         selectedContentType,
//         setSelectedContentType,
//         contentData,
//         setContentData,
//         updateBlock,
//         addBlock,
//         removeBlock,
//         moveBlockUp,
//         moveBlockDown,
//         assets,
//         setAssets,
//         getTemplateForType,
//       }}
//     >
//       {children}
//     </ContentContext.Provider>
//   );
// };

// export const useContent = (): ContentContextType => {
//   const context = useContext(ContentContext);
//   if (context === undefined) {
//     throw new Error("useContent must be used within a ContentProvider");
//   }
//   return context;
// };
