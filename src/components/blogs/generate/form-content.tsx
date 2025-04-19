import { Button } from "../../ui/button";
import { IaButton } from "../../ui/ia-button";
import { useState, useRef, useEffect } from "react";
import { Bold, Italic, ChevronRight, Check, AlertTriangle } from "lucide-react";

export function FormContentBlog({
  step,
  setStep,
}: {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}) {
  const [activeSection, setActiveSection] = useState(0);
  const editorRef = useRef<HTMLDivElement>(null);

  const [sectionContents, setSectionContents] = useState([
    {
      title: "Introducción a las estrategias SEO",
      content: `<p>Considera estos aspectos clave relacionados con SEO:</p>
<ul>
  <li>Optimización y mejora continua de los procesos</li>
  <li>Implementación de estrategias efectivas y medibles</li>
  <li>Análisis de resultados y ajustes basados en datos</li>
</ul>
<p>Otro aspecto importante a considerar es la forma en que el SEO afecta los resultados a largo plazo. Los estudios muestran que una implementación adecuada puede aumentar significativamente la efectividad de tus estrategias.</p>
<blockquote>La clave del éxito en SEO está en la consistencia y en la capacidad de adaptación a los cambios del mercado</blockquote>
<p>En conclusión, el SEO representa una oportunidad significativa para mejorar tus resultados. Implementa estas estrategias de manera consistente y verás cómo mejoran tus métricas con el tiempo.</p>`,
      stats: {
        wordCount: 129,
        readability: 80,
        keywordCount: 0,
      },
    },
    {
      title: "Las 10 técnicas más efectivas para mejorar tu ranking",
      content: "",
      stats: {
        wordCount: 0,
        readability: 0,
        keywordCount: 0,
      },
    },
    {
      title: "Cómo implementar estas estrategias en tu web",
      content: "",
      stats: {
        wordCount: 0,
        readability: 0,
        keywordCount: 0,
      },
    },
    {
      title: "Conclusiones y próximos pasos",
      content: "",
      stats: {
        wordCount: 0,
        readability: 0,
        keywordCount: 0,
      },
    },
  ]);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = sectionContents[activeSection].content;
    }
  }, [activeSection]);

  const [isBoldActive, setIsBoldActive] = useState(false);
  const [isItalicActive, setIsItalicActive] = useState(false);

  useEffect(() => {
    const handleSelectionChange = () => {
      setIsBoldActive(document.queryCommandState("bold"));
      setIsItalicActive(document.queryCommandState("italic"));
    };

    document.addEventListener("selectionchange", handleSelectionChange);
    return () => {
      document.removeEventListener("selectionchange", handleSelectionChange);
    };
  }, []);

  const updateSectionContent = () => {
    if (!editorRef.current) return;

    const content = editorRef.current.innerHTML;
    const plainText = editorRef.current.textContent || "";

    const updatedSections = [...sectionContents];
    updatedSections[activeSection] = {
      ...updatedSections[activeSection],
      content,
      stats: {
        wordCount: plainText.split(/\s+/).filter(Boolean).length,
        readability: calculateReadability(plainText),
        keywordCount: 0,
      },
    };
    setSectionContents(updatedSections);
  };

  const calculateReadability = (text: string) => {
    const words = text.split(/\s+/).filter(Boolean).length;
    const sentences = text.split(/[.!?]+/).filter(Boolean).length;
    if (words === 0 || sentences === 0) return 0;
    const avgWordsPerSentence = words / sentences;
    return Math.max(0, Math.min(100, 100 - (avgWordsPerSentence - 15) * 5));
  };

  const execCommand = (command: string, value: string = "") => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    updateSectionContent();
  };

  const applyBold = () => execCommand("bold");
  const applyItalic = () => execCommand("italic");

  const generateContent = () => {
    const demoContent = `<h2>${sectionContents[activeSection].title}</h2>
<p>Este contenido ha sido generado como demostración de la funcionalidad del botón "Generar Contenido". En una implementación real, este texto sería generado por un modelo de IA basado en el título de la sección y el contexto del blog.</p>
<h3>Puntos clave a considerar</h3>
<ul>
  <li>La optimización de contenido es fundamental para el SEO</li>
  <li>Las palabras clave deben distribuirse naturalmente en el texto</li>
  <li>Los párrafos cortos mejoran la legibilidad y retención del lector</li>
  <li>Los enlaces internos y externos aportan valor y credibilidad</li>
  <li>Las imágenes relevantes aumentan el tiempo de permanencia</li>
</ul>
<h3>Recomendaciones</h3>
<ol>
  <li>Investiga las palabras clave de tu nicho antes de escribir</li>
  <li>Estructura tu contenido con encabezados jerárquicos (H2, H3, H4)</li>
  <li>Incluye datos estadísticos y ejemplos prácticos</li>
  <li>Termina con una conclusión que invite a la acción</li>
</ol>
<p>¿Estás listo para optimizar tu contenido y mejorar tu posicionamiento?</p>`;

    if (editorRef.current) {
      editorRef.current.innerHTML = demoContent;
      updateSectionContent();
    }
  };

  return (
    <div className="flex flex-col w-full h-full px-8 py-4 gap-8">
      <div className="flex items-center justify-between pb-5 border-b border-gray-100">
        <div className="flex items-center justify-start gap-6">
          <div className="w-1 h-12 bg-cyan-200 rounded" />
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-gray-600 text-md">
              Editor de Contenido
            </h2>
            <span className="text-xs text-gray-500 leading-relaxed">
              Desarrolla el contenido para cada sección de tu blog.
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

      <div className="flex gap-6 h-[calc(100vh-200px)]">
        <div className="w-56 flex-shrink-0">
          <h3 className="text-xs font-semibold text-gray-700 mb-4">
            Secciones
          </h3>
          <div className="flex flex-col gap-3">
            {sectionContents.map((section, index) => (
              <div
                key={index}
                className={`flex items-center gap-2 p-3 rounded-md cursor-pointer transition-colors ${
                  activeSection === index ? "bg-indigo-50" : "hover:bg-gray-50"
                }`}
                onClick={() => setActiveSection(index)}
              >
                <span
                  className={`text-xs ${
                    activeSection === index
                      ? "text-indigo-600 font-medium"
                      : "text-gray-600"
                  }`}
                >
                  {section.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-1 mb-2 p-2 rounded-lg">
            <Button
              variant="secondary"
              size="sm"
              className={`p-2 h-8 w-8 ${
                isBoldActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "hover:bg-gray-100 text-gray-500"
              }`}
              onClick={applyBold}
              title="Negrita (Ctrl+B)"
            >
              <Bold size={14} />
            </Button>

            <Button
              variant="secondary"
              size="sm"
              className={`p-2 h-8 w-8 ${
                isItalicActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "hover:bg-gray-100 text-gray-500"
              }`}
              onClick={applyItalic}
              title="Cursiva (Ctrl+I)"
            >
              <Italic size={14} />
            </Button>

            <div className="ml-auto">
              <IaButton text="Regenerar Contenido" onClick={generateContent} />
            </div>
          </div>

          <div className="flex-1 border border-gray-200 rounded-lg p-4 overflow-y-auto relative">
            <div
              ref={editorRef}
              className="w-full h-full min-h-[200px] focus:outline-none text-sm text-gray-700 leading-relaxed"
              contentEditable
              onInput={updateSectionContent}
              onBlur={updateSectionContent}
              style={{ lineHeight: "1.6" }}
            />
          </div>

          <div className="flex items-center justify-between mt-2 px-2 py-3 bg-gray-50 rounded-lg text-xs">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium">Palabras:</span>
                <span className="text-gray-700">
                  {sectionContents[activeSection].stats.wordCount}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 font-medium">
                    Legibilidad:
                  </span>
                  <span className="text-gray-700">
                    {sectionContents[activeSection].stats.readability}%
                  </span>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full w-36">
                  <div
                    className={`h-1.5 rounded-full ${
                      sectionContents[activeSection].stats.readability >= 70
                        ? "bg-green-500"
                        : sectionContents[activeSection].stats.readability >= 50
                          ? "bg-yellow-500"
                          : "bg-orange-500"
                    }`}
                    style={{
                      width: `${sectionContents[activeSection].stats.readability}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium">
                  Palabras clave:
                </span>
                <span className="text-gray-700">
                  {sectionContents[activeSection].stats.keywordCount}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-72 flex-shrink-0 flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-gray-700">
            Análisis y Sugerencias
          </h3>
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
            <h4 className="text-blue-700 font-medium text-sm mb-3">
              Consejos SEO:
            </h4>
            <ul className="space-y-2 text-xs text-blue-700">
              <li>• Incluye la palabra clave principal al inicio</li>
              <li>• Utiliza variaciones de palabras clave</li>
              <li>• Mantén párrafos cortos (3-4 líneas)</li>
              <li>• Añade enlaces internos y externos</li>
              <li>• Incluye al menos una imagen relevante</li>
            </ul>
          </div>

          {/* <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h4 className="text-gray-700 font-medium text-sm mb-3">
              Análisis de contenido:
            </h4>
            <ul className="space-y-2 text-xs text-gray-600">
              <li className="flex items-start gap-2">
                <Check size={14} className="text-green-500 mt-0.5" />
                Longitud de contenido adecuada
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={14} className="text-yellow-500 mt-0.5" />
                No se encontraron palabras clave
              </li>
              <li className="flex items-start gap-2">
                <Check size={14} className="text-green-500 mt-0.5" />
                Buena legibilidad
              </li>
            </ul>
          </div> */}
        </div>
      </div>
    </div>
  );
}
