import { Label } from "../../ui/input";
import { Button } from "../../ui/button";
import { Select } from "../../ui/select";
import InfoTooltip from "../../ui/tooltip";
import { Textarea } from "../../ui/text-area";
import { IaButton } from "../../ui/ia-button";
import { useState } from "react";
import { BlogProps } from "../../../routes/_layout/(blogs)/blogs.generate";
import { KeywordInput } from "../../ui/keyword";
import {
  X,
  Check,
  Target,
  Popcorn,
  FileText,
  BookOpen,
  Briefcase,
  BadgeAlert,
  PencilRuler,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

interface OptionsProps {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

export function FormConceptBlog({
  step,
  setStep,
  blog,
  handleOnChangeBlog,
}: {
  step: number;
  blog: BlogProps;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  handleOnChangeBlog: () => void;
}) {
  const [animating, setAnimating] = useState<boolean>(false);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [hoveredStyle, setHoveredStyle] = useState<string | null>(null);

  const options: OptionsProps[] = [
    {
      id: "professional",
      name: "Profesional",
      icon: <Briefcase size={15} className="text-blue-500" />,
      color: "bg-blue-100",
      bgColor: "bg-blue-500/5",
    },
    {
      id: "conversational",
      name: "Conversacional",
      icon: <MessageCircle size={15} className="text-green-500" />,
      color: "bg-green-100",
      bgColor: "bg-green-500/5",
    },
    {
      id: "instructive",
      name: "Instructivo",
      icon: <BookOpen size={15} className="text-yellow-500" />,
      color: "bg-yellow-100",
      bgColor: "bg-yellow-500/5",
    },
    {
      id: "informative",
      name: "Informativo",
      icon: <FileText size={15} className="text-orange-500" />,
      color: "bg-orange-100",
      bgColor: "bg-orange-500/5",
    },
    {
      id: "persuasive",
      name: "Persuasivo",
      icon: <Target size={15} className="text-red-500" />,
      color: "bg-red-100",
      bgColor: "bg-red-500/5",
    },
    {
      id: "entertaining",
      name: "Entretenido",
      icon: <Popcorn size={15} className="text-purple-500" />,
      color: "bg-purple-100",
      bgColor: "bg-purple-500/5",
    },
    {
      id: "creative",
      name: "Creativo",
      icon: <PencilRuler size={15} className="text-pink-500" />,
      color: "bg-pink-100",
      bgColor: "bg-pink-500/5",
    },
    {
      id: "formal",
      name: "Formal",
      icon: <BadgeAlert size={15} className="text-gray-500" />,
      color: "bg-gray-100",
      bgColor: "bg-gray-500/5",
    },
  ];

  const handleStyleSelect = (styleId: string) => {
    setAnimating(true);
    setSelectedStyle(styleId);

    setTimeout(() => {
      setAnimating(false);
    }, 600);
  };

  const getStyleButtonClass = (styleId: string) => {
    if (selectedStyle === styleId) {
      return "bg-indigo-50";
    }
    return "bg-white hover:bg-gray-50";
  };

  return (
    <div className="flex flex-col w-full h-full px-8 py-4 gap-10">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100">
        <div className="flex items-center justify-start gap-6">
          <div className="w-1 h-12 bg-yellow-200 rounded" />
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-gray-600 text-md">
              Concepto del contenido
            </h2>
            <span className="text-xs text-gray-500 leading-relaxed">
              Establece el núcleo conceptual de tu blog para crear contenido de
              alto impacto que resuene con tu audiencia y mejore el
              posicionamiento SEO.
            </span>
          </div>
        </div>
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
      <div className="flex items-center justify-between gap-10 w-full h-full">
        {/* LEFT SIDE */}
        <div className="flex-3 flex flex-col h-full w-full gap-8">
          <div className="w-full">
            <div className="flex items-center gap-2">
              <Label className="text-xs">Describe tu blog *</Label>
              <InfoTooltip message="Un buen concepto explica claramente el propósito y enfoque del blog, ayudando a generar contenido más relevante." />
            </div>
            <div className="relative flex gap-2">
              <div className="relative flex flex-col w-full items-end gap-2">
                {blog.concept.length >= 30 && <IaButton />}
                <Textarea
                  value={blog.concept}
                  name="concept"
                  onChange={handleOnChangeBlog}
                  className="border-none bg-gray-50 text-xs text-gray-00 h-32 resize-none"
                  placeholder="Escribe tu concepto..."
                />
                <span className="flex items-center gap-3 text-xs text-gray-500">
                  {blog.concept.length >= 30 ? (
                    <Check
                      size={15}
                      className="text-green-500 p-0.5 bg-green-100 rounded-full"
                    />
                  ) : (
                    <X
                      size={15}
                      className="text-red-500 p-0.5 bg-red-100 rounded-full"
                    />
                  )}
                  Se necesitan 30 palabras mínimas para la ayuda de IA
                </span>
              </div>
            </div>
          </div>
          <div className="w-full grid grid-cols-3 gap-10">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <Label className="text-xs">Categoría *</Label>
                <InfoTooltip message="Categoría principal del blog, ayudando a generar contenido más relevante." />
              </div>
              <Select
                placeholder="Seleccionar una categoría"
                options={[]}
                className="bg-gray-50 text-xs w-full p-0.5"
              />
            </div>
            <KeywordInput
              onAddKeyword={() => {}}
              onRemoveKeyword={() => {}}
              keywords={[]}
              placeholder="Agregar keywords (opcional)..."
              label="Keywords para Contenido"
            />
          </div>
        </div>
        {/* RIGHT SIDE */}
        <div className="flex-1 flex flex-col gap-4 h-full w-full rounded-lg p-4">
          <div className="flex items-center justify-start bg-white px-4 py-2 rounded-lg gap-4">
            <p className="text-sm font-semibold text-gray-500">Tono y estilo</p>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleStyleSelect(option.id)}
                onMouseEnter={() => setHoveredStyle(option.id)}
                onMouseLeave={() => setHoveredStyle(null)}
                className={`
                  relative flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200
                  ${getStyleButtonClass(option.id)}
                  text-left cursor-pointer overflow-hidden
                `}
              >
                <div className="flex items-center justify-between w-full relative z-10">
                  <div
                    className={`
                      flex items-center gap-3 transition-transform duration-300 ease-in-out
                      ${hoveredStyle === option.id ? "transform translate-x-2" : ""}
                    `}
                  >
                    <div
                      className={`flex items-center justify-center p-1 rounded-lg ${option.color}`}
                    >
                      {option.icon}
                    </div>
                    <span
                      className={`text-xs font-medium ${selectedStyle === option.id ? "text-indigo-600" : "text-gray-600"}`}
                    >
                      {option.name}
                    </span>
                  </div>
                </div>

                {selectedStyle === option.id && (
                  <>
                    <div
                      className={`
                        absolute inset-0 transition-all duration-500 ease-in-out
                        ${animating ? "scale-105 opacity-0" : "scale-100 opacity-100"}
                        ${option.bgColor}
                      `}
                    />
                  </>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
