import React, { ReactNode, useState } from "react";
import {
  Settings,
  Building2,
  Save,
  Plus,
  Trash2,
  AlertCircle,
  Search,
  Star,
  Type,
  Wand2,
  FileText,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { GoBackButton } from "../ui/button-go-back";
import { Title } from "../ui/title";
import { Button } from "../ui/button";
import { InputText, Label } from "../ui/input";
import { Textarea } from "../ui/text-area";
import { KeywordInput } from "../ui/keyword";
import { z } from "zod";

const CollectionSchema = z.object({
  searchQuery: z.string(),
  keywords: z.array(z.string()),
  metaKeywords: z.array(z.string()),
  referenceText: z.string(),
  url: z
    .string()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "La URL debe estar en formato slug, ejemplo: televisores-samsung"
    )
    .or(z.literal("")),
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
  icon: ReactNode;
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
    icon: <Type className="w-5 h-5" />,
    description: "Meta título y meta descripción optimizados para SEO",
  },
  {
    id: "content",
    name: "Contenido Principal",
    icon: <FileText className="w-5 h-5" />,
    description: "Contenido principal de la página",
  },
  {
    id: "snippet",
    name: "Snippet (Posición 0)",
    icon: <Star className="w-5 h-5" />,
    description: "Contenido optimizado para la posición 0 de Google",
  },
];

const mockProducts = [
  {
    id: "1",
    name: "Banano Maduro",
    brand: "Frutas Premium",
    price: 2624,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&q=80",
    sku: "750",
    stock: 99999,
  },
  {
    id: "2",
    name: "Zanahoria Primera",
    brand: "Verduras Select",
    price: 4880,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&q=80",
    sku: "625",
    stock: 99999,
  },
  {
    id: "3",
    name: "Cebolla Cabezona Blanca",
    brand: "Verduras Select",
    price: 3800,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?w=500&q=80",
    sku: "613",
    stock: 99999,
  },
];

export function Generator() {
  const [collection, setCollection] = useState({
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

  const [referenceText, setReferenceText] = useState("");
  const [configOpen, setConfigOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const [errors, setErrors] = useState({
    searchQuery: [] as string[],
    url: [] as string[],
  });

  const navigate = useNavigate();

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

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

  const validateSearchQuery = (query: string): string[] => {
    const errors: string[] = [];

    if (!query.trim()) {
      errors.push("El campo de búsqueda es obligatorio.");
    }

    if (query.trim().length < 5) {
      errors.push("El campo de búsqueda debe tener al menos 5 caracteres.");
    }

    if (query.length > 100) {
      errors.push("El campo de búsqueda no puede superar 100 caracteres.");
    }

    // Solo se permiten letras, números y espacios
    if (!/^[a-zA-Z0-9\s]+$/.test(query)) {
      errors.push(
        "El campo de búsqueda contiene caracteres no permitidos. Solo se permiten letras, números y espacios."
      );
    }

    const slug = slugify(query);
    if (!slug) {
      errors.push("La búsqueda no genera una URL válida.");
    }

    return errors;
  };

  const validateUrl = (url: string): string[] => {
    const urlErrors: string[] = [];
    if (!url.trim()) {
      urlErrors.push("La URL es obligatoria.");
    }
    if (url !== url.toLowerCase()) {
      urlErrors.push("La URL debe estar en minúsculas.");
    }
    if (/\s/.test(url)) {
      urlErrors.push("La URL no debe contener espacios. Use '-' en su lugar.");
    }

    if (!/^[a-z0-9-]+$/.test(url)) {
      urlErrors.push("La URL tiene un formato inválido.");
    }
    return urlErrors;
  };

  const handleGenerate = async () => {
    const validationResult = CollectionSchema.safeParse(collection);
    if (!validationResult.success) {
      console.error(validationResult.error.format());
      return false;
    }
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "searchQuery") {
      const newUrl = slugify(value);
      setCollection((prev) => ({
        ...prev,
        searchQuery: value,
        url: newUrl,
      }));
      // Actualizamos tanto los errores de URL como los de searchQuery
      setErrors((prev) => ({
        ...prev,
        url: [],
        searchQuery: validateSearchQuery(value),
      }));
    } else {
      setCollection((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const goBack = () => {
    navigate({ to: "/collections" });
  };

  return (
    <div className="w-full flex flex-col">
      <div className="flex items-center gap-2 mb-6 px-6 pt-4">
        <GoBackButton
          onClick={() => {
            goBack();
          }}
        />
        <Title level="h1">Generador de Contenido</Title>
      </div>

      <form>
        <div className="w-full flex justify-center gap-6 px-6 pb-6">
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-end mb-6">
                <Button
                  variant="outline"
                  icon={<Settings size={16} />}
                  onClick={() => setConfigOpen(true)}
                >
                  Configuración
                </Button>
              </div>

              <div className="mb-6">
                <Label>Intención de Búsqueda</Label>
                <div className="relative flex gap-2">
                  <div className="relative flex-1">
                    <InputText
                      value={collection.searchQuery}
                      name="searchQuery"
                      onChange={handleOnChange}
                      className="pl-10"
                      placeholder="¿Qué están buscando tus usuarios?"
                    />

                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                {errors.searchQuery && errors.searchQuery.length > 0 && (
                  <div className="flex flex-wrap my-4 gap-3">
                    {errors.searchQuery.map((errorMsg, index) => (
                      <div className="py-1 px-3 rounded-md bg-red-100">
                        <p
                          className="text-xs font-semibold uppercase text-red-700"
                          key={index}
                        >
                          {errorMsg}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="mb-6">
                <Label>URL</Label>
                <div className="relative flex gap-2">
                  <div className="relative flex-1">
                    <InputText
                      value={collection.url}
                      name="url"
                      onChange={handleOnChange}
                      className="pl-10"
                      placeholder="¿Qué están buscando tus usuarios?"
                    />

                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                {errors.url && errors.url.length > 0 && (
                  <div className="flex flex-wrap my-4 gap-3">
                    {errors.url.map((errorMsg, index) => (
                      <div className="py-1 px-3 rounded-md bg-red-100">
                        <p
                          className="text-xs font-semibold uppercase text-red-700"
                          key={index}
                        >
                          {errorMsg}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* <BannerUploader banner={banner} onChange={setBanner} /> */}

              <div className="grid grid-cols-2 gap-6 mb-6">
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
                  label=" Keywords para Meta Contenido"
                />
              </div>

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

              {/* Reference Text */}
              <div className="mb-6">
                <Textarea
                  value={referenceText}
                  onChange={(e) => setReferenceText(e.target.value)}
                  label="Texto de Referencia (Opcional)"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setPreviewOpen(true)}
                  className="px-4 py-2 text-sm bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 font-medium"
                >
                  <Eye className="w-5 h-5" />
                  Vista Previa
                </button>
                <Button
                  icon={<Wand2 size={16} />}
                  onClick={handleGenerate}
                  // disabled={
                  //   !collection.searchQuery ||
                  //   errors.searchQuery.length > 0 ||
                  //   errors.url.length > 0
                  // }
                  className="px-4 py-2 text-sm bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium disabled:opacity-50 disabled:cursor-not-allowed "
                >
                  Generar Contenido
                </Button>
              </div>
            </div>
          </div>

          <div className="col-span-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-500" />
                Contenidos a Generar
              </h2>

              <div className="space-y-4">
                {contentTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`p-4 rounded-lg border transition-colors ${
                      selectedContentTypes.includes(type.id)
                        ? "bg-indigo-50 border-indigo-100"
                        : "bg-gray-50 border-gray-200"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900 flex items-center gap-2">
                        {React.cloneElement(type.icon as any, {
                          className: "w-4 h-4 text-indigo-500",
                        })}
                        {type.name}
                      </h3>
                      <button
                        // onClick={() => handleContentTypeToggle(type.id)}
                        className={`w-5 h-5 rounded-full border flex items-center cursor-pointer justify-center ${
                          selectedContentTypes.includes(type.id)
                            ? "bg-indigo-500 border-indigo-500 text-white"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedContentTypes.includes(type.id) && (
                          <CheckCircle2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">{type.description}</p>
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
      </form>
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
