import { useState } from "react";
import { Upload, Link, Eye, EyeOff } from "lucide-react";
import type { Banner } from "../../types/smart-components";

interface BannerEditorProps {
  component: Banner;
  onUpdate: (updatedComponent: Banner) => void;
}

export default function BannerEditor({
  component,
  onUpdate,
}: BannerEditorProps) {
  const [imagePreview, setImagePreview] = useState(component.props.image);

  // Actualizar componente cuando cambian las props
  const updateComponent = (updates: Partial<Banner["props"]>) => {
    onUpdate({
      ...component,
      props: {
        ...component.props,
        ...updates,
      },
    });
  };

  // Manejar cambio de imagen
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        updateComponent({ image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Manejar URL de imagen
  const handleImageUrlChange = (url: string) => {
    setImagePreview(url);
    updateComponent({ image: url });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Editor de Banner
        </h3>
      </div>

      {/* Configuración Básica */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Título del Banner
          </label>
          <input
            type="text"
            value={component.props.title}
            onChange={(e) => updateComponent({ title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: ¡Oferta Especial!"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción
          </label>
          <textarea
            value={component.props.description}
            onChange={(e) => updateComponent({ description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Descripción del banner"
          />
        </div>
      </div>

      {/* Configuración de Imagen */}
      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">
          Imagen del Banner
        </h4>

        <div className="space-y-4">
          {/* Vista previa de imagen */}
          {imagePreview && (
            <div className="relative">
              <img
                src={imagePreview}
                alt="Vista previa del banner"
                className="w-full h-48 object-cover rounded-lg border border-gray-200"
              />
              <button
                onClick={() => {
                  setImagePreview("");
                  updateComponent({ image: "" });
                }}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                <EyeOff className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Upload de archivo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subir Imagen
            </label>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 cursor-pointer">
                <Upload className="h-4 w-4" />
                Seleccionar Archivo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
              <span className="text-sm text-gray-500">o</span>
            </div>
          </div>

          {/* URL de imagen */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL de Imagen
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={component.props.image}
                onChange={(e) => handleImageUrlChange(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://ejemplo.com/imagen.jpg"
              />
              <button
                onClick={() => {
                  if (component.props.image) {
                    setImagePreview(component.props.image);
                  }
                }}
                className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Configuración de CTA */}
      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">
          Call to Action
        </h4>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Texto del Botón
            </label>
            <input
              type="text"
              value={component.props.ctaText}
              onChange={(e) => updateComponent({ ctaText: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ej: Ver Ofertas"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enlace
            </label>
            <div className="flex gap-2">
              <Link className="h-4 w-4 text-gray-400 mt-2" />
              <input
                type="url"
                value={component.props.ctaLink}
                onChange={(e) => updateComponent({ ctaLink: e.target.value })}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="/ofertas"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Vista Previa del Banner */}
      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">Vista Previa</h4>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 p-3 border-b border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Eye className="h-4 w-4" />
              Vista Previa del Banner
            </div>
          </div>

          <div className="p-4">
            {imagePreview ? (
              <div className="space-y-3">
                <img
                  src={imagePreview}
                  alt="Banner preview"
                  className="w-full h-32 object-cover rounded"
                />
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">
                    {component.props.title || "Título del Banner"}
                  </h3>
                  <p className="text-gray-600">
                    {component.props.description || "Descripción del banner"}
                  </p>
                  {component.props.ctaText && (
                    <div className="text-blue-600 font-medium">
                      {component.props.ctaText} → {component.props.ctaLink}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="w-full h-32 bg-gray-100 rounded flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2" />
                  <p>Selecciona una imagen para ver la vista previa</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
