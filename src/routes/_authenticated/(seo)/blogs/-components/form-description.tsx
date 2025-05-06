import { FormGenerateBlogProps } from "./form-generate";
import { BookOpen, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useBlogGenerador } from "../-hooks/use-blog-generator";
import { Button } from "../../../../../components/ui/button";
import { Textarea } from "../../../../../components/ui/text-area";
import { IaButton2 } from "../../../../../components/ia-button";

export function FormDescriptionBlog({
  blog,
  handleOnChangeBlog,
  step,
  setStep,
}: FormGenerateBlogProps) {
  const { descriptionGenerator } = useBlogGenerador();

  const [wordCount, setWordCount] = useState(0);
  const [readTime, setReadTime] = useState(0);
  const [readabilityScore, setReadabilityScore] = useState(0);
  const [readabilityLevel, setReadabilityLevel] = useState("");

  const [generatedDescriptions, setGeneratedDescriptions] = useState<
    Array<{
      id: number;
      type: string;
      description: string;
    }>
  >([]);

  const isRequestingRef = useRef(false);
  const currentRequestSignatureRef = useRef<string | null>(null);

  useEffect(() => {
    if (!blog.concept || !blog.title) return;

    const requestSignature = `${blog.concept.substring(
      0,
      100
    )}_${blog.title.substring(0, 50)}`;

    if (isRequestingRef.current) return;

    if (requestSignature === currentRequestSignatureRef.current) return;

    isRequestingRef.current = true;

    const fetchDescriptions = async () => {
      try {
        const response = await descriptionGenerator.mutateAsync({
          concept: blog.concept,
          title: blog.title,
        });

        if (response?.descriptionsData?.descriptions?.length > 0) {
          setGeneratedDescriptions(response.descriptionsData.descriptions);

          if (!blog.description || blog.description.trim() === "") {
            handleOnChangeBlog({
              name: "description",
              value: response.descriptionsData.descriptions[0].description,
            });
          }

          currentRequestSignatureRef.current = requestSignature;
        }
      } catch (error) {
        console.error("Error al generar descripciones:", error);
      } finally {
        isRequestingRef.current = false;
      }
    };

    fetchDescriptions();
  }, [
    blog.concept,
    blog.title,
    handleOnChangeBlog,
    descriptionGenerator,
    blog.description,
  ]);

  useEffect(() => {
    const words = blog.description.trim().split(/\s+/).filter(Boolean);
    setWordCount(words.length);

    const minutes = Math.max(1, Math.ceil(words.length / 225));
    setReadTime(minutes);

    const avgWordLength =
      words.length > 0 ? words.join("").length / words.length : 0;
    const sentences = blog.description.split(/[.!?]+/).filter(Boolean);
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
  }, [blog.description]);

  const getReadabilityColor = () => {
    if (readabilityScore >= 80) return "bg-green-500";
    if (readabilityScore >= 60) return "bg-green-400";
    if (readabilityScore >= 40) return "bg-yellow-400";
    if (readabilityScore >= 20) return "bg-orange-400";
    return "bg-red-500";
  };

  // const regenerateDescriptions = async () => {
  //   if (!blog.concept || !blog.title || isRequestingRef.current) return;

  //   isRequestingRef.current = true;

  //   try {
  //     const response = await descriptionGenerator.mutateAsync({
  //       concept: blog.concept,
  //       title: blog.title,
  //     });

  //     if (response?.descriptionsData?.descriptions?.length > 0) {
  //       setGeneratedDescriptions(response.descriptionsData.descriptions);
  //     }
  //   } catch (error) {
  //     console.error("Error al regenerar descripciones:", error);
  //   } finally {
  //     isRequestingRef.current = false;
  //   }
  // };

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
                  name="description"
                  value={blog.description}
                  onChange={handleOnChangeBlog}
                  className="border-none bg-gray-50 text-xs text-gray-600 h-32 resize-none"
                  placeholder="Escribe la introducción de tu blog..."
                />

                <div className="flex items-center justify-end w-full gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-gray-100">
                    <span className="text-xs text-gray-600">Palabras:</span>
                    <span
                      className={`text-xs ${
                        wordCount < 40 ? "text-orange-500" : "text-green-600"
                      } font-medium`}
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
                  {blog.title}
                </h3>
                <div className="text-xs text-green-700 mb-1">
                  www.tusitio.com › blog ›{" "}
                  {blog.title
                    ? blog.title
                        .replace(/\s+/g, "-")
                        .toLowerCase()
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                    : "sin-titulo"}
                </div>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {blog.description ||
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
              <div className="flex items-center gap-2">
                <IaButton2 />
              </div>
            </div>
            <div className="flex flex-col gap-3 w-full">
              {descriptionGenerator.isPending &&
              generatedDescriptions.length === 0 ? (
                <div className="flex flex-col gap-4 py-2">
                  <div className="flex items-center justify-center mb-2">
                    <div className="ml-2 flex space-x-1">
                      <span className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"></span>
                      <span
                        className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"
                        style={{ animationDelay: "300ms" }}
                      ></span>
                      <span
                        className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse"
                        style={{ animationDelay: "600ms" }}
                      ></span>
                    </div>
                  </div>

                  {[1, 2, 3, 4, 5].map((_, index) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm"
                      style={{
                        opacity: 0,
                        transform: "translateY(8px)",
                        animation: `fadeIn 0.4s ease-out forwards ${
                          index * 0.08
                        }s`,
                      }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center">
                          <BookOpen size={16} className="text-indigo-500" />
                        </div>
                        <div className="w-[80%] h-4 bg-gray-50 rounded-md overflow-hidden">
                          <div
                            className="h-full bg-indigo-50"
                            style={{
                              width: "30%",
                              animation: `loadingBar 2s infinite ease-in-out ${
                                index * 0.1
                              }s`,
                            }}
                          ></div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="w-[100%] h-2 bg-gray-50 rounded-md"></div>
                        <div className="w-[85%] h-2 bg-gray-50 rounded-md"></div>
                        <div className="w-[65%] h-2 bg-gray-50 rounded-md"></div>
                      </div>
                    </div>
                  ))}

                  <style>{`
                    @keyframes fadeIn {
                      to {
                        opacity: 1;
                        transform: translateY(0);
                      }
                    }

                    @keyframes loadingBar {
                      0% {
                        width: 0%;
                        opacity: 0.5;
                      }
                      50% {
                        width: 50%;
                        opacity: 0.8;
                      }
                      100% {
                        width: 100%;
                        opacity: 0.5;
                      }
                    }
                  `}</style>
                </div>
              ) : generatedDescriptions.length > 0 ? (
                generatedDescriptions.map((desc, index) => (
                  <div
                    key={index}
                    className="relative p-0.5 bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 rounded-lg cursor-pointer transition-all duration-300 overflow-hidden hover:shadow-md"
                    onClick={() => {
                      handleOnChangeBlog({
                        name: "description",
                        value: desc.description,
                      });
                    }}
                  >
                    <div className="flex flex-col gap-2 bg-white p-4 rounded-lg w-full h-full">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-7 h-7 bg-indigo-50 rounded-lg">
                          <BookOpen size={16} className="text-indigo-500" />
                        </div>
                        <h3 className="text-xs text-gray-700 font-medium">
                          {desc.type}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-3">
                        {desc.description}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6">
                  <p className="text-sm text-gray-500">
                    {descriptionGenerator.isError
                      ? "Error al generar descripciones. Intenta de nuevo."
                      : "No hay descripciones generadas aún."}
                  </p>
                </div>
              )}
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
