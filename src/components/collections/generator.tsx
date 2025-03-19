import {
  Eye,
  Save,
  Plus,
  Star,
  Type,
  Wand2,
  Trash2,
  Search,
  Settings,
  FileText,
  Building2,
  AlertCircle,
  CheckCircle2,
  Layers,
  BrainCircuit,
  CircleCheck,
  Loader,
} from "lucide-react";
import { z } from "zod";
import { Title } from "../ui/title";
import { Button } from "../ui/button";
import { Textarea } from "../ui/text-area";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { GoBackButton } from "../ui/button-go-back";
import { KeywordInput } from "../ui/keyword";
import React, { useState } from "react";
import { InputText, Label } from "../ui/input";
import { GenerateIaButton } from "../ui/generate-ia-button";
import { AlertNotification } from "../alerts";
import ContentTypeButton from "../ui/content-type-button";
import AlertDialog, {
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogDescription,
  ExpandableDescription,
} from "../ui/alert-dialog";

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

export const CollectionSchema = z.object({
  searchQuery: z
    .string()
    .nonempty({ message: "El campo de búsqueda es obligatorio." })
    .min(5, {
      message: "El campo de búsqueda debe tener al menos 5 caracteres.",
    })
    .max(100, {
      message: "El campo de búsqueda no puede superar 100 caracteres.",
    })
    .regex(/^[a-zA-Z0-9\s]+$/, {
      message:
        "El campo de búsqueda contiene caracteres no permitidos. Solo se permiten letras, números y espacios.",
    })
    .refine((value) => slugify(value).length > 0, {
      message: "La búsqueda no genera una URL válida.",
    }),
  url: z
    .string()
    .nonempty({ message: "La URL es obligatoria." })
    .regex(/^[a-z0-9-]+$/, { message: "La URL tiene un formato inválido." })
    .refine((value) => value === value.toLowerCase(), {
      message: "La URL debe estar en minúsculas.",
    })
    .refine((value) => !/\s/.test(value), {
      message: "La URL no debe contener espacios. Use '-' en su lugar.",
    }),
  keywords: z
    .array(z.string())
    .min(1, { message: "Debe haber al menos una keyword para contenido." }),
  metaKeywords: z.array(z.string()).min(1, {
    message: "Debe haber al menos una keyword para meta contenido.",
  }),
  referenceText: z.string().optional(),
});

export type Collection = z.infer<typeof CollectionSchema>;

export interface BrandConfig {
  name: string;
  website: string;
  description: string;
  tone: string;
  competitors: string[];
  keywords: string[];
  avoidWords: string[];
}

export interface PromptConfig {
  id: string;
  name: string;
  description: string;
  template: string;
  variables: PromptVariable[];
}

export interface PromptVariable {
  id: string;
  name: string;
  description: string;
  type: "text" | "number" | "boolean";
  defaultValue: string | number | boolean;
}

export interface ContentType {
  id: string;
  name: string;
  // icon: ReactNode;
  social: string;
  description: string;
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

const defaultLLMConfig: LLMConfig = {
  model: "gpt-4",
  temperature: 0.7,
  maxTokens: 2000,
  topP: 0.9,
  frequencyPenalty: 0.5,
  presencePenalty: 0.5,
};

const defaultBrandConfig: BrandConfig = {
  name: "Olímpica",
  website: "www.olimpica.com",
  description: "Retail colombiano líder en supermercados y droguerías",
  tone: "Profesional y cercano",
  competitors: [],
  keywords: [],
  avoidWords: [],
};

const defaultPrompts: PromptConfig[] = [
  {
    id: "speaker-query",
    name: "Consulta por Voz",
    description: "Optimiza el contenido para búsquedas por voz",
    template: `Desarrolla un contenido claro y directo sobre {searchQuery} que incluya las palabras clave {keywords}. Es fundamental para la optimización en búsquedas por voz. Asegúrate de que el contenido no supere las {maxCount} palabras y esté adaptado a cómo las personas formulan preguntas verbalmente.`,
    variables: [
      {
        id: "maxCount",
        name: "Máximo de palabras",
        description: "Número máximo de palabras en el contenido",
        type: "number",
        defaultValue: 45,
      },
    ],
  },
  {
    id: "snippet-title",
    name: "Título del Snippet",
    description: "Genera títulos optimizados para SEO",
    template: `Instrucciones para generar un título:
1. Crea un título conciso y directo relacionado con {searchQuery}.
2. Incorpora naturalmente las siguientes palabras clave: {keywords}.
3. Optimiza el título para SEO de voz.
4. El título debe tener entre 5 y 10 palabras.
5. No uses comillas, asteriscos, ni ningún otro carácter especial o etiqueta.
6. Proporciona solo el título, sin explicaciones ni texto adicional.`,
    variables: [],
  },
];

export function PromptConfiguration({ onClose }: PromptConfigurationProps) {
  const [activeTab, setActiveTab] = useState<"brand">("brand");
  const [prompts, setPrompts] = useState<PromptConfig[]>(defaultPrompts);
  const [llmConfig, setLLMConfig] = useState<LLMConfig>(defaultLLMConfig);
  const [brandConfig, setBrandConfig] =
    useState<BrandConfig>(defaultBrandConfig);
  const [selectedPromptId, setSelectedPromptId] = useState<string>(
    prompts[0].id
  );

  const handleSave = () => {
    // Aquí se implementaría la lógica para guardar la configuración
    onClose();
  };

  const handlePromptChange = (
    promptId: string,
    field: keyof PromptConfig,
    value: any
  ) => {
    setPrompts((prev) =>
      prev.map((p) => (p.id === promptId ? { ...p, [field]: value } : p))
    );
  };

  const handleVariableChange = (
    promptId: string,
    variableId: string,
    value: any
  ) => {
    setPrompts((prev) =>
      prev.map((p) =>
        p.id === promptId
          ? {
              ...p,
              variables: p.variables.map((v) =>
                v.id === variableId ? { ...v, defaultValue: value } : v
              ),
            }
          : p
      )
    );
  };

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

const contentTypes: ContentType[] = [
  {
    id: "meta",
    name: "Meta Contenido",
    // icon: <Type className="w-5 h-5" />,
    social: "SEO",
    description: "Meta título y meta descripción optimizados para SEO",
  },
  {
    id: "content",
    name: "Contenido Principal",
    // icon: <FileText className="w-5 h-5" />,
    social: "Página",
    description: "Contenido principal de la página",
  },
  {
    id: "snippet",
    name: "Snippet (Posición 0)",
    // icon: <Star className="w-5 h-5" />,
    social: "Google",
    description: "Contenido optimizado para la posición 0 de Google",
  },
];

// const mockProducts = [
//   {
//     id: "1",
//     name: "Banano Maduro",
//     brand: "Frutas Premium",
//     price: 2624,
//     rating: 4.8,
//     image:
//       "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&q=80",
//     sku: "750",
//     stock: 99999,
//   },
//   {
//     id: "2",
//     name: "Zanahoria Primera",
//     brand: "Verduras Select",
//     price: 4880,
//     rating: 4.9,
//     image:
//       "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&q=80",
//     sku: "625",
//     stock: 99999,
//   },
//   {
//     id: "3",
//     name: "Cebolla Cabezona Blanca",
//     brand: "Verduras Select",
//     price: 3800,
//     rating: 4.7,
//     image:
//       "https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?w=500&q=80",
//     sku: "613",
//     stock: 99999,
//   },
// ];

export function Generator() {
  const [collection, setCollection] = useState({
    name: "",
    searchQuery: "",
    keywords: [""],
    metaKeywords: [""],
    referenceText: "",
    url: "",
  });

  const [selectedContentTypes, setSelectedContentTypes] = useState<string[]>([
    "meta",
    "content",
    "snippet",
  ]);

  const metaMutation = useMutation({
    mutationKey: ["generateMeta"],
    mutationFn: async () => {
      const metaTitleResponse = await fetch(
        "http://localhost:3000/seo/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "metaTitle",
            searchQuery: collection.searchQuery,
            keywords: collection.metaKeywords,
          }),
        }
      );
      const metaTitleData = await metaTitleResponse.json();

      // Segundo fetch: genera metaDescription usando el metaTitle obtenido
      const metaDescriptionResponse = await fetch(
        "http://localhost:3000/seo/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "metaDescription",
            metaTitle: metaTitleData.metaTitle,
            searchQuery: collection.searchQuery,
          }),
        }
      );
      const metaDescriptionData = await metaDescriptionResponse.json();

      return {
        metaTitle: metaTitleData.metaTitle as string,
        metaDescription: metaDescriptionData.metaDescription as string,
      };
    },
  });

  const snippetMutation = useMutation({
    mutationKey: ["generateSnippet"],
    mutationFn: async () => {
      const snippetTitleResponse = await fetch(
        "http://localhost:3000/seo/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "snippetTitle",
            searchQuery: collection.searchQuery,
            keywords: collection.keywords,
          }),
        }
      );
      const snippetTitleData = await snippetTitleResponse.json();

      const snippetDescriptionResponse = await fetch(
        "http://localhost:3000/seo/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "snippet",
            searchQuery: collection.searchQuery,
            keywords: collection.keywords,
            snippetTitle: snippetTitleData.snippetTitle,
            referenceText: collection.referenceText,
          }),
        }
      );
      const snippetDescriptionData = await snippetDescriptionResponse.json();

      return {
        snippetTitle: snippetTitleData.snippetTitle as string,
        snippetDescription: snippetDescriptionData.content as string,
      };
    },
  });

  const [referenceText, setReferenceText] = useState("");
  const [configOpen, setConfigOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const [errors, setErrors] = useState({
    searchQuery: [] as string[],
    url: [] as string[],
  });

  const navigate = useNavigate();

  const handleContentTypeToggle = (contentType: string) => {
    setSelectedContentTypes((prev) =>
      prev.includes(contentType)
        ? prev.filter((c) => c !== contentType)
        : [...prev, contentType]
    );
  };

  const handleAddContentKeyword = (keyword: string) => {
    setCollection((prev) => ({
      ...prev,
      keywords: [...prev.keywords, keyword],
    }));
  };

  const handleAddMetaKeyword = (keyword: string) => {
    setCollection((prev) => ({
      ...prev,
      metaKeywords: [...prev.metaKeywords, keyword],
    }));
  };

  const handleRemoveContentKeyword = (keyword: string) => {
    setCollection((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((k) => k !== keyword),
    }));
  };

  const handleRemoveMetaKeyword = (keyword: string) => {
    setCollection((prev) => ({
      ...prev,
      metaKeywords: prev.metaKeywords.filter((k) => k !== keyword),
    }));
  };

  const handleGenerate = async () => {
    const validationResult = CollectionSchema.safeParse(collection);

    if (!validationResult.success) {
      const { fieldErrors } = validationResult.error.flatten();

      const errorMessages = Object.entries(fieldErrors)
        .map(([field, messages]) => messages[0])
        .filter(Boolean);

      errorMessages.forEach((message) => {
        AlertNotification(message);
      });

      return;
    }

    try {
      if (selectedContentTypes.includes("meta")) {
        metaMutation.mutate();
      }

      // if (selectedContentTypes.includes("content")) {
      //   const contentResponse = await fetch(
      //     "http://localhost:3000/seo/generate",
      //     {
      //       method: "POST",
      //       headers: { "Content-Type": "application/json" },
      //       body: JSON.stringify({
      //         type: "voiceSearch",

      //       })
      //     }
      //   );
      // }

      if (selectedContentTypes.includes("snippet")) {
        snippetMutation.mutate();
      }
    } catch (error) {
      console.error("Error al generar contenido:", error);
    }
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "name") {
      const newUrl = slugify(value);
      setCollection((prev) => ({
        ...prev,
        name: value,
        url: newUrl,
      }));
      // setErrors((prev) => ({
      //   ...prev,
      //   url: [],
      //   searchQuery: validateSearchQuery(value),
      // }));
    } else {
      setCollection((prev) => ({
        ...prev,
        [name]: value,
      }));

      // if (name === "url") {
      //   const newErrors = validateUrl(value);
      //   setErrors((prev) => ({ ...prev, url: newErrors }));
      // }
    }
  };

  const goBack = () => {
    navigate({ to: "/seo/collections" });
  };

  const [open, setOpen] = useState(false);

  const handleOpenDialog = () => setOpen(true);
  const handleCloseDialog = () => setOpen(false);

  const [filter, setFilter] = useState("Todas");

  const isVisible = (group: string) => {
    return filter === "Todas" || filter === group;
  };

  return (
    <div className="w-full flex flex-col">
      {/* <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <AlertDialog
          open={open}
          onClose={handleCloseDialog}
          title={
            <AlertDialogTitle>Resultado de la generación</AlertDialogTitle>
          }
          description={
            <AlertDialogDescription>
              <div className="flex flex-col gap-4"></div>
            </AlertDialogDescription>
          }
          footer={
            <AlertDialogFooter>
              <div className="flex justify-end gap-2">
                <button
                  onClick={handleCloseDialog}
                  className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-200"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    handleCloseDialog();
                  }}
                  className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                >
                  Confirmar
                </button>
              </div>
            </AlertDialogFooter>
          }
        ></AlertDialog>
      </div> */}
      <div className="flex items-center justify-start bg-white gap-2 px-6 h-14">
        <GoBackButton
          onClick={() => {
            goBack();
          }}
        />
        <p className="text-xs font-semibold text-gray-700">Colecciones</p>
      </div>

      <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">Crear colecciones</p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Transforma cada colección en una experiencia única: fusiona
          creatividad y estrategia SEO para cautivar a tus clientes.
        </span>
        <BrainCircuit
          className="absolute -right-7 text-indigo-500"
          size={170}
        />
      </div>

      <div className="w-full flex flex-col-reverse md:flex-row justify-center gap-6 pt-4 px-6 pb-6">
        <div className="flex-1 md:flex-3">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            {/* <div className="flex items-center justify-end mb-6">
            </div> */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <Label>Nombre *</Label>
                <div className="relative flex gap-2">
                  <div className="relative flex-1">
                    <InputText
                      value={collection.name}
                      name="name"
                      onChange={handleOnChange}
                      className="pl-10 border-none bg-gray-100 text-sm"
                      placeholder="Nombre de la colección..."
                    />

                    <Search
                      size={17}
                      className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-xs">Intención de Búsqueda *</Label>
                <div className="relative flex gap-2">
                  <div className="relative flex-1">
                    <InputText
                      value={collection.searchQuery}
                      name="searchQuery"
                      onChange={handleOnChange}
                      className="pl-10 border-none bg-gray-100 text-sm"
                      placeholder="Palabras clave para búsqueda..."
                    />
                    <Search
                      size={17}
                      className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label>Url *</Label>
                <div className="relative flex gap-2">
                  <div className="relative flex-1">
                    <InputText
                      value={collection.url}
                      name="url"
                      onChange={handleOnChange}
                      className="pl-10 border-none bg-gray-100 text-sm"
                      placeholder="Url de la colección..."
                    />

                    <Search
                      size={17}
                      className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label>Texto de Referencia</Label>
                <Textarea
                  value={referenceText}
                  onChange={(e) => setReferenceText(e.target.value)}
                  className="border-none bg-gray-100 text-sm"
                  placeholder="Texto de referencia para una generación más precisa (opcional)..."
                />
              </div>

              <KeywordInput
                onAddKeyword={handleAddContentKeyword}
                onRemoveKeyword={handleRemoveContentKeyword}
                keywords={collection.keywords}
                label="Keywords para Contenido"
              />
              <KeywordInput
                onAddKeyword={handleAddMetaKeyword}
                onRemoveKeyword={handleRemoveMetaKeyword}
                keywords={collection.metaKeywords}
                label="Keywords para Meta Contenido"
              />
            </div>

            {/* <BannerUploader banner={banner} onChange={setBanner} /> */}

            {/* <div className="grid grid-cols-2 gap-6 mb-6">
              <KeywordInput
                onAddKeyword={handleAddContentKeyword}
                onRemoveKeyword={handleRemoveContentKeyword}
                keywords={collection.keywords}
                label="Keywords para Contenido"
              />
              <KeywordInput
                onAddKeyword={handleAddMetaKeyword}
                onRemoveKeyword={handleRemoveMetaKeyword}
                keywords={collection.metaKeywords}
                label="Keywords para Meta Contenido"
              />
            </div> */}

            {/* Products Section */}
            {/* <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Productos Relacionados
                </label>
                <button
                  onClick={() => setShowProductSearch(true)}
                  className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  Agregar Producto
                </button>
              </div>

              {selectedProducts.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {selectedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 bg-white"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-gray-500">
                            SKU: {product.sku}
                          </span>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm text-gray-500">
                            Stock: {product.stock}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveProduct(product.id)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                  <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500">
                    No hay productos seleccionados
                  </p>
                  <button
                    onClick={() => setShowProductSearch(true)}
                    className="mt-2 text-sm text-indigo-600 hover:text-indigo-700"
                  >
                    Agregar productos
                  </button>
                </div>
              )}
            </div> */}
            <div className="flex justify-end gap-3 mt-10">
              <button
                // onClick={() => setPreviewOpen(true)}
                onClick={handleOpenDialog}
                className="px-4 py-2 text-sm md:text-xs bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 font-medium cursor-pointer"
              >
                <Eye size={15} />
                Vista Previa
              </button>
              <AlertDialog
                open={open}
                onClose={handleCloseDialog}
                className="max-h-[90%] w-[1000px]"
                title={
                  <AlertDialogTitle>
                    Resultado de la generación
                  </AlertDialogTitle>
                }
                description={
                  <AlertDialogDescription>
                    <ExpandableDescription
                      primary={
                        <div className="flex flex-col gap-5 p-1">
                          <div className="flex gap-3 items-start justify-start text-xs">
                            <button
                              onClick={() => setFilter("Todas")}
                              className={`px-3 py-1.5 rounded-2xl font-semibold cursor-pointer ${
                                filter === "Todas"
                                  ? "bg-gray-100"
                                  : "bg-gray-100 opacity-50"
                              }`}
                            >
                              Todas
                            </button>
                            <button
                              onClick={() => setFilter("SEO")}
                              className={`px-4 py-1.5 rounded-2xl font-semibold cursor-pointer ${
                                filter === "SEO"
                                  ? "bg-indigo-50 text-indigo-600"
                                  : "bg-indigo-50 text-indigo-600 opacity-50"
                              }`}
                            >
                              SEO
                            </button>
                            <button
                              onClick={() => setFilter("Página")}
                              className={`px-4 py-1.5 rounded-2xl font-semibold cursor-pointer ${
                                filter === "Página"
                                  ? "bg-green-50 text-green-600"
                                  : "bg-green-50 text-green-600 opacity-50"
                              }`}
                            >
                              Página
                            </button>
                            <button
                              onClick={() => setFilter("Google")}
                              className={`px-4 py-1.5 rounded-2xl font-semibold cursor-pointer ${
                                filter === "Google"
                                  ? "bg-purple-50 text-purple-600"
                                  : "bg-purple-50 text-purple-600 opacity-50"
                              }`}
                            >
                              Google
                            </button>
                          </div>
                          <div
                            className={`flex flex-col transition-all duration-300 overflow-hidden ${
                              isVisible("Página")
                                ? "opacity-100 max-h-96"
                                : "opacity-0 max-h-0"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <Label>Contenido Superior</Label>
                              <div className="h-2 w-2 rounded-full bg-green-500"></div>
                            </div>
                            <InputText
                              value={collection.name}
                              name="name"
                              onChange={handleOnChange}
                              className="pl-4 text-xs border-none bg-gray-100"
                              placeholder="Nombre de la colección..."
                            />
                          </div>

                          {/* Grupo: Contenido Inferior (Página) */}
                          <div
                            className={`flex flex-col transition-all duration-300 overflow-hidden ${
                              isVisible("Página")
                                ? "opacity-100 max-h-96"
                                : "opacity-0 max-h-0"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <Label>Contenido Inferior</Label>
                              <div className="h-2 w-2 rounded-full bg-green-500"></div>
                            </div>
                            <InputText
                              value={collection.name}
                              name="name"
                              onChange={handleOnChange}
                              className="pl-4 text-xs border-none bg-gray-100"
                              placeholder="Nombre de la colección..."
                            />
                          </div>

                          {/* Grupo: Snippet (Google) */}
                          <div
                            className={`flex flex-col transition-all duration-300 overflow-hidden ${
                              isVisible("Google")
                                ? "opacity-100 max-h-96"
                                : "opacity-0 max-h-0"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <Label>Snippet</Label>
                              <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                            </div>
                            <Textarea
                              value={referenceText}
                              onChange={(e) => setReferenceText(e.target.value)}
                              className="border-none bg-gray-100 text-xs h-56"
                              placeholder="Texto de referencia para una generación más precisa (opcional)..."
                            />
                          </div>

                          {/* Grupo: Meta Título (SEO) */}
                          <div
                            className={`flex flex-col transition-all duration-300 overflow-hidden ${
                              isVisible("SEO")
                                ? "opacity-100 max-h-96"
                                : "opacity-0 max-h-0"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <Label>Meta Título</Label>
                              <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                            </div>
                            <InputText
                              value={collection.name}
                              name="name"
                              onChange={handleOnChange}
                              className="pl-4 text-xs border-none bg-gray-100"
                              placeholder="Nombre de la colección..."
                            />
                          </div>

                          {/* Grupo: Meta Descripción (SEO) */}
                          <div
                            className={`flex flex-col transition-all duration-300 overflow-hidden ${
                              isVisible("SEO")
                                ? "opacity-100 max-h-96"
                                : "opacity-0 max-h-0"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <Label>Meta Descripción</Label>
                              <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                            </div>
                            <InputText
                              value={collection.name}
                              name="name"
                              onChange={handleOnChange}
                              className="pl-4 text-xs border-none bg-gray-100"
                              placeholder="Nombre de la colección..."
                            />
                          </div>
                        </div>
                      }
                      secondary={
                        <div>
                          {/* <p>Contenido secundario del diálogo.</p> */}
                        </div>
                      }
                    />
                  </AlertDialogDescription>
                }
              ></AlertDialog>
              <GenerateIaButton
                shiny
                shineSpeed={3}
                disabled={
                  !collection.searchQuery ||
                  !selectedContentTypes.length ||
                  metaMutation.isPending ||
                  snippetMutation.isPending
                }
                size={"sm"}
                isLoading={metaMutation.isPending || snippetMutation.isPending}
                icon={<Wand2 size={15} className="text-indigo-500" />}
                onClick={handleGenerate}
                loadingText="Generando Contenido..."
              >
                Generar Contenido
              </GenerateIaButton>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="bg-white rounded-xl p-6">
            <h2 className="text-md font-semibold text-gray-700 mb-4 flex items-center gap-2">
              Contenidos a Generar
            </h2>

            <div className="space-y-4">
              {contentTypes.map((type) => (
                <div
                  key={type.id}
                  className={`flex rounded-lg bg-transparent hover:bg-gray-50 transition-colors p-4`}
                >
                  <div>
                    <ContentTypeButton
                      key={type.id}
                      type={type}
                      selectedContentTypes={selectedContentTypes}
                      handleContentTypeToggle={handleContentTypeToggle}
                      metaMutation={metaMutation}
                      snippetMutation={snippetMutation}
                    />
                  </div>
                  <div className="flex flex-col w-full items-start justify-between pl-4">
                    <div className="flex w-full items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                        {/* {React.cloneElement(type.icon as any, {
                        className: "w-4 h-4 text-indigo-500",
                      })} */}
                        {type.name}
                      </h3>
                      <span
                        className={`flex items-center justify-center px-3 py-1 rounded-xl gap-2 text-xs font-bold ${
                          type.social === "SEO"
                            ? "bg-indigo-50 text-indigo-600"
                            : type.social === "Página"
                              ? "bg-green-50 text-green-600"
                              : "bg-purple-50 text-purple-600"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            type.social === "SEO"
                              ? "bg-indigo-600"
                              : type.social === "Página"
                                ? "bg-green-600"
                                : "bg-purple-500"
                          }`}
                        ></div>
                        {type.social}
                      </span>
                    </div>
                    <p className="w-5/6 text-sm text-gray-600">
                      {type.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* <Transition appear show={showProductSearch} as={Fragment}>
          <Dialog
            as="div"
            className="relative z-50"
            onClose={() => setShowProductSearch(false)}
          >
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-black bg-opacity-25" />
            </Transition.Child>

            <div className="fixed inset-0 overflow-y-auto">
              <div className="flex min-h-full items-center justify-center p-4">
                <Transition.Child
                  as={Fragment}
                  enter="ease-out duration-300"
                  enterFrom="opacity-0 scale-95"
                  enterTo="opacity-100 scale-100"
                  leave="ease-in duration-200"
                  leaveFrom="opacity-100 scale-100"
                  leaveTo="opacity-0 scale-95"
                >
                  <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
                    <div className="flex items-center justify-between mb-6">
                      <Dialog.Title className="text-xl font-semibold text-gray-900">
                        Agregar Productos
                      </Dialog.Title>
                      <button
                        onClick={() => setShowProductSearch(false)}
                        className="text-gray-400 hover:text-gray-500"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>

                    <div className="mb-6">
                      <div className="flex gap-4 mb-4">
                        <div className="flex-1">
                          <div className="relative">
                            <input
                              type="text"
                              value={productSearchTerm}
                              onChange={(e) =>
                                setProductSearchTerm(e.target.value)
                              }
                              placeholder="Buscar productos..."
                              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                            />
                            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          </div>
                        </div>
                        <button className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg flex items-center gap-2 hover:bg-gray-200">
                          <Filter className="w-5 h-5" />
                          Filtros
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 max-h-[400px] overflow-y-auto">
                      {filteredProducts.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleSelectProduct(product)}
                          className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 cursor-pointer"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900">
                              {product.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm text-gray-500">
                                SKU: {product.sku}
                              </span>
                              <span className="text-sm text-gray-500">•</span>
                              <span className="text-sm text-gray-500">
                                Stock: {product.stock}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-gray-900">
                              ${product.price}
                            </div>
                            <div className="text-sm text-gray-500">
                              {product.stock} disponibles
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </div>
          </Dialog>
        </Transition> */}

        {/* Modals */}
        {/* <PreviewModal
            isOpen={previewOpen}
            onClose={() => setPreviewOpen(false)}
            isGenerating={isGenerating}
          /> */}

        {configOpen && (
          <PromptConfiguration onClose={() => setConfigOpen(false)} />
        )}
      </div>
    </div>
  );
}

{
  /* {activeTab === "prompts" && (
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-1/3 space-y-4">
                    {prompts.map((prompt) => (
                      <button
                        key={prompt.id}
                        onClick={() => setSelectedPromptId(prompt.id)}
                        className={`w-full p-4 rounded-lg border text-left transition-colors ${
                          selectedPromptId === prompt.id
                            ? "bg-indigo-50 border-indigo-200"
                            : "border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <h3 className="font-medium text-gray-900">
                          {prompt.name}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {prompt.description}
                        </p>
                      </button>
                    ))}
                  </div>

                  {selectedPrompt && (
                    <div className="flex-1 space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nombre del Prompt
                        </label>
                        <input
                          type="text"
                          value={selectedPrompt.name}
                          onChange={(e) =>
                            handlePromptChange(
                              selectedPrompt.id,
                              "name",
                              e.target.value
                            )
                          }
                          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Descripción
                        </label>
                        <input
                          type="text"
                          value={selectedPrompt.description}
                          onChange={(e) =>
                            handlePromptChange(
                              selectedPrompt.id,
                              "description",
                              e.target.value
                            )
                          }
                          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Template
                        </label>
                        <textarea
                          value={selectedPrompt.template}
                          onChange={(e) =>
                            handlePromptChange(
                              selectedPrompt.id,
                              "template",
                              e.target.value
                            )
                          }
                          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20 min-h-[200px]"
                          placeholder="Escribe el template del prompt aquí..."
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-medium text-gray-700">
                            Variables
                          </h4>
                          <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="space-y-4">
                          {selectedPrompt.variables.map((variable) => (
                            <div
                              key={variable.id}
                              className="flex items-center gap-4"
                            >
                              <input
                                type="text"
                                value={variable.name}
                                onChange={(e) =>
                                  handleVariableChange(
                                    selectedPrompt.id,
                                    variable.id,
                                    e.target.value
                                  )
                                }
                                className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                              />
                              <input
                                type={variable.type}
                                value={variable.defaultValue}
                                onChange={(e) =>
                                  handleVariableChange(
                                    selectedPrompt.id,
                                    variable.id,
                                    variable.type === "number"
                                      ? Number(e.target.value)
                                      : e.target.value
                                  )
                                }
                                className="w-32 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                              />
                              <button className="text-red-500 hover:text-red-600">
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )} */
}

{
  /* {activeTab === "llm" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Modelo
                  </label>
                  <select
                    value={llmConfig.model}
                    onChange={(e) =>
                      setLLMConfig({ ...llmConfig, model: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="gpt-4">GPT-4</option>
                    <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Temperatura
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={llmConfig.temperature}
                      onChange={(e) =>
                        setLLMConfig({
                          ...llmConfig,
                          temperature: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600 mt-1">
                      {llmConfig.temperature}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Máximo de Tokens
                    </label>
                    <input
                      type="number"
                      value={llmConfig.maxTokens}
                      onChange={(e) =>
                        setLLMConfig({
                          ...llmConfig,
                          maxTokens: Number(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Top P
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={llmConfig.topP}
                      onChange={(e) =>
                        setLLMConfig({
                          ...llmConfig,
                          topP: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600 mt-1">
                      {llmConfig.topP}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Penalización por Frecuencia
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="0.1"
                      value={llmConfig.frequencyPenalty}
                      onChange={(e) =>
                        setLLMConfig({
                          ...llmConfig,
                          frequencyPenalty: Number(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600 mt-1">
                      {llmConfig.frequencyPenalty}
                    </div>
                  </div>
                </div>
              </div>
            )} */
}
