import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  FolderOpen,
  Folder,
  Search,
  X,
  Mic,
  Target,
  ShoppingBasket,
  ChevronDownIcon,
} from "lucide-react";
import { HTMLAttributes, useState } from "react";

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

function SmartTVGuide({ data }: { data: any }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-800">{data.title}</h1>
      <p className="mt-2 text-gray-600">{data.introduction}</p>
      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-700">Main Features</h2>
        {data.content.map((section, index) => (
          <div key={index} className="mt-4 p-4 bg-gray-100 rounded-lg">
            <h3 className="font-semibold text-lg">{section.subtitle}</h3>
            <p className="text-gray-600">{section.paragraph}</p>
            {/* List Rendering */}
            {section.list && (
              <div className="mt-2">
                {section.list.type === "ul" ? (
                  <ul className="list-disc pl-6 text-gray-700">
                    {section.list.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <ol className="list-decimal pl-6 text-gray-700">
                    {section.list.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Conclusión */}
      <div className="mt-6 p-4 bg-gray-100 rounded-lg">
        <h2 className="text-lg font-semibold text-gray-700">Conclusion</h2>
        <p className="text-gray-600">{data.conclusion}</p>
      </div>

      <FAQSection faqs={data.frequently_asked_questions} />
    </div>
  );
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

export interface FAQItem {
  question: string;
  answer: string;
}

function FAQSection({ faqs }: { faqs: any }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-2">
        Frequently Asked Questions
      </h2>
      <div className="space-y-2">
        {faqs.map((faq, index) => (
          <div key={index} className="rounded-lg bg-gray-100 shadow-sm">
            <button
              className="w-full text-left p-4 flex justify-between items-center focus:outline-none"
              onClick={() => toggleFAQ(index)}
            >
              <span className="font-semibold text-gray-800">
                {faq.question}
              </span>
              <ChevronDownIcon
                className={`w-5 h-5 text-gray-600 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="p-4 bg-white text-gray-600 border-t">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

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

export interface Category {
  id: string;
  name: string;
  children?: Category[];
}

interface CategoryTreeProps {
  categories: Category[];
  selectedCategories: string[];
  onSelectCategory: (categoryId: string, selected: boolean) => void;
}

export const CategoryTree: React.FC<CategoryTreeProps> = ({
  categories,
  selectedCategories,
  onSelectCategory,
}) => {
  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >({});

  const toggleExpand = (categoryId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const renderCategory = (category: Category, level = 0) => {
    const isExpanded = expandedCategories[category.id];
    const isSelected = selectedCategories.includes(category.id);
    const hasChildren = category.children && category.children.length > 0;

    return (
      <div key={category.id} className="select-none">
        <div
          className={`flex items-center py-2 px-2 hover:bg-gray-100 rounded ${
            isSelected ? "bg-indigo-50" : ""
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
        >
          {hasChildren ? (
            <button
              onClick={() => toggleExpand(category.id)}
              className="mr-1 text-gray-500 hover:text-gray-700"
            >
              {isExpanded ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </button>
          ) : (
            <span className="w-5 h-5 mr-1"></span>
          )}

          <span className="mr-2">
            {isExpanded ? (
              <FolderOpen size={18} className="text-indigo-500" />
            ) : (
              <Folder size={18} className="text-gray-500" />
            )}
          </span>

          <label className="flex items-center cursor-pointer flex-1">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={(e) => onSelectCategory(category.id, e.target.checked)}
              className="mr-2 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm text-gray-700">{category.name}</span>
          </label>
        </div>

        {isExpanded && hasChildren && (
          <div className="ml-2">
            {category.children!.map((child) =>
              renderCategory(child, level + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="border rounded-md bg-white overflow-auto max-h-96">
      {categories.map((category) => renderCategory(category))}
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

// @ts-check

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

const mockCollection = {
  title: "Televisores Samsung",
  metaTitle: "Mejores Televisores Samsung 2024: Guía Completa de Compra",
  metaDescription:
    "Encuentra los televisores Samsung más vendidos. Comparamos QLED vs OLED, precios y características. ¿Cuál es el mejor TV Samsung para ti? ✓ Ofertas 2024",
  voiceContent:
    "Los mejores televisores Samsung en 2024 son el Samsung Neo QLED QN90B para gaming, el Samsung S95B OLED para calidad de imagen premium, y el Samsung Crystal UHD AU7000 para presupuestos ajustados.",
  position0: {
    mainFeature: {
      title: "Samsung Neo QLED QN90B",
      description:
        "Mejor TV gaming con tecnología Mini LED, ideal para PS5 y Xbox Series X",
      highlights: ["120Hz refresh rate", "HDR 2000", "Gaming Hub integrado"],
    },
    alternatives: [
      {
        title: "Samsung S95B OLED",
        description:
          "Mejor calidad de imagen con negros perfectos y colores vibrantes",
        highlights: ["4K OLED", "Procesador Neural 4K", "Dolby Atmos"],
      },
      {
        title: "Samsung Crystal UHD",
        description:
          "Mejor relación calidad-precio con excelente rendimiento 4K",
        highlights: [
          "Crystal Processor 4K",
          "AirSlim Design",
          "Precio accesible",
        ],
      },
    ],
  },
  products: [
    {
      id: 1,
      name: "Samsung Neo QLED QN90B",
      price: "2,499.99",
      image:
        "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=1000",
      tag: "Más vendido",
    },
    {
      id: 2,
      name: "Samsung S95B OLED",
      price: "1,999.99",
      image:
        "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=1000",
      tag: "Premium",
    },
  ],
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

export function Content() {
  const [activeTab, setActiveTab] = useState("content");
  const [isEditing, setIsEditing] = useState(false);
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setGenerating(false);
    setShowAIPanel(false);
  };

  return (
    <div>
      <>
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

        <div className="p-6">
          <>
            {activeTab === "content" && (
              <div key="content" className="space-y-6">
                <div className="rounded-xl">
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="meta title"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Meta Título
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={mockCollection.metaTitle}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="Ej. black-friday-2025"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="meta title"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Meta Descripción
                      </label>
                      <textarea
                        rows={3}
                        id="meta description"
                        value={mockCollection.metaDescription}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="Ej. black-friday-2025"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "position0" && (
              <div key="position0" className="space-y-8">
                <SmartTVGuide data={data} />
              </div>
            )}

            {activeTab === "products" && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Productos en esta colección
                  </h3>
                  <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                    Ver todos <ChevronRight className="inline h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {mockCollection.products.map((product) => (
                    <ProductCard product={product} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === "voice" && (
              <div key="voice" className="space-y-6">
                <div>
                  <div>
                    <label
                      htmlFor="meta title"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Contenido para búsqueda por voz
                    </label>
                    <textarea
                      rows={6}
                      id="voiceContent"
                      value={mockCollection.voiceContent}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Ej. black-friday-2025"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div key="settings" className="text-center text-gray-500 py-12">
                Configuración de la colección
              </div>
            )}

            {activeTab === "analytics" && (
              <div key="analytics" className="text-center text-gray-500 py-12">
                Métricas y análisis de rendimiento
              </div>
            )}
          </>
        </div>
      </>
    </div>
  );
}

import {
  MdVisibility,
  MdTrendingUp,
  MdDateRange,
  MdStorage,
  MdInsertLink,
} from "react-icons/md";
import { Button } from "../button";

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

export function UserStatsModal() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleModal = () => setIsOpen(!isOpen);

  return (
    <>
      <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
        <Button onClick={toggleModal} className="cursor-pointer" />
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
