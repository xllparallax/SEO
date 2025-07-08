import { Images, X } from "lucide-react";
import { Button } from "../../../../../../components/ui/button";
import React from "react";

interface Props {
  file: File;
  formatFileSize: (bytes: number) => string;
  handleDeleteFile: (index: number) => void;
  index: number;
}

const FileCard = React.memo<Props>(
  ({ file, formatFileSize, handleDeleteFile, index }) => {
    return (
      <article className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:bg-slate-800/70 transition-colors justify-between">
        <div className="flex items-center gap-2">
          {file.type.startsWith("image/") ? (
            <div className="w-10 h-10 rounded-md overflow-hidden">
              <img
                src={URL.createObjectURL(file)}
                alt={file.name}
                className="w-10 h-10 object-cover rounded-md border border-slate-600"
              />
            </div>
          ) : file.type.startsWith("video/") ? (
            <div className="w-10 h-10 rounded-md bg-purple-500/20 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-purple-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-md bg-blue-500/20 flex items-center justify-center">
              <Images className="w-6 h-6 text-blue-500" />
            </div>
          )}
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900 dark:text-white overflow-hidden text-ellipsis line-clamp-1">
              {file.name}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {formatFileSize(file.size)}
            </span>
          </div>
        </div>
        <Button
          variant="ghost"
          className="text-slate-400 hover:text-red-500 hover:bg-red-500/10 p-2 min-w-0"
          onClick={() => handleDeleteFile(index)}
        >
          <X className="h-4 w-4" />
        </Button>
      </article>
    );
  }
);

FileCard.displayName = "FileCard";
export default FileCard;
