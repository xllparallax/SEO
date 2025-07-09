import { Calendar, FolderOpen, HardDrive } from "lucide-react";
import React from "react";
import { IFolder } from "../-interfaces/fileManager.interface";
import { useNavigate } from "@tanstack/react-router";

interface Props {
  folder: IFolder;
}

const DirectoryCard = React.memo<Props>(({ folder }: Props) => {
  const navigate = useNavigate();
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
  const handleGoToFile = () =>
    navigate({ to: `/seo/content/file-manager/files/${folder.id}` });

  return (
    <article
      onClick={handleGoToFile}
      className="bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300 dark:bg-slate-800/50 dark:border-slate-700/50 dark:hover:bg-slate-800/70 dark:hover:border-slate-600 border rounded-lg p-4 cursor-pointer transition-all duration-200 group"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-200 dark:bg-blue-600/20 dark:group-hover:bg-blue-600/30 rounded-lg flex items-center justify-center transition-colors">
            <FolderOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-300 truncate transition-colors">
            {folder.name}
          </h3>
          <div className="mt-2 space-y-1">
            <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-slate-400">
              <HardDrive className="w-3 h-3" />
              <span>{folder.fileCount} archivos</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-slate-400">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(folder.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-slate-700/50">
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-600 dark:text-slate-400">
            Tamaño total
          </span>
          <span className="font-medium text-gray-700 dark:text-slate-300">
            {formatFileSize(folder.totalSize)}
          </span>
        </div>
      </div>
    </article>
  );
});

DirectoryCard.displayName = "DirectoryCard";
export default DirectoryCard;
