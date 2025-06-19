import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const staticText = "Hoy quiero ";
const phrases = [
  "generar contenido SEO optimizado con IA.",
  "crear blogs virales con inteligencia artificial.",
  "optimizar mi sitio web para buscadores.",
  "que la IA escriba mi contenido digital.",
  "automatizar mi marketing con Nebula.",
  "potenciar mi negocio con IA.",
  "que Nebula mejore mi presencia online.",
];
function TypingEffect() {
  const [currentText, setCurrentText] = useState<string>("");
  const [phraseIndex, setPhraseIndex] = useState<number>(0);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [charIndex, setCharIndex] = useState<number>(0);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timeout: number;

    if (isDeleting) {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setCurrentText(currentPhrase.substring(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
        }, 50);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setCharIndex(0);
      }
    } else {
      if (charIndex < currentPhrase.length) {
        timeout = setTimeout(() => {
          setCurrentText(currentPhrase.substring(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
        }, 50); // Velocidad de escritura
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2000); // Pausa antes de borrar
      }
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex]);

  return (
    <p className="text-neutral-700 text-sm">
      <span className="">{staticText}</span>
      {currentText}
      <span className="text-xl animate-pulse text-blue-500">|</span>
    </p>
  );
}

export function DecorativeArea() {
  return (
    <aside className="hidden md:block flex-1 h-full w-full p-3">
      <div className="w-full h-full rounded-2xl bg-gradient-to-t from-blue-600 via-purple-300 to-purple-50 flex items-center justify-center">
        <div className="flex items-center justify-center w-md h-18 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="flex items-center justify-start w-[85%] bg-white h-full p-4">
            <TypingEffect />
          </div>
          <div className="w-[15%] flex items-center justify-center h-full">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-500">
              <ChevronRight className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
