import { useState } from "react";
import {
  Upload,
  Plus,
  X,
  GripVertical,
  Image as ImageIcon,
} from "lucide-react";
import type { ImageGallery } from "../../types/smart-components";

interface ImageGalleryEditorProps {
  component: ImageGallery;
  onUpdate: (updatedComponent: ImageGallery) => void;
}

export default function ImageGalleryEditor({
  component,
  onUpdate,
}: ImageGalleryEditorProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Actualizar componente cuando cambian las props
  const updateComponent = (updates: Partial<ImageGallery["props"]>) => {
    onUpdate({
      ...component,
      props: {
        ...component.props,
        ...updates,
      },
    });
  };

  // Agregar nueva imagen
  const addImage = () => {
    const newImage = {
      id: `img-${Date.now()}`,
      url: "",
      alt: "",
      order: component.props.images.length + 1,
    };

    updateComponent({
      images: [...component.props.images, newImage],
    });
  };

  // Actualizar imagen
  const updateImage = (
    index: number,
    updates: Partial<ImageGallery["props"]["images"][0]>
  ) => {
    const newImages = [...component.props.images];
    newImages[index] = { ...newImages[index], ...updates };
    updateComponent({ images: newImages });
  };

  // Remover imagen
  const removeImage = (index: number) => {
    const newImages = component.props.images.filter((_, i) => i !== index);
    // Reordenar
    const reorderedImages = newImages.map((img, i) => ({
      ...img,
      order: i + 1,
    }));
    updateComponent({ images: reorderedImages });
  };

  // Reordenar imágenes
  const moveImage = (fromIndex: number, toIndex: number) => {
    const newImages = [...component.props.images];
    const [movedImage] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, movedImage);

    // Actualizar orden
    const reorderedImages = newImages.map((img, i) => ({
      ...img,
      order: i + 1,
    }));
    updateComponent({ images: reorderedImages });
  };

  // Manejar upload de archivo
  const handleFileUpload = (index: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      updateImage(index, { url: result });
    };
    reader.readAsDataURL(file);
  };

  // Manejar drag start
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  // Manejar drag over
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  // Manejar drop
  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      moveImage(draggedIndex, dropIndex);
    }
    setDraggedIndex(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Editor de Galería de Imágenes
        </h3>
        <div className="text-sm text-gray-500">
          {component.props.images.length} imágenes
        </div>
      </div>

      {/* Configuración Básica */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Título de la Galería
          </label>
          <input
            type="text"
            value={component.props.title}
            onChange={(e) => updateComponent({ title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: Galería de Productos"
          />
        </div>
      </div>

      {/* Lista de Imágenes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-md font-medium text-gray-900">
            Imágenes de la Galería
          </h4>
          <button
            onClick={addImage}
            className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            <Plus className="h-4 w-4" />
            Agregar Imagen
          </button>
        </div>

        {component.props.images.length === 0 ? (
          <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
            <ImageIcon className="h-12 w-12 mx-auto mb-3 text-gray-400" />
            <p>No hay imágenes en la galería</p>
            <button
              onClick={addImage}
              className="mt-3 text-blue-500 hover:text-blue-600"
            >
              Agregar primera imagen
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {component.props.images.map((image, index) => (
              <div
                key={image.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />

                {/* Vista previa de imagen */}
                <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                  {image.url ? (
                    <img
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                  )}
                </div>

                {/* Información de la imagen */}
                <div className="flex-1 space-y-2">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      URL de la Imagen
                    </label>
                    <input
                      type="url"
                      value={image.url}
                      onChange={(e) =>
                        updateImage(index, { url: e.target.value })
                      }
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="https://ejemplo.com/imagen.jpg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Texto Alternativo
                    </label>
                    <input
                      type="text"
                      value={image.alt}
                      onChange={(e) =>
                        updateImage(index, { alt: e.target.value })
                      }
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Descripción de la imagen"
                    />
                  </div>
                </div>

                {/* Controles */}
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded cursor-pointer hover:bg-gray-200">
                    <Upload className="h-3 w-3" />
                    Subir
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(index, file);
                      }}
                      className="hidden"
                    />
                  </label>

                  <button
                    onClick={() => removeImage(index)}
                    className="flex items-center gap-1 px-2 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    <X className="h-3 w-3" />
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
