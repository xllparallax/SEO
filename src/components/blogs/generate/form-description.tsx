import { Button } from "../../ui/button";
import { useState, useEffect } from "react";
import { Textarea } from "../../ui/text-area";
import { IaButton2 } from "../../ui/ia-button";
import { BookOpen, ChevronRight } from "lucide-react";

export function FormDescriptionBlog({
  step,
  setStep,
}: {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}) {
  const [description, setDescription] = useState(
    "¿Alguna vez te has preguntado cómo los profesionales del marketing digital logran resultados sorprendentes mientras tú luchas por conseguir tráfico? En este artículo, revelaremos las estrategias avanzadas de SEO que están transformando el panorama digital en 2025 y cómo puedes implementarlas para aumentar significativamente tu tráfico orgánico."
  );

  const [wordCount, setWordCount] = useState(0);
  const [readTime, setReadTime] = useState(0);
  const [readabilityScore, setReadabilityScore] = useState(0);
  const [readabilityLevel, setReadabilityLevel] = useState("");

  useEffect(() => {
    const words = description.trim().split(/\s+/).filter(Boolean);
    setWordCount(words.length);

    const minutes = Math.max(1, Math.ceil(words.length / 225));
    setReadTime(minutes);

    const avgWordLength =
      words.length > 0 ? words.join("").length / words.length : 0;
    const sentences = description.split(/[.!?]+/).filter(Boolean);
    const avgSentenceLength =
      sentences.length > 0 ? words.length / sentences.length : 0;

    let score = 100 - avgWordLength * 4 - avgSentenceLength * 0.5;
    score = Math.max(0, Math.min(100, score));
    setReadabilityScore(Math.round(score));

    if (score >= 80) {
      setReadabilityLevel("Muy buena");
    } else if (score >= 60) {
      setReadabilityLevel("Buena");
    } else if (score >= 40) {
      setReadabilityLevel("Media");
    } else if (score >= 20) {
      setReadabilityLevel("Difícil");
    } else {
      setReadabilityLevel("Muy difícil");
    }
  }, [description]);

  // Obtener color de legibilidad
  const getReadabilityColor = () => {
    if (readabilityScore >= 80) return "bg-green-500";
    if (readabilityScore >= 60) return "bg-green-400";
    if (readabilityScore >= 40) return "bg-yellow-400";
    if (readabilityScore >= 20) return "bg-orange-400";
    return "bg-red-500";
  };

  const [generatedDescriptions, setGeneratedDescriptions] = useState([
    {
      title: "Pregunta Cautivadora",
      description:
        "¿Alguna vez te has preguntado cómo los profesionales del marketing digital logran resultados sorprendentes mientras tú luchas por conseguir tráfico? En este artículo, revelaremos las estrategias avanzadas de SEO que están transformando el panorama digital en 2025 y cómo puedes implementarlas para aumentar significativamente tu tráfico orgánico.",
    },
    {
      title: "Estadística Impactante",
      description:
        "Según los últimos estudios, el 68% de las experiencias online comienzan con un motor de búsqueda, y sin embargo, solo el 0.78% de los usuarios de Google hacen clic en resultados de la segunda página. Esto demuestra la vital importancia de posicionarse en los primeros resultados para captar tráfico orgánico. En esta guía detallada, exploraremos las estrategias SEO más efectivas para 2025 que te ayudarán a conseguir esas codiciadas posiciones.",
    },
    {
      title: "Historia Relevante",
      description:
        "Hace tan solo unos meses, Andrea lanzó su blog de nutrición con mucha ilusión, pero a pesar de publicar contenido de calidad regularmente, sus visitas apenas superaban las 50 al día. Frustrada, decidió implementar una estrategia SEO avanzada. Tres meses después, su tráfico orgánico se multiplicó por 20, alcanzando más de 1,000 visitas diarias. En este artículo, te mostraré exactamente cómo puedes replicar estos resultados con las técnicas SEO más efectivas de 2025.",
    },
  ]);

  return (
    <div className="flex flex-col w-full h-full px-8 py-4 gap-8">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100">
        <div className="flex items-center justify-start gap-6">
          <div className="w-1 h-12 bg-orange-200 rounded" />
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-gray-600 text-md">
              Descripción del Blog
            </h2>
            <span className="text-xs text-gray-500 leading-relaxed">
              Crea una introducción impactante que capture la atención de tu
              audiencia y establezca el tono de tu contenido.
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
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-start justify-center gap-3">
              <h3 className="text-xs font-medium text-gray-500">
                Descripción a usar
              </h3>
              <div className="flex flex-col w-full gap-3">
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="border-none bg-gray-50 text-xs text-gray-600 h-32 resize-none"
                  placeholder="Escribe la introducción de tu blog..."
                />

                <div className="flex items-center justify-end w-full gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-gray-100">
                    <span className="text-xs text-gray-600">Palabras:</span>
                    <span
                      className={`text-xs ${wordCount < 40 ? "text-orange-500" : "text-green-600"} font-medium`}
                    >
                      {wordCount}
                    </span>
                    {wordCount < 40 && (
                      <span className="text-xs text-orange-500 ml-1">
                        (mín. 40)
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-gray-100">
                    <span className="text-xs text-gray-600">
                      Tiempo de lectura:
                    </span>
                    <span className="text-xs text-gray-600 font-medium">
                      {readTime} min
                    </span>
                  </div>

                  <div className="flex items-center gap-3 px-3 py-1.5 bg-white rounded-lg border border-gray-100">
                    <span className="text-xs text-gray-600 whitespace-nowrap">
                      Legibilidad:
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className="text-xs font-medium"
                          style={{
                            color:
                              readabilityScore >= 60
                                ? "#16a34a"
                                : readabilityScore >= 40
                                  ? "#ca8a04"
                                  : "#f97316",
                          }}
                        >
                          {readabilityLevel}
                        </span>
                      </div>
                      <div className="h-1.5 bg-gray-200 rounded-full w-full">
                        <div
                          className={`h-1.5 rounded-full ${getReadabilityColor()}`}
                          style={{ width: `${readabilityScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium text-gray-500">
                Vista Previa en Resultados de Búsqueda
              </span>
              <div className="border border-gray-100 rounded-lg p-4 gap-2">
                <h3 className="text-base text-blue-600 font-medium mb-1">
                  30 estrategias SEO probadas para aumentar el tráfico de tu web
                </h3>
                <div className="text-xs text-green-700 mb-1">
                  www.tusitio.com › blog ›{" "}
                  30-estrategias-SEO-probadas-para-aumentar-el-tráfico..
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {description ||
                    "Sin descripción. Añade una introducción para ver cómo aparecerá en los resultados de búsqueda."}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-80 flex-shrink-0">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="text-balance text-xs font-medium text-gray-700">
                Recomendaciones
              </span>
              <IaButton2 />
            </div>
            <div className="flex flex-col gap-3 w-full">
              {generatedDescriptions.map((genDescription, index) => (
                <div
                  key={index}
                  className="relative p-0.5 bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 rounded-lg cursor-pointer transition-all duration-300 overflow-hidden hover:shadow-md"
                  onClick={() => setDescription(genDescription.description)}
                >
                  <div className="flex flex-col gap-2 bg-white p-4 rounded-lg w-full h-full">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-7 h-7 bg-indigo-50 rounded-lg">
                        <BookOpen size={16} className="text-indigo-500" />
                      </div>
                      <h3 className="text-sm text-gray-700 font-medium">
                        {genDescription.title}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-3">
                      {genDescription.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
            <h4 className="text-blue-700 font-medium text-sm mb-3">
              Consejos para una gran introducción:
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Capta la atención con una pregunta, estadística o historia
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Establece el problema que tu blog resolverá
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Incluye tus palabras clave principales
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Mantén párrafos cortos (3-4 líneas)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold text-xs">•</span>
                <span className="text-blue-700 text-xs">
                  Anticipa el valor que obtendrá el lector
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
