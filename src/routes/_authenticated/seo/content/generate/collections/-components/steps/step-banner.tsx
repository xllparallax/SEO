import { Button } from "../../../../../../../../components/ui/button";
import { useTranslation } from "react-i18next";
import { useState, useRef } from "react";
import { useGenerationStep } from "../../-hooks/use-generation-step";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../../../../../../components/ui/alerts";
import { DEFAULT_BANNER_DATA } from "../../-context/steps-contants";
import { Trash2, Import, Upload, Monitor, Smartphone } from "lucide-react";

const IMAGE_CONFIG = {
  maxSize: 5 * 1024 * 1024,
  allowedTypes: ["image/jpeg", "image/jpg", "image/png", "image/webp"],
  allowedExtensions: [".jpg", ".jpeg", ".png", ".webp"],
};

export function BannerStep() {
  const { t } = useTranslation();
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  const [uploadingDesktop, setUploadingDesktop] = useState(false);
  const [uploadingMobile, setUploadingMobile] = useState(false);
  const [dragOverDesktop, setDragOverDesktop] = useState(false);
  const [dragOverMobile, setDragOverMobile] = useState(false);

  const desktopFileInputRef = useRef<HTMLInputElement>(null);
  const mobileFileInputRef = useRef<HTMLInputElement>(null);

  const { formData, updateFormData } = useGenerationStep(
    "banner",
    DEFAULT_BANNER_DATA
  );

  const validateFile = (file: File): { isValid: boolean; error?: string } => {
    if (!IMAGE_CONFIG.allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: `Formato no permitido. Solo se aceptan: ${IMAGE_CONFIG.allowedExtensions.join(", ")}`,
      };
    }

    if (file.size > IMAGE_CONFIG.maxSize) {
      const maxSizeMB = IMAGE_CONFIG.maxSize / (1024 * 1024);
      return {
        isValid: false,
        error: `El archivo es demasiado grande. Tamaño máximo: ${maxSizeMB}MB`,
      };
    }

    return { isValid: true };
  };

  const simulateImageUpload = async (file: File): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const tempUrl = URL.createObjectURL(file);
        resolve(tempUrl);
      }, 1500);
    });
  };

  const handleImageUpload = async (file: File, type: "desktop" | "mobile") => {
    const validation = validateFile(file);
    if (!validation.isValid) {
      AlertNotification({
        message: validation.error || "Archivo no válido",
      });
      return;
    }

    try {
      if (type === "desktop") {
        setUploadingDesktop(true);
      } else {
        setUploadingMobile(true);
      }

      const imageUrl = await simulateImageUpload(file);
      updateFormData({ [type]: imageUrl });

      SuccessNotification({
        message: `Imagen ${type === "desktop" ? "de escritorio" : "móvil"} subida correctamente`,
      });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      AlertNotification({
        message: "Error al subir la imagen. Inténtalo de nuevo.",
      });
    } finally {
      if (type === "desktop") {
        setUploadingDesktop(false);
      } else {
        setUploadingMobile(false);
      }
    }
  };

  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: "desktop" | "mobile"
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      handleImageUpload(file, type);
    }
    event.target.value = "";
  };

  const handleDragOver = (e: React.DragEvent, type: "desktop" | "mobile") => {
    e.preventDefault();
    e.stopPropagation();

    if (type === "desktop") {
      setDragOverDesktop(true);
    } else {
      setDragOverMobile(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent, type: "desktop" | "mobile") => {
    e.preventDefault();
    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;

    if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) {
      if (type === "desktop") {
        setDragOverDesktop(false);
      } else {
        setDragOverMobile(false);
      }
    }
  };

  const handleDrop = async (e: React.DragEvent, type: "desktop" | "mobile") => {
    e.preventDefault();
    e.stopPropagation();

    if (type === "desktop") {
      setDragOverDesktop(false);
    } else {
      setDragOverMobile(false);
    }

    const files = Array.from(e.dataTransfer.files);
    if (files.length === 0) return;

    const file = files[0];
    await handleImageUpload(file, type);
  };

  const removeImage = (type: "desktop" | "mobile") => {
    if (formData[type].startsWith("blob:")) {
      URL.revokeObjectURL(formData[type]);
    }
    updateFormData({ [type]: "" });
    SuccessNotification({
      message: `Imagen ${type === "desktop" ? "de escritorio" : "móvil"} eliminada correctamente`,
    });
  };

  const triggerFileInput = (type: "desktop" | "mobile") => {
    if (type === "desktop") {
      desktopFileInputRef.current?.click();
    } else {
      mobileFileInputRef.current?.click();
    }
  };

  const currentImage = formData[view];
  const isUploading = view === "desktop" ? uploadingDesktop : uploadingMobile;
  const isDragOver = view === "desktop" ? dragOverDesktop : dragOverMobile;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-2xl font-bold dark:text-white mb-2">
          {t("seo:generate.collections.steps.banners.title")}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t("seo:generate.collections.steps.banners.description")}
        </p>
      </div>
      <div className="w-full flex items-center justify-start gap-3">
        <Button
          variant="outline"
          icon={<Monitor size={16} />}
          onClick={() => setView("desktop")}
          className={`text-xs border-none ${
            view === "desktop"
              ? "bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-black dark:text-white"
              : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-400"
          }`}
        >
          {t("common:buttons.desktop")}
          {formData.desktop && (
            <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
          )}
        </Button>
        <Button
          variant="outline"
          icon={<Smartphone size={16} />}
          onClick={() => setView("mobile")}
          className={`text-xs border-none ${
            view === "mobile"
              ? "bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-black dark:text-white"
              : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-400"
          }`}
        >
          {t("common:buttons.mobile")}
          {formData.mobile && (
            <span className="ml-2 w-2 h-2 bg-green-500 rounded-full"></span>
          )}
        </Button>
      </div>

      <div className="relative w-full flex items-center justify-center h-90 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        {currentImage ? (
          <div className="relative w-full h-full group">
            <img
              src={currentImage}
              alt={`Banner ${view}`}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-4">
              <Button
                onClick={() => triggerFileInput(view)}
                icon={<Upload size={14} />}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-2.5 py-2"
                disabled={isUploading}
              />
              <Button
                onClick={() => removeImage(view)}
                icon={<Trash2 size={14} />}
                disabled={isUploading}
                className="bg-red-600 hover:bg-red-700 text-white rounded-full p-2.5"
              />
            </div>
          </div>
        ) : (
          <div
            onClick={isUploading ? undefined : () => triggerFileInput(view)}
            onDragOver={(e) => handleDragOver(e, view)}
            onDragLeave={(e) => handleDragLeave(e, view)}
            onDrop={(e) => handleDrop(e, view)}
            className={`w-full h-full border-2 border-dashed rounded-lg flex flex-col items-center justify-center gap-4 transition-all duration-200 ${
              isUploading
                ? "cursor-not-allowed bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                : isDragOver
                  ? "cursor-pointer bg-blue-50 dark:bg-blue-900/20 border-blue-400 dark:border-blue-500"
                  : "cursor-pointer bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600 hover:border-gray-400 dark:hover:border-gray-400"
            }`}
          >
            {isUploading ? (
              <div className="flex flex-col items-center gap-2">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Subiendo imagen...
                </span>
              </div>
            ) : (
              <>
                <Import
                  size={48}
                  className={`${
                    isDragOver
                      ? "text-blue-500 dark:text-blue-400"
                      : "text-gray-400 dark:text-gray-500"
                  } transition-colors duration-200 pointer-events-none`}
                />
                <div className="flex flex-col items-center justify-center gap-2 text-center pointer-events-none">
                  <p
                    className={`text-sm font-medium ${
                      isDragOver
                        ? "text-blue-700 dark:text-blue-300"
                        : "text-gray-600 dark:text-gray-300"
                    }`}
                  >
                    {isDragOver
                      ? t("common:messages.dropImage")
                      : t("common:messages.uploadImage")}
                  </p>
                  <span className="text-xs text-gray-400 dark:text-gray-400">
                    {t("common:messages.uploadImageDescription")}
                  </span>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <input
        type="file"
        ref={desktopFileInputRef}
        onChange={(e) => handleFileSelect(e, "desktop")}
        accept={IMAGE_CONFIG.allowedTypes.join(",")}
        className="hidden"
      />
      <input
        type="file"
        ref={mobileFileInputRef}
        onChange={(e) => handleFileSelect(e, "mobile")}
        accept={IMAGE_CONFIG.allowedTypes.join(",")}
        className="hidden"
      />
    </div>
  );
}
