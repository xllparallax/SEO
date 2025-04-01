import {
  Plus,
  Save,
  Trash2,
  Settings,
  Building2,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

export interface BrandConfig {
  name: string;
  website: string;
  description: string;
  tone: string;
  competitors: string[];
  keywords: string[];
  avoidWords: string[];
}

export interface PromptVariable {
  id: string;
  name: string;
  description: string;
  type: "text" | "number" | "boolean";
  defaultValue: string | number | boolean;
}

export interface PromptConfig {
  id: string;
  name: string;
  description: string;
  template: string;
  variables: PromptVariable[];
}

export interface LLMConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
  presencePenalty: number;
}

interface PromptConfigurationProps {
  onClose: () => void;
}

// const defaultLLMConfig: LLMConfig = {
//   model: "gpt-4",
//   temperature: 0.7,
//   maxTokens: 2000,
//   topP: 0.9,
//   frequencyPenalty: 0.5,
//   presencePenalty: 0.5,
// };

const defaultBrandConfig: BrandConfig = {
  name: "Olímpica",
  website: "www.olimpica.com",
  description: "Retail colombiano líder en supermercados y droguerías",
  tone: "Profesional y cercano",
  competitors: [],
  keywords: [],
  avoidWords: [],
};

// const defaultPrompts: PromptConfig[] = [
//   {
//     id: "speaker-query",
//     name: "Consulta por Voz",
//     description: "Optimiza el contenido para búsquedas por voz",
//     template: `Desarrolla un contenido claro y directo sobre {searchQuery} que incluya las palabras clave {keywords}. Es fundamental para la optimización en búsquedas por voz. Asegúrate de que el contenido no supere las {maxCount} palabras y esté adaptado a cómo las personas formulan preguntas verbalmente.`,
//     variables: [
//       {
//         id: "maxCount",
//         name: "Máximo de palabras",
//         description: "Número máximo de palabras en el contenido",
//         type: "number",
//         defaultValue: 45,
//       },
//     ],
//   },
//   {
//     id: "snippet-title",
//     name: "Título del Snippet",
//     description: "Genera títulos optimizados para SEO",
//     template: `Instrucciones para generar un título:
// 1. Crea un título conciso y directo relacionado con {searchQuery}.
// 2. Incorpora naturalmente las siguientes palabras clave: {keywords}.
// 3. Optimiza el título para SEO de voz.
// 4. El título debe tener entre 5 y 10 palabras.
// 5. No uses comillas, asteriscos, ni ningún otro carácter especial o etiqueta.
// 6. Proporciona solo el título, sin explicaciones ni texto adicional.`,
//     variables: [],
//   },
// ];

export function PromptConfiguration({ onClose }: PromptConfigurationProps) {
  const [activeTab, setActiveTab] = useState<"brand">("brand");
  // const [prompts, setPrompts] = useState<PromptConfig[]>(defaultPrompts);
  // const [llmConfig, setLLMConfig] = useState<LLMConfig>(defaultLLMConfig);
  const [brandConfig, setBrandConfig] =
    useState<BrandConfig>(defaultBrandConfig);
  // const [selectedPromptId, setSelectedPromptId] = useState<string>(
  //   prompts[0].id
  // );

  const handleSave = () => {
    // Aquí se implementaría la lógica para guardar la configuración
    onClose();
  };

  // const handlePromptChange = (
  //   promptId: string,
  //   field: keyof PromptConfig,
  //   value: any
  // ) => {
  //   setPrompts((prev) =>
  //     prev.map((p) => (p.id === promptId ? { ...p, [field]: value } : p))
  //   );
  // };

  // const handleVariableChange = (
  //   promptId: string,
  //   variableId: string,
  //   value: any
  // ) => {
  //   setPrompts((prev) =>
  //     prev.map((p) =>
  //       p.id === promptId
  //         ? {
  //             ...p,
  //             variables: p.variables.map((v) =>
  //               v.id === variableId ? { ...v, defaultValue: value } : v
  //             ),
  //           }
  //         : p
  //     )
  //   );
  // };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-500" />
            Configuración
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 cursor-pointer"
          >
            <AlertCircle className="w-6 h-6" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-4rem)]">
          <div className="w-64 border-r border-gray-100 bg-gray-50 p-4">
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab("brand")}
                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                  activeTab === "brand"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Building2 className="w-5 h-5" />
                Marca
              </button>
            </nav>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === "brand" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre de la Marca
                    </label>
                    <input
                      type="text"
                      value={brandConfig.name}
                      onChange={(e) =>
                        setBrandConfig({ ...brandConfig, name: e.target.value })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sitio Web
                    </label>
                    <input
                      type="text"
                      value={brandConfig.website}
                      onChange={(e) =>
                        setBrandConfig({
                          ...brandConfig,
                          website: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={brandConfig.description}
                    onChange={(e) =>
                      setBrandConfig({
                        ...brandConfig,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tono de Comunicación
                  </label>
                  <input
                    type="text"
                    value={brandConfig.tone}
                    onChange={(e) =>
                      setBrandConfig({ ...brandConfig, tone: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Competidores
                    </label>
                    <div className="space-y-2">
                      {brandConfig.competitors.map((competitor, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={competitor}
                            onChange={(e) => {
                              const newCompetitors = [
                                ...brandConfig.competitors,
                              ];
                              newCompetitors[index] = e.target.value;
                              setBrandConfig({
                                ...brandConfig,
                                competitors: newCompetitors,
                              });
                            }}
                            className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                          />
                          <button
                            onClick={() => {
                              const newCompetitors =
                                brandConfig.competitors.filter(
                                  (_, i) => i !== index
                                );
                              setBrandConfig({
                                ...brandConfig,
                                competitors: newCompetitors,
                              });
                            }}
                            className="text-red-500 hover:text-red-600"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() =>
                          setBrandConfig({
                            ...brandConfig,
                            competitors: [...brandConfig.competitors, ""],
                          })
                        }
                        className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Palabras a Evitar
                    </label>
                    <div className="space-y-2">
                      {brandConfig.avoidWords.map((word, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={word}
                            onChange={(e) => {
                              const newWords = [...brandConfig.avoidWords];
                              newWords[index] = e.target.value;
                              setBrandConfig({
                                ...brandConfig,
                                avoidWords: newWords,
                              });
                            }}
                            className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                          />
                          <button
                            onClick={() => {
                              const newWords = brandConfig.avoidWords.filter(
                                (_, i) => i !== index
                              );
                              setBrandConfig({
                                ...brandConfig,
                                avoidWords: newWords,
                              });
                            }}
                            className="text-red-500 hover:text-red-600"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() =>
                          setBrandConfig({
                            ...brandConfig,
                            avoidWords: [...brandConfig.avoidWords, ""],
                          })
                        }
                        className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
            >
              <Save className="w-5 h-5" />
              Guardar Cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
