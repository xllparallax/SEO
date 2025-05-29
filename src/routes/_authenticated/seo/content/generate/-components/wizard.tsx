import { useState, useEffect } from "react";
import {
  Eye,
  Check,
  Lightbulb,
  LetterText,
  CaseSensitive,
  LayoutPanelTop,
  TableOfContents,
} from "lucide-react";

interface WizardStep {
  id: number;
  name: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  disabled?: boolean;
}

interface Props {
  step: number;
  setStep: (step: number) => void;
}

export function WizardBlog({ step, setStep }: Props): JSX.Element {
  const [animating, setAnimating] = useState(false);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [previousStep, setPreviousStep] = useState<number>(step);
  const [animatingCheck, setAnimatingCheck] = useState<number | null>(null);

  const steps: WizardStep[] = [
    {
      id: 1,
      name: "Deifinir keyword e intención",
      icon: <Lightbulb size={15} className="text-yellow-500" />,
      color: "bg-yellow-100",
      bgColor: "bg-yellow-500/5",
      disabled: false,
    },
    {
      id: 2,
      name: "Elegir estructura",
      icon: <CaseSensitive size={15} className="text-indigo-500" />,
      color: "bg-indigo-100",
      bgColor: "bg-indigo-500/5",
      disabled: true,
    },
    {
      id: 3,
      name: "Introducción",
      icon: <LetterText size={15} className="text-orange-500" />,
      color: "bg-orange-100",
      bgColor: "bg-orange-500/5",
      disabled: true,
    },
    {
      id: 4,
      name: "Estructura",
      icon: <LayoutPanelTop size={15} className="text-purple-500" />,
      color: "bg-purple-100",
      bgColor: "bg-purple-500/5",
      disabled: true,
    },
    {
      id: 5,
      name: "Contenido",
      icon: <TableOfContents size={15} className="text-cyan-500" />,
      color: "bg-cyan-100",
      bgColor: "bg-cyan-500/5",
      disabled: true,
    },
    {
      id: 6,
      name: "Vista previa",
      icon: <Eye size={15} className="text-emerald-500" />,
      color: "bg-emerald-100",
      bgColor: "bg-emerald-500/5",
      disabled: true,
    },
  ];

  useEffect(() => {
    if (step > previousStep) {
      setAnimatingCheck(previousStep);

      setTimeout(() => {
        setAnimatingCheck(null);
      }, 800);
    }

    setPreviousStep(step);
  }, [step, previousStep]);

  const handleChange = (value: number) => {
    if (value !== step) {
      setAnimating(true);
      setStep(value);

      setTimeout(() => {
        setAnimating(false);
      }, 600);
    }
  };

  const renderIcon = (wizardStep: WizardStep) => {
    if (wizardStep.id < step) {
      const isAnimatingCheck = animatingCheck === wizardStep.id;

      return (
        <Check
          size={15}
          className={`
            text-green-500
            ${isAnimatingCheck ? "animate-check-mark" : ""}
          `}
        />
      );
    }
    return wizardStep.icon;
  };

  const getIconBgColor = (wizardStep: WizardStep) => {
    if (wizardStep.id < step) {
      const isAnimatingCheck = animatingCheck === wizardStep.id;

      return isAnimatingCheck
        ? "bg-green-100 animate-check-bg"
        : "bg-green-100";
    }
    if (step === wizardStep.id) {
      return wizardStep.color;
    }
    return "bg-gray-50";
  };

  return (
    <div className="sticky top-0 flex flex-col w-full md:w-[15%] h-auto bg-white rounded-lg p-4 gap-4 overflow-hidden">
      <style>{`
        @keyframes checkMark {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          40% {
            transform: scale(1.2);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes checkBg {
          0% {
            background-color: rgba(134, 239, 172, 0.1);
          }
          50% {
            background-color: rgba(134, 239, 172, 0.7);
          }
          100% {
            background-color: rgba(134, 239, 172, 0.5);
          }
        }

        .animate-check-mark {
          animation: checkMark 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-check-bg {
          animation: checkBg 0.8s ease-out forwards;
        }
      `}</style>

      {steps.map((wizardStep) => (
        <button
          key={wizardStep.id}
          onClick={() => handleChange(wizardStep.id)}
          onMouseEnter={() => setHoveredStep(wizardStep.id)}
          onMouseLeave={() => setHoveredStep(null)}
          className={`
            relative flex items-center w-full px-4 py-2 rounded-lg transition-all duration-300 ease-in-out
            ${
              step === wizardStep.id
                ? "bg-indigo-50 hover:bg-indigo-100"
                : "bg-transparent hover:bg-gray-50"
            }
            text-left outline-none focus:outline-none border-0 cursor-pointer
          `}
        >
          <div
            className={`
              flex items-center gap-4 z-10 w-full transition-transform duration-300
              ${hoveredStep === wizardStep.id ? "transform translate-x-2" : ""}
            `}
          >
            <div
              className={`
                flex items-center justify-center p-1 rounded-lg transition-all duration-300
                ${getIconBgColor(wizardStep)}
              `}
            >
              {renderIcon(wizardStep)}
            </div>
            <span
              className={`
                text-xs transition-all duration-300
                ${
                  wizardStep.id < step
                    ? `text-green-600 font-medium ${
                        animatingCheck === wizardStep.id ? "animate-pulse" : ""
                      }`
                    : step === wizardStep.id
                    ? "text-indigo-600 font-medium"
                    : "text-gray-700"
                }
              `}
            >
              {wizardStep.name}
            </span>
          </div>

          {step === wizardStep.id && (
            <div
              className={`
                absolute inset-0 rounded-lg transition-all duration-500 ease-in-out
                ${animating ? "scale-105 opacity-0" : "scale-100 opacity-100"}
                ${wizardStep.bgColor}
              `}
            />
          )}
        </button>
      ))}
    </div>
  );
}
