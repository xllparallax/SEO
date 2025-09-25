import { useState, useEffect } from "react";
import {
  Save,
  Upload,
  Trash2,
  ExternalLink,
  AlertTriangle,
} from "lucide-react";

interface ImageEditorProps {
  src: string;
  alt: string;
  link: string;
  dimensions: {
    width: number;
    height: number;
  };
  onUpdate: (updates: {
    src: string;
    alt: string;
    link: string;
    dimensions: { width: number; height: number };
  }) => void;
  onClose: () => void;
}

export default function ImageEditor({
  src,
  alt,
  link,
  dimensions,
  onUpdate,
  onClose,
}: ImageEditorProps) {
  const [imageSrc, setImageSrc] = useState(src || "");
  const [imageAlt, setImageAlt] = useState(alt || "");
  const [imageLink, setImageLink] = useState(link || "");
  const [imageDimensions, setImageDimensions] = useState(
    dimensions || { width: 0, height: 0 }
  );
  const [dragActive, setDragActive] = useState(false);
  const [dimensionWarning, setDimensionWarning] = useState("");
  const [actualImageDimensions, setActualImageDimensions] = useState({
    width: 0,
    height: 0,
  });

  const handleSave = () => {
    onUpdate({
      src: imageSrc,
      alt: imageAlt,
      link: imageLink,
      dimensions: imageDimensions,
    });
    onClose();
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImageSrc(result);

      // Obtener dimensiones reales de la imagen para validación
      const img = new Image();
      img.onload = () => {
        const naturalWidth = img.naturalWidth;
        const naturalHeight = img.naturalHeight;

        // Guardar las dimensiones reales de la imagen
        setActualImageDimensions({
          width: naturalWidth,
          height: naturalHeight,
        });

        // Verificar si las dimensiones configuradas son válidas
        if (imageDimensions.width > 0 && imageDimensions.height > 0) {
          if (
            naturalWidth > imageDimensions.width ||
            naturalHeight > imageDimensions.height
          ) {
            setDimensionWarning(
              `La imagen (${naturalWidth}×${naturalHeight}px) supera las dimensiones configuradas (${imageDimensions.width}×${imageDimensions.height}px)`
            );
          } else {
            setDimensionWarning("");
          }
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  };

  const removeImage = () => {
    setImageSrc("");
    setImageAlt("");
    setImageLink("");
    setActualImageDimensions({ width: 0, height: 0 });
    setDimensionWarning("");
  };

  // Verificar dimensiones cuando cambien los valores configurados
  useEffect(() => {
    if (
      imageSrc &&
      actualImageDimensions.width > 0 &&
      actualImageDimensions.height > 0
    ) {
      if (
        actualImageDimensions.width > imageDimensions.width ||
        actualImageDimensions.height > imageDimensions.height
      ) {
        setDimensionWarning(
          `La imagen (${actualImageDimensions.width}×${actualImageDimensions.height}px) supera las dimensiones configuradas (${imageDimensions.width}×${imageDimensions.height}px)`
        );
      } else {
        setDimensionWarning("");
      }
    }
  }, [
    imageDimensions.width,
    imageDimensions.height,
    actualImageDimensions,
    imageSrc,
  ]);

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Editor de Imagen
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Configuración de dimensiones */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">Dimensiones</h4>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Ancho (px)
                  </label>
                  <input
                    type="number"
                    value={imageDimensions.width || ""}
                    onChange={(e) =>
                      setImageDimensions({
                        ...imageDimensions,
                        width: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Alto (px)
                  </label>
                  <input
                    type="number"
                    value={imageDimensions.height || ""}
                    onChange={(e) =>
                      setImageDimensions({
                        ...imageDimensions,
                        height: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Área de carga de imagen */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">Imagen</h4>

              {imageSrc ? (
                <div className="space-y-4">
                  {/* Advertencia de dimensiones */}
                  {dimensionWarning && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="text-sm font-medium text-yellow-800">
                            Advertencia de dimensiones
                          </h4>
                          <p className="text-sm text-yellow-700 mt-1">
                            {dimensionWarning}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Preview de la imagen */}
                  <div className="relative group">
                    <img
                      src={imageSrc}
                      alt={imageAlt}
                      className="w-full h-48 object-cover rounded-lg border border-gray-200"
                    />
                    <button
                      onClick={removeImage}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Información de la imagen */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">
                          Dimensiones reales:
                        </span>
                        <span className="ml-2 font-medium">
                          {actualImageDimensions.width} ×{" "}
                          {actualImageDimensions.height}px
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Tamaño:</span>
                        <span className="ml-2 font-medium">
                          {Math.round((imageSrc.length * 0.75) / 1024)} KB
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 text-sm">
                      <span className="text-gray-500">
                        Dimensiones configuradas:
                      </span>
                      <span className="ml-2 font-medium">
                        {imageDimensions.width} × {imageDimensions.height}px
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive
                      ? "border-blue-400 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                >
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">
                    Arrastra una imagen aquí o haz clic para seleccionar
                  </p>
                  <p className="text-sm text-gray-500">
                    PNG, JPG, GIF hasta 10MB
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileInput}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
                  >
                    Seleccionar archivo
                  </label>
                </div>
              )}
            </div>

            {/* Configuración de la imagen */}
            {imageSrc && (
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-700">
                  Configuración
                </h4>

                <div className="space-y-4">
                  {/* Texto alternativo */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Texto alternativo
                    </label>
                    <input
                      type="text"
                      value={imageAlt}
                      onChange={(e) => setImageAlt(e.target.value)}
                      placeholder="Describe la imagen para accesibilidad"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Enlace */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Enlace (opcional)
                    </label>
                    <div className="flex space-x-2">
                      <div className="flex-1">
                        <input
                          type="url"
                          value={imageLink}
                          onChange={(e) => setImageLink(e.target.value)}
                          placeholder="https://ejemplo.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      {imageLink && (
                        <a
                          href={imageLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-2 mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Guardar Imagen
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
