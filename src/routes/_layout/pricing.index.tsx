import { Link } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import {
  FileText,
  BookOpen,
  LayoutGrid,
  ClipboardCheck,
  Store,
  LineChart,
  Link as Ranking,
  ChevronRight,
  Tag,
} from "lucide-react";
import { ReactNode, useState } from "react";

export const Route = createFileRoute("/_layout/pricing/")({
  component: Catalog,
});

export interface Automation {
  id: string;
  title: string;
  description: string;
  category: string;
  service: string;
  icon: ReactNode;
  popular?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  services: Service[];
}

export interface CMSConnection {
  id: string;
  name: string;
  type: string;
  status: "connected" | "disconnected";
  lastSync?: string;
}

export const categories: Category[] = [
  {
    id: "pricing",
    title: "Pricing",
    description:
      "Descubre estrategias de precios inteligentes para maximizar tus ingresos y atraer más clientes.",
    icon: <Tag className="w-5 h-5" />,
    services: [
      {
        id: "price-comparator",
        title: "Comparador de Precios",
        description:
          "Analiza y compara precios del mercado para optimizar tu estrategia comercial.",
        icon: <LineChart className="w-4 h-4" />,
      },
    ],
  },
];

export const automations: Automation[] = [
  {
    id: "auto-1",
    title: "Generador de Meta Tags",
    description: "Crea meta tags optimizados para SEO basados en tu contenido",
    category: "seo",
    service: "on-page-seo",
    icon: <Ranking className="w-4 h-4" />,
    popular: true,
  },
  {
    id: "auto-2",
    title: "Optimizador de Imágenes",
    description:
      "Mejora el rendimiento y SEO de las imágenes con ALT text y compresión",
    category: "seo",
    service: "enriched-content",
    icon: <FileText className="w-4 h-4" />,
  },
  {
    id: "auto-3",
    title: "Estructura de Recetas Schema",
    description: "Genera automáticamente schema markup para recetas",
    category: "seo",
    service: "recipes",
    icon: <ClipboardCheck className="w-4 h-4" />,
    popular: true,
  },
  {
    id: "auto-4",
    title: "Asistente de Reservas",
    description: "Automatiza reservas y gestiona disponibilidad en tiempo real",
    category: "agents",
    service: "restaurants",
    icon: <Store className="w-4 h-4" />,
    popular: true,
  },
  {
    id: "auto-5",
    title: "Monitor de Competencia",
    description: "Monitoriza precios de competidores y ajusta estrategias",
    category: "pricing",
    service: "price-comparator",
    icon: <LineChart className="w-4 h-4" />,
  },
  {
    id: "auto-6",
    title: "Optimizador de Colecciones",
    description: "Mejora la estructura y palabras clave de tus colecciones",
    category: "seo",
    service: "collections",
    icon: <LayoutGrid className="w-4 h-4" />,
  },
  {
    id: "auto-7",
    title: "Creador de Outline para Blog",
    description: "Genera estructuras de contenido SEO-friendly para blogs",
    category: "seo",
    service: "blogs",
    icon: <BookOpen className="w-4 h-4" />,
  },
];

export const cmsConnections: CMSConnection[] = [
  {
    id: "cms-1",
    name: "Mi Tienda Shopify",
    type: "shopify",
    status: "connected",
    lastSync: "2023-05-15T14:30:00Z",
  },
  {
    id: "cms-2",
    name: "Blog WordPress",
    type: "wordpress",
    status: "connected",
    lastSync: "2023-05-10T09:15:00Z",
  },
  {
    id: "cms-3",
    name: "Tienda WooCommerce",
    type: "woocommerce",
    status: "disconnected",
  },
];

function Catalog() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const getFilteredAutomations = (categoryId: string): Automation[] => {
    return automations.filter((automation) => {
      const matchesCategory = automation.category === categoryId;

      const matchesService =
        !selectedService || automation.service === selectedService;

      const matchesSearch =
        searchTerm === "" ||
        automation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        automation.description.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesService && matchesSearch;
    });
  };

  const hasCategoryMatchingAutomations = (categoryId: string): boolean => {
    return getFilteredAutomations(categoryId).length > 0;
  };

  // const clearSearch = () => {
  //   setSearchTerm("");
  // };

  // const handleServiceFilter = (serviceId: string) => {
  //   setSelectedService(selectedService === serviceId ? null : serviceId);
  // };

  // const handleCategoryFilter = (categoryId: string) => {
  //   setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  //   setSelectedService(null);
  // };

  const getServiceById = (serviceId: string): Service | undefined => {
    for (const category of categories) {
      const service = category.services.find((s) => s.id === serviceId);
      if (service) return service;
    }
    return undefined;
  };

  // const resetFilters = () => {
  //   setSelectedCategory(null);
  //   setSelectedService(null);
  //   setSearchTerm("");
  // };

  const categoriesWithResults = categories.filter((category) =>
    selectedCategory
      ? category.id === selectedCategory
      : hasCategoryMatchingAutomations(category.id)
  );

  const totalMatchingAutomations = categoriesWithResults.reduce(
    (total, category) => total + getFilteredAutomations(category.id).length,
    0
  );

  const getAutomationDestination = (automation: Automation) => {
    if (automation.category === "agents") {
      if (automation.service === "restaurants") {
        return `/restaurants`;
      }
      return `/automation/${automation.id}`;
    }

    if (automation.category === "seo") {
      if (automation.service === "collections") {
        return `/collections`;
      }
      return `/automation/${automation.id}`;
    }

    return `/automation/${automation.id}`;
  };

  return (
    <div className="p-6">
      {/* <div className="mb-4">
        <h1 className="text-2xl font-semibold text-gray-800">
          ¡Bienvenido de nuevo, John!
        </h1>
        <p className="text-gray-600 mt-1">
          Potencia tu negocio con nuestras soluciones de IA
        </p>
      </div> */}

      <div className="space-y-10">
        {totalMatchingAutomations > 0 &&
          categoriesWithResults.map((category) => {
            const filteredCategoryAutomations = getFilteredAutomations(
              category.id
            );
            if (filteredCategoryAutomations.length === 0) return null;

            return (
              <section key={category.id}>
                <div className="mb-5 flex items-center">
                  <span
                    className={`flex items-center justify-center w-8 h-8 rounded-full mr-3 ${
                      category.id === "seo"
                        ? "bg-blue-50 text-blue-600"
                        : category.id === "agents"
                          ? "bg-purple-50 text-purple-600"
                          : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {category.icon}
                  </span>
                  <div>
                    <h2 className="text-xl font-medium text-gray-800">
                      {category.title}
                    </h2>
                    <p>
                      Optimiza tu contenido y mejora el posicionamiento de tu
                      negocio en los buscadores.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredCategoryAutomations.map((automation) => (
                    <Link
                      key={automation.id}
                      to={getAutomationDestination(automation)}
                      className="flex flex-col justify-evenly border-2 bg-white border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
                          {automation.icon}
                        </span>
                        <h3 className="font-medium text-gray-800">
                          {automation.title}
                          {automation.popular && (
                            <span className="ml-2 px-1.5 py-0.5 bg-yellow-50 text-yellow-700 text-xs rounded-full">
                              Popular
                            </span>
                          )}
                        </h3>
                      </div>
                      <p className="text-xs text-gray-600 mb-3">
                        {automation.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          {getServiceById(automation.service)?.title}
                        </span>
                        <span className="text-xs text-blue-600 hover:text-blue-800 flex items-center">
                          Usar <ChevronRight className="w-3 h-3 ml-1" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
      </div>
    </div>
  );
}
