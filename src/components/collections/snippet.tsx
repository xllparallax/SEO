import React, { useState } from "react";
import {
  Plus,
  Trash,
  Sparkles,
  X,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
} from "lucide-react";

type SnippetData = {
  title: string;
  introduction: string;
  content: {
    subtitle: string;
    paragraph: string;
    list?: {
      type: string;
      items: string[];
    };
  }[];
  conclusion: string;
  frequently_asked_questions: {
    question: string;
    answer: string;
  }[];
};

interface SnippetProps {
  data: SnippetData;
  onEdit: (field: keyof SnippetData, value: any) => void;
}

interface AIDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (suggestion: any) => void;
  type:
    | "section"
    | "question"
    | "item"
    | "title"
    | "introduction"
    | "conclusion";
  context?: string;
  sectionIndex?: number;
}

const AIDialog: React.FC<AIDialogProps> = ({
  isOpen,
  onClose,
  onSelect,
  type,
  context,
  sectionIndex,
}) => {
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState<string>("");
  const [refinementPrompt, setRefinementPrompt] = useState<string>("");

  React.useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      // Simulación de llamada a la API
      setTimeout(() => {
        if (type === "section") {
          setSuggestions([
            {
              subtitle: "Beneficios principales",
              paragraph:
                "Descubre las ventajas más destacadas que ofrece este producto/servicio.",
              list: {
                type: "ul",
                items: [
                  "Mayor eficiencia",
                  "Ahorro de costos",
                  "Facilidad de uso",
                ],
              },
            },
            {
              subtitle: "Características técnicas",
              paragraph:
                "Análisis detallado de las especificaciones técnicas más relevantes.",
              list: {
                type: "ul",
                items: [
                  "Especificación 1",
                  "Especificación 2",
                  "Especificación 3",
                ],
              },
            },
          ]);
        } else if (type === "question") {
          setSuggestions([
            {
              question: "¿Cuáles son los beneficios principales?",
              answer:
                "Los beneficios principales incluyen mayor eficiencia, reducción de costos y facilidad de implementación.",
            },
            {
              question: "¿Cómo se compara con otras alternativas?",
              answer:
                "En comparación con otras opciones, ofrece mejor rendimiento y más características avanzadas.",
            },
          ]);
        } else if (type === "item") {
          setSuggestions([
            "Mejora significativa en el rendimiento del sistema",
            "Reducción del tiempo de implementación en un 50%",
            "Integración seamless con herramientas existentes",
          ]);
        } else if (type === "title") {
          setSuggestions([
            "Guía Completa: Optimización SEO para E-commerce 2024",
            "Estrategias Avanzadas de Marketing Digital",
            "Manual Definitivo de Ventas Online",
          ]);
        } else if (type === "introduction") {
          setSuggestions([
            "Descubre las últimas tendencias y estrategias para optimizar tu presencia online. Esta guía te proporcionará las herramientas necesarias para destacar en el competitivo mundo del e-commerce.",
            "En este completo manual, exploraremos las técnicas más efectivas para mejorar tu visibilidad en buscadores y aumentar las conversiones de tu tienda online.",
            "Aprende a implementar estrategias probadas que han ayudado a cientos de negocios a multiplicar sus ventas online y construir una presencia digital sólida.",
          ]);
        } else if (type === "conclusion") {
          setSuggestions([
            "La implementación de estas estrategias te permitirá alcanzar tus objetivos de negocio y destacar en el mercado digital. Recuerda mantener un enfoque constante en la optimización y adaptación a las nuevas tendencias.",
            "Al seguir esta guía, estarás bien equipado para enfrentar los desafíos del comercio electrónico y maximizar el potencial de tu negocio online.",
            "Con estas herramientas y conocimientos, podrás construir una presencia online sólida y sostenible que genere resultados tangibles para tu negocio.",
          ]);
        }
        setIsLoading(false);
      }, 1500);
    }
  }, [isOpen, type, context, feedback]);

  const handleRefinement = () => {
    setFeedback(refinementPrompt);
    setRefinementPrompt("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">
            {type === "section"
              ? "Sugerir nueva sección"
              : type === "question"
                ? "Sugerir nueva pregunta"
                : type === "item"
                  ? "Sugerir nuevo ítem"
                  : type === "title"
                    ? "Sugerir título"
                    : type === "introduction"
                      ? "Sugerir introducción"
                      : "Sugerir conclusión"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare size={16} className="text-indigo-600" />
            <span className="text-sm text-gray-600">Contexto actual</span>
          </div>
          <p className="text-sm bg-gray-50 p-3 rounded-md">
            {context ||
              "Generando sugerencias basadas en el contenido existente..."}
          </p>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={refinementPrompt}
              onChange={(e) => setRefinementPrompt(e.target.value)}
              placeholder="Escribe instrucciones específicas para refinar las sugerencias..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button
              onClick={handleRefinement}
              disabled={!refinementPrompt}
              className={`px-4 py-2 rounded-md flex items-center gap-2 ${
                refinementPrompt
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              <RefreshCw size={16} />
              Refinar
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-500 border-t-transparent"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 hover:bg-gray-50"
              >
                {type === "section" && (
                  <>
                    <h4 className="font-medium mb-2">{suggestion.subtitle}</h4>
                    <p className="text-sm text-gray-600 mb-2">
                      {suggestion.paragraph}
                    </p>
                    {suggestion.list && (
                      <ul className="list-disc list-inside text-sm text-gray-600">
                        {suggestion.list.items.map(
                          (item: string, i: number) => (
                            <li key={i}>{item}</li>
                          )
                        )}
                      </ul>
                    )}
                  </>
                )}
                {type === "question" && (
                  <>
                    <h4 className="font-medium mb-2">{suggestion.question}</h4>
                    <p className="text-sm text-gray-600">{suggestion.answer}</p>
                  </>
                )}
                {(type === "item" ||
                  type === "title" ||
                  type === "introduction" ||
                  type === "conclusion") && (
                  <p className="text-sm text-gray-600">{suggestion}</p>
                )}
                <div className="flex justify-between items-center mt-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onSelect(suggestion)}
                      className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 flex items-center gap-1"
                    >
                      <ThumbsUp size={14} />
                      Usar esta sugerencia
                    </button>
                    <button
                      onClick={() =>
                        setFeedback("Esta sugerencia no es relevante porque...")
                      }
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 flex items-center gap-1"
                    >
                      <ThumbsDown size={14} />
                      No es relevante
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export function Snippet({ data, onEdit }: SnippetProps) {
  const [aiDialog, setAIDialog] = useState<{
    isOpen: boolean;
    type:
      | "section"
      | "question"
      | "item"
      | "title"
      | "introduction"
      | "conclusion";
    context?: string;
    sectionIndex?: number;
  } | null>(null);

  const handleAIDialogOpen = (
    type:
      | "section"
      | "question"
      | "item"
      | "title"
      | "introduction"
      | "conclusion",
    sectionIndex?: number
  ) => {
    let context = "";

    if (type === "section") {
      context = `Título actual: "${data.title}"\nIntroducción: "${data.introduction}"\nSecciones existentes: ${data.content.map((s) => s.subtitle).join(", ")}`;
    } else if (type === "question") {
      context = `Preguntas existentes: ${data.frequently_asked_questions.map((faq) => faq.question).join(", ")}`;
    } else if (type === "item" && typeof sectionIndex === "number") {
      const section = data.content[sectionIndex];
      context = `Sección: "${section.subtitle}"\nContenido: "${section.paragraph}"\nItems existentes: ${section.list?.items.join(", ")}`;
    } else if (type === "title") {
      context = `Introducción actual: "${data.introduction}"\nContenido: ${data.content.map((s) => s.subtitle).join(", ")}`;
    } else if (type === "introduction") {
      context = `Título: "${data.title}"\nSecciones: ${data.content.map((s) => s.subtitle).join(", ")}`;
    } else if (type === "conclusion") {
      context = `Título: "${data.title}"\nIntroducción: "${data.introduction}"\nSecciones: ${data.content.map((s) => s.subtitle).join(", ")}`;
    }

    setAIDialog({
      isOpen: true,
      type,
      context,
      sectionIndex,
    });
  };

  const handleAISelection = (suggestion: any) => {
    if (!aiDialog) return;

    if (aiDialog.type === "section") {
      onEdit("content", [...data.content, suggestion]);
    } else if (aiDialog.type === "question") {
      onEdit("frequently_asked_questions", [
        ...data.frequently_asked_questions,
        suggestion,
      ]);
    } else if (
      aiDialog.type === "item" &&
      typeof aiDialog.sectionIndex === "number"
    ) {
      const newContent = [...data.content];
      newContent[aiDialog.sectionIndex].list!.items.push(suggestion);
      onEdit("content", newContent);
    } else if (
      aiDialog.type === "title" ||
      aiDialog.type === "introduction" ||
      aiDialog.type === "conclusion"
    ) {
      onEdit(aiDialog.type, suggestion);
    }

    setAIDialog(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="block text-sm font-medium text-gray-700">
          Título del Snippet
        </label>
        <button
          onClick={() => handleAIDialogOpen("title")}
          className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
        >
          <Sparkles size={16} />
          Sugerir con IA
        </button>
      </div>
      <input
        type="text"
        value={data.title}
        onChange={(e) => onEdit("title", e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
      />

      <div className="flex justify-between items-center mt-4 mb-1">
        <label className="block text-sm font-medium text-gray-700">
          Introducción
        </label>
        <button
          onClick={() => handleAIDialogOpen("introduction")}
          className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
        >
          <Sparkles size={16} />
          Sugerir con IA
        </button>
      </div>
      <textarea
        rows={3}
        value={data.introduction}
        onChange={(e) => onEdit("introduction", e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
      />

      <div className="mt-4">
        <h3 className="text-lg font-semibold">Contenido</h3>
        {data.content.map((section, index) => (
          <div key={index} className="mt-2 p-4 bg-gray-100 rounded-lg">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">
                Subtítulo
              </label>
              <button
                onClick={() => {
                  const newContent = [...data.content];
                  const currentSection = newContent[index];
                  handleAIDialogOpen("section", index);
                }}
                className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
              >
                <Sparkles size={16} />
                Sugerir con IA
              </button>
            </div>
            <input
              type="text"
              value={section.subtitle}
              onChange={(e) => {
                const newContent = [...data.content];
                newContent[index].subtitle = e.target.value;
                onEdit("content", newContent);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />

            <label className="block text-sm font-medium text-gray-700 mt-2 mb-1">
              Texto
            </label>
            <textarea
              rows={2}
              value={section.paragraph}
              onChange={(e) => {
                const newContent = [...data.content];
                newContent[index].paragraph = e.target.value;
                onEdit("content", newContent);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />

            {section.list && (
              <div className="mt-2">
                <label className="block text-sm font-medium text-gray-700">
                  Lista
                </label>
                {section.list.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const newContent = [...data.content];
                        newContent[index].list!.items[i] = e.target.value;
                        onEdit("content", newContent);
                      }}
                      className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <button
                      onClick={() => {
                        const newContent = [...data.content];
                        newContent[index].list!.items.splice(i, 1);
                        onEdit("content", newContent);
                      }}
                      className="text-red-500 text-xs"
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                ))}

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => {
                      const newContent = [...data.content];
                      newContent[index].list!.items.push("");
                      onEdit("content", newContent);
                    }}
                    className="px-2 py-1 bg-gray-300 rounded-lg text-sm font-medium text-gray-800 hover:bg-gray-400 flex gap-2 items-center"
                  >
                    <Plus size={16} />
                    Manual
                  </button>
                  <button
                    onClick={() => handleAIDialogOpen("item", index)}
                    className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
                  >
                    <Sparkles size={16} />
                    Sugerir con IA
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() =>
            onEdit("content", [
              ...data.content,
              { subtitle: "", paragraph: "", list: { type: "ul", items: [] } },
            ])
          }
          className="px-4 py-2 bg-gray-300 rounded-lg text-sm font-medium text-gray-800 hover:bg-gray-400 flex gap-2 items-center"
        >
          <Plus size={16} />
          Manual
        </button>
        <button
          onClick={() => handleAIDialogOpen("section")}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
        >
          <Sparkles size={16} />
          Sugerir con IA
        </button>
      </div>

      <div className="flex justify-between items-center mt-6 mb-1">
        <label className="block text-sm font-medium text-gray-700">
          Conclusión
        </label>
        <button
          onClick={() => handleAIDialogOpen("conclusion")}
          className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
        >
          <Sparkles size={16} />
          Sugerir con IA
        </button>
      </div>
      <textarea
        rows={3}
        value={data.conclusion}
        onChange={(e) => onEdit("conclusion", e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
      />

      <div className="mt-4 mb-1">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Preguntas Frecuentes</h3>
        </div>
        {data.frequently_asked_questions.map((faq, index) => (
          <div key={index} className="mt-2 p-4 bg-gray-100 rounded-lg">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-medium text-gray-700">
                Pregunta
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const newFAQs = [...data.frequently_asked_questions];
                    newFAQs.splice(index, 1);
                    onEdit("frequently_asked_questions", newFAQs);
                  }}
                  className="text-red-500 text-xs"
                >
                  <Trash size={16} />
                </button>
                <button
                  onClick={() => handleAIDialogOpen("question")}
                  className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
                >
                  <Sparkles size={16} />
                  Sugerir con IA
                </button>
              </div>
            </div>
            <input
              type="text"
              value={faq.question}
              onChange={(e) => {
                const newFAQs = [...data.frequently_asked_questions];
                newFAQs[index].question = e.target.value;
                onEdit("frequently_asked_questions", newFAQs);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />

            <label className="block text-sm font-medium text-gray-700 mt-2">
              Respuesta
            </label>
            <textarea
              rows={2}
              value={faq.answer}
              onChange={(e) => {
                const newFAQs = [...data.frequently_asked_questions];
                newFAQs[index].answer = e.target.value;
                onEdit("frequently_asked_questions", newFAQs);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        ))}

        <div className="flex gap-2 mt-4">
          <button
            onClick={() =>
              onEdit("frequently_asked_questions", [
                ...data.frequently_asked_questions,
                { question: "", answer: "" },
              ])
            }
            className="px-4 py-2 bg-gray-300 rounded-lg text-sm font-medium text-gray-800 hover:bg-gray-400 flex gap-2 items-center"
          >
            <Plus size={16} />
            Manual
          </button>
          <button
            onClick={() => handleAIDialogOpen("question")}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
          >
            <Sparkles size={16} />
            Sugerir con IA
          </button>
        </div>
      </div>

      {aiDialog && (
        <AIDialog
          isOpen={aiDialog.isOpen}
          onClose={() => setAIDialog(null)}
          onSelect={handleAISelection}
          type={aiDialog.type}
          context={aiDialog.context}
          sectionIndex={aiDialog.sectionIndex}
        />
      )}
    </div>
  );
}
