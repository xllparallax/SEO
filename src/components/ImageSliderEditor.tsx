import { useState, useEffect } from "react";
import {
  Save,
  Upload,
  Trash2,
  ExternalLink,
  Plus,
  Image as ImageIcon,
  GripVertical,
} from "lucide-react";
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface ImageSliderEditorProps {
  maxItems: number;
  dimensions: {
    width: number;
    height: number;
  };
  content: Array<{
    image: string;
    link: string;
    alt: string;
  }>;
  onUpdate: (updates: {
    maxItems: number;
    dimensions: { width: number; height: number };
    content: Array<{
      image: string;
      link: string;
      alt: string;
    }>;
  }) => void;
  onClose: () => void;
}

// Componente sortable para cada imagen
function SortableImageItem({
  item,
  index,
  updateSliderItem,
  removeImage,
  handleFileUpload,
  handleDrop,
  handleDragOver,
  handleDragLeave,
  handleFileInput,
  dragActive,
}: {
  item: any;
  index: number;
  updateSliderItem: (index: number, field: string, value: string) => void;
  removeImage: (index: number) => void;
  handleFileUpload: (file: File, index: number) => void;
  handleDrop: (e: React.DragEvent, index: number) => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDragLeave: () => void;
  handleFileInput: (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => void;
  dragActive: boolean;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `image-${index}` });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      {/* Header de la posición con drag handle */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div
              className="p-1 text-gray-400 cursor-move hover:bg-gray-200 rounded"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="h-4 w-4" />
            </div>
            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
              {index + 1}
            </div>
            <h5 className="font-medium text-gray-900">Imagen {index + 1}</h5>
          </div>
        </div>
      </div>

      {/* Contenido de la imagen */}
      <div className="p-4">
        {item.image ? (
          <div className="space-y-4">
            {/* Preview de la imagen */}
            <div className="relative group">
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-32 object-cover rounded-lg border border-gray-200"
              />
              <button
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            {/* Configuración de la imagen */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Texto alternativo
                </label>
                <input
                  type="text"
                  value={item.alt}
                  onChange={(e) =>
                    updateSliderItem(index, "alt", e.target.value)
                  }
                  placeholder="Describe la imagen"
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Enlace (opcional)
                </label>
                <div className="flex space-x-1">
                  <div className="flex-1">
                    <input
                      type="url"
                      value={item.link}
                      onChange={(e) =>
                        updateSliderItem(index, "link", e.target.value)
                      }
                      placeholder="https://ejemplo.com"
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 flex items-center"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
              dragActive
                ? "border-blue-400 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
            onDrop={(e) => handleDrop(e, index)}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600 text-sm mb-1">
              Arrastra una imagen aquí
            </p>
            <p className="text-xs text-gray-500">PNG, JPG, GIF</p>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileInput(e, index)}
              className="hidden"
              id={`image-upload-${index}`}
            />
            <label
              htmlFor={`image-upload-${index}`}
              className="inline-block mt-2 px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 cursor-pointer"
            >
              Seleccionar
            </label>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ImageSliderEditor({
  maxItems,
  dimensions,
  content,
  onUpdate,
  onClose,
}: ImageSliderEditorProps) {
  const [currentMaxItems, setCurrentMaxItems] = useState(maxItems || 3);
  const [imageDimensions, setImageDimensions] = useState(
    dimensions || { width: 0, height: 0 }
  );
  const [sliderContent, setSliderContent] = useState(content || []);
  const [dragActive, setDragActive] = useState(false);

  // Inicializar contenido basado en maxItems
  useEffect(() => {
    const newContent = [];
    for (let i = 0; i < currentMaxItems; i++) {
      newContent.push({
        image: sliderContent[i]?.image || "",
        link: sliderContent[i]?.link || "",
        alt: sliderContent[i]?.alt || "",
      });
    }
    setSliderContent(newContent);
  }, [currentMaxItems]);

  const handleSave = () => {
    onUpdate({
      maxItems: currentMaxItems,
      dimensions: imageDimensions,
      content: sliderContent,
    });
    onClose();
  };

  const handleFileUpload = (file: File, index: number) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      const newContent = [...sliderContent];
      newContent[index] = {
        ...newContent[index],
        image: result,
      };
      setSliderContent(newContent);

      // Obtener dimensiones de la imagen si no están configuradas
      if (imageDimensions.width === 0 || imageDimensions.height === 0) {
        const img = new Image();
        img.onload = () => {
          setImageDimensions({
            width: img.naturalWidth,
            height: img.naturalHeight,
          });
        };
        img.src = result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0], index);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleFileInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFileUpload(files[0], index);
    }
  };

  const updateSliderItem = (index: number, field: string, value: string) => {
    const newContent = [...sliderContent];
    newContent[index] = {
      ...newContent[index],
      [field]: value,
    };
    setSliderContent(newContent);
  };

  const removeImage = (index: number) => {
    const newContent = [...sliderContent];
    newContent[index] = {
      image: "",
      link: "",
      alt: "",
    };
    setSliderContent(newContent);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = sliderContent.findIndex(
        (_, index) => `image-${index}` === active.id
      );
      const newIndex = sliderContent.findIndex(
        (_, index) => `image-${index}` === over?.id
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        const newContent = arrayMove(sliderContent, oldIndex, newIndex);
        setSliderContent(newContent);
      }
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Editor de Slider de Imágenes
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Configuración de cantidad */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">
                Configuración
              </h4>

              <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-700">
                      Imágenes a mostrar
                    </span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() =>
                          setCurrentMaxItems(Math.max(1, currentMaxItems - 1))
                        }
                        className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-gray-500 hover:text-gray-700"
                        disabled={currentMaxItems <= 1}
                      >
                        <span className="text-xs">−</span>
                      </button>

                      <span className="w-8 text-center font-semibold text-gray-900">
                        {currentMaxItems}
                      </span>

                      <button
                        onClick={() =>
                          setCurrentMaxItems(Math.min(12, currentMaxItems + 1))
                        }
                        className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 text-gray-500 hover:text-gray-700"
                        disabled={currentMaxItems >= 12}
                      >
                        <span className="text-xs">+</span>
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500">
                    {currentMaxItems} de 12
                  </div>
                </div>
              </div>

              {/* Configuración de dimensiones */}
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

            {/* Grilla de imágenes con DND */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-900">
                  Imágenes del Slider ({sliderContent.length}/{currentMaxItems})
                </h4>
                <span className="text-xs text-gray-500">
                  Arrastra para reordenar
                </span>
              </div>

              {sliderContent.length > 0 ? (
                <DndContext
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={sliderContent.map((_, index) => `image-${index}`)}
                    strategy={rectSortingStrategy}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {sliderContent.map((item: any, index: number) => (
                        <SortableImageItem
                          key={`image-${index}`}
                          item={item}
                          index={index}
                          updateSliderItem={updateSliderItem}
                          removeImage={removeImage}
                          handleFileUpload={handleFileUpload}
                          handleDrop={handleDrop}
                          handleDragOver={handleDragOver}
                          handleDragLeave={handleDragLeave}
                          handleFileInput={handleFileInput}
                          dragActive={dragActive}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              ) : (
                <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                  <p className="text-sm mb-2">No hay imágenes configuradas</p>
                  <p className="text-xs">
                    Ajusta la cantidad de imágenes arriba para comenzar
                  </p>
                </div>
              )}
            </div>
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
              Guardar Slider
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
