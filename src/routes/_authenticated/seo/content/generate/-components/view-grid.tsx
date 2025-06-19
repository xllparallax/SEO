// generate/-components/view-grid.tsx
import { ChartNoAxesColumnIncreasing, Eye, Trash } from "lucide-react";
import { Button } from "../../../../../../components/ui/button";
import { formatDate } from "../../schedule/-components/schedule-contents-table";
import { createElement, useState } from "react";
import { Modal } from "../../../../../../components/ui/modal";
import { ContentAsset } from "../-types";

const formatContentType = (type: string) => {
  if (!type) return "Unknown Type";
  return type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
};

const getImageUrlForSection = (
  assets: ContentAsset[] | undefined,
  sectionId: string
): string | undefined => {
  const asset = assets?.find(
    (a) => a.sectionId === sectionId && a.type === "image"
  );
  return asset?.url;
};

const getCardPreviewImage = (
  assets: ContentAsset[] | undefined
): string | undefined => {
  if (!assets || assets.length === 0) return undefined;

  const bannerImage = assets.find(
    (a) => a.sectionId === "banner" && a.type === "image"
  );
  if (bannerImage) {
    return bannerImage.url;
  }

  const firstImage = assets.find((a) => a.type === "image");
  if (firstImage) {
    return firstImage.url;
  }

  return undefined;
};

export type Content = {
  id: string;
  siteId: string;
  type: string; // e.g., "blog_post", "recipe", "general_content"
  status: string;
  title: string;
  language: string;
  structureKey: string;
  createdAt: string;
  content: {
    // This content object can have different structures
    sections?: Array<{
      // For general content like blog_post, general_content
      id: string;
      type: string; // e.g., "heading", "paragraph", "list", "image_placeholder", "cta"
      level?: number; // For headings
      content?: string | string[]; // Text content or array for lists/image alt
    }>;
    // Recipe-specific fields (for backward compatibility if 'type' is 'recipe')
    description?: string;
    difficulty?: string;
    portions?: { content: string };
    time?: { content: string };
    ingredients?: Array<any>;
    preparation?: { steps: Array<any> };
    nutritionalInformation?: any;
    // Potentially other top-level content properties
  };
  category: string;
  updatedAt: string;
  authorId: string;
  uploadedAssets?: ContentAsset[]; // Add uploadedAssets to Content type
};

export function ViewContent({ content }: { content: any }) {
  const [open, setOpen] = useState(false);

  const isStructuredContent =
    content?.content?.sections && Array.isArray(content.content.sections);

  const getSectionLabel = (sectionType: string, level?: number) => {
    switch (sectionType) {
      case "heading":
        if (level === 1) return "Título Principal (H1)";
        if (level === 2) return "Subtítulo (H2)";
        return `Encabezado (H${level})`;
      case "paragraph":
        return "Párrafo";
      case "list":
        return "Lista";
      case "image_placeholder":
        return "Espacio de Imagen";
      case "video_placeholder":
        return "Espacio de Video";
      case "cta":
        return "Llamada a la Acción (CTA)";
      default:
        return sectionType;
    }
  };

  return (
    <div>
      <Button
        className="p-2.5 text-purple-500 dark:text-purple-300 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full transition-all border-none"
        onClick={() => setOpen(true)}
        icon={<Eye size={16} />}
      />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        className="w-full h-[70%] max-w-3xl p-6 overflow-y-scroll"
      >
        <h2 className="text-2xl font-bold mb-4">
          {content.title || "Contenido sin título"}
        </h2>

        {isStructuredContent ? (
          // Display structured content (for types like blog_post, general_content)
          <div className="prose max-w-none">
            {/* Render Banner Image if it exists */}
            {getImageUrlForSection(content.uploadedAssets, "banner") && (
              <div className="my-4 text-center">
                <img
                  src={getImageUrlForSection(content.uploadedAssets, "banner")}
                  alt={content.title || "Imagen de banner"}
                  className="w-full h-auto max-h-96 object-contain rounded-lg shadow-sm mx-auto"
                />
                <p className="text-sm text-gray-500 mt-1">Imagen de Banner</p>
              </div>
            )}
            {content.content.sections.map((section: any, index: number) => {
              // Si la sección es el título principal y ya lo mostramos arriba, o es un image_placeholder "banner", la saltamos
              if (
                section.id === "title" &&
                section.type === "heading" &&
                section.level === 1
              )
                return null;
              if (
                section.id === "banner" &&
                section.type === "image_placeholder"
              )
                return null;

              return (
                <div key={section.id || index} className="mb-4">
                  {/* Render actual content sections (headings, paragraphs, lists, cta) */}
                  {(section.type === "h1" ||
                    section.type === "h2" ||
                    section.type === "h3" ||
                    section.type === "heading") &&
                    createElement(
                      `h${
                        section.level ||
                        (section.type === "h1"
                          ? 1
                          : section.type === "h2"
                          ? 2
                          : section.type === "h3"
                          ? 3
                          : 2)
                      }`,
                      {
                        className: `text-${3 - (section.level || 2)}xl font-${
                          section.level === 1 ? "bold" : "semibold"
                        } mb-2`,
                      },
                      section.content
                    )}
                  {section.type === "paragraph" && (
                    <p className="text-gray-700 leading-relaxed">
                      {section.content}
                    </p>
                  )}
                  {section.type === "list" &&
                    Array.isArray(section.content) && (
                      <ul className="list-disc pl-5 space-y-1">
                        {section.content.map((item: string, idx: number) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  {section.type === "cta" && (
                    <p className="p-4 bg-blue-50 text-blue-800 font-medium rounded-md text-center">
                      {section.content}
                    </p>
                  )}

                  {/* Render image associated with THIS content section's ID */}
                  {getImageUrlForSection(
                    content.uploadedAssets,
                    section.id
                  ) && (
                    <div className="my-4 text-center">
                      <img
                        src={getImageUrlForSection(
                          content.uploadedAssets,
                          section.id
                        )}
                        alt={section.content || `Imagen para ${section.id}`} // Use section content as alt text, fallback
                        className="w-full h-auto max-h-96 object-contain rounded-lg shadow-sm mx-auto"
                      />
                      {/* Only display image caption if section type is actual image placeholder and content is specific */}
                      {section.type === "image_placeholder" &&
                        section.content && (
                          <p className="text-sm text-gray-500 mt-1">
                            {section.content}
                          </p>
                        )}
                      {/* For images attached to text sections, you might want a default caption or rely on alt text */}
                      {section.type !== "image_placeholder" && (
                        <p className="text-sm text-gray-500 mt-1">
                          Imagen para{" "}
                          {getSectionLabel(section.type, section.level)}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          // Fallback for older 'recipe' or unstructured content
          <>
            {content?.content?.description && (
              <div>
                <h2 className="text-xl font-semibold mb-2">Resumen</h2>
                <p>{content.content.description}</p>
                {(content.content.difficulty ||
                  content.content.portions?.content ||
                  content.content.time?.content) && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    Dificultad: {content.content.difficulty} | Porciones:{" "}
                    {content.content.portions?.content} | Tiempo:{" "}
                    {content.content.time?.content}
                  </p>
                )}
              </div>
            )}

            {content?.content?.ingredients?.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-2">Ingredientes</h2>
                <ul className="list-disc pl-5 space-y-1">
                  {content.content.ingredients.map((ing: any, i: number) => (
                    <li key={i}>
                      {ing?.quantity} de {ing?.ingredient}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {content?.content?.preparation?.steps?.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-2">Preparación</h2>
                <ol className="list-decimal pl-5 space-y-2">
                  {content.content.preparation.steps.map(
                    (step: any, i: number) => (
                      <li key={i}>
                        <strong>{step.title}:</strong>{" "}
                        {step.description.join(" ")}
                      </li>
                    )
                  )}
                </ol>
              </div>
            )}
            {content?.content?.nutritionalInformation && (
              <div>
                <h2 className="text-xl font-semibold mb-2">
                  Información Nutricional
                </h2>
                <ul className="text-sm text-muted-foreground">
                  {content.content.nutritionalInformation.calories?.amount && (
                    <li>
                      Calorías:{" "}
                      {content.content.nutritionalInformation.calories.amount}{" "}
                      {content.content.nutritionalInformation.calories.unit}
                    </li>
                  )}
                  {content.content.nutritionalInformation.proteins?.amount && (
                    <li>
                      Proteínas:{" "}
                      {content.content.nutritionalInformation.proteins.amount} g
                    </li>
                  )}
                  {content.content.nutritionalInformation.fats?.amount && (
                    <li>
                      Grasas:{" "}
                      {content.content.nutritionalInformation.fats.amount} g
                    </li>
                  )}
                  {content.content.nutritionalInformation.carbohydrates
                    ?.amount && (
                    <li>
                      Carbohidratos:{" "}
                      {
                        content.content.nutritionalInformation.carbohydrates
                          .amount
                      }{" "}
                      g
                    </li>
                  )}
                </ul>
              </div>
            )}
          </>
        )}
      </Modal>
    </div>
  );
}

function ContentCard({ ...content }: Content) {
  const previewImageUrl = getCardPreviewImage(content.uploadedAssets);

  return (
    <div className="h-auto w-full p-2 bg-white">
      <div className="flex flex-col h-full w-full bg-white rounded-lg p-4">
        {/* Add image preview at the top of the card */}
        {previewImageUrl && (
          <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4">
            <img
              src={previewImageUrl}
              alt={content.title || "Content preview"}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="w-full h-full flex flex-col  justify-between gap-7">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <span className="block text-xs text-indigo-600 font-medium px-2 py-0.5 rounded-2xl bg-indigo-50">
                {content.category || "Uncategorized"}
              </span>
              <span className="block text-xs bg-green-300 text-green-50 font-medium px-2 py-0.5 rounded-2xl ">
                {formatContentType(content.type)}
              </span>
            </div>
            <span className="flex items-center justify-center text-xs font-medium text-gray-500 gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              {content.status}
            </span>
          </div>
          <div className="flex flex-col w-full gap-4">
            <p className="text-base/tight font-medium text-gray-800 line-clamp-2">
              {content.title}
            </p>
          </div>
          <div className="flex items-center justify-between w-full ">
            <span className="text-xs text-gray-500">
              {formatDate(content.createdAt)}
            </span>
            <div className="flex items-center justify-end transition-all gap-1">
              <ViewContent content={content} />
              <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50">
                <Trash
                  size={14}
                  className="text-gray-400 group-hover:text-red-400"
                />
              </Button>
              <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50">
                <ChartNoAxesColumnIncreasing
                  size={14}
                  className="text-gray-400 group-hover:text-blue-400"
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContentGrid({ contents }: { contents: Content[] }) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {contents?.map((content) => {
        return <ContentCard {...content} key={content.id} />;
      })}
    </div>
  );
}
