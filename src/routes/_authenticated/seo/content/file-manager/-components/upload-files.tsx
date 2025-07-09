import React, { useState, DragEvent, DetailedHTMLProps } from "react";
// import { useTranslation } from "react-i18next";
import { Upload } from "lucide-react";
import FileCard from "./FileCard";

interface Props
  extends DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  handleDropChange?: (files: FileList) => void;
  handleDeleteFile: (index: number) => void;
  files?: File[];
  formatFileSize: (bytes: number) => string;
}

const UploadFiles: React.FC<Props> = ({
  handleDeleteFile,
  handleDropChange,
  formatFileSize,
  files,
  ...props
}) => {
  const [onDrag, setOnDrag] = useState(false);
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setOnDrag(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setOnDrag(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const { files } = e.dataTransfer;
    if (!files || files.length === 0) return;
    setOnDrag(false);
    if (handleDropChange) handleDropChange(files);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className="relative flex-1 mt-4"
    >
      {onDrag && (
        <div className="absolute inset-0 bg-black/50 w-full h-full rounded-xl" />
      )}
      {!!files && files.length > 0 ? (
        <div className="border-2 border-dashed px-4 py-6 rounded-xl min-h-[40dvh] border-blue-300 transition-all grid md:grid-cols-2 lg:grid-cols-3 gap-2 content-start">
          {files.map((file, index) => (
            <FileCard
              key={index}
              file={file}
              formatFileSize={formatFileSize}
              handleDeleteFile={handleDeleteFile}
              index={index}
            />
          ))}
        </div>
      ) : (
        <label className="border-2 border-dashed border-gray-100 px-4 py-6 flex flex-col items-center justify-center rounded-xl min-h-[40dvh] hover:border-blue-300 cursor-pointer transition-all">
          <div className="p-5 bg-blue-500/20 rounded-full mb-2">
            <Upload className="h-8 w-8 text-white" />
          </div>
          <span className="dark:text-white font-semibold text-lg">
            Arrastra y suelta tus archivos aquí
          </span>
          <span className="text-gray-400">
            O haz clic aquí para seleccionar archivos
          </span>
          <span className="text-gray-400 text-xs">
            Imágenes y videos cortos (máx. 5 MB por archivo)
          </span>
          <input
            className="absolute bottom-0 left-0 h-[1px] w-[1px] overflow-hidden whitespace-nowrap clip-rect-0 [clip-path:inset(50%)]"
            type="file"
            {...props}
          />
        </label>
      )}
    </div>
    // <div className="w-full flex flex-col mt-5">
    //   <div className="relative w-full h-96 p-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
    //     {fileUrl ? (
    //       <div className="relative w-full h-full group">
    //         {isImage ? (
    //           <img
    //             src={fileUrl}
    //             alt={fileName}
    //             className="w-full h-full object-cover"
    //           />
    //         ) : (
    //           <div className="w-full h-full flex items-center justify-center text-sm text-gray-600 dark:text-gray-300">
    //             {fileName}
    //           </div>
    //         )}

    //         <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-4">
    //           <Button
    //             onClick={triggerInput}
    //             icon={<Upload size={14} />}
    //             className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-2.5 py-2"
    //             disabled={isUploading}
    //           />
    //           <Button
    //             onClick={removeFile}
    //             icon={<Trash2 size={14} />}
    //             disabled={isUploading}
    //             className="bg-red-600 hover:bg-red-700 text-white rounded-full p-2.5"
    //           />
    //         </div>
    //       </div>
    //     ) : (
    //       <div
    //         onClick={isUploading ? undefined : triggerInput}
    //         onDragOver={(e) => {
    //           e.preventDefault();
    //           setIsDragOver(true);
    //         }}
    //         onDragLeave={() => setIsDragOver(false)}
    //         onDrop={handleDrop}
    //         className={`w-full h-full border-2 border-dashed rounded-lg flex flex-col items-center justify-center gap-4 transition-all duration-200 ${
    //           isUploading
    //             ? "cursor-not-allowed bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600"
    //             : isDragOver
    //               ? "cursor-pointer bg-blue-50 dark:bg-blue-900/20 border-blue-400 dark:border-blue-500"
    //               : "cursor-pointer bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600 hover:border-gray-400 dark:hover:border-gray-400"
    //         }`}
    //       >
    //         {isUploading ? (
    //           <div className="flex flex-col items-center gap-2">
    //             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    //             <span className="text-sm text-gray-600 dark:text-gray-400">
    //               Subiendo archivo...
    //             </span>
    //           </div>
    //         ) : (
    //           <>
    //             <Import
    //               size={48}
    //               className={`${
    //                 isDragOver
    //                   ? "text-blue-500 dark:text-blue-400"
    //                   : "text-gray-400 dark:text-gray-500"
    //               } transition-colors duration-200 pointer-events-none`}
    //             />
    //             <div className="text-center pointer-events-none">
    //               <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
    //                 {isDragOver
    //                   ? "Suelta el archivo aquí"
    //                   : "Haz clic o arrastra un archivo para subirlo"}
    //               </p>
    //               <span className="text-xs text-gray-400 dark:text-gray-400">
    //                 Tamaño máximo: 10MB. Se permiten todos los formatos.
    //               </span>
    //             </div>
    //           </>
    //         )}
    //       </div>
    //     )}
    //   </div>

    //   <input
    //     type="file"
    //     ref={fileInputRef}
    //     onChange={handleFileChange}
    //     className="hidden"
    //   />
    // </div>
  );
};

export default UploadFiles;
