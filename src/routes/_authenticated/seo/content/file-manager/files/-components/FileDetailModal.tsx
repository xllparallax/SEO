"use client";

import { useState } from "react";
import { X, Save, Trash2, Download, ImageIcon, Video } from "lucide-react";
import { IFile } from "../-interfaces/fileManager.interface";
import { Button } from "../../../../../../../components/ui/button";

interface FileDetailModalProps {
  file: IFile;
  onClose: () => void;
//   onDelete: (fileId: string) => void;
}

export default function FileDetailModal({
  file,
  onClose,
//   onDelete,
}: FileDetailModalProps) {
  const [seoData, setSeoData] = useState(file.seo);
  const [isEditing, setIsEditing] = useState(false);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
    );
  };

  const handleSave = () => {
    // Aquí iría la lógica para guardar los cambios SEO
    console.log("Guardando cambios SEO:", seoData);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm("¿Estás seguro de que quieres eliminar este archivo?")) {
    //   onDelete(file.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Detalles del Archivo
          </h2>
          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="text-gray-500 hover:text-gray-900 dark:text-slate-400 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row max-h-[calc(90vh-80px)]">
          {/* Left side - File preview */}
          <div className="lg:w-1/2 p-6 border-r border-gray-200 dark:border-slate-700">
            <div className="space-y-4">
              {/* File preview */}
              <div className="aspect-video bg-gray-100 dark:bg-slate-700/50 rounded-lg overflow-hidden">
                {file.url ? (
                  file.type === "video" ? (
                    <video
                      src={file.url}
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={file.url || "/placeholder.svg"}
                      alt={file.seo.alt}
                      className="w-full h-full object-cover"
                    />
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    {file.type === "video" ? (
                      <Video className="w-12 h-12 text-gray-500 dark:text-slate-400" />
                    ) : (
                      <ImageIcon className="w-12 h-12 text-gray-500 dark:text-slate-400" />
                    )}
                  </div>
                )}
              </div>

              {/* File info */}
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-slate-300">
                    Nombre del archivo
                  </label>
                  <p className="text-gray-900 dark:text-white mt-1">
                    {file.name}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-slate-300">
                      Tipo
                    </label>
                    <p className="text-gray-900 dark:text-white mt-1 capitalize">
                      {file.type}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-slate-300">
                      Tamaño
                    </label>
                    <p className="text-gray-900 dark:text-white mt-1">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-slate-300">
                    Fecha de creación
                  </label>
                  <p className="text-gray-900 dark:text-white mt-1">
                    {file.createdAt.toLocaleDateString("es-ES")}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white hover:bg-gray-50 text-gray-900 border-gray-300 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-white dark:border-slate-600"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Descargar
                </Button>
                <Button
                  onClick={handleDelete}
                //   variant="destructive"
                  size="sm"
                  className="bg-red-600 hover:bg-red-700"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Eliminar
                </Button>
              </div>
            </div>
          </div>

          {/* Right side - SEO options */}
          <div className="lg:w-1/2 p-6 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Opciones SEO
                </h3>
                {!isEditing ? (
                  <Button
                    onClick={() => setIsEditing(true)}
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Editar
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      onClick={() => setIsEditing(false)}
                      variant="outline"
                      size="sm"
                      className="bg-white hover:bg-gray-50 text-gray-900 border-gray-300 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-white dark:border-slate-600"
                    >
                      Cancelar
                    </Button>
                    <Button
                      onClick={handleSave}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Guardar
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    Título SEO
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={seoData.title}
                      onChange={(e) =>
                        setSeoData({ ...seoData, title: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-white border-gray-300 text-gray-900 placeholder-gray-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 dark:text-white dark:bg-slate-700/50 px-3 py-2 rounded-lg">
                      {seoData.title || "Sin título"}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    Texto alternativo (Alt)
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={seoData.alt}
                      onChange={(e) =>
                        setSeoData({ ...seoData, alt: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-white border-gray-300 text-gray-900 placeholder-gray-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 dark:text-white dark:bg-slate-700/50 px-3 py-2 rounded-lg">
                      {seoData.alt || "Sin texto alternativo"}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    Descripción
                  </label>
                  {isEditing ? (
                    <textarea
                      value={seoData.description}
                      onChange={(e) =>
                        setSeoData({ ...seoData, description: e.target.value })
                      }
                      rows={3}
                      className="w-full px-3 py-2 bg-white border-gray-300 text-gray-900 placeholder-gray-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 dark:text-white dark:bg-slate-700/50 px-3 py-2 rounded-lg">
                      {seoData.description || "Sin descripción"}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                    Palabras clave
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={seoData.keywords.join(", ")}
                      onChange={(e) =>
                        setSeoData({
                          ...seoData,
                          keywords: e.target.value
                            .split(",")
                            .map((k) => k.trim())
                            .filter((k) => k),
                        })
                      }
                      placeholder="Separadas por comas"
                      className="w-full px-3 py-2 bg-white border-gray-300 text-gray-900 placeholder-gray-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="bg-gray-50 dark:bg-slate-700/50 px-3 py-2 rounded-lg">
                      {seoData.keywords.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {seoData.keywords.map((keyword, index) => (
                            <span
                              key={index}
                              className="bg-blue-100 text-blue-700 dark:bg-blue-600/20 dark:text-blue-400 px-2 py-1 rounded text-xs"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 dark:text-slate-400">
                          Sin palabras clave
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
