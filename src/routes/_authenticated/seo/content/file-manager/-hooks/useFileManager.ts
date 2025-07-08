import { ChangeEvent, useCallback, useState } from "react";
import { IFileStates } from "../-interfaces/fileManager.interface";
import { enqueueSnackbar } from "notistack";

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
  "image/bmp",
  "image/tiff",
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "video/x-msvideo",
  "video/x-matroska",
  "video/3gpp",
  "video/ogg",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
const MAX_TOTAL_SIZE = 50 * 1024 * 1024; // 50MB in bytes

const useFileManager = () => {
  const [states, setStates] = useState<IFileStates>({
    files: [],
  });

  const handleChangeFile = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const { files } = target;
    if (!files || files.length === 0) return;
    handleDropChange(files);
  };

  const validateFile = (file: File, currentTotalSize: number) => {
    // Check file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      enqueueSnackbar(
        `El archivo ${file.name} no es un archivo de imagen o video válido`,
        {
          variant: "error",
        }
      );
      return false;
    }

    // Check individual file size
    if (file.size > MAX_FILE_SIZE) {
      enqueueSnackbar(
        `El archivo ${file.name} excede el tamaño máximo de 5MB`,
        {
          variant: "error",
        }
      );
      return false;
    }

    // Check if adding this file would exceed total size limit
    if (currentTotalSize + file.size > MAX_TOTAL_SIZE) {
      enqueueSnackbar(
        `Agregar ${file.name} excedería el límite total de 50MB`,
        { variant: "error" }
      );
      return false;
    }

    return true;
  };

  const handleDropChange = useCallback(
    (files: FileList) => {
      // Filter out any files that aren't in the allowed types list first
      const allowedFiles = Array.from(files).filter((file) =>
        ALLOWED_TYPES.includes(file.type)
      );

      if (allowedFiles.length !== files.length) {
        enqueueSnackbar(
          "Se han eliminado archivos que no son imágenes o videos válidos",
          { variant: "warning" }
        );
      }

      const currentTotalSize = states.files.reduce(
        (acc, file) => acc + file.size,
        0
      );

      const validFiles = allowedFiles.filter((file) =>
        validateFile(file, currentTotalSize)
      );

      if (validFiles.length > 0) {
        setStates((prev) => ({
          ...prev,
          files: [...prev.files, ...validFiles],
        }));
      }
    },
    [states.files]
  );

  const handleDeleteFile = useCallback((index: number) => {
    setStates((prev) => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }));
  }, []);

  const handleClearFiles = useCallback(() => {
    setStates((prev) => ({
      ...prev,
      files: [],
    }));
  }, []);

  return {
    handleDropChange,
    handleChangeFile,
    handleDeleteFile,
    handleClearFiles,
    ...states,
  };
};

export default useFileManager;
