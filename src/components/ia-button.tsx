import { useEffect, useRef, useState } from "react";
import {
  Check,
  Globe,
  Loader2,
  RefreshCcw,
  Search,
  Sparkle,
} from "lucide-react";
import { Button } from "./ui/button";

interface IaButtonProps {
  onClick?: () => void;
  isLoading?: boolean;
  onSuccess?: boolean;
  generatedText?: string;
  onAccept?: () => void;
  onClose?: () => void;
}

export function IaButton({
  text,
  className,
  onClick,
}: {
  text?: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        relative p-0.5
        bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500
        hover:from-indigo-500 hover:via-purple-600 hover:to-pink-600
        rounded-full
        transition-all duration-300 cursor-pointer
        ${className || ""}
      `}
      style={{
        boxShadow:
          "0 4px 6px -1px rgba(99, 102, 241, 0.2), 0 2px 4px -1px rgba(139, 92, 246, 0.1)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 15px 20px -5px rgba(99, 102, 241, 0.25), 0 8px 8px -5px rgba(139, 92, 246, 0.3), 0 0 10px 2px rgba(236, 72, 153, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 4px 6px -1px rgba(99, 102, 241, 0.2), 0 2px 4px -1px rgba(139, 92, 246, 0.1)";
      }}
    >
      <div className="flex items-center justify-center gap-2 px-3 py-2 bg-white rounded-full">
        <Sparkle size={14} className="text-purple-500" />
        {text && (
          <span className="text-xs font-medium text-indigo-600">{text}</span>
        )}
      </div>
    </button>
  );
}

export function IaButtonAbsolute({
  onClick,
  isLoading = false,
  onSuccess = false,
  generatedText = "",
  onAccept,
  onClose,
}: IaButtonProps) {
  const resultRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLParagraphElement>(null);

  const [textIndex, setTextIndex] = useState(0);
  const [searchStep, setSearchStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [textComplete, setTextComplete] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [showSearchAnimation, setShowSearchAnimation] = useState(false);

  const [shouldShowText, setShouldShowText] = useState(false);

  useEffect(() => {
    if (isLoading) {
      setShowResult(true);
      setShowSearchAnimation(true);
      setShouldShowText(false);
      setTextComplete(false);
      setDisplayedText("");
      setTextIndex(0);
    }
  }, [isLoading]);

  useEffect(() => {
    if (onSuccess && generatedText && showSearchAnimation) {
      const timer = setTimeout(() => {
        setShowSearchAnimation(false);
        setShouldShowText(true);
        setTextIndex(0);
        setDisplayedText("");
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [onSuccess, generatedText, showSearchAnimation]);

  useEffect(() => {
    if (showSearchAnimation) {
      const timer = setTimeout(() => {
        if (searchStep < 3) {
          setSearchStep((prev) => prev + 1);
        } else {
          setSearchStep(0);
        }
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [searchStep, showSearchAnimation]);

  useEffect(() => {
    if (shouldShowText && textIndex < generatedText.length) {
      const timer = setTimeout(() => {
        const nextChar = generatedText[textIndex];
        let newText = displayedText + nextChar;

        if (
          nextChar === " " &&
          textIndex > 0 &&
          generatedText[textIndex - 1] === "."
        ) {
          newText = newText.slice(0, -1) + "\n\n";
        }

        setDisplayedText(newText);
        setTextIndex(textIndex + 1);

        if (textIndex === generatedText.length - 1) {
          setTextComplete(true);
        }
      }, 15);

      return () => clearTimeout(timer);
    }
  }, [shouldShowText, textIndex, generatedText, displayedText]);

  useEffect(() => {
    if (textContainerRef.current && resultRef.current) {
      resultRef.current.scrollTop = textContainerRef.current.scrollHeight;
    }
  }, [displayedText]);

  const resetState = () => {
    setShowResult(false);
    setShowSearchAnimation(false);
    setShouldShowText(false);
    setDisplayedText("");
    setTextIndex(0);
    setTextComplete(false);

    if (onClose) {
      onClose();
    }
  };

  const handleClose = () => {
    resetState();
  };

  const handleAccept = () => {
    if (onAccept) {
      onAccept();
    }
    resetState();
  };

  const renderSearchAnimation = () => {
    return (
      <div className="p-4 flex flex-col items-start space-y-4 min-h-[150px]">
        <div className="w-full rounded-full border border-gray-200 bg-white px-4 py-2 flex items-center mb-4">
          <Search size={14} className="text-indigo-500 mr-2" />
          <div className="relative flex-1 h-4">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 rounded-lg"></div>
            <div
              className="absolute top-0 left-0 h-full bg-white rounded-lg"
              style={{
                width: `${100 - Math.min(searchStep * 30, 95)}%`,
                transition: "width 0.5s ease-in-out",
              }}
            ></div>
          </div>
        </div>

        <div className="w-full flex flex-col space-y-2">
          <div
            className={`w-1/2 h-5 bg-indigo-200 rounded-lg transition-all duration-500 ease-in-out ${
              searchStep >= 1
                ? "opacity-100"
                : "opacity-0 transform translate-y-2"
            }`}
          ></div>

          <div
            className={`w-full h-24 px-3 py-2 border border-gray-100 rounded-lg flex flex-col justify-center space-y-2 transition-all duration-500 ease-in-out ${
              searchStep >= 2
                ? "opacity-100"
                : "opacity-0 transform translate-y-2"
            }`}
          >
            <div className="w-2/3 h-3 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-lg"></div>
            <div className="w-5/6 h-3 bg-gray-200 rounded-lg"></div>
            <div className="w-full h-8 mt-1 flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-300 to-purple-300"></div>
              </div>
              <div className="w-1/3 h-3 bg-gray-200 rounded-lg"></div>
            </div>
          </div>

          <div
            className={`w-full h-20 px-3 py-2 border border-gray-100 rounded-lg flex flex-col justify-center space-y-2 transition-all duration-500 ease-in-out ${
              searchStep >= 3
                ? "opacity-100"
                : "opacity-0 transform translate-y-2"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <div className="w-3/4 h-3 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg"></div>
            <div className="w-5/6 h-3 bg-gray-200 rounded-lg"></div>
            <div className="w-2/3 h-3 bg-gray-200 rounded-lg"></div>
          </div>
        </div>

        <div className="flex items-center justify-center mt-4 text-xs text-indigo-600 font-medium self-center">
          <span className="mr-2">Buscando las mejores sugerencias</span>
          <div className="inline-flex space-x-1 overflow-hidden">
            <span
              className="inline-block h-1 w-1 rounded-full bg-indigo-500 animate-pulse"
              style={{ animationDelay: "0ms" }}
            ></span>
            <span
              className="inline-block h-1 w-1 rounded-full bg-purple-500 animate-pulse"
              style={{ animationDelay: "400ms" }}
            ></span>
            <span
              className="inline-block h-1 w-1 rounded-full bg-pink-500 animate-pulse"
              style={{ animationDelay: "700ms" }}
            ></span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <button
        onClick={onClick}
        disabled={isLoading}
        className={`cursor-pointer absolute flex items-center justify-center -top-3 -right-3 p-0.5 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 rounded-full hover:shadow-xl group overflow-hidden transition-all duration-300 ${
          !isLoading && !onSuccess ? "animate-bounce" : ""
        }`}
        style={{
          boxShadow:
            "0 10px 15px -3px rgba(0, 0, 0, 0.15), 0 4px 6px -2px rgba(0, 0, 0, 0.08)",
        }}
        onMouseEnter={(e) => {
          if (!isLoading) {
            e.currentTarget.style.boxShadow =
              "0 15px 20px -5px rgba(99, 102, 241, 0.25), 0 8px 8px -5px rgba(139, 92, 246, 0.3), 0 0 10px 2px rgba(236, 72, 153, 0.2)";
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow =
            "0 10px 15px -3px rgba(0, 0, 0, 0.15), 0 4px 6px -2px rgba(0, 0, 0, 0.08)";
        }}
      >
        <span
          className={`absolute inset-0 ${
            isLoading ? "bg-white/10" : "bg-white/20"
          } rounded-full blur-sm group-hover:blur-md transition-all duration-300`}
        ></span>
        <span
          className={`absolute inset-0 ${
            isLoading
              ? "bg-gray-400/20"
              : "bg-gradient-to-r from-blue-400/20 to-purple-500/20"
          } rounded-full`}
        ></span>
        <div className="relative z-10 flex items-center justify-center bg-white p-1 rounded-full w-6 h-6">
          {isLoading ? (
            <Search size={14} className="text-purple-600 animate-pulse" />
          ) : shouldShowText && !textComplete ? (
            <Loader2 size={14} className="text-purple-600 animate-spin" />
          ) : onSuccess ? (
            <Check size={14} className="text-purple-500" />
          ) : (
            <Sparkle size={14} className="text-purple-600" />
          )}
        </div>
      </button>

      {showResult && (
        <div
          ref={resultRef}
          className="absolute top-7 -right-3 w-80 bg-white rounded-lg shadow-lg border border-indigo-100 z-50 transform transition-all duration-300 animate-in fade-in slide-in-from-top-10"
          style={{
            scrollbarWidth: "none",
            maxHeight: "400px",
            overflowY: "auto",
            boxShadow:
              "0 10px 25px -5px rgba(99, 102, 241, 0.2), 0 8px 10px -6px rgba(139, 92, 246, 0.1)",
          }}
        >
          <div className="p-4 border-b border-indigo-100 sticky top-0 bg-white z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full p-1">
                  {showSearchAnimation ? (
                    <Globe size={13} className="text-white" />
                  ) : (
                    <Sparkle size={13} className="text-white" />
                  )}
                </div>
                <h3 className="text-xs font-medium text-purple-700">
                  {showSearchAnimation
                    ? "Buscando información en la web..."
                    : "Sugerencia de IA"}
                </h3>
              </div>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-500 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {showSearchAnimation ? (
            renderSearchAnimation()
          ) : (
            <div className="p-4">
              <p
                ref={textContainerRef}
                className="text-xs leading-relaxed text-gray-700 min-h-[100px] font-normal whitespace-pre-line"
                style={{ lineHeight: "1.6" }}
              >
                {displayedText}
              </p>
            </div>
          )}

          <div className="p-3 bg-gray-50 rounded-b-lg flex justify-end space-x-2 sticky bottom-0">
            <Button
              onClick={handleClose}
              className="bg-white hover:bg-gray-100 text-gray-500 text-xs py-1.5 px-3 rounded-lg transition-colors duration-200"
            >
              {showSearchAnimation ? "Cancelar" : "Descartar"}
            </Button>

            {!showSearchAnimation && (
              <Button
                onClick={handleAccept}
                disabled={!textComplete}
                className={`
                  text-white text-xs py-1.5 px-3 rounded shadow-sm transition-all duration-300
                  ${
                    textComplete
                      ? "bg-white hover:bg-gray-50 text-indigo-600 border border-transparent relative overflow-hidden group"
                      : "bg-gray-100 text-gray-400 border border-gray-200"
                  }
                `}
                style={{
                  boxShadow: textComplete
                    ? "0 0 0 1px rgba(99, 102, 241, 0.4), 0 1px 3px 0 rgba(99, 102, 241, 0.1), 0 1px 2px 0 rgba(139, 92, 246, 0.2)"
                    : "none",
                }}
              >
                {textComplete ? (
                  <>
                    <span className="absolute inset-0 opacity-80 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-md -z-10"></span>
                    <span className="absolute inset-0 opacity-0 group-hover:opacity-80 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-md transition-opacity duration-300 -z-10"></span>
                    <span className="bg-white text-xs rounded-sm py-1 px-2 relative z-10">
                      Aplicar
                    </span>
                  </>
                ) : (
                  "..."
                )}
              </Button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function IaButton2() {
  return (
    <Button
      className="flex items-center justify-center p-0.5 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 rounded-full hover:shadow-xl group overflow-hidden transition-all duration-300"
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 15px 20px -5px rgba(99, 102, 241, 0.25), 0 8px 8px -5px rgba(139, 92, 246, 0.3), 0 0 10px 2px rgba(236, 72, 153, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 10px 15px -3px rgba(0, 0, 0, 0.15), 0 4px 6px -2px rgba(0, 0, 0, 0.08)";
      }}
    >
      <span className="absolute inset-0 bg-white/20 rounded-full blur-sm group-hover:blur-md transition-all duration-300"></span>
      <span className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full "></span>
      <div className="relative z-10 flex items-center justify-center bg-white p-1 rounded-full w-6 h-6">
        <RefreshCcw size={14} className="text-purple-600" />
      </div>
    </Button>
  );
}
