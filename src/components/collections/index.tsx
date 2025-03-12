import {
  Search,
  X,
  Mic,
  Target,
  ShoppingBasket,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  MessageSquare,
} from "lucide-react";
import { HTMLAttributes, useEffect, useState } from "react";
import {
  MdVisibility,
  MdTrendingUp,
  MdDateRange,
  MdStorage,
  MdInsertLink,
} from "react-icons/md";
import { Button } from "../button";
import Avatar from "../ui/avatar";

const data = {
  title: "Best Smart TVs for Home Entertainment",
  introduction:
    "Finding the perfect Smart TV can enhance your home entertainment experience. In this guide, we explore the top choices based on features, price, and technology.",
  content: [
    {
      subtitle: "What is the best Smart TV for gaming?",
      paragraph:
        "Choosing a Smart TV for gaming requires considering refresh rate, response time, and compatibility with gaming consoles.",
      list: {
        type: "ul",
        items: [
          "High refresh rate (120Hz or higher)",
          "Low input lag for smooth gameplay",
          "Support for HDMI 2.1",
        ],
      },
    },
    {
      subtitle: "How to choose the right screen size?",
      paragraph:
        "Selecting the right screen size depends on the viewing distance and the room’s layout.",
      list: {
        type: "ol",
        items: [
          "Measure the distance from the TV to the seating area.",
          "Use a size-to-distance chart for an optimal experience.",
          "Consider the resolution (4K or 8K) for a sharper image.",
        ],
      },
    },
  ],
  conclusion:
    "Smart TVs offer a range of features tailored for different needs. Whether you prioritize gaming, streaming, or general entertainment, choosing the right TV enhances your experience.",
  frequently_asked_questions: [
    {
      question: "Which brand offers the best Smart TV in 2024?",
      answer:
        "Brands like Samsung, LG, and Sony are known for high-quality Smart TVs with cutting-edge technology.",
    },
    {
      question: "Is OLED or QLED better?",
      answer:
        "OLED provides deeper blacks and better contrast, while QLED offers brighter images and durability.",
    },
  ],
};

import { Snippet } from "./snippet";

type Collection = {
  metaTitle: string;
  metaDescription: string;
  voiceSearch: string;
  snippet: SnippetData;
};

type SnippetData = {
  title: string;
  introduction: string;
  content: {
    subtitle: string;
    paragraph: string;
    list?: { type: string; items: string[] };
  }[];
  conclusion: string;
  frequently_asked_questions: { question: string; answer: string }[];
};

interface AIDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (suggestion: string) => void;
  type:
    | "metaTitle"
    | "metaDescription"
    | "voiceSearch"
    | "title"
    | "introduction"
    | "conclusion";
  context?: string;
}

const AIDialog: React.FC<AIDialogProps> = ({
  isOpen,
  onClose,
  onSelect,
  type,
  context,
}) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState<string>("");
  const [refinementPrompt, setRefinementPrompt] = useState<string>("");

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      // Simulación de llamada a la API
      setTimeout(() => {
        const getSuggestions = () => {
          switch (type) {
            case "metaTitle":
              return [
                "Guía Completa: Optimización SEO para E-commerce 2024",
                "Estrategias SEO Avanzadas para Tiendas Online",
                "SEO E-commerce: Técnicas y Mejores Prácticas",
              ];
            case "metaDescription":
              return [
                "Descubre las mejores estrategias de SEO para e-commerce. Aprende técnicas avanzadas de optimización, mejora tu visibilidad y aumenta las ventas de tu tienda online.",
                "Guía definitiva de SEO para comercio electrónico. Optimiza tu tienda online, mejora tu ranking en buscadores y aumenta el tráfico orgánico.",
                "Implementa estrategias SEO efectivas en tu e-commerce. Incluye técnicas probadas, consejos de expertos y casos de éxito para maximizar resultados.",
              ];
            case "voiceSearch":
              return [
                "Optimiza tu tienda online para búsquedas por voz con estas estrategias probadas. Incluye palabras clave conversacionales y preguntas frecuentes.",
                "Mejora la visibilidad de tu e-commerce en búsquedas por voz. Adapta tu contenido al lenguaje natural y las consultas de voz más comunes.",
                "Estrategia completa de SEO para búsquedas por voz en comercio electrónico. Optimiza para asistentes virtuales y búsquedas conversacionales.",
              ];
            default:
              return [
                "Sugerencia 1 basada en el contexto actual",
                "Sugerencia 2 considerando el contenido existente",
                "Sugerencia 3 optimizada para SEO",
              ];
          }
        };

        setSuggestions(getSuggestions());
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
            Sugerencias de IA para{" "}
            {type === "metaTitle"
              ? "Meta Título"
              : type === "metaDescription"
                ? "Meta Descripción"
                : type === "voiceSearch"
                  ? "Búsqueda por Voz"
                  : type === "title"
                    ? "Título"
                    : type === "introduction"
                      ? "Introducción"
                      : "Conclusión"}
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
                <p className="text-sm text-gray-600">{suggestion}</p>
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

export function SEOFields({ collection }: { collection: Collection }) {
  const [activeTab, setActiveTab] = useState("content");
  const [editedCollection, setEditedCollection] = useState(collection);
  const [aiDialog, setAIDialog] = useState<{
    isOpen: boolean;
    type:
      | "metaTitle"
      | "metaDescription"
      | "voiceSearch"
      | "title"
      | "introduction"
      | "conclusion";
    context?: string;
  } | null>(null);

  const handleInputChange = (field: keyof Collection, value: string) => {
    setEditedCollection((prev) => ({ ...prev, [field]: value }));
  };

  const handleSnippetChange = (field: keyof SnippetData, value: string) => {
    setEditedCollection((prev) => ({
      ...prev,
      snippet: { ...prev.snippet, [field]: value },
    }));
  };

  const handleAIDialogOpen = (
    type:
      | "metaTitle"
      | "metaDescription"
      | "voiceSearch"
      | "title"
      | "introduction"
      | "conclusion"
  ) => {
    let context = "";

    switch (type) {
      case "metaTitle":
        context = `Meta Descripción actual: "${editedCollection.metaDescription}"`;
        break;
      case "metaDescription":
        context = `Meta Título actual: "${editedCollection.metaTitle}"`;
        break;
      case "voiceSearch":
        context = `Meta Título: "${editedCollection.metaTitle}"\nMeta Descripción: "${editedCollection.metaDescription}"`;
        break;
      case "title":
        context = `Meta Título: "${editedCollection.metaTitle}"\nIntroducción actual: "${editedCollection.snippet.introduction}"`;
        break;
      case "introduction":
        context = `Título: "${editedCollection.snippet.title}"\nContenido: ${editedCollection.snippet.content.map((s) => s.subtitle).join(", ")}`;
        break;
      case "conclusion":
        context = `Título: "${editedCollection.snippet.title}"\nIntroducción: "${editedCollection.snippet.introduction}"\nContenido: ${editedCollection.snippet.content.map((s) => s.subtitle).join(", ")}`;
        break;
    }

    setAIDialog({
      isOpen: true,
      type,
      context,
    });
  };

  const handleAISelection = (suggestion: string) => {
    if (!aiDialog) return;

    if (
      aiDialog.type === "metaTitle" ||
      aiDialog.type === "metaDescription" ||
      aiDialog.type === "voiceSearch"
    ) {
      handleInputChange(aiDialog.type, suggestion);
    } else {
      handleSnippetChange(aiDialog.type, suggestion);
    }

    setAIDialog(null);
  };

  const saveChanges = () => {
    alert("Cambios guardados correctamente");
  };

  return (
    <div>
      <div className="border-b border-gray-200 bg-white">
        <nav className="-mb-px flex" aria-label="Tabs">
          {[
            { name: "Meta Data", id: "content", icon: Search },
            { name: "Position 0", id: "position0", icon: Target },
            { name: "Búsqueda por voz", id: "voice", icon: Mic },
            { name: "Productos", id: "products", icon: ShoppingBasket },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-6 border-b-2 flex items-center font-medium text-sm cursor-pointer ${
                activeTab === tab.id
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6 space-y-6">
        {activeTab === "content" && (
          <div key="content" className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">
                  Meta Título
                </label>
                <button
                  onClick={() => handleAIDialogOpen("metaTitle")}
                  className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
                >
                  <Sparkles size={16} />
                  Sugerir con IA
                </button>
              </div>
              <input
                type="text"
                value={editedCollection.metaTitle}
                onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Ej. black-friday-2025"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">
                  Meta Descripción
                </label>
                <button
                  onClick={() => handleAIDialogOpen("metaDescription")}
                  className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
                >
                  <Sparkles size={16} />
                  Sugerir con IA
                </button>
              </div>
              <textarea
                rows={3}
                value={editedCollection.metaDescription}
                onChange={(e) =>
                  handleInputChange("metaDescription", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Ingrese la meta descripción"
              />
            </div>
          </div>
        )}

        {activeTab === "voice" && (
          <div key="voice">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">
                Contenido para búsqueda por voz
              </label>
              <button
                onClick={() => handleAIDialogOpen("voiceSearch")}
                className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
              >
                <Sparkles size={16} />
                Sugerir con IA
              </button>
            </div>
            <textarea
              rows={6}
              value={editedCollection.voiceSearch}
              onChange={(e) => handleInputChange("voiceSearch", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Ej. Descripción optimizada para búsqueda por voz"
            />
          </div>
        )}

        {activeTab === "position0" && (
          <Snippet
            data={data}
            onEdit={handleSnippetChange}
            onRegenerate={() => {}}
            isRegenerating={false}
          />
        )}

        <div className="flex justify-end">
          <button
            onClick={saveChanges}
            className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 flex items-center"
          >
            Guardar cambios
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
        />
      )}
    </div>
  );
}

interface User {
  name: string;
  avatar: string;
  lastCollection: {
    name: string;
    date: string;
  };
  totalCollections: number;
  impressions: number;
  ctr: number;
  totalLinks: number;
  lastUpdate: string;
}

const mockUserData: User = {
  name: "Carlos Pérez",
  avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  lastCollection: {
    name: "SEO para Ecommerce",
    date: "2024-03-01",
  },
  totalCollections: 12,
  impressions: 56789,
  ctr: 4.5,
  totalLinks: 34,
  lastUpdate: "2024-03-10",
};

export function UserStats({ user }: { user: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleModal = () => setIsOpen(!isOpen);

  return (
    <>
      <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
        <Avatar image={user.image} />
        {/* <Button onClick={toggleModal} className="cursor-pointer" /> */}
      </div>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 transition-opacity">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full">
            <div className="flex justify-between items-center border-b pb-2">
              <h2 className="text-xl font-bold">{mockUserData.name}</h2>
              <button
                onClick={toggleModal}
                className="text-gray-500 hover:text-gray-700"
              >
                ✖
              </button>
            </div>

            <div className="flex items-center space-x-4 mt-4">
              <img
                src={mockUserData.avatar}
                alt={mockUserData.name}
                className="w-16 h-16 rounded-full border border-gray-300"
              />
              <div>
                <p className="text-gray-500 text-sm">
                  Última colección creada:
                </p>
                <p className="font-medium text-gray-800">
                  {mockUserData.lastCollection.name}
                </p>
                <p className="text-xs text-gray-400">
                  {mockUserData.lastCollection.date}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-3 flex items-center space-x-3 border rounded-lg">
                <MdStorage className="text-blue-500 text-xl" />
                <div>
                  <p className="text-xs text-gray-500">Total colecciones</p>
                  <p className="font-bold text-gray-800">
                    {mockUserData.totalCollections}
                  </p>
                </div>
              </div>
              <div className="p-3 flex items-center space-x-3 border rounded-lg">
                <MdVisibility className="text-green-500 text-xl" />
                <div>
                  <p className="text-xs text-gray-500">Impresiones</p>
                  <p className="font-bold text-gray-800">
                    {mockUserData.impressions.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="p-3 flex items-center space-x-3 border rounded-lg">
                <MdTrendingUp className="text-purple-500 text-xl" />
                <div>
                  <p className="text-xs text-gray-500">CTR promedio</p>
                  <p className="font-bold text-gray-800">{mockUserData.ctr}%</p>
                </div>
              </div>
              <div className="p-3 flex items-center space-x-3 border rounded-lg">
                <MdInsertLink className="text-yellow-500 text-xl" />
                <div>
                  <p className="text-xs text-gray-500">Enlaces generados</p>
                  <p className="font-bold text-gray-800">
                    {mockUserData.totalLinks}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-500">Última actualización:</p>
              <p className="text-gray-800 font-medium flex items-center space-x-2">
                <MdDateRange className="text-gray-500" />
                <span>{mockUserData.lastUpdate}</span>
              </p>
            </div>

            <Button
              onClick={toggleModal}
              className="mt-4 w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded"
            >
              Cerrar
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  gradient?: "none" | "primary" | "secondary" | "accent";
  hover?: boolean;
  bordered?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = "md",
  gradient = "none",
  hover = false,
  bordered = false,
  className = "",
  ...props
}) => {
  const paddingClasses = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  };

  const gradientClasses = {
    none: "bg-white dark:bg-dark-200",
    primary: "bg-gradient-primary",
    secondary: "bg-gradient-secondary",
    accent: "bg-gradient-accent",
  };

  const hoverClass = hover
    ? "transition-transform duration-300 hover:scale-105 hover:shadow-lg"
    : "";

  const borderClass =
    bordered && gradient === "none"
      ? "border border-light-400 dark:border-dark-300"
      : "";

  return (
    <div
      className={`shadow rounded-2xl card rounded-card shadow-card ${paddingClasses[padding]} ${gradientClasses[gradient]} ${hoverClass} ${borderClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: {
    value: string | number;
    positive: boolean;
  };
  icon: React.ReactNode;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  imageUrl?: string;
}

export const MetricsCard: React.FC<MetricsCardProps> = ({
  title,
  value,
  change,
  icon,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>

          {change && (
            <div className="mt-1 flex items-center">
              <span
                className={`text-sm font-medium ${
                  change.positive ? "text-green-600" : "text-red-600"
                }`}
              >
                {change.positive ? "+" : ""}
                {change.value}
              </span>
            </div>
          )}
        </div>

        <div className="p-3 bg-indigo-50 rounded-full">{icon}</div>
      </div>
    </div>
  );
};

interface ProductSelectorProps {
  products: Product[];
  selectedProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onRemoveProduct: (productId: string) => void;
}

export const ProductSelector: React.FC<ProductSelectorProps> = ({
  products,
  selectedProducts,
  onSelectProduct,
  onRemoveProduct,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedProducts.some((p) => p.id === product.id)
  );

  return (
    <div className="w-full">
      <div className="relative">
        <div className="flex items-center border rounded-md bg-white">
          <div className="pl-3 text-gray-400">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            className="w-full py-2 px-3 outline-none text-gray-700"
          />
        </div>

        {showResults && searchTerm && (
          <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
                  onClick={() => {
                    onSelectProduct(product);
                    setSearchTerm("");
                    setShowResults(false);
                  }}
                >
                  <div className="w-10 h-10 bg-gray-200 rounded-md mr-3 flex-shrink-0">
                    {product.imageUrl && (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover rounded-md"
                      />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {product.name}
                    </p>
                    <p className="text-xs text-gray-500">{product.sku}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-2 text-sm text-gray-500">
                No se encontraron productos
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Productos seleccionados ({selectedProducts.length})
        </h4>
        <div className="space-y-2">
          {selectedProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between bg-gray-50 p-2 rounded-md"
            >
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-200 rounded-md mr-2 flex-shrink-0">
                  {product.imageUrl && (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-md"
                    />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {product.name}
                  </p>
                  <p className="text-xs text-gray-500">{product.sku}</p>
                </div>
              </div>
              <button
                onClick={() => onRemoveProduct(product.id)}
                className="text-gray-400 hover:text-red-500"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function ProductCard({ product }: { product: any }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {product.tag && (
          <span
            className={`absolute top-2 left-2 px-3 py-1 text-xs font-bold rounded-full text-white ${product.tag === "Más vendido" ? "bg-green-500" : "bg-blue-500"}`}
          >
            {product.tag}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
        <p className="text-gray-600">${product.price}</p>
      </div>
    </div>
  );
}
