import React, { ReactNode, useState, Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import {
  Settings,
  Building2,
  Save,
  Plus,
  Trash2,
  AlertCircle,
  Search,
  Hash,
  X,
  Star,
  Type,
  Wand2,
  FileText,
  Eye,
  CheckCircle2,
  Image as ImageIcon,
  ArrowLeft,
  ShoppingBag,
  Filter,
  ChevronDown,
} from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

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
  const [searchTerm, setSearchTerm] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [selectedContentTypes, setSelectedContentTypes] = useState<string[]>([
    "meta",
    "content",
    "snippet",
  ]);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [metaKeywords, setMetaKeywords] = useState<string[]>([]);
  const [customKeyword, setCustomKeyword] = useState("");
  const [customMetaKeyword, setCustomMetaKeyword] = useState("");
  const [referenceText, setReferenceText] = useState("");
  const [showCustomization, setShowCustomization] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<any[]>([]);
  const [showProductSearch, setShowProductSearch] = useState(false);
  const [productSearchTerm, setProductSearchTerm] = useState("");
  //   const [banner, setBanner] = useState<Banner | null>(null);
  const navigate = useNavigate();

  const handleAddKeyword = (type: "content" | "meta") => {
    const keyword = type === "content" ? customKeyword : customMetaKeyword;
    const currentKeywords = type === "content" ? keywords : metaKeywords;
    const setKeywordsFn = type === "content" ? setKeywords : setMetaKeywords;
    const setCustomKeywordFn =
      type === "content" ? setCustomKeyword : setCustomMetaKeyword;

    if (keyword.trim() && !currentKeywords.includes(keyword.trim())) {
      setKeywordsFn([...currentKeywords, keyword.trim()]);
      setCustomKeywordFn("");
    }
  };

  const handleRemoveKeyword = (keyword: string, type: "content" | "meta") => {
    const setKeywordsFn = type === "content" ? setKeywords : setMetaKeywords;
    const currentKeywords = type === "content" ? keywords : metaKeywords;
    setKeywordsFn(currentKeywords.filter((k) => k !== keyword));
  };

  const handleContentTypeToggle = (typeId: string) => {
    setSelectedContentTypes((prev) =>
      prev.includes(typeId)
        ? prev.filter((id) => id !== typeId)
        : [...prev, typeId]
    );
  };

  const handleSelectProduct = (product: Product) => {
    if (!selectedProducts.find((p) => p.id === product.id)) {
      setSelectedProducts([...selectedProducts, product]);
    }
    setShowProductSearch(false);
    setProductSearchTerm("");
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setPreviewOpen(true);

    // Simulación de generación
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsGenerating(false);
  };

  const handleRemoveProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter((p) => p.id !== productId));
  };

  const filteredProducts = mockProducts.filter((product) =>
    product.name.toLowerCase().includes(productSearchTerm.toLowerCase())
  );

  const goBack = () => {
    navigate({ to: "/seo/collections" });
  };

  return (
    <div className="w-full flex flex-col">
      <div className="flex items-center mb-6 px-6 pt-4">
        <button
          className="mr-4 p-2 rounded-full hover:bg-gray-100 cursor-pointer"
          onClick={() => {
            goBack();
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          Generador de Contenido
        </h1>
      </div>

      <div className="w-full flex justify-center gap-6 px-6 pb-6">
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-end mb-6">
              <button
                onClick={() => setConfigOpen(true)}
                className="px-4 py-2 bg-transparent border gap-2 border-indigo-700 text-indigo-700 rounded-lg text-sm font-medium flex items-center cursor-pointer"
                // className="flex cursor-pointer items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200"
              >
                <Settings className="w-5 h-5" />
                Configuración
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Intención de Búsqueda
              </label>
              <div className="relative flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="¿Qué están buscando tus usuarios?"
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL
              </label>
              <div className="relative flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="¿Qué están buscando tus usuarios?"
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                  />
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* <BannerUploader banner={banner} onChange={setBanner} /> */}

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Keywords para Contenido
                </label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customKeyword}
                      onChange={(e) => setCustomKeyword(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleAddKeyword("content")
                      }
                      placeholder="Agregar keyword"
                      className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <button
                      onClick={() => handleAddKeyword("content")}
                      className="px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 cursor-pointer"
                    >
                      <Plus className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {keywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        <Hash className="w-4 h-4" />
                        {keyword}
                        <button
                          onClick={() =>
                            handleRemoveKeyword(keyword, "content")
                          }
                          className="ml-1 text-gray-400 hover:text-gray-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Keywords para Meta Contenido
                </label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customMetaKeyword}
                      onChange={(e) => setCustomMetaKeyword(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleAddKeyword("meta")
                      }
                      placeholder="Agregar meta keyword"
                      className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <button
                      onClick={() => handleAddKeyword("meta")}
                      className="px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 cursor-pointer"
                    >
                      <Plus className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {metaKeywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm"
                      >
                        <Hash className="w-4 h-4" />
                        {keyword}
                        <button
                          onClick={() => handleRemoveKeyword(keyword, "meta")}
                          className="ml-1 text-indigo-400 hover:text-indigo-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Products Section */}
            <div className="mb-6">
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
            </div>

            {/* Reference Text */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Texto de Referencia (Opcional)
                </label>
              </div>
              <textarea
                value={referenceText}
                onChange={(e) => setReferenceText(e.target.value)}
                placeholder="Agrega información relevante que ayude a generar contenido más preciso..."
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500/20 min-h-[80px] resize-none"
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
              <button
                onClick={handleGenerate}
                disabled={!searchTerm}
                className="px-4 py-2 text-sm bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 font-medium disabled:opacity-50 disabled:cursor-not-allowed "
              >
                <Wand2 className="w-5 h-5" />
                Generar Contenido
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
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
                      onClick={() => handleContentTypeToggle(type.id)}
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

        <Transition appear show={showProductSearch} as={Fragment}>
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
        </Transition>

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
