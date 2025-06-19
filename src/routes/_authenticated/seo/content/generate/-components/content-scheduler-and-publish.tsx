// generate/-components/content-scheduler-and-publisher.tsx
import React, { useState } from "react";
import { Calendar, RefreshCw, AlertCircle, Loader2 } from "lucide-react";
import { publishContent } from "../-api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ContentAsset } from "../-types";
import { AlertNotification } from "../../../../../../components/ui/alerts"; // Asegúrate de que esta ruta sea correcta
import { LOCAL_STORAGE_KEY } from "./content-generator";

interface ContentSchedulerAndPublisherProps {
  contentId: string;
  siteId: string;
  initialTitle: string;
  initialContentText: string;
  finalContentDraft: {
    title: string;
    content: {
      sections: Array<{
        id: string;
        type: string;
        level?: number;
        content?: string | string[];
      }>;
    };
    metaDescription?: string;
  };
  finalUploadedAssets: ContentAsset[] | undefined;
  onContentFinalized: (
    status: "published" | "scheduled",
    scheduleDetails?: {
      datetime: string;
      isRecurring: boolean;
      cronExpression?: string;
    }
  ) => void;
}

export const ContentSchedulerAndPublisher: React.FC<
  ContentSchedulerAndPublisherProps
> = ({
  contentId,
  initialTitle,
  finalContentDraft,
  finalUploadedAssets,
  onContentFinalized,
}) => {
  const queryClient = useQueryClient();

  const [publishOption, setPublishOption] = useState<"now" | "schedule">("now");
  const [scheduledDateTime, setScheduledDateTime] = useState<string>("");
  const [isRecurring, setIsRecurring] = useState(false);
  const [cronExpression, setCronExpression] = useState("");
  const [metaTitle, setMetaTitle] = useState(
    finalContentDraft.title || initialTitle
  );

  const [urlSlug, setUrlSlug] = useState(
    finalContentDraft.title
      ? finalContentDraft.title
          .toLowerCase()
          .replace(/[^\w\s-]/gi, "")
          .replace(/\s+/g, "-")
      : ""
  );
  const [error, setError] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  console.log({ finalUploadedAssets });

  const publishMutation = useMutation({
    mutationFn: (data: { contentId: string; payload: any }) =>
      publishContent(data.contentId, data.payload),
    onSuccess: (data) => {
      AlertNotification({
        message: `Contenido ${data.status} con éxito.`,
      });
      onContentFinalized(
        data.status as "published" | "scheduled",
        publishOption === "schedule"
          ? {
              datetime: scheduledDateTime,
              isRecurring,
              cronExpression: isRecurring ? cronExpression : undefined,
            }
          : undefined
      );
      queryClient.invalidateQueries({ queryKey: ["contents"] });
      queryClient.invalidateQueries({ queryKey: ["contentDraft", contentId] });
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    },
    onError: (err: any) => {
      AlertNotification({
        message: `Fallo al publicar contenido: ${
          err.message || "Error desconocido"
        }`,
      });
      setError(
        err.message ||
          "Fallo al publicar contenido. Por favor, intenta de nuevo."
      );
    },
  });

  // const getAvailableCategories = () => {
  //   return [
  //     "Technology",
  //     "Marketing",
  //     "Business",
  //     "Design",
  //     "Development",
  //     "Sales",
  //     "Customer Support",
  //   ];
  // };

  const validateForm = () => {
    if (!metaTitle) {
      setError("El meta título es obligatorio.");
      return false;
    }

    // if (!metaDescription) {
    //   setError("La meta descripción es obligatoria.");
    //   return false;
    // }

    if (!urlSlug) {
      setError("El slug de la URL es obligatorio.");
      return false;
    }

    if (publishOption === "schedule" && !scheduledDateTime) {
      setError("La fecha y hora programada son obligatorias.");
      return false;
    }

    if (publishOption === "schedule" && isRecurring && !cronExpression) {
      setError(
        "La expresión cron es obligatoria para programaciones recurrentes."
      );
      return false;
    }

    setError(null);
    return true;
  };

  const handleConfirmPublish = () => {
    if (!validateForm()) return;
    setShowConfirmation(true);
  };

  const handlePublish = async () => {
    setShowConfirmation(false);
    setError(null);

    const payload = {
      status: publishOption === "now" ? "published" : "scheduled",
      metaTitle: metaTitle,
      // metaDescription: metaDescription,
      urlSlug: urlSlug,
      // category: category || undefined,
      content: finalContentDraft.content,
      title: finalContentDraft.title,
      scheduleDetails:
        publishOption === "schedule"
          ? {
              scheduledFor: scheduledDateTime,
              isRecurring: isRecurring,
              cronExpression: isRecurring ? cronExpression : undefined,
            }
          : undefined,
    };

    publishMutation.mutate({ contentId, payload });
  };

  const getMetaTitleCharacterCount = () => {
    const count = metaTitle.length;
    return {
      count,
      status: count < 30 ? "error" : count <= 60 ? "success" : "warning",
      message:
        count < 30
          ? "Demasiado corto"
          : count <= 60
          ? "Longitud ideal"
          : "Demasiado largo",
    };
  };

  // const getMetaDescriptionCharacterCount = () => {
  //   return {
  //     count,
  //     status: count < 120 ? "error" : count <= 160 ? "success" : "warning",
  //     message:
  //       count < 120
  //         ? "Demasiado corto"
  //         : count <= 160
  //         ? "Longitud ideal"
  //         : "Demasiado largo",
  //   };
  // };

  const metaTitleCount = getMetaTitleCharacterCount();
  // const metaDescriptionCount = getMetaDescriptionCharacterCount();

  const getImageUrlForSection = (sectionId: string): string | undefined => {
    const asset = finalUploadedAssets?.find(
      (a) => a.sectionId === sectionId && a.type === "image"
    );
    return asset?.url;
  };

  // const getSectionLabel = (sectionType: string, level?: number) => {
  //   switch (sectionType) {
  //     case "heading":
  //       if (level === 1) return "Título Principal (H1)";
  //       if (level === 2) return "Subtítulo (H2)";
  //       return `Encabezado (H${level})`;
  //     case "paragraph":
  //       return "Párrafo";
  //     case "list":
  //       return "Lista";
  //     case "image_placeholder":
  //       return "Espacio de Imagen";
  //     case "video_placeholder":
  //       return "Espacio de Video";
  //     case "cta":
  //       return "Llamada a la Acción (CTA)";
  //     default:
  //       return sectionType;
  //   }
  // };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-3xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Revisar & Publicar
      </h2>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md flex items-start">
          <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="space-y-8">
        {/* Vista Previa del Contenido Completo */}
        <div className="border border-gray-200 rounded-lg p-5">
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Vista Previa del Artículo
          </h3>
          <div className="prose max-w-none">
            <h1 className="text-3xl font-bold mb-4">
              {finalContentDraft.title}
            </h1>
            {finalContentDraft.content?.sections?.map((section: any) => (
              <div key={section.id} className="mb-4">
                {/* Renderizar según el tipo de sección */}
                {section.type === "h1" ||
                section.type === "h2" ||
                section.type === "h3" ||
                section.type === "heading" ? (
                  // Usar React.createElement para renderizar dinámicamente h1, h2, h3
                  React.createElement(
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
                      }`,
                    }, // Ajuste de tamaño y peso para h1, h2, h3
                    section.content
                  )
                ) : section.type === "paragraph" ? (
                  <p className="text-gray-700 leading-relaxed">
                    {section.content}
                  </p>
                ) : section.type === "list" &&
                  Array.isArray(section.content) ? (
                  <ul className="list-disc pl-5 space-y-1">
                    {section.content.map((item: string, idx: number) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : section.type === "image_placeholder" &&
                  getImageUrlForSection(section.id) ? (
                  <div className="my-4 text-center">
                    <img
                      src={getImageUrlForSection(section.id)}
                      alt={section.content || "Imagen del contenido"}
                      className="w-full h-auto max-h-96 object-contain rounded-lg shadow-sm mx-auto"
                    />
                    {section.content && (
                      <p className="text-sm text-gray-500 mt-1">
                        {section.content}
                      </p>
                    )}
                  </div>
                ) : section.type === "cta" ? (
                  <p className="p-4 bg-blue-50 text-blue-800 font-medium rounded-md text-center">
                    {section.content}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* SEO Metadata Section (este bloque no ha cambiado) */}
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Metadatos SEO
          </h3>

          <div className="space-y-4">
            {/* Meta Title */}
            <div>
              <label
                htmlFor="meta-title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Meta Título
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="meta-title"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                    metaTitleCount.status === "error"
                      ? "border-red-300"
                      : metaTitleCount.status === "warning"
                      ? "border-amber-300"
                      : "border-green-300"
                  }`}
                  placeholder="Introduce el meta título"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                  <span
                    className={`text-xs ${
                      metaTitleCount.status === "error"
                        ? "text-red-500"
                        : metaTitleCount.status === "warning"
                        ? "text-amber-500"
                        : "text-green-500"
                    }`}
                  >
                    {metaTitleCount.count}/60
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Longitud óptima: 50-60 caracteres. {metaTitleCount.message}
              </p>
            </div>

            {/* Meta Description */}
            {/* <div>
              <label
                htmlFor="meta-description"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Meta Descripción
              </label>
              <div className="relative">
                <textarea
                  id="meta-description"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  rows={3}
                  className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                    metaDescriptionCount.status === "error"
                      ? "border-red-300"
                      : metaDescriptionCount.status === "warning"
                      ? "border-amber-300"
                      : "border-green-300"
                  }`}
                  placeholder="Introduce la meta descripción"
                ></textarea>
                <div className="absolute right-3 bottom-3 flex items-center space-x-1">
                  <span
                    className={`text-xs ${
                      metaDescriptionCount.status === "error"
                        ? "text-red-500"
                        : metaDescriptionCount.status === "warning"
                        ? "text-amber-500"
                        : "text-green-500"
                    }`}
                  >
                    {metaDescriptionCount.count}/160
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Longitud óptima: 150-160 caracteres.{" "}
                {metaDescriptionCount.message}
              </p>
            </div> */}

            {/* URL Slug */}
            <div>
              <label
                htmlFor="url-slug"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                URL Slug
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-3 py-2 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                  abconcepts.design/
                </span>
                <input
                  type="text"
                  id="url-slug"
                  value={urlSlug}
                  onChange={(e) =>
                    setUrlSlug(
                      e.target.value.replace(/\s+/g, "-").toLowerCase()
                    )
                  }
                  className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md focus:ring-blue-500 focus:border-blue-500 border border-gray-300"
                  placeholder="introduce-url-slug"
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Estructura de la URL: abconcepts.design/{urlSlug}
              </p>
            </div>
          </div>
        </div>

        {/* Publishing Options (este bloque no ha cambiado) */}
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            Opciones de Publicación
          </h3>

          <div className="space-y-4">
            <div className="flex flex-col space-y-2">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  className="form-radio h-5 w-5 text-blue-600"
                  name="publish-option"
                  value="now"
                  checked={publishOption === "now"}
                  onChange={() => setPublishOption("now")}
                />
                <span className="ml-2 text-gray-700">
                  Publicar inmediatamente
                </span>
              </label>
            </div>

            {/* Scheduling Options */}
            {publishOption === "schedule" && (
              <div className="border border-gray-200 rounded-md p-4 space-y-4">
                <div>
                  <label
                    htmlFor="scheduled-date"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Fecha y Hora Programada
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="datetime-local"
                      id="scheduled-date"
                      value={scheduledDateTime}
                      onChange={(e) => setScheduledDateTime(e.target.value)}
                      className="w-full pl-10 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      min={new Date().toISOString().slice(0, 16)}
                    />
                  </div>
                </div>

                <div>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      className="form-checkbox h-5 w-5 text-blue-600"
                      checked={isRecurring}
                      onChange={(e) => setIsRecurring(e.target.checked)}
                    />
                    <span className="ml-2 text-gray-700">
                      Hacer esta una programación recurrente
                    </span>
                  </label>
                </div>

                {isRecurring && (
                  <div>
                    <label
                      htmlFor="cron-expression"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Expresión Cron
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <RefreshCw className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        id="cron-expression"
                        value={cronExpression}
                        onChange={(e) => setCronExpression(e.target.value)}
                        className="w-full pl-10 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        placeholder="0 9 * * 1"
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Usa sintaxis cron: min hora día mes día_semana (ej. "0 9 *
                      * 1" para cada lunes a las 9 AM)
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Publish Button */}
      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={handleConfirmPublish}
          disabled={publishMutation.isPending}
          className={`
            px-5 py-2 rounded-md font-medium
            ${
              publishMutation.isPending
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }
          `}
        >
          {publishMutation.isPending ? (
            <>
              <Loader2 className="inline-block h-4 w-4 mr-2 animate-spin" />
              Procesando...
            </>
          ) : publishOption === "now" ? (
            "Publicar Contenido"
          ) : (
            "Programar Contenido"
          )}
        </button>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Confirmar Publicación
            </h3>
            <p className="text-gray-600 mb-6">
              {publishOption === "now"
                ? "¿Estás seguro de que deseas publicar este contenido ahora? Será visible inmediatamente en tu sitio."
                : `¿Estás seguro de que deseas programar este contenido para el ${new Date(
                    scheduledDateTime
                  ).toLocaleString()}?`}
            </p>
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowConfirmation(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handlePublish}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {publishOption === "now"
                  ? "Sí, Publicar Ahora"
                  : "Sí, Programar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
