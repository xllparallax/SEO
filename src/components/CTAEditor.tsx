import { useState } from "react";
import { Save, ExternalLink, Link, MousePointer } from "lucide-react";

interface CTAEditorProps {
  content: string;
  link: string;
  onUpdate: (content: string, link: string) => void;
  onClose: () => void;
}

export default function CTAEditor({
  content,
  link,
  onUpdate,
  onClose,
}: CTAEditorProps) {
  const [ctaContent, setCtaContent] = useState(content || "");
  const [ctaLink, setCtaLink] = useState(link || "");

  const handleSave = () => {
    onUpdate(ctaContent, ctaLink);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Editor de Call to Action
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Contenido del CTA */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">Contenido</h4>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Texto del botón
                  </label>
                  <input
                    type="text"
                    value={ctaContent}
                    onChange={(e) => setCtaContent(e.target.value)}
                    placeholder="Comprar ahora, Ver más, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enlace
                  </label>
                  <div className="flex space-x-2">
                    <div className="flex-1">
                      <input
                        type="url"
                        value={ctaLink}
                        onChange={(e) => setCtaLink(e.target.value)}
                        placeholder="https://ejemplo.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    {ctaLink && (
                      <a
                        href={ctaLink}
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

            {/* Vista previa */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-700">
                Vista previa
              </h4>

              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="text-xs text-gray-500 mb-3">
                  Vista previa del CTA:
                </div>
                {ctaContent ? (
                  <a
                    href={ctaLink || "#"}
                    className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    onClick={(e) => e.preventDefault()}
                  >
                    {ctaContent}
                  </a>
                ) : (
                  <div className="text-gray-400 text-sm">
                    Escribe el contenido del botón para ver la vista previa
                  </div>
                )}
              </div>
            </div>

            {/* Información adicional */}
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <MousePointer className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-blue-800">
                    Call to Action
                  </h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Los CTAs son botones que guían a los usuarios hacia una
                    acción específica. Usa texto claro y directo para maximizar
                    las conversiones.
                  </p>
                </div>
              </div>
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
              Guardar CTA
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
