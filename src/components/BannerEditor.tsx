import { useState, useEffect } from "react";
import {
  Save,
  Upload,
  Trash2,
  ExternalLink,
  GripVertical,
  Image as ImageIcon,
} from "lucide-react";
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface BannerEditorProps {
  maxItems: number;
  dimensions: {
    width: number;
    height: number;
  };
  items: Array<{
    position: number;
    src: string;
    link: string;
    alt: string;
  }>;
  onUpdate: (updates: {
    maxItems: number;
    dimensions: { width: number; height: number };
    items: Array<{
      position: number;
      src: string;
      link: string;
      alt: string;
    }>;
  }) => void;
  onClose: () => void;
}

// Componente sortable para cada banner
function SortableBannerItem({
  item,
  index,
  updateBannerItem,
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
  updateBannerItem: (index: number, field: string, value: string) => void;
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
  } = useSortable({ id: `banner-${index}` });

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
              {item.position}
            </div>
            <h5 className="font-medium text-gray-900">
              Banner {item.position}
            </h5>
          </div>
        </div>
      </div>

      {/* Contenido del banner */}
      <div className="p-4">
        {item.src ? (
          <div className="space-y-4">
            {/* Preview de la imagen */}
            <div className="relative group">
              <img
                src={item.src}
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

            {/* Configuración del banner */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Texto alternativo
                </label>
                <input
                  type="text"
                  value={item.alt}
                  onChange={(e) =>
                    updateBannerItem(index, "alt", e.target.value)
                  }
                  placeholder="Describe el banner"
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
                        updateBannerItem(index, "link", e.target.value)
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
              id={`banner-upload-${index}`}
            />
            <label
              htmlFor={`banner-upload-${index}`}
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

export default function BannerEditor({
  maxItems,
  dimensions,
  items,
  onUpdate,
  onClose,
}: BannerEditorProps) {
  const [currentMaxItems, setCurrentMaxItems] = useState(maxItems || 3);
  const [bannerDimensions, setBannerDimensions] = useState(
    dimensions || { width: 0, height: 0 }
  );
  const [bannerItems, setBannerItems] = useState(items || []);
  const [dragActive, setDragActive] = useState(false);

  // Inicializar items basado en maxItems
  useEffect(() => {
    const newItems = [];
    for (let i = 0; i < currentMaxItems; i++) {
      newItems.push({
        position: i + 1,
        src: bannerItems[i]?.src || "",
        link: bannerItems[i]?.link || "",
        alt: bannerItems[i]?.alt || "",
      });
    }
    setBannerItems(newItems);
  }, [currentMaxItems]);

  const handleSave = () => {
    onUpdate({
      maxItems: currentMaxItems,
      dimensions: bannerDimensions,
      items: bannerItems,
    });
    onClose();
  };

  const handleFileUpload = (file: File, index: number) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      const newItems = [...bannerItems];
      newItems[index] = {
        ...newItems[index],
        src: result,
      };
      setBannerItems(newItems);

      // Obtener dimensiones de la imagen si no están configuradas
      if (bannerDimensions.width === 0 || bannerDimensions.height === 0) {
        const img = new Image();
        img.onload = () => {
          setBannerDimensions({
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

  const updateBannerItem = (index: number, field: string, value: string) => {
    const newItems = [...bannerItems];
    newItems[index] = {
      ...newItems[index],
      [field]: value,
    };
    setBannerItems(newItems);
  };

  const removeImage = (index: number) => {
    const newItems = [...bannerItems];
    newItems[index] = {
      position: index + 1,
      src: "",
      link: "",
      alt: "",
    };
    setBannerItems(newItems);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = bannerItems.findIndex(
        (_, index) => `banner-${index}` === active.id
      );
      const newIndex = bannerItems.findIndex(
        (_, index) => `banner-${index}` === over?.id
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        const newItems = arrayMove(bannerItems, oldIndex, newIndex);

        // Actualizar las posiciones
        const updatedItems = newItems.map((item, index) => ({
          ...item,
          position: index + 1,
        }));

        setBannerItems(updatedItems);
      }
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Editor de Banner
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
                      Banners a mostrar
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
                    value={bannerDimensions.width || ""}
                    onChange={(e) =>
                      setBannerDimensions({
                        ...bannerDimensions,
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
                    value={bannerDimensions.height || ""}
                    onChange={(e) =>
                      setBannerDimensions({
                        ...bannerDimensions,
                        height: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Grilla de banners con DND */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-900">
                  Banners ({bannerItems.length}/{currentMaxItems})
                </h4>
                <span className="text-xs text-gray-500">
                  Arrastra para reordenar
                </span>
              </div>

              {bannerItems.length > 0 ? (
                <DndContext
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={bannerItems.map((_, index) => `banner-${index}`)}
                    strategy={rectSortingStrategy}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {bannerItems.map((item: any, index: number) => (
                        <SortableBannerItem
                          key={`banner-${index}`}
                          item={item}
                          index={index}
                          updateBannerItem={updateBannerItem}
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
                  <p className="text-sm mb-2">No hay banners configurados</p>
                  <p className="text-xs">
                    Ajusta la cantidad de banners arriba para comenzar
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
              Guardar Banner
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
