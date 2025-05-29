// generate/-components/assets-manager.tsx
import React, { useState, useEffect } from "react";
import { Loader2, Image, Upload, X, AlertCircle } from "lucide-react";
import { uploadAsset } from "../-api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertNotification } from "../../../../../../components/ui/alerts";

export type AssetRequirement = {
  sectionId: string;
  type: "image" | "video" | "pdf";
  count: number;
  required?: boolean;
};

export type ContentAsset = {
  id?: string;
  contentId: string;
  sectionId: string;
  type: "image" | "video" | "pdf";
  url: string;
  alt: string;
  position?: number;
};

interface AssetManagerProps {
  siteId: string;
  contentId?: string;
  contentType: string;
  contentStructureSections: string[];
  currentAssets: ContentAsset[] | undefined;
  onAssetUploaded: (asset: ContentAsset) => void;
  onAssetDeleted: (assetId: string) => void;
}

export const AssetManager: React.FC<AssetManagerProps> = ({
  siteId,
  contentId,
  contentType,
  contentStructureSections,
  currentAssets,
  onAssetUploaded,
  onAssetDeleted,
}) => {
  const HARDCODED_REQUIREMENTS: AssetRequirement[] = [
    {
      sectionId: "banner",
      type: "image",
      count: 1,
      required: true,
    },
    {
      sectionId: "introduction_paragraph",
      type: "image",
      count: 1,
      required: true,
    },
    { sectionId: "main_text_block_1", type: "image", count: 1, required: true },
    {
      sectionId: "key_takeaways",
      type: "image",
      count: 1,
      required: true,
    },
  ];

  const queryClient = useQueryClient();

  const [assetRequirements, setAssetRequirements] = useState<
    AssetRequirement[]
  >([]);
  const [pendingUploads, setPendingUploads] = useState<
    Record<
      string,
      {
        progress: number;
        file: File;
        previewUrl?: string;
        isUploading: boolean;
        finalUrl?: string;
      }
    > // Agregamos finalUrl
  >({});
  const [isLoadingRequirements, setIsLoadingRequirements] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [altTexts, setAltTexts] = useState<Record<string, string>>({});

  useEffect(() => {
    setIsLoadingRequirements(true);
    setError(null);
    try {
      const filteredRequirements = HARDCODED_REQUIREMENTS.filter(
        (req) =>
          contentStructureSections.includes(req.sectionId) ||
          req.sectionId === "banner"
      );

      setAssetRequirements(filteredRequirements);
    } catch (err) {
      setError("Failed to set hardcoded asset requirements.");
    } finally {
      setIsLoadingRequirements(false);
    }
  }, [siteId, contentType, contentStructureSections]);

  useEffect(() => {
    const initialAltTexts: Record<string, string> = {};
    (currentAssets || []).forEach((asset) => {
      if (asset.id) {
        initialAltTexts[asset.id] = asset.alt || "";
      }
    });
    setAltTexts(initialAltTexts);
  }, [currentAssets]);

  const uploadAssetMutation = useMutation({
    mutationFn: async (data: { formData: FormData; uploadId: string }) => {
      setPendingUploads((prev) => ({
        ...prev,
        [data.uploadId]: { ...prev[data.uploadId], isUploading: true },
      }));

      let progress = 0;
      const interval = setInterval(() => {
        progress = Math.min(progress + 10, 90);
        setPendingUploads((prev) => ({
          ...prev,
          [data.uploadId]: { ...prev[data.uploadId], progress: progress },
        }));
      }, 200);

      try {
        const response = await uploadAsset(data.formData);
        clearInterval(interval);
        setPendingUploads((prev) => ({
          ...prev,
          [data.uploadId]: {
            ...prev[data.uploadId],
            progress: 100,
            isUploading: false,
            finalUrl: response.url,
          }, // Guardamos la URL final
        }));
        AlertNotification({
          message: "Imagen subida con éxito.",
        });
        return response;
      } catch (err: any) {
        clearInterval(interval);
        setPendingUploads((prev) => {
          const { [data.uploadId]: _, ...rest } = prev;
          return rest;
        });
        AlertNotification({
          message: "Error al subir la imagen. Por favor, intenta de nuevo.",
        });
        throw err;
      }
    },
    onSuccess: (uploadedAsset) => {
      onAssetUploaded({
        url: uploadedAsset.url,
        sectionId: uploadedAsset.sectionId,
        type: uploadedAsset.type,
        alt: uploadedAsset.alt || "",
        id: uploadedAsset.id,
        contentId: String(uploadedAsset.contentId),
        position: uploadedAsset.position,
      });

      if (uploadedAsset.id) {
        setAltTexts((prev) => ({
          ...prev,
          //@ts-ignore
          [uploadedAsset.id]: uploadedAsset.alt || "",
        }));
      }

      queryClient.invalidateQueries({ queryKey: ["contentAssets", contentId] });
    },
    onError: (err) => {
      setError(err.message || "Failed to upload asset. Please try again.");
    },
  });

  const handleFileSelected = async (
    event: React.ChangeEvent<HTMLInputElement>,
    sectionId: string,
    assetType: "image" | "video" | "pdf"
  ) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const uploadId = `${sectionId}_${Date.now()}`;
    let previewUrl: string | undefined;

    if (file.type.startsWith("image/")) {
      previewUrl = URL.createObjectURL(file);
    }

    setPendingUploads((prev) => ({
      ...prev,
      [uploadId]: { progress: 0, file, previewUrl, isUploading: false },
    }));

    if (!contentId) {
      setError(
        "Content ID is required to upload assets. Please save content as a draft first."
      );
      setPendingUploads((prev) => {
        const { [uploadId]: _, ...rest } = prev;
        return rest;
      });
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("siteId", siteId);
    formData.append("contentId", contentId);
    formData.append("sectionId", sectionId);
    formData.append("type", assetType);
    formData.append("alt", altTexts[uploadId] || file.name.split(".")[0]);

    uploadAssetMutation.mutate({ formData, uploadId });

    if (event.target) {
      event.target.value = "";
    }
  };

  const handleAltTextChange = (assetId: string, altText: string) => {
    setAltTexts((prev) => ({
      ...prev,
      [assetId]: altText,
    }));

    const assetToUpdate = (currentAssets || []).find((a) => a.id === assetId);
    if (assetToUpdate) {
      onAssetUploaded({
        ...assetToUpdate,
        alt: altText,
      });
    }
  };

  const handleDeleteAsset = (assetId: string) => {
    if (
      assetId &&
      window.confirm("Are you sure you want to delete this asset?")
    ) {
      onAssetDeleted(assetId);
      queryClient.invalidateQueries({ queryKey: ["contentAssets", contentId] });
    }
  };

  const getSectionAssets = (sectionId: string) => {
    return (currentAssets || []).filter(
      (asset) => asset.sectionId === sectionId
    );
  };

  const getAssetUploadStatus = (
    sectionId: string,
    requirement: AssetRequirement
  ) => {
    const sectionAssets = getSectionAssets(sectionId);
    const uploadedCount = sectionAssets.length;
    const requiredCount = requirement.count;

    if (uploadedCount >= requiredCount) {
      return "complete";
    } else if (uploadedCount > 0 && uploadedCount < requiredCount) {
      return "partial";
    } else if (requirement.required) {
      return "required_missing";
    } else {
      return "optional_missing";
    }
  };

  const isUploadDisabled = (
    sectionId: string,
    requirement: AssetRequirement
  ) => {
    const sectionAssets = getSectionAssets(sectionId);
    return sectionAssets.length >= requirement.count;
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "complete":
        return { text: "Complete", color: "text-green-600 bg-green-50" };
      case "partial":
        return { text: "Partial", color: "text-amber-600 bg-amber-50" };
      case "required_missing":
        return { text: "Required", color: "text-red-600 bg-red-50" };
      case "optional_missing":
        return { text: "Optional", color: "text-blue-600 bg-blue-50" };
      default:
        return { text: "", color: "" };
    }
  };

  console.log({ pendingUploads });

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-4xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Manage Assets
      </h2>

      {!contentId && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-md flex items-start">
          <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 mr-2 flex-shrink-0" />
          <p className="text-sm text-amber-700">
            Save your content as a draft first to enable asset uploads.
          </p>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md flex items-start">
          <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {isLoadingRequirements ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
          <p className="ml-2 text-gray-600">Loading asset requirements...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {assetRequirements.length === 0 ? (
            <p className="text-gray-600 text-center py-8">
              No specific asset requirements found for this content
              type/structure. You can still upload general assets if needed.
            </p>
          ) : (
            assetRequirements.map((requirement) => {
              const status = getAssetUploadStatus(
                requirement.sectionId,
                requirement
              );
              const statusLabel = getStatusLabel(status);
              const sectionAssets = getSectionAssets(requirement.sectionId);

              return (
                <div
                  key={requirement.sectionId}
                  className="border border-gray-200 rounded-lg p-5"
                >
                  <div className="flex flex-wrap justify-between items-center mb-4">
                    <div>
                      <h3 className="text-lg font-medium text-gray-800">
                        {requirement.sectionId
                          .replace(/_/g, " ")
                          .replace(/\b\w/g, (l) => l.toUpperCase())}{" "}
                        Assets
                      </h3>
                      <p className="text-sm text-gray-600">
                        Requires {requirement.count} {requirement.type}(s)
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full ${statusLabel.color}`}
                    >
                      {statusLabel.text}
                    </span>
                  </div>

                  {sectionAssets.length > 0 && (
                    <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {sectionAssets.map((asset) => (
                        <div
                          key={asset.id}
                          className="border border-gray-200 rounded-lg p-3 bg-gray-50"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="text-sm font-medium text-gray-700">
                              {asset.type === "image"
                                ? "Image"
                                : asset.type === "video"
                                ? "Video"
                                : "File"}{" "}
                              {asset.position ? `(#${asset.position})` : ""}
                            </h4>
                            <button
                              type="button"
                              onClick={() => handleDeleteAsset(asset.id || "")}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>

                          {asset.type === "image" && (
                            <div className="h-32 bg-gray-100 rounded-md flex items-center justify-center mb-3 overflow-hidden">
                              {asset.url ? (
                                <img
                                  src={asset.url}
                                  alt={asset.alt || "Content image"}
                                  className="h-full w-full object-cover rounded-md"
                                />
                              ) : (
                                <Image className="h-8 w-8 text-gray-400" />
                              )}
                            </div>
                          )}

                          {asset.type === "video" && (
                            <div className="h-32 bg-gray-100 rounded-md flex items-center justify-center mb-3">
                              {asset.url ? (
                                <video
                                  controls
                                  className="h-full w-full object-cover rounded-md"
                                >
                                  <source src={asset.url} type="video/mp4" />
                                  Your browser does not support the video tag.
                                </video>
                              ) : (
                                <span className="text-gray-500 text-xs">
                                  Video preview
                                </span>
                              )}
                            </div>
                          )}

                          <div>
                            <label
                              htmlFor={`alt-${asset.id}`}
                              className="block text-xs font-medium text-gray-700 mb-1"
                            >
                              Alt Text (for SEO)
                            </label>
                            <input
                              type="text"
                              id={`alt-${asset.id}`}
                              value={altTexts[asset.id || ""] || ""}
                              onChange={(e) =>
                                handleAltTextChange(
                                  asset.id || "",
                                  e.target.value
                                )
                              }
                              className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Describe this image"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {!isUploadDisabled(requirement.sectionId, requirement) &&
                    contentId && (
                      <div className="border border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
                        <div className="flex flex-col items-center justify-center">
                          {/* Muestra la URL final si está disponible, de lo contrario la vista previa temporal */}
                          {pendingUploads[
                            `${requirement.sectionId}_${
                              (
                                Object.keys(pendingUploads).find((key) =>
                                  key.startsWith(requirement.sectionId)
                                ) || ""
                              ).split("_")[1]
                            }`
                          ]?.finalUrl && requirement.type === "image" ? (
                            <img
                              src={
                                pendingUploads[
                                  `${requirement.sectionId}_${
                                    (
                                      Object.keys(pendingUploads).find((key) =>
                                        key.startsWith(requirement.sectionId)
                                      ) || ""
                                    ).split("_")[1]
                                  }`
                                ].finalUrl
                              }
                              alt="Uploaded"
                              className="h-20 w-20 object-cover rounded-md mb-2"
                            />
                          ) : pendingUploads[
                              `${requirement.sectionId}_${
                                (
                                  Object.keys(pendingUploads).find((key) =>
                                    key.startsWith(requirement.sectionId)
                                  ) || ""
                                ).split("_")[1]
                              }`
                            ]?.previewUrl && requirement.type === "image" ? (
                            <img
                              src={
                                pendingUploads[
                                  `${requirement.sectionId}_${
                                    (
                                      Object.keys(pendingUploads).find((key) =>
                                        key.startsWith(requirement.sectionId)
                                      ) || ""
                                    ).split("_")[1]
                                  }`
                                ].previewUrl
                              }
                              alt="Preview"
                              className="h-20 w-20 object-cover rounded-md mb-2"
                            />
                          ) : (
                            <Upload className="h-8 w-8 text-gray-400 mb-2" />
                          )}

                          <p className="text-sm text-gray-600 mb-3">
                            Upload a {requirement.type} for this section
                          </p>
                          <label
                            htmlFor={`file-${requirement.sectionId}-${requirement.type}`}
                            className="cursor-pointer"
                          >
                            <span className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                              Select File
                            </span>
                            <input
                              type="file"
                              id={`file-${requirement.sectionId}-${requirement.type}`}
                              accept={
                                requirement.type === "image"
                                  ? "image/*"
                                  : requirement.type === "video"
                                  ? "video/*"
                                  : "*/*"
                              }
                              onChange={(e) =>
                                handleFileSelected(
                                  e,
                                  requirement.sectionId,
                                  requirement.type
                                )
                              }
                              className="hidden"
                              disabled={!contentId}
                            />
                          </label>
                        </div>
                      </div>
                    )}

                  {Object.entries(pendingUploads)
                    .filter(([key]) => key.startsWith(requirement.sectionId))
                    .map(
                      ([
                        uploadId,
                        { progress, file, previewUrl, isUploading, finalUrl },
                      ]) => (
                        <div
                          key={uploadId}
                          className="mt-3 p-3 border border-gray-200 rounded-md bg-gray-50"
                        >
                          <div className="flex items-center justify-between mb-2">
                            {finalUrl && requirement.type === "image" ? ( // Muestra la imagen final si ya se cargó
                              <img
                                src={finalUrl}
                                alt="Uploaded"
                                className="h-8 w-8 object-cover rounded-md mr-2"
                              />
                            ) : previewUrl && requirement.type === "image" ? ( // Muestra la vista previa si aún está cargando
                              <img
                                src={previewUrl}
                                alt="Preview"
                                className="h-8 w-8 object-cover rounded-md mr-2"
                              />
                            ) : null}
                            <p className="text-sm text-gray-600 flex-1">
                              {file.name}
                            </p>
                            <span className="text-xs text-gray-500">
                              {isUploading ? `${progress}%` : "Cargado"}
                            </span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )
                    )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
