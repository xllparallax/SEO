// import { Link } from "@tanstack/react-router";
// import { ChevronRight } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { ReactNode } from "react";

export const Route = createFileRoute("/_layout/retail/")({
  component: Catalog,
});

export interface Automation {
  slug: string;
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

// export const categories: Category[] = [
//   {
//     id: "retail",
//     title: "Retail",
//     description:
//       "Automatiza procesos claves del comercio como comparación de precios, gestión de inventario y más.",
//     icon: <Store className="w-5 h-5" />,
//     services: [
//       {
//         id: "price-comparator",
//         title: "Comparador de Precios",
//         description:
//           "Analiza precios de la competencia y mejora tu estrategia comercial.",
//         icon: <LineChart className="w-4 h-4" />,
//       },
//     ],
//   },
// ];

// export const automations: Automation[] = [
//   {
//     slug: "pricing",
//     id: "auto-5",
//     title: "Monitor de Competencia",
//     description: "Monitoriza precios de competidores y ajusta estrategias",
//     category: "retail",
//     service: "price-comparator",
//     icon: <LineChart className="w-4 h-4" />,
//   },
// ];

// export const cmsConnections: CMSConnection[] = [
//   {
//     id: "cms-1",
//     name: "Mi Tienda Shopify",
//     type: "shopify",
//     status: "connected",
//     lastSync: "2023-05-15T14:30:00Z",
//   },
//   {
//     id: "cms-2",
//     name: "Blog WordPress",
//     type: "wordpress",
//     status: "connected",
//     lastSync: "2023-05-10T09:15:00Z",
//   },
//   {
//     id: "cms-3",
//     name: "Tienda WooCommerce",
//     type: "woocommerce",
//     status: "disconnected",
//   },
// ];

function Catalog() {
  // const [searchTerm, setSearchTerm] = useState<string>("");
  // const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  // const [selectedService, setSelectedService] = useState<string | null>(null);

  // const getFilteredAutomations = (categoryId: string): Automation[] => {
  //   return automations.filter((automation) => {
  //     const matchesCategory = automation.category === categoryId;

  //     const matchesService =
  //       !selectedService || automation.service === selectedService;

  //     const matchesSearch =
  //       searchTerm === "" ||
  //       automation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       automation.description.toLowerCase().includes(searchTerm.toLowerCase());

  //     return matchesCategory && matchesService && matchesSearch;
  //   });
  // };

  // const hasCategoryMatchingAutomations = (categoryId: string): boolean => {
  //   return getFilteredAutomations(categoryId).length > 0;
  // };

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

  // const getServiceById = (serviceId: string): Service | undefined => {
  //   for (const category of categories) {
  //     const service = category.services.find((s) => s.id === serviceId);
  //     if (service) return service;
  //   }
  //   return undefined;
  // };

  // const resetFilters = () => {
  //   setSelectedCategory(null);
  //   setSelectedService(null);
  //   setSearchTerm("");
  // };

  // const categoriesWithResults = categories.filter((category) =>
  //   selectedCategory
  //     ? category.id === selectedCategory
  //     : hasCategoryMatchingAutomations(category.id)
  // );

  // const totalMatchingAutomations = categoriesWithResults.reduce(
  //   (total, category) => total + getFilteredAutomations(category.id).length,
  //   0
  // );

  // const getAutomationDestination = (automation: Automation) => {
  //   if (automation.category === "agents") {
  //     if (automation.service === "restaurants") {
  //       return `/restaurants`;
  //     }
  //     return `/automation/${automation.id}`;
  //   }

  //   if (automation.category === "seo") {
  //     if (automation.service === "collections") {
  //       return `/collections`;
  //     }
  //     return `/automation/${automation.slug}`;
  //   }

  //   return `/${automation.slug}`;
  // };

  return (
    <div className="p-6">
      <div className="space-y-10">
        {/* {totalMatchingAutomations > 0 &&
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
                  <h2 className="text-xl font-medium text-gray-800">
                    {category.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredCategoryAutomations.map((automation) => (
                    <Link
                      key={automation.id}
                      to={getAutomationDestination(automation)}
                      className="flex flex-col justify-evenly border-2 bg-white border-gray-200 rounded p-4 hover:border-gray-300 transition-colors rounded-xl"
                    >
                      <div className="flex items-center mb-2">
                        <span className="text-amber-600 mr-2 p-2 rounded bg-amber-50">
                          {automation.icon}
                        </span>
                        <h3 className="font-medium text-gray-800">
                          {automation.title}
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
          })} */}
      </div>
    </div>
  );
}
