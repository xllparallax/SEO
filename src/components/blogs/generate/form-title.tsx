import { Button } from "../../ui/button";
import { Textarea } from "../../ui/text-area";
import { useState } from "react";
import { IaButton, IaButton2, IaButtonAbsolute } from "../../ui/ia-button";
import { Pencil, ChevronRight } from "lucide-react";

export function FormTitleBlog({
  step,
  setStep,
}: {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}) {
  const [title, setTitle] = useState(
    "Cómo aumentar el tráfico orgánico de tu sitio web en 30 días"
  );
  const [isEditing, setIsEditing] = useState(false);

  const [generatedTitles, setGeneratedTitles] = useState([
    "Cómo aumentar el tráfico orgánico de tu sitio web en 30 días",
    "Guía completa: Duplica tu tráfico web en menos de un mes",
    "30 estrategias SEO probadas para aumentar el tráfico de tu web",
    "7 técnicas de SEO para multiplicar tus visitas orgánicas",
    "El método definitivo para mejorar tu posicionamiento web",
  ]);

  return (
    <div className="flex flex-col w-full h-full px-8 py-4 gap-8">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100">
        <div className="flex items-center justify-start gap-6">
          <div className="w-1 h-12 bg-indigo-200 rounded" />
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-gray-600 text-md">
              Título del Blog
            </h2>
            <span className="text-xs text-gray-500 leading-relaxed">
              Crea un título impactante que capture la atención de tu audiencia
              y mejore el posicionamiento en buscadores.
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setStep(step + 1)}
            className="flex items-center justify-center bg-transparent hover:bg-indigo-50"
          >
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs text-indigo-500">Siguiente</span>
              <ChevronRight size={16} className="text-indigo-500" />
            </div>
          </Button>
        </div>
      </div>

      <div className="flex gap-8 w-full">
        {/* Columna izquierda - formulario principal */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium text-gray-500">
                Título Seleccionado
              </h3>
              <Button
                variant="outline"
                icon={<Pencil size={14} />}
                className="flex items-center text-xs justify-center gap-1 text-indigo-600 border px-3 py-1.5"
                onClick={() => setIsEditing(!isEditing)}
              >
                Editar
              </Button>
            </div>

            {isEditing ? (
              <div className="relative w-full">
                <Textarea
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="border-none bg-gray-50 text-xs text-gray-600 h-24 resize-none"
                />

                <IaButtonAbsolute />
              </div>
            ) : (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-600">{title}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 bg-gray-200 rounded-full w-40">
                    <div
                      className={`h-1.5 transition-all rounded-full ${
                        title.length < 30
                          ? "bg-red-400"
                          : title.length <= 60
                            ? "bg-green-400"
                            : "bg-amber-400"
                      }`}
                      style={{
                        width: `${Math.min((title.length * 100) / 70, 100)}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {title.length}/60 caracteres
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-500">
                Títulos generados en base al concepto del blog
              </span>
              <IaButton2 />
            </div>

            <div className="flex flex-col gap-3">
              {generatedTitles.map((genTitle, index) => (
                <div
                  key={index}
                  className="relative p-0.5 bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 rounded-lg cursor-pointer transition-all duration-300 overflow-hidden"
                  onClick={() => setTitle(genTitle)}
                >
                  <div className="bg-white p-3 rounded-lg w-full h-full">
                    <h3 className="text-sm text-gray-700">{genTitle}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-medium text-gray-500">
              Vista Previa en Resultados de Búsqueda
            </span>

            <div className="border border-gray-100 rounded-lg p-4">
              <h3 className="text-base text-blue-600 font-medium mb-1">
                {title}
              </h3>
              <div className="text-xs text-green-700 mb-1">
                www.tusitio.com › blog ›{" "}
                {title.toLowerCase().replace(/ /g, "-").substring(0, 30)}...
              </div>
              {/* <p className="text-xs text-gray-600">
                Descripción de tu blog que aparecerá en los resultados de
                búsqueda. Incluye palabras clave relevantes para mejorar el CTR.
              </p> */}
            </div>
          </div>
        </div>

        <div className="w-80 flex-shrink-0">
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
            <h4 className="text-blue-700 font-medium text-sm mb-3">
              Consejos para un título efectivo:
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Incluye números específicos para generar más clics (ej: "5
                  técnicas", "30 días")
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Utiliza palabras clave al inicio para mejor SEO
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Mantén una longitud de 50-60 caracteres para visualización en
                  Google
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Genera curiosidad o indica claramente el beneficio para el
                  lector
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Usa términos como "Cómo", "Guía", "Estrategias" para mostrar
                  valor práctico
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mt-4">
            <h4 className="text-blue-700 font-medium text-sm mb-3">
              Ejemplos de títulos con buen rendimiento:
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  "10 Estrategias de SEO que Nadie te ha Contado"
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  "Cómo Aumenté mi Tráfico Web un 200% en 60 Días"
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  "La Guía Definitiva para Dominar [Tema] en 2025"
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
