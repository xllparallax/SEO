import { useState, useRef } from "react";
// import { useTranslation } from "react-i18next";
import { Upload, Trash2, Import } from "lucide-react";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../../../../components/ui/alerts";
import { Button } from "../../../../../../components/ui/button";

const FILE_CONFIG = {
  maxSize: 10 * 1024 * 1024,
};

export function UploadFiles() {
  //   const { t } = useTranslation();

  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): { isValid: boolean; error?: string } => {
    if (file.size > FILE_CONFIG.maxSize) {
      const maxSizeMB = FILE_CONFIG.maxSize / (1024 * 1024);
      return {
        isValid: false,
        error: `El archivo es demasiado grande. Tamaño máximo: ${maxSizeMB}MB.`,
      };
    }
    return { isValid: true };
  };

  const simulateUpload = async (file: File): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(URL.createObjectURL(file));
      }, 1500);
    });
  };

  const handleUpload = async (file: File) => {
    const validation = validateFile(file);
    if (!validation.isValid) {
      AlertNotification({ message: validation.error || "Archivo no válido" });
      return;
    }

    try {
      setIsUploading(true);
      const url = await simulateUpload(file);
      setFileUrl(url);
      setFileName(file.name);

      SuccessNotification({ message: "Archivo subido correctamente" });
    } catch {
      AlertNotification({
        message: "Error al subir el archivo. Inténtalo de nuevo.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length === 0) return;
    await handleUpload(files[0]);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await handleUpload(file);
    e.target.value = "";
  };

  const triggerInput = () => fileInputRef.current?.click();

  const removeFile = () => {
    if (fileUrl?.startsWith("blob:")) URL.revokeObjectURL(fileUrl);
    setFileUrl(null);
    setFileName("");
    SuccessNotification({ message: "Archivo eliminado correctamente" });
  };

  const isImage =
    fileUrl?.startsWith("blob:") && /\.(jpg|jpeg|png|webp)$/i.test(fileName);

  return (
    <div className="w-full flex flex-col mt-5">
      <div className="relative w-full h-96 p-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
        {fileUrl ? (
          <div className="relative w-full h-full group">
            {isImage ? (
              <img
                src={fileUrl}
                alt={fileName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm text-gray-600 dark:text-gray-300">
                {fileName}
              </div>
            )}

            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-4">
              <Button
                onClick={triggerInput}
                icon={<Upload size={14} />}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-2.5 py-2"
                disabled={isUploading}
              />
              <Button
                onClick={removeFile}
                icon={<Trash2 size={14} />}
                disabled={isUploading}
                className="bg-red-600 hover:bg-red-700 text-white rounded-full p-2.5"
              />
            </div>
          </div>
        ) : (
          <div
            onClick={isUploading ? undefined : triggerInput}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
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
                  Subiendo archivo...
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
                <div className="text-center pointer-events-none">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {isDragOver
                      ? "Suelta el archivo aquí"
                      : "Haz clic o arrastra un archivo para subirlo"}
                  </p>
                  <span className="text-xs text-gray-400 dark:text-gray-400">
                    Tamaño máximo: 10MB. Se permiten todos los formatos.
                  </span>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
