// generate/-components/ia-generated-content-display.tsx
import React, { useState, useEffect } from "react";
import { Loader2, RefreshCw, XCircle } from "lucide-react";
import { generateContent } from "../-api";
import { Button } from "../../../../../../components/ui/button";

export type SEOSuggestion = {
  type: string;
  message: string;
  status: "success" | "warning" | "error";
};

interface ContentStructureDefinition {
  sections: Array<{
    id: string;
    type: string;
    level?: number;
    content?: string | string[];
  }>;
}

interface AIGeneratedContentDisplayProps {
  siteId: string;
  keyword: string;
  intent: string;
  structureDefinition: {
    definition: ContentStructureDefinition;
  };
  initialContent?: {
    title: string;
    content: ContentStructureDefinition;
  };
  onContentUpdated: (updatedContent: {
    title: string;
    content: ContentStructureDefinition;
  }) => void;
  onContentGenerated: (generatedContent: {
    title: string;
    content: ContentStructureDefinition;
  }) => void;
}

export const AIGeneratedContentDisplay: React.FC<
  AIGeneratedContentDisplayProps
> = ({
  siteId,
  keyword,
  intent,
  structureDefinition,
  initialContent,
  onContentGenerated,
}) => {
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [editorContent, setEditorContent] = useState<any>(
    initialContent || {
      title: "",
      content: {
        sections: [],
      },
    }
  );
  // const [_, setSeoScore] = useState<number | null>(null);
  // const [_, setSeoSuggestions] = useState<SEOSuggestion[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [generationRequested, setGenerationRequested] = useState(false);
  const [_, setEditedSections] = useState<Set<string>>(new Set());
  // const debounceTimerRef = useRef<any | null>(null);

  // Nuevo estado para la sección que se está regenerando
  const [regeneratingSectionId, setRegeneratingSectionId] = useState<
    string | null
  >(null);

  const getSectionContentById = (sectionId: string) => {
    const foundSection = editorContent.content?.sections?.find(
      (s: any) => s.id === sectionId
    );
    return foundSection ? foundSection.content : "";
  };

  const handleContentChange = (
    sectionId: string,
    content: string | string[]
  ) => {
    setEditedSections((prev) => new Set(prev).add(sectionId));

    setEditorContent((prev: any) => ({
      ...prev,
      content: {
        sections: prev.content.sections.map((section: any) =>
          section.id === sectionId ? { ...section, content: content } : section
        ),
      },
    }));
  };

  const handleTitleChange = (title: string) => {
    setEditorContent((prev: any) => ({
      ...prev,
      title,
    }));
  };

  const getSectionLabel = (sectionType: string, level?: number) => {
    switch (sectionType) {
      case "heading":
        if (level === 1) return "Main Heading (H1)";
        if (level === 2) return "Subheading (H2)";
        if (level === 3) return "Sub-subheading (H3)";
        return `Heading (H${level})`;
      case "paragraph":
        return "Paragraph";
      case "list":
        return "List";
      case "image_placeholder":
        return "Image Placeholder";
      case "video_placeholder":
        return "Video Placeholder";
      case "cta":
        return "Call to Action";
      case "meta_description_placeholder":
        return "Meta Description Placeholder";
      default:
        return sectionType;
    }
  };

  const handleGenerateContent = async (sectionIdToRegenerate?: string) => {
    setIsLoadingAI(true);
    setError(null);
    setGenerationRequested(true);
    setRegeneratingSectionId(sectionIdToRegenerate || null); // Establece el ID de la sección que se está regenerando

    try {
      const generatedData = await generateContent({
        siteId,
        keyword,
        intent,
        structure: structureDefinition.definition,
        contentType: "blog_post",
        sectionIdToRegenerate: sectionIdToRegenerate, // Pasa el sectionId al backend si se especifica
      });

      // Si se regenera una sección específica, actualiza solo esa sección
      if (sectionIdToRegenerate && generatedData.content?.sections) {
        const updatedContent = {
          ...editorContent,
          content: {
            sections: editorContent.content.sections.map((section: any) =>
              section.id === sectionIdToRegenerate
                ? generatedData.content.sections.find(
                    (s: any) => s.id === sectionIdToRegenerate
                  ) || section
                : section
            ),
          },
        };

        setEditorContent(updatedContent);

        // Llamar a onContentGenerated con el contenido actualizado
        onContentGenerated({
          title: updatedContent.title,
          content: updatedContent.content,
        });
      } else {
        // Si no hay sectionIdToRegenerate, o el backend devuelve el contenido completo, actualiza todo
        const newContent = {
          title: generatedData.title,
          content: generatedData.content,
          metaDescription:
            generatedData.content.sections?.find(
              (s: any) => s.id === "meta_description"
            )?.content || "",
        };

        setEditorContent(newContent);

        // Llamar a onContentGenerated con el contenido completo
        onContentGenerated({
          title: generatedData.title,
          content: generatedData.content,
        });
      }
    } catch (err: any) {
      console.error("Error generating content:", err);
      setError(err.message || "Failed to generate content. Please try again.");
    } finally {
      setIsLoadingAI(false);
      setRegeneratingSectionId(null); // Resetea el ID de la sección en regeneración
    }
  };

  const handleRegenerateSection = async (sectionId: string) => {
    await handleGenerateContent(sectionId);
  };

  // const analyzeSEO = () => {
  //   const suggestions: SEOSuggestion[] = [];
  //   let score = 0;
  //   const maxScore = 100;

  //   const titleHasKeyword =
  //     editorContent.title?.toLowerCase().includes(keyword.toLowerCase()) ||
  //     false;
  //   if (titleHasKeyword) {
  //     score += 20;
  //     suggestions.push({
  //       type: "keyword",
  //       message: "Title contains target keyword",
  //       status: "success",
  //     });
  //   } else {
  //     suggestions.push({
  //       type: "keyword",
  //       message: "Add target keyword to title",
  //       status: "error",
  //     });
  //   }

  //   let totalWords = 0;
  //   let keywordCount = 0;
  //   let contentText = "";

  //   (editorContent.content?.sections || []).forEach((section: any) => {
  //     if (section.type === "meta_description_placeholder") {
  //       return;
  //     }
  //     if (typeof section.content === "string") {
  //       const words = section.content.split(/\s+/).filter(Boolean).length;
  //       totalWords += words;
  //       contentText += " " + section.content;

  //       const regex = new RegExp(keyword, "gi");
  //       const matches = section.content.match(regex);
  //       if (matches) {
  //         keywordCount += matches.length;
  //       }
  //     } else if (Array.isArray(section.content)) {
  //       section.content.forEach((item: string) => {
  //         const words = item.split(/\s+/).filter(Boolean).length;
  //         totalWords += words;
  //         contentText += " " + item;

  //         const regex = new RegExp(keyword, "gi");
  //         const matches = item.match(regex);
  //         if (matches) {
  //           keywordCount += matches.length;
  //         }
  //       });
  //     }
  //   });

  //   if (totalWords >= 1000) {
  //     score += 20;
  //     suggestions.push({
  //       type: "wordCount",
  //       message: `Word count (${totalWords}) is excellent for SEO`,
  //       status: "success",
  //     });
  //   } else if (totalWords >= 600) {
  //     score += 15;
  //     suggestions.push({
  //       type: "wordCount",
  //       message: `Word count (${totalWords}) is good, but aim for 1000+`,
  //       status: "warning",
  //     });
  //   } else {
  //     score += 5;
  //     suggestions.push({
  //       type: "wordCount",
  //       message: `Word count (${totalWords}) is too low, aim for 1000+`,
  //       status: "error",
  //     });
  //   }

  //   const keywordDensity =
  //     totalWords > 0 ? (keywordCount / totalWords) * 100 : 0;
  //   if (keywordDensity >= 0.5 && keywordDensity <= 2.5) {
  //     score += 20;
  //     suggestions.push({
  //       type: "keyword",
  //       message: `Keyword density (${keywordDensity.toFixed(1)}%) is optimal`,
  //       status: "success",
  //     });
  //   } else if (keywordDensity > 2.5) {
  //     score += 10;
  //     suggestions.push({
  //       type: "keyword",
  //       message: `Keyword density (${keywordDensity.toFixed(1)}%) is too high`,
  //       status: "warning",
  //     });
  //   } else {
  //     suggestions.push({
  //       type: "keyword",
  //       message: `Keyword density (${keywordDensity.toFixed(1)}%) is too low`,
  //       status: "error",
  //     });
  //   }

  //   let hasH1 = false;
  //   let hasH2 = false;
  //   let headingsWithKeyword = 0;

  //   (editorContent.content?.sections || []).forEach((section: any) => {
  //     if (section.type === "heading" && section.level === 1) {
  //       hasH1 = true;
  //       if (section.content?.toLowerCase().includes(keyword.toLowerCase())) {
  //         headingsWithKeyword++;
  //       }
  //     } else if (section.type === "heading" && section.level === 2) {
  //       hasH2 = true;
  //       if (section.content?.toLowerCase().includes(keyword.toLowerCase())) {
  //         headingsWithKeyword++;
  //       }
  //     }
  //   });

  //   if (hasH1) {
  //     score += 10;
  //   } else {
  //     suggestions.push({
  //       type: "heading",
  //       message: "Add an H1 heading (Main Heading) with the target keyword",
  //       status: "error",
  //     });
  //   }

  //   if (hasH2) {
  //     score += 10;
  //   } else {
  //     suggestions.push({
  //       type: "heading",
  //       message: "Add H2 headings (Subheadings) to structure your content",
  //       status: "error",
  //     });
  //   }

  //   if (headingsWithKeyword > 0) {
  //     score += 10;
  //     suggestions.push({
  //       type: "heading",
  //       message: `${headingsWithKeyword} headings contain the keyword`,
  //       status: "success",
  //     });
  //   } else {
  //     suggestions.push({
  //       type: "heading",
  //       message: "Include keyword in at least one heading",
  //       status: "error",
  //     });
  //   }

  //   const avgWordLength =
  //     totalWords > 0
  //       ? contentText
  //           .split(/\s+/)
  //           .filter(Boolean)
  //           .reduce((sum, word) => sum + word.length, 0) / totalWords
  //       : 0;

  //   if (avgWordLength < 5.5) {
  //     score += 10;
  //     suggestions.push({
  //       type: "readability",
  //       message: "Content readability is good",
  //       status: "success",
  //     });
  //   } else {
  //     score += 5;
  //     suggestions.push({
  //       type: "readability",
  //       message: "Try using shorter words to improve readability",
  //       status: "warning",
  //     });
  //   }

  //   const normalizedScore = Math.min(Math.round((score / maxScore) * 100), 100);
  //   // setSeoScore(normalizedScore);
  //   // setSeoSuggestions(suggestions);
  // };

  useEffect(() => {
    if (
      initialContent &&
      (initialContent.title || initialContent.content?.sections?.length > 0)
    ) {
      setGenerationRequested(true);
    }
  }, [initialContent]);

  console.log({ editorContent });

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-full mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Generate & Refine Content
      </h2>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md flex items-start">
          <XCircle className="h-5 w-5 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          {!generationRequested ? (
            <div className="mb-6 p-6 border border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-center">
              <p className="text-gray-600 mb-4">
                Ready to create SEO-optimized content for "
                <strong>{keyword}</strong>"?
              </p>
              <button
                type="button"
                onClick={() => handleGenerateContent()}
                disabled={isLoadingAI}
                className={`
                  inline-flex items-center px-5 py-2 rounded-md font-medium
                  ${
                    isLoadingAI
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }
                `}
              >
                {isLoadingAI ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating Content...
                  </>
                ) : (
                  "Generate Content"
                )}
              </button>
            </div>
          ) : isLoadingAI && regeneratingSectionId === null ? ( // Mostrar cargador global si se regenera todo
            <div className="mb-6 p-6 border border-gray-200 rounded-lg flex flex-col items-center justify-center text-center">
              <Loader2 className="h-8 w-8 text-blue-500 animate-spin mb-4" />
              <p className="text-gray-600">
                Our AI is crafting high-quality content based on your keyword
                and intent...
              </p>
            </div>
          ) : (
            <>
              {/* Botón para regenerar el contenido completo */}
              <div className="flex justify-end mb-4">
                <Button
                  onClick={() => handleGenerateContent()}
                  disabled={isLoadingAI}
                  variant="outline"
                  className="inline-flex items-center"
                  icon={<RefreshCw className="h-4 w-4 mr-2" />}
                >
                  Regenerar Contenido Completo
                </Button>
              </div>

              {/* Title Input */}
              <div className="mb-6">
                <label
                  htmlFor="content-title"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Title
                </label>
                <input
                  type="text"
                  id="content-title"
                  value={editorContent.title || ""}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter content title"
                />
              </div>

              {/* Section Editors based on the structureDefinition.definition.sections */}
              {structureDefinition.definition.sections && (
                <div className="space-y-6">
                  {structureDefinition.definition.sections.map(
                    (section: any) => {
                      if (section.type === "meta_description_placeholder") {
                        return null;
                      }

                      const isSectionRegenerating =
                        isLoadingAI && regeneratingSectionId === section.id;

                      return (
                        <div
                          key={section.id}
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center">
                              <span className="text-sm font-medium text-gray-700">
                                {getSectionLabel(section.type, section.level)}
                              </span>
                              <span className="ml-2 text-xs text-gray-500">
                                {section.id}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleRegenerateSection(section.id)
                              }
                              disabled={isSectionRegenerating} // Deshabilita el botón si la sección se está regenerando
                              className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800"
                            >
                              {isSectionRegenerating ? (
                                <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                              ) : (
                                <RefreshCw className="h-3 w-3 mr-1" />
                              )}
                              Regenerar Sección
                            </button>
                          </div>

                          {isSectionRegenerating ? (
                            // Muestra el cargador dentro de la sección si se está regenerando
                            <div className="flex items-center justify-center h-24 bg-gray-100 rounded-md">
                              <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
                            </div>
                          ) : (
                            // Contenido normal del editor de la sección
                            <>
                              {(section.type === "heading" ||
                                section.type === "h1" ||
                                section.type === "h2" ||
                                section.type === "h3") && (
                                <input
                                  type="text"
                                  value={
                                    getSectionContentById(section.id) || ""
                                  }
                                  onChange={(e) =>
                                    handleContentChange(
                                      section.id,
                                      e.target.value
                                    )
                                  }
                                  className={`w-full px-4 py-2 border border-gray-300 rounded-md 
                                  ${
                                    section.level === 1
                                      ? "text-xl font-bold"
                                      : ""
                                  }
                                  ${
                                    section.level === 2
                                      ? "text-lg font-semibold"
                                      : ""
                                  }
                                  ${
                                    section.level === 3
                                      ? "text-base font-medium"
                                      : ""
                                  }
                                `}
                                  placeholder={`Enter ${getSectionLabel(
                                    section.type,
                                    section.level
                                  )} content`}
                                />
                              )}

                              {section.type === "paragraph" && (
                                <textarea
                                  value={
                                    getSectionContentById(section.id) || ""
                                  }
                                  onChange={(e) =>
                                    handleContentChange(
                                      section.id,
                                      e.target.value
                                    )
                                  }
                                  rows={4}
                                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                  placeholder="Enter paragraph content"
                                />
                              )}

                              {section.type === "list" && (
                                <div className="space-y-2">
                                  {(
                                    getSectionContentById(section.id) || []
                                  ).map((item: string, index: number) => (
                                    <div
                                      key={index}
                                      className="flex items-center"
                                    >
                                      <input
                                        type="text"
                                        value={item}
                                        onChange={(e) => {
                                          const currentList =
                                            getSectionContentById(
                                              section.id
                                            ) as string[];
                                          const updatedList = [...currentList];
                                          updatedList[index] = e.target.value;
                                          handleContentChange(
                                            section.id,
                                            updatedList
                                          );
                                        }}
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="List item"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const currentList =
                                            getSectionContentById(
                                              section.id
                                            ) as string[];
                                          const updatedList =
                                            currentList.filter(
                                              (_: any, i: number) => i !== index
                                            );
                                          handleContentChange(
                                            section.id,
                                            updatedList
                                          );
                                        }}
                                        className="ml-2 text-red-500 hover:text-red-700"
                                      >
                                        ×
                                      </button>
                                    </div>
                                  ))}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const currentList = getSectionContentById(
                                        section.id
                                      ) as string[];
                                      handleContentChange(section.id, [
                                        ...currentList,
                                        "",
                                      ]);
                                    }}
                                    className="text-blue-600 hover:text-blue-800 text-sm"
                                  >
                                    + Add list item
                                  </button>
                                </div>
                              )}

                              {section.type === "cta" && (
                                <input
                                  type="text"
                                  value={
                                    getSectionContentById(section.id) || ""
                                  }
                                  onChange={(e) =>
                                    handleContentChange(
                                      section.id,
                                      e.target.value
                                    )
                                  }
                                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 bg-blue-50"
                                  placeholder="Enter call-to-action text"
                                />
                              )}

                              {(section.type === "image_placeholder" ||
                                section.type === "video_placeholder") && (
                                <div className="p-6 border border-dashed border-gray-300 rounded-md bg-gray-50 flex items-center justify-center">
                                  <span className="text-sm text-gray-500">
                                    {getSectionContentById(section.id) ||
                                      `Image placeholder (You'll upload the asset in the next step)`}
                                  </span>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    }
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
