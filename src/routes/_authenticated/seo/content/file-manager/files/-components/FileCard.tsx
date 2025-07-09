import React from "react";
import { IFile } from "../-interfaces/fileManager.interface";
import {
  Calendar,
  Eye,
  HardDrive,
  ImageIcon,
  Trash2,
  Video,
} from "lucide-react";
import { Button } from "../../../../../../../components/ui/button";

interface Props {
  fileItem: IFile;
  handleSelectFile: (fileItem: IFile) => void;
}

const FileCard = React.memo<Props>(({ fileItem, handleSelectFile }) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
    );
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <article className="bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300 dark:bg-slate-800/50 dark:border-slate-700/50 dark:hover:bg-slate-800/70 dark:hover:border-slate-600 border rounded-lg overflow-hidden transition-all duration-200 group">
      {/* File preview */}
      <div className="relative aspect-video bg-gray-100 dark:bg-slate-700/50">
        {fileItem.thumbnail ? (
          <img
            src={fileItem.thumbnail || "/placeholder.svg"}
            alt={fileItem.seo.alt}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            {fileItem.type === "video" ? (
              <Video className="w-8 h-8 text-gray-500 dark:text-slate-400" />
            ) : (
              <ImageIcon className="w-8 h-8 text-gray-500 dark:text-slate-400" />
            )}
          </div>
        )}

        {/* Overlay with actions */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button
            onClick={() => handleSelectFile(fileItem)}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            // onClick={() => onFileDelete(file.id)}
            size="sm"
            // variant="destructive"
            className="bg-red-600 hover:bg-red-700"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* File info */}
      <div className="p-4">
        <h3
          className="font-medium text-gray-900 dark:text-white truncate mb-2"
          title={fileItem.name}
        >
          {fileItem.name}
        </h3>

        <div className="space-y-1">
          <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-slate-400">
            <HardDrive className="w-3 h-3" />
            <span>{formatFileSize(fileItem.size)}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-slate-400">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(fileItem.createdAt)}</span>
          </div>
        </div>

        <footer className="mt-2 pt-2 border-t border-gray-200 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                fileItem.type === "image"
                  ? "bg-green-100 text-green-700 dark:bg-green-600/20 dark:text-green-400"
                  : "bg-purple-100 text-purple-700 dark:bg-purple-600/20 dark:text-purple-400"
              }`}
            >
              {fileItem.type === "image" ? "Imagen" : "Video"}
            </span>
          </div>
        </footer>
      </div>
    </article>
  );
});

FileCard.displayName = "FileCard";
export default FileCard;
