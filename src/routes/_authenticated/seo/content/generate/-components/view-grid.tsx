/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal } from "../../../../../../components/ui/modal";
import { Button } from "../../../../../../components/ui/button";
import { Skeleton } from "../../../../../../components/ui/skeleton";
import { formatDate } from "../../schedule/-components/schedule-contents-table";
import { ContentAsset } from "../-types";
import { createElement, useEffect, useState } from "react";
import {
  Eye,
  Trash,
  ImageOff,
  ChevronLeft,
  ChevronRight,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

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
  type: string;
  status: string;
  title: string;
  language: string;
  structureKey: string;
  createdAt: string;
  content: {
    sections?: Array<{
      id: string;
      type: string;
      level?: number;
      content?: string | string[];
    }>;
    description?: string;
    difficulty?: string;
    portions?: { content: string };
    time?: { content: string };
    ingredients?: Array<any>;
    preparation?: { steps: Array<any> };
    nutritionalInformation?: any;
  };
  category: string;
  updatedAt: string;
  authorId: string;
  assets?: ContentAsset[];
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
        className="px-2 py-1.5 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full transition-all border-none"
        onClick={() => setOpen(true)}
        icon={
          <Eye size={14} className="text-purple-500 dark:text-purple-300" />
        }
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
          <div className="prose max-w-none">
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
                        alt={section.content || `Imagen para ${section.id}`}
                        className="w-full h-auto max-h-96 object-contain rounded-lg shadow-sm mx-auto"
                      />
                      {section.type === "image_placeholder" &&
                        section.content && (
                          <p className="text-sm text-gray-500 mt-1">
                            {section.content}
                          </p>
                        )}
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

function Loader() {
  return (
    <div className="h-autos w-full overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-700">
      <div className="flex flex-col gap-2 h-full w-full bg-white dark:bg-gray-800">
        <div className="w-full h-40 bg-gray-100 dark:bg-gray-700 flex items-center justify-center" />
        <div className="w-full h-32 flex flex-col justify-between p-4">
          <Skeleton h="1.5rem" />
          <div className="flex items-center justify-between w-full">
            <Skeleton h="1rem" w="100px" />
            <div className="flex items-center justify-end transition-all gap-1">
              <Skeleton h="1rem" w="20px" />
              <Skeleton h="1rem" w="20px" />
              <Skeleton h="1rem" w="20px" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContentCard({ ...content }: Content) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoadingImages, setIsLoadingImages] = useState(false);
  const [allImages, setAllImages] = useState<ContentAsset[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const previewImageUrl = getCardPreviewImage(content.assets);

  useEffect(() => {
    if (isHovered && !imagesLoaded && content.assets) {
      setIsLoadingImages(true);

      const loadImages = async () => {
        const images =
          content.assets?.filter((asset) => asset.type === "image") || [];
        await new Promise((resolve) => setTimeout(resolve, 800));

        setAllImages(images);
        setIsLoadingImages(false);
        setImagesLoaded(true);
      };

      loadImages();
    }
  }, [isHovered, content.assets, imagesLoaded]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCurrentImageIndex(0);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === allImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? allImages.length - 1 : prev - 1
    );
  };

  return (
    <div
      className="h-auto w-full overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700"
      style={
        {
          "--loading-animation": "loading 1.5s infinite",
        } as React.CSSProperties
      }
    >
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .loading-bar::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          animation: var(--loading-animation);
        }
      `}</style>

      <div className="flex flex-col gap-2 h-full w-full bg-white dark:bg-gray-800">
        {previewImageUrl ||
        (isHovered && imagesLoaded && allImages.length > 0) ? (
          <div
            className="relative w-full h-40 overflow-hidden group cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="relative w-full h-full">
              {!isHovered ? (
                <img
                  src={previewImageUrl}
                  alt={content.title || "Content preview"}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              ) : (
                <div className="relative w-full h-full">
                  <div
                    className="flex w-full h-full transition-transform duration-500 ease-in-out"
                    style={{
                      transform: `translateX(-${currentImageIndex * 100}%)`,
                    }}
                  >
                    {imagesLoaded &&
                      allImages.map((image, index) => (
                        <div
                          key={image.id}
                          className="w-full h-full flex-shrink-0"
                        >
                          <img
                            src={image.url}
                            alt={image.alt || `Content image ${index + 1}`}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {isHovered && isLoadingImages && (
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 z-10">
                <div className="h-1 bg-gray-600 relative overflow-hidden">
                  <div className="absolute inset-0 bg-blue-500 loading-bar"></div>
                </div>
              </div>
            )}

            {isHovered && imagesLoaded && allImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-700 dark:bg-gray-800 bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-1 transition-all opacity-0 group-hover:opacity-100 z-10 cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-700 dark:bg-gray-800 bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-1 transition-all opacity-0 group-hover:opacity-100 z-10 cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>

                <div className="absolute top-3 right-3 bg-gray-700 dark:bg-gray-800 text-white dark:text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all z-10">
                  {currentImageIndex + 1} / {allImages.length}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="w-full h-40 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
            <ImageOff size={24} className="text-gray-500 dark:text-gray-400" />
          </div>
        )}

        <div className="w-full h-32 flex flex-col justify-between p-4">
          <div className="flex flex-col w-full gap-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-100 line-clamp-2">
              {content.title}
            </p>
          </div>
          <div className="flex items-center justify-between w-full">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatDate(content.createdAt)}
            </span>
            <div className="flex items-center justify-end transition-all gap-1">
              <ViewContent content={content} />
              <Button
                className="py-1.5 px-2 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full transition-all border-none"
                icon={
                  <Trash
                    size={14}
                    className="text-gray-500 dark:text-gray-400 group-hover:text-red-400"
                  />
                }
              />
              <Button
                className="py-1.5 px-2 bg-white hover:bg-gray-50 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full transition-all border-none"
                icon={
                  <ChartNoAxesColumnIncreasing
                    size={14}
                    className="text-gray-500 dark:text-gray-400 group-hover:text-blue-400"
                  />
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContentGrid({
  contents,
  isLoading,
}: {
  contents: Content[];
  isLoading: boolean;
}) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {isLoading
        ? Array.from({ length: 4 }).map((_, index) => <Loader key={index} />)
        : contents?.map((content) => {
            return <ContentCard {...content} key={content.id} />;
          })}
    </div>
  );
}
