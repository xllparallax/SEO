import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  Edit,
  Trash2,
  Eye,
  ArrowUpRight,
  X,
  Plus,
  CheckCircle,
  Clock,
  Globe,
  ChevronRight,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { useState } from "react";
import { MdCategory, MdPublish, MdVisibility } from "react-icons/md";
import { Card, UserStats } from "../../../../components/collections";
import { useQuery } from "@tanstack/react-query";
import { authClient } from "../../../../../lib/auth-client";

function formatDate(dateString: string) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const Route = createFileRoute(
  "/_seo/(collections)/_collections/seo/collections/"
)({
  component: RouteComponent,
});

const CategoryLabel = ({ categories }: { categories: any }) => {
  const getCategoryPath = (cats: any): string[] => {
    const path: string[] = [];
    let currentCategories = cats;

    while (currentCategories.length > 0) {
      const current = currentCategories[0];
      path.push(current.name);
      currentCategories = current.subcategories;
    }

    return path;
  };

  const categoryPath = getCategoryPath(categories);

  return (
    <div className="flex items-center">
      {categoryPath.map((category, idx) => (
        <div key={category + idx} className="flex items-center">
          {idx > 0 && <ChevronRight size={12} className="mx-1 text-gray-400" />}
          <div
            className={
              idx === categoryPath.length - 1
                ? "text-gray-700 font-medium flex items-center"
                : "text-gray-500"
            }
          >
            {category}
          </div>
        </div>
      ))}
    </div>
  );
};

function RouteComponent() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { data: session } = authClient.useSession();

  const { data: collections } = useQuery({
    queryKey: ["collections"],
    queryFn: async () => {
      const response = fetch("http://localhost:3000/collections", {
        credentials: "include",
      });

      const collections = (await response).json();

      return collections;
    },
  });

  const { data: collectionsStats } = useQuery({
    queryKey: ["collectins-stats"],
    queryFn: async () => {
      const response = fetch("http://localhost:3000/collections/stats", {
        credentials: "include",
      });
      const collections = (await response).json();

      return collections;
    },
  });

  // const [showFilters, setShowFilters] = useState(false);
  // const [appliedFilters, setAppliedFilters] = useState({
  //   categories: [],
  //   statuses: [],
  // });
  // const [filteredCollections, setFilteredCollections] = useState(collections);
  // const { data: session, isPending } = authClient.useSession();
  // const [isOpen, setIsOpen] = useState(false);

  // Extract unique categories and statuses for filter options
  // const allCategories = [
  //   ...new Set(
  //     collections.map((collection) => {
  //       const parts = collection.category.split(" > ");
  //       return parts[0]; // Get the main category
  //     })
  //   ),
  // ];

  // const handleOnClose = () => {
  //   setIsOpen(false);
  // };

  // const allStatuses = [
  //   ...new Set(collections.map((collection) => collection.status)),
  // ];

  // Apply filters when tab changes, filters change, or search query changes
  // useEffect(() => {
  //   let filtered = collections;

  //   // Filter by tab
  //   if (activeTab !== "all") {
  //     filtered = filtered.filter(
  //       (collection) => collection.status === activeTab
  //     );
  //   }

  //   // Apply category filters if any are selected
  //   if (appliedFilters.categories.length > 0) {
  //     filtered = filtered.filter((collection) => {
  //       const mainCategory = collection.category.split(" > ")[0];
  //       return appliedFilters.categories.includes(mainCategory);
  //     });
  //   }

  //   // Apply status filters if any are selected
  //   if (appliedFilters.statuses.length > 0) {
  //     filtered = filtered.filter((collection) =>
  //       appliedFilters.statuses.includes(collection.status)
  //     );
  //   }

  //   // Apply search query
  //   if (searchQuery) {
  //     const query = searchQuery.toLowerCase();
  //     filtered = filtered.filter(
  //       (collection) =>
  //         collection.name.toLowerCase().includes(query) ||
  //         collection.category.toLowerCase().includes(query)
  //     );
  //   }

  //   setFilteredCollections(filtered);
  // }, [activeTab, appliedFilters, searchQuery]);

  // // Toggle filter for category or status
  // const toggleFilter = (type, value) => {
  //   setAppliedFilters((prev) => {
  //     const current = [...prev[type]];
  //     const index = current.indexOf(value);

  //     if (index > -1) {
  //       current.splice(index, 1);
  //     } else {
  //       current.push(value);
  //     }

  //     return { ...prev, [type]: current };
  //   });
  // };

  // Clear all filters
  // const clearFilters = () => {
  //   setAppliedFilters({
  //     categories: [],
  //     statuses: [],
  //   });
  //   setSearchQuery("");
  // };

  // Count applied filters
  // const filterCount =
  //   appliedFilters.categories.length + appliedFilters.statuses.length;

  return (
    <div className="p-6 pt-4 flex-1">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Colecciones</h1>
          <p className="text-[#6B7280]">
            Administra y optimiza tus colecciones de productos para SEO.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/seo/collections/generate"
            className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 flex items-center"
          >
            <Plus size={16} className="mr-2" />
            Generar
          </Link>
          <Link
            to="/seo/collections/program"
            className="px-4 py-2 bg-transparent border border-indigo-700 text-indigo-700 rounded-lg text-sm font-medium flex items-center"
          >
            <Calendar size={16} className="mr-2" />
            Programar
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Card className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm uppercase font-medium">
                Total Colecciones
              </p>
              <h2 className="text-gray-900 font-bold text-3xl">
                {collectionsStats?.totalOfCollections}
              </h2>
            </div>
            <MdCategory className="text-gray-500 text-3xl" />
          </div>
        </Card>

        <Card className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm uppercase font-medium">
                Publicadas
              </p>
              <h3 className="text-gray-900 font-bold text-3xl">
                {collectionsStats?.publishedCollections}
              </h3>
            </div>
            <MdPublish className="text-green-500 text-3xl" />
          </div>
        </Card>

        <Card className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm uppercase font-medium">
                Impresiones
              </p>
              <h3 className="text-gray-900 font-bold text-3xl">0</h3>
            </div>
            <MdVisibility className="text-blue-500 text-3xl" />
          </div>
        </Card>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-6">
        <div className="p-4 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0">
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-3 py-2 text-sm font-medium rounded-md ${
                  activeTab === "all"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setActiveTab("published")}
                className={`px-3 py-2 text-sm font-medium rounded-md ${
                  activeTab === "published"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Publicadas
              </button>
              <button
                onClick={() => setActiveTab("pending")}
                className={`px-3 py-2 text-sm font-medium rounded-md ${
                  activeTab === "pending"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Pendientes
              </button>
            </div>
            <div className="flex space-x-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar colecciones..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-64"
                />
                <Search
                  size={16}
                  className="absolute left-3 top-2.5 text-gray-400"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              {/* <button
                className={`p-2 border rounded-md hover:bg-gray-50 relative cursor-pointer ${
                  filterCount > 0
                    ? "border-indigo-500 text-indigo-600"
                    : "border-gray-300 text-gray-500"
                }`}
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal size={20} />
                {filterCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {filterCount}
                  </span>
                )}
              </button> */}
            </div>
          </div>

          {/* {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium text-gray-700">Filtros</h3>
                {filterCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-indigo-600 hover:text-indigo-800"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    Categoría
                  </h4>
                  <div className="space-y-2">
                    {allCategories.map((category) => (
                      <label
                        key={category}
                        className="flex items-center space-x-2"
                      >
                        <input
                          type="checkbox"
                          checked={appliedFilters.categories.includes(category)}
                          onChange={() => toggleFilter("categories", category)}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-700">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    Estado
                  </h4>
                  <div className="space-y-2">
                    {allStatuses.map((status) => (
                      <label
                        key={status}
                        className="flex items-center space-x-2"
                      >
                        <input
                          type="checkbox"
                          checked={appliedFilters.statuses.includes(status)}
                          onChange={() => toggleFilter("statuses", status)}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-700">
                          {status === "published"
                            ? "Publicada"
                            : status === "pending"
                              ? "Pendiente"
                              : "Indexada"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {filterCount > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {appliedFilters.categories.map((category) => (
                    <div
                      key={category}
                      className="flex items-center bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs"
                    >
                      <span>{category}</span>
                      <button
                        onClick={() => toggleFilter("categories", category)}
                        className="ml-1 text-indigo-700 hover:text-indigo-900"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  {appliedFilters.statuses.map((status) => (
                    <div
                      key={status}
                      className="flex items-center bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs"
                    >
                      <span>
                        {status === "published"
                          ? "Publicada"
                          : status === "pending"
                            ? "Pendiente"
                            : "Borrador"}
                      </span>
                      <button
                        onClick={() => toggleFilter("statuses", status)}
                        className="ml-1 text-indigo-700 hover:text-indigo-900"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )} */}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Nombre
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Categoría
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Estado
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Tráfico
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Última Actualización
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {collections?.length > 0 ? (
                collections?.map((collection) => (
                  <tr key={collection.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <UserStats user={{ image: session?.user.image }} />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {collection.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <CategoryLabel categories={collection.categories} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex gap-2 text-xs leading-5 items-center font-semibold rounded-full ${
                          collection.statu === "published"
                            ? "bg-green-100 text-green-800"
                            : collection.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-[#4285F4] text-[#FFFFFF]"
                        }`}
                      >
                        {collection.statu === "published" ? (
                          <CheckCircle className="w-3.5 h-3.5" />
                        ) : collection.statu === "pending" ? (
                          <Clock className="w-3.5 h-3.5" />
                        ) : (
                          <Globe className="w-3.5 h-3.5" />
                        )}
                        {collection.statu === "published"
                          ? "Publicada"
                          : collection.statu === "pending"
                            ? "Pendiente"
                            : "Indexada"}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="inline-flex gap-2 items-center">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {collection.traffic}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        <div className="text-sm text-gray-900">
                          {formatDate(collection.updatedAt)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button className="p-1 text-gray-500 hover:text-indigo-600 cursor-pointer">
                          <Eye size={16} />
                        </button>
                        <button
                          className="p-1 text-gray-500 hover:text-indigo-600 cursor-pointer"
                          onClick={() => {
                            navigate({
                              to: `/seo/collections/${collection.id}/edit`,
                            });
                          }}
                        >
                          <Edit size={16} />
                        </button>
                        <button className="p-1 text-gray-500 hover:text-red-600 cursor-pointer">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No se encontraron colecciones con los filtros aplicados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Mostrando <span className="font-medium">{collections?.length}</span>
            {/* <span className="font-medium">24</span> colecciones */}
          </div>
          <div className="flex space-x-2">
            <button
              className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              disabled
            >
              Anterior
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
              Siguiente
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Colecciones Destacadas</h2>
          <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center">
            Ver todas
            <ArrowUpRight size={14} className="ml-1" />
          </button>
        </div>
        <div className="space-y-4">
          {collections?.filter(
            (collection) => collection.status === "published"
          )?.length > 0 ? (
            collections
              ?.filter((collection) => collection.status === "published")
              ?.slice(0, 3)
              ?.map((collection) => (
                <div
                  key={collection.id}
                  className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <h3 className="font-medium">{collection.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-indigo-600">
                      {collection.traffic}
                    </p>
                    <p className="text-sm text-gray-500">visitas/mes</p>
                  </div>
                </div>
              ))
          ) : (
            <div className="text-center text-gray-500 py-6">
              <p className="text-sm">
                No hay colecciones destacadas por el momento.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Types
interface Collection {
  id: string;
  name: string;
  searchIntent: string;
  customUrl: string;
  category: string;
  keywords: string[];
  status: "pending" | "processing" | "published" | "indexed";
  scheduledFor: string | null;
  createdAt: string;
  products: string[];
  notifyOnComplete: boolean;
}

interface Category {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
}

// Mock data
const MOCK_CATEGORIES: Category[] = [
  { id: "cat-001", name: "Electrónica" },
  { id: "cat-002", name: "Ropa" },
  { id: "cat-003", name: "Hogar" },
  { id: "cat-004", name: "Deportes" },
  { id: "cat-005", name: "Belleza" },
  { id: "cat-006", name: "Juguetes" },
  { id: "cat-007", name: "Alimentos" },
  { id: "cat-008", name: "Libros" },
];

const MOCK_COLLECTIONS: Collection[] = [
  {
    id: "col-001",
    name: "Ofertas de Verano",
    searchIntent: "mejores ofertas verano 2025",
    customUrl: "ofertas-verano-2025",
    category: "cat-002",
    keywords: ["ofertas verano", "descuentos verano", "ropa verano ofertas"],
    status: "published",
    scheduledFor: null,
    createdAt: "2025-04-15T10:30:00",
    products: ["prod-001", "prod-002", "prod-003"],
    notifyOnComplete: true,
  },
  {
    id: "col-002",
    name: "Tecnología Gaming",
    searchIntent: "mejores accesorios gaming 2025",
    customUrl: "accesorios-gaming-2025",
    category: "cat-001",
    keywords: [
      "accesorios gaming",
      "periféricos gaming",
      "tecnología para gamers",
    ],
    status: "indexed",
    scheduledFor: null,
    createdAt: "2025-04-10T14:20:00",
    products: ["prod-004", "prod-005"],
    notifyOnComplete: true,
  },
  {
    id: "col-003",
    name: "Colección Invierno",
    searchIntent: "ropa abrigada invierno 2025",
    customUrl: "coleccion-invierno-2025",
    category: "cat-002",
    keywords: ["ropa invierno", "abrigos", "moda invierno"],
    status: "pending",
    scheduledFor: "2025-05-15T09:00:00",
    createdAt: "2025-04-20T11:45:00",
    products: [],
    notifyOnComplete: true,
  },
  {
    id: "col-004",
    name: "Decoración Hogar",
    searchIntent: "ideas decoración hogar moderno",
    customUrl: "decoracion-hogar-moderno",
    category: "cat-003",
    keywords: ["decoración moderna", "accesorios hogar", "muebles modernos"],
    status: "processing",
    scheduledFor: "2025-04-25T14:00:00",
    createdAt: "2025-04-18T16:30:00",
    products: [],
    notifyOnComplete: true,
  },
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-001",
    name: "Camiseta Básica",
    brand: "Marca A",
    category: "cat-002",
    price: 1200,
    image: "https://placehold.co/300x300/3B82F6/FFFFFF/png?text=Camiseta",
  },
  {
    id: "prod-002",
    name: "Pantalón Vaquero",
    brand: "Marca B",
    category: "cat-002",
    price: 2500,
    image: "https://placehold.co/300x300/7E22CE/FFFFFF/png?text=Pantalón",
  },
  {
    id: "prod-003",
    name: "Zapatillas Deportivas",
    brand: "Marca C",
    category: "cat-004",
    price: 3800,
    image: "https://placehold.co/300x300/0EA5E9/FFFFFF/png?text=Zapatillas",
  },
  {
    id: "prod-004",
    name: "Teclado Mecánico Gaming",
    brand: "Marca D",
    category: "cat-001",
    price: 8500,
    image: "https://placehold.co/300x300/10B981/FFFFFF/png?text=Teclado",
  },
  {
    id: "prod-005",
    name: "Auriculares Gaming",
    brand: "Marca D",
    category: "cat-001",
    price: 4200,
    image: "https://placehold.co/300x300/F59E0B/FFFFFF/png?text=Auriculares",
  },
  {
    id: "prod-006",
    name: "Lámpara de Mesa",
    brand: "Marca E",
    category: "cat-003",
    price: 1800,
    image: "https://placehold.co/300x300/6B7280/FFFFFF/png?text=Lámpara",
  },
];

// Search intent suggestions
const SEARCH_INTENT_SUGGESTIONS = [
  "mejores ofertas",
  "productos más vendidos",
  "novedades en",
  "comparativa de",
  "guía de compra",
  "tendencias en",
  "descuentos en",
  "outlet de",
];

// Mock stats for dashboard
const COLLECTION_STATS = {
  total: 24,
  published: 18,
  indexed: 12,
  pending: 6,
  impressions: 45600,
  clicks: 3200,
  ctr: 7.02,
};

// const Collections: React.FC = () => {
//   const { language } = useLanguageStore();
//   const { t } = useTranslation(language);
//   const { addToast } = useToastStore();

//   // State for collections
//   const [collections, setCollections] =
//     useState<Collection[]>(MOCK_COLLECTIONS);
//   const [filteredCollections, setFilteredCollections] =
//     useState<Collection[]>(MOCK_COLLECTIONS);

//   // State for search and filters
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");

//   // State for tabs
//   const [activeTab, setActiveTab] = useState<
//     "manual" | "scheduled" | "dashboard"
//   >("dashboard");

//   // State for manual generation form
//   const [manualForm, setManualForm] = useState({
//     searchIntent: "",
//     customUrl: "",
//     category: "",
//     keywords: "",
//     includeProducts: "auto",
//   });

//   // State for scheduled generation form
//   const [scheduledForm, setScheduledForm] = useState({
//     name: "",
//     searchIntent: "",
//     customUrl: "",
//     category: "",
//     keywords: "",
//     scheduledDate: "",
//     scheduledTime: "",
//     numberOfCollections: 1,
//     notifyOnComplete: true,
//   });

//   // State for content preview
//   const [isPreviewOpen, setIsPreviewOpen] = useState(false);
//   const [previewContent, setPreviewContent] = useState("");

//   // State for product selection
//   const [isProductSelectorOpen, setIsProductSelectorOpen] = useState(false);
//   const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
//   const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);

//   // State for collection details modal
//   const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
//   const [selectedCollection, setSelectedCollection] =
//     useState<Collection | null>(null);

//   // Apply filters when search term or status filter changes
//   useEffect(() => {
//     let filtered = [...collections];

//     // Apply search filter
//     if (searchTerm) {
//       filtered = filtered.filter(
//         (collection) =>
//           collection.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           collection.customUrl.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }

//     // Apply status filter
//     if (statusFilter !== "all") {
//       filtered = filtered.filter(
//         (collection) => collection.status === statusFilter
//       );
//     }

//     setFilteredCollections(filtered);
//   }, [collections, searchTerm, statusFilter]);

//   // Generate custom URL from search intent
//   const generateCustomUrl = (searchIntent: string) => {
//     return searchIntent
//       .toLowerCase()
//       .replace(/[^\w\s]/gi, "")
//       .replace(/\s+/g, "-");
//   };

//   // Handle manual form input changes
//   const handleManualFormChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;

//     setManualForm((prev) => {
//       const updated = { ...prev, [name]: value };

//       // Auto-generate URL if search intent changes
//       if (name === "searchIntent") {
//         updated.customUrl = generateCustomUrl(value);
//       }

//       return updated;
//     });
//   };

//   // Handle scheduled form input changes
//   const handleScheduledFormChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;

//     setScheduledForm((prev) => {
//       const updated = { ...prev, [name]: value };

//       // Auto-generate URL if search intent changes
//       if (name === "searchIntent") {
//         updated.customUrl = generateCustomUrl(value);
//       }

//       return updated;
//     });
//   };

//   // Handle toggle for notify on complete
//   const handleNotifyToggle = () => {
//     setScheduledForm((prev) => ({
//       ...prev,
//       notifyOnComplete: !prev.notifyOnComplete,
//     }));
//   };

//   // Generate content for manual collection
//   const generateContent = () => {
//     // Validate form
//     if (
//       !manualForm.searchIntent ||
//       !manualForm.category ||
//       !manualForm.keywords
//     ) {
//       addToast({
//         type: "error",
//         message: "Por favor complete todos los campos obligatorios",
//         duration: 3000,
//       });
//       return;
//     }

//     // Simulate content generation
//     setPreviewContent(`
//       <h1>Página optimizada para SEO: ${manualForm.searchIntent}</h1>
//       <p>Esta es una vista previa del contenido generado automáticamente para la intención de búsqueda "${manualForm.searchIntent}".</p>
//       <h2>Productos Recomendados</h2>
//       <ul>
//         ${
//           selectedProducts.length > 0
//             ? selectedProducts
//                 .map((id) => {
//                   const product = MOCK_PRODUCTS.find((p) => p.id === id);
//                   return product
//                     ? `<li>${product.name} - $${product.price}</li>`
//                     : "";
//                 })
//                 .join("")
//             : "<li>No hay productos seleccionados</li>"
//         }
//       </ul>
//       <h2>Palabras clave optimizadas</h2>
//       <p>${manualForm.keywords}</p>
//     `);

//     setIsPreviewOpen(true);
//   };

//   // Schedule collection generation
//   const scheduleCollection = () => {
//     // Validate form
//     if (
//       !scheduledForm.name ||
//       !scheduledForm.searchIntent ||
//       !scheduledForm.category ||
//       !scheduledForm.keywords ||
//       !scheduledForm.scheduledDate ||
//       !scheduledForm.scheduledTime
//     ) {
//       addToast({
//         type: "error",
//         message: "Por favor complete todos los campos obligatorios",
//         duration: 3000,
//       });
//       return;
//     }

//     // Create scheduled date
//     const scheduledDateTime = `${scheduledForm.scheduledDate}T${scheduledForm.scheduledTime}:00`;

//     // Create new collection(s)
//     const newCollections: Collection[] = [];

//     for (let i = 0; i < scheduledForm.numberOfCollections; i++) {
//       const suffix = scheduledForm.numberOfCollections > 1 ? `-${i + 1}` : "";

//       newCollections.push({
//         id: `col-${Date.now()}-${i}`,
//         name: `${scheduledForm.name}${suffix}`,
//         searchIntent: scheduledForm.searchIntent,
//         customUrl: `${scheduledForm.customUrl}${suffix}`,
//         category: scheduledForm.category,
//         keywords: scheduledForm.keywords.split(",").map((k) => k.trim()),
//         status: "pending",
//         scheduledFor: scheduledDateTime,
//         createdAt: new Date().toISOString(),
//         products: [],
//         notifyOnComplete: scheduledForm.notifyOnComplete,
//       });
//     }

//     setCollections((prev) => [...newCollections, ...prev]);

//     // Reset form
//     setScheduledForm({
//       name: "",
//       searchIntent: "",
//       customUrl: "",
//       category: "",
//       keywords: "",
//       scheduledDate: "",
//       scheduledTime: "",
//       numberOfCollections: 1,
//       notifyOnComplete: true,
//     });

//     addToast({
//       type: "success",
//       message: `${scheduledForm.numberOfCollections} colección(es) programada(s) exitosamente`,
//       duration: 3000,
//     });

//     // Switch to dashboard tab
//     setActiveTab("dashboard");
//   };

//   // Publish content from preview
//   const publishContent = () => {
//     // Create new collection
//     const newCollection: Collection = {
//       id: `col-${Date.now()}`,
//       name: manualForm.searchIntent,
//       searchIntent: manualForm.searchIntent,
//       customUrl: manualForm.customUrl,
//       category: manualForm.category,
//       keywords: manualForm.keywords.split(",").map((k) => k.trim()),
//       status: "published",
//       scheduledFor: null,
//       createdAt: new Date().toISOString(),
//       products: selectedProducts,
//       notifyOnComplete: false,
//     };

//     setCollections((prev) => [newCollection, ...prev]);

//     // Close preview
//     setIsPreviewOpen(false);

//     // Reset form
//     setManualForm({
//       searchIntent: "",
//       customUrl: "",
//       category: "",
//       keywords: "",
//       includeProducts: "auto",
//     });

//     setSelectedProducts([]);

//     addToast({
//       type: "success",
//       message: "Colección publicada exitosamente",
//       duration: 3000,
//     });

//     // Switch to dashboard tab
//     setActiveTab("dashboard");
//   };

//   // Open product selector
//   const openProductSelector = () => {
//     setIsProductSelectorOpen(true);
//   };

//   // Toggle product selection
//   const toggleProductSelection = (productId: string) => {
//     setSelectedProducts((prev) => {
//       if (prev.includes(productId)) {
//         return prev.filter((id) => id !== productId);
//       } else {
//         return [...prev, productId];
//       }
//     });
//   };

//   // Confirm product selection
//   const confirmProductSelection = () => {
//     setIsProductSelectorOpen(false);

//     addToast({
//       type: "success",
//       message: `${selectedProducts.length} productos seleccionados`,
//       duration: 3000,
//     });
//   };

//   // View collection details
//   const viewCollectionDetails = (collection: Collection) => {
//     setSelectedCollection(collection);
//     setIsDetailsModalOpen(true);
//   };

//   // Cancel scheduled collection
//   const cancelScheduledCollection = (collectionId: string) => {
//     setCollections((prev) => prev.filter((col) => col.id !== collectionId));

//     addToast({
//       type: "success",
//       message: "Colección programada cancelada",
//       duration: 3000,
//     });

//     // Close details modal if open
//     if (isDetailsModalOpen && selectedCollection?.id === collectionId) {
//       setIsDetailsModalOpen(false);
//     }
//   };

//   // Duplicate collection
//   const duplicateCollection = (collection: Collection) => {
//     const newCollection: Collection = {
//       ...collection,
//       id: `col-${Date.now()}`,
//       name: `${collection.name} (Copia)`,
//       customUrl: `${collection.customUrl}-copia`,
//       createdAt: new Date().toISOString(),
//       status: "pending",
//     };

//     setCollections((prev) => [newCollection, ...prev]);

//     addToast({
//       type: "success",
//       message: "Colección duplicada exitosamente",
//       duration: 3000,
//     });
//   };

//   // Format date
//   const formatDate = (dateString: string | null) => {
//     if (!dateString) return "-";
//     return format(new Date(dateString), "dd/MM/yyyy HH:mm");
//   };

//   // Get status badge
//   const getStatusBadge = (status: string) => {
//     const statusClasses = {
//       pending: "badge badge-warning",
//       processing: "badge badge-info",
//       published: "badge badge-success",
//       indexed: "badge badge-success",
//     };

//     const statusLabels = {
//       pending: "Pendiente",
//       processing: "En proceso",
//       published: "Publicada",
//       indexed: "Indexada",
//     };

//     return (
//       <span className={statusClasses[status as keyof typeof statusClasses]}>
//         {statusLabels[status as keyof typeof statusLabels]}
//       </span>
//     );
//   };

//   // Get category name
//   const getCategoryName = (categoryId: string) => {
//     const category = MOCK_CATEGORIES.find((cat) => cat.id === categoryId);
//     return category ? category.name : categoryId;
//   };

//   // Get status icon
//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case "pending":
//         return <MdOutlineTimer className="text-warning text-xl" />;
//       case "processing":
//         return <MdOutlineRocketLaunch className="text-info text-xl" />;
//       case "published":
//         return <MdOutlineAutoGraph className="text-success text-xl" />;
//       case "indexed":
//         return <MdOutlineInsights className="text-success text-xl" />;
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="page-container">
//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-6 mb-6 text-white shadow-lg">
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
//           <div>
//             <h1 className="text-3xl font-bold mb-2 flex items-center">
//               <MdLanguage className="mr-2 text-4xl" />
//               Colecciones SEO
//             </h1>
//             <p className="text-white/80">
//               Crea y gestiona páginas transaccionales optimizadas para SEO con
//               IA
//             </p>
//           </div>
//           <div className="mt-4 md:mt-0">
//             <Button
//               onClick={() => setActiveTab("manual")}
//               className="bg-white text-primary hover:bg-white/90"
//               iconLeft={<MdAdd />}
//             >
//               Nueva Colección
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Dashboard Tab */}
//       {activeTab === "dashboard" && (
//         <>
//           {/* Stats Cards */}

//           {/* Collections Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
//             {filteredCollections.length > 0 ? (
//               filteredCollections.map((collection) => (
//                 <Card
//                   key={collection.id}
//                   className="border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]"
//                 >
//                   <div className="flex justify-between items-start mb-4">
//                     <div className="flex-1">
//                       <h3 className="text-lg font-bold truncate">
//                         {collection.name}
//                       </h3>
//                       <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
//                         {collection.searchIntent}
//                       </p>
//                     </div>
//                     <div className="ml-2">
//                       {getStatusIcon(collection.status)}
//                     </div>
//                   </div>

//                   <div className="flex items-center mb-3">
//                     <MdLink className="text-gray-400 mr-2" />
//                     <span className="text-primary text-sm truncate">
//                       {collection.customUrl}
//                     </span>
//                   </div>

//                   <div className="flex items-center mb-3">
//                     <MdCategory className="text-gray-400 mr-2" />
//                     <span className="text-sm">
//                       {getCategoryName(collection.category)}
//                     </span>
//                   </div>

//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {collection.keywords.slice(0, 3).map((keyword, index) => (
//                       <span
//                         key={index}
//                         className="bg-gray-100 dark:bg-dark-300 px-2 py-1 rounded-full text-xs"
//                       >
//                         {keyword}
//                       </span>
//                     ))}
//                     {collection.keywords.length > 3 && (
//                       <span className="bg-gray-100 dark:bg-dark-300 px-2 py-1 rounded-full text-xs">
//                         +{collection.keywords.length - 3}
//                       </span>
//                     )}
//                   </div>

//                   <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
//                     <div className="flex items-center">
//                       <MdCalendarToday className="mr-1" />
//                       {formatDate(collection.createdAt)}
//                     </div>
//                     <div>{getStatusBadge(collection.status)}</div>
//                   </div>

//                   <div className="flex justify-between border-t border-gray-100 dark:border-dark-300 pt-4">
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={() => viewCollectionDetails(collection)}
//                       iconLeft={<MdVisibility />}
//                     >
//                       Detalles
//                     </Button>

//                     <div className="flex space-x-2">
//                       <button
//                         onClick={() => duplicateCollection(collection)}
//                         className="p-2 rounded-full text-accent hover:bg-accent-light/10 transition-colors duration-300"
//                         title="Duplicar"
//                       >
//                         <MdContentCopy />
//                       </button>

//                       {collection.status === "pending" && (
//                         <button
//                           onClick={() =>
//                             cancelScheduledCollection(collection.id)
//                           }
//                           className="p-2 rounded-full text-error hover:bg-error-light/10 transition-colors duration-300"
//                           title="Cancelar"
//                         >
//                           <MdDelete />
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 </Card>
//               ))
//             ) : (
//               <div className="col-span-full flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-dark-300 rounded-lg">
//                 <MdSearch className="text-5xl text-gray-300 dark:text-gray-600 mb-4" />
//                 <p className="text-gray-500 dark:text-gray-400 text-lg">
//                   No se encontraron colecciones
//                 </p>
//                 <Button
//                   className="mt-4"
//                   onClick={() => {
//                     setSearchTerm("");
//                     setStatusFilter("all");
//                   }}
//                 >
//                   Limpiar filtros
//                 </Button>
//               </div>
//             )}
//           </div>
//         </>
//       )}

//       {/* Manual Generation Tab */}
//       {activeTab === "manual" && (
//         <Card className="mb-6 border-0 shadow-lg" bordered={true}>
//           <div className="flex items-center mb-6">
//             <div className="bg-primary/10 p-3 rounded-full mr-4">
//               <MdOutlineRocketLaunch className="text-2xl text-primary" />
//             </div>
//             <div>
//               <h2 className="text-2xl font-bold">
//                 Generación Manual de Contenido SEO
//               </h2>
//               <p className="text-text-light dark:text-light-300">
//                 Complete los siguientes campos para generar contenido optimizado
//                 para SEO con ayuda de IA.
//               </p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Left Column */}
//             <div className="space-y-6">
//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdSearch className="inline-block mr-2 text-primary" />
//                   Intención de Búsqueda{" "}
//                   <span className="text-error ml-1">*</span>
//                 </label>
//                 <Input
//                   name="searchIntent"
//                   value={manualForm.searchIntent}
//                   onChange={handleManualFormChange}
//                   placeholder="Ej: mejores ofertas de electrónica 2025"
//                   list="searchIntentSuggestions"
//                   required
//                   className="border-2 focus:border-primary py-3 text-lg"
//                 />
//                 <datalist id="searchIntentSuggestions">
//                   {SEARCH_INTENT_SUGGESTIONS.map((suggestion, index) => (
//                     <option key={index} value={suggestion} />
//                   ))}
//                 </datalist>
//               </div>

//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdLink className="inline-block mr-2 text-primary" />
//                   URL Personalizada
//                 </label>
//                 <Input
//                   name="customUrl"
//                   value={manualForm.customUrl}
//                   onChange={handleManualFormChange}
//                   placeholder="Generada automáticamente"
//                   className="border-2 focus:border-primary py-3"
//                 />
//                 <p className="form-helper">
//                   La URL se genera automáticamente, pero puede personalizarla.
//                 </p>
//               </div>

//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdCategory className="inline-block mr-2 text-primary" />
//                   Categoría <span className="text-error ml-1">*</span>
//                 </label>
//                 <Select
//                   name="category"
//                   value={manualForm.category}
//                   onChange={handleManualFormChange}
//                   options={[
//                     { value: "", label: "Seleccione una categoría" },
//                     ...MOCK_CATEGORIES.map((cat) => ({
//                       value: cat.id,
//                       label: cat.name,
//                     })),
//                   ]}
//                   required
//                   className="border-2 focus:border-primary py-3"
//                 />
//               </div>
//             </div>

//             {/* Right Column */}
//             <div className="space-y-6">
//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdKeyboard className="inline-block mr-2 text-primary" />
//                   Keywords a Posicionar{" "}
//                   <span className="text-error ml-1">*</span>
//                 </label>
//                 <textarea
//                   name="keywords"
//                   value={manualForm.keywords}
//                   onChange={(e) =>
//                     setManualForm((prev) => ({
//                       ...prev,
//                       keywords: e.target.value,
//                     }))
//                   }
//                   placeholder="Ingrese palabras clave separadas por comas"
//                   className="input-field min-h-[120px] border-2 focus:border-primary resize-none"
//                   required
//                 />
//                 <p className="form-helper">
//                   Ingrese las palabras clave separadas por comas. Ej: ofertas
//                   electrónica, mejores precios, descuentos 2025
//                 </p>
//               </div>

//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdShoppingCart className="inline-block mr-2 text-primary" />
//                   Productos a Incluir
//                 </label>
//                 <div className="flex space-x-2">
//                   <Select
//                     name="includeProducts"
//                     value={manualForm.includeProducts}
//                     onChange={handleManualFormChange}
//                     options={[
//                       { value: "auto", label: "Selección automática" },
//                       { value: "manual", label: "Selección manual" },
//                     ]}
//                     className="border-2 focus:border-primary py-3"
//                   />

//                   {manualForm.includeProducts === "manual" && (
//                     <Button
//                       onClick={openProductSelector}
//                       variant="outline"
//                       className="border-2 border-primary"
//                     >
//                       Seleccionar ({selectedProducts.length})
//                     </Button>
//                   )}
//                 </div>
//               </div>

//               <div className="mt-8 flex justify-end">
//                 <Button
//                   onClick={generateContent}
//                   variant="primary"
//                   size="lg"
//                   className="bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-secondary-dark text-lg py-3 px-8 shadow-md"
//                 >
//                   <MdOutlineRocketLaunch className="mr-2" />
//                   Generar Contenido
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </Card>
//       )}

//       {/* Scheduled Generation Tab */}
//       {activeTab === "scheduled" && (
//         <Card className="mb-6 border-0 shadow-lg" bordered={true}>
//           <div className="flex items-center mb-6">
//             <div className="bg-secondary/10 p-3 rounded-full mr-4">
//               <MdOutlineTimer className="text-2xl text-secondary" />
//             </div>
//             <div>
//               <h2 className="text-2xl font-bold">
//                 Programación de Colecciones SEO
//               </h2>
//               <p className="text-text-light dark:text-light-300">
//                 Programe la generación automática de colecciones para una fecha
//                 y hora específicas.
//               </p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Left Column */}
//             <div className="space-y-6">
//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdCategory className="inline-block mr-2 text-secondary" />
//                   Nombre de la Colección{" "}
//                   <span className="text-error ml-1">*</span>
//                 </label>
//                 <Input
//                   name="name"
//                   value={scheduledForm.name}
//                   onChange={handleScheduledFormChange}
//                   placeholder="Ej: Colección Verano 2025"
//                   required
//                   className="border-2 focus:border-secondary py-3"
//                 />
//               </div>

//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdSearch className="inline-block mr-2 text-secondary" />
//                   Intención de Búsqueda{" "}
//                   <span className="text-error ml-1">*</span>
//                 </label>
//                 <Input
//                   name="searchIntent"
//                   value={scheduledForm.searchIntent}
//                   onChange={handleScheduledFormChange}
//                   placeholder="Ej: mejores ofertas de electrónica 2025"
//                   list="searchIntentSuggestions"
//                   required
//                   className="border-2 focus:border-secondary py-3"
//                 />
//               </div>

//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdLink className="inline-block mr-2 text-secondary" />
//                   URL Personalizada
//                 </label>
//                 <Input
//                   name="customUrl"
//                   value={scheduledForm.customUrl}
//                   onChange={handleScheduledFormChange}
//                   placeholder="Generada automáticamente"
//                   className="border-2 focus:border-secondary py-3"
//                 />
//               </div>

//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdCategory className="inline-block mr-2 text-secondary" />
//                   Categoría <span className="text-error ml-1">*</span>
//                 </label>
//                 <Select
//                   name="category"
//                   value={scheduledForm.category}
//                   onChange={handleScheduledFormChange}
//                   options={[
//                     { value: "", label: "Seleccione una categoría" },
//                     ...MOCK_CATEGORIES.map((cat) => ({
//                       value: cat.id,
//                       label: cat.name,
//                     })),
//                   ]}
//                   required
//                   className="border-2 focus:border-secondary py-3"
//                 />
//               </div>
//             </div>

//             {/* Right Column */}
//             <div className="space-y-6">
//               <div className="form-group">
//                 <label className="form-label flex items-center text-lg">
//                   <MdKeyboard className="inline-block mr-2 text-secondary" />
//                   Keywords a Posicionar{" "}
//                   <span className="text-error ml-1">*</span>
//                 </label>
//                 <textarea
//                   name="keywords"
//                   value={scheduledForm.keywords}
//                   onChange={(e) =>
//                     setScheduledForm((prev) => ({
//                       ...prev,
//                       keywords: e.target.value,
//                     }))
//                   }
//                   placeholder="Ingrese palabras clave separadas por comas"
//                   className="input-field min-h-[80px] border-2 focus:border-secondary resize-none"
//                   required
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="form-group">
//                   <label className="form-label flex items-center">
//                     <MdCalendarToday className="inline-block mr-2 text-secondary" />
//                     Fecha <span className="text-error ml-1">*</span>
//                   </label>
//                   <Input
//                     type="date"
//                     name="scheduledDate"
//                     value={scheduledForm.scheduledDate}
//                     onChange={handleScheduledFormChange}
//                     min={format(new Date(), "yyyy-MM-dd")}
//                     required
//                     className="border-2 focus:border-secondary"
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label flex items-center">
//                     <MdOutlineTimer className="inline-block mr-2 text-secondary" />
//                     Hora <span className="text-error ml-1">*</span>
//                   </label>
//                   <Input
//                     type="time"
//                     name="scheduledTime"
//                     value={scheduledForm.scheduledTime}
//                     onChange={handleScheduledFormChange}
//                     required
//                     className="border-2 focus:border-secondary"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="form-group">
//                   <label className="form-label flex items-center">
//                     <MdOutlineQueryStats className="inline-block mr-2 text-secondary" />
//                     Número de Colecciones
//                   </label>
//                   <Input
//                     type="number"
//                     name="numberOfCollections"
//                     value={scheduledForm.numberOfCollections}
//                     onChange={handleScheduledFormChange}
//                     min="1"
//                     max="10"
//                     className="border-2 focus:border-secondary"
//                   />
//                   <p className="form-helper">Máximo 10 colecciones</p>
//                 </div>

//                 <div className="form-group flex items-center mt-8">
//                   <div className="relative inline-block w-10 mr-2 align-middle select-none">
//                     <input
//                       type="checkbox"
//                       id="notifyOnComplete"
//                       checked={scheduledForm.notifyOnComplete}
//                       onChange={handleNotifyToggle}
//                       className="opacity-0 absolute block w-6 h-6 cursor-pointer"
//                     />
//                     <label
//                       htmlFor="notifyOnComplete"
//                       className={`block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer ${
//                         scheduledForm.notifyOnComplete ? "bg-secondary" : ""
//                       }`}
//                     >
//                       <span
//                         className={`block h-6 w-6 rounded-full bg-white shadow transform transition-transform duration-300 ease-in-out ${
//                           scheduledForm.notifyOnComplete
//                             ? "translate-x-4"
//                             : "translate-x-0"
//                         }`}
//                       ></span>
//                     </label>
//                   </div>
//                   <label htmlFor="notifyOnComplete" className="cursor-pointer">
//                     <MdNotifications className="inline-block mr-1 text-secondary" />{" "}
//                     Notificar al completar
//                   </label>
//                 </div>
//               </div>

//               <div className="mt-8 flex justify-end">
//                 <Button
//                   onClick={scheduleCollection}
//                   variant="primary"
//                   size="lg"
//                   className="bg-gradient-to-r from-secondary to-accent hover:from-secondary-dark hover:to-accent-dark text-lg py-3 px-8 shadow-md"
//                 >
//                   <MdSchedule className="mr-2" />
//                   Programar Generación
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </Card>
//       )}

//       {/* Content Preview Modal */}
//       <Modal
//         isOpen={isPreviewOpen}
//         onClose={() => setIsPreviewOpen(false)}
//         title="Vista Previa del Contenido"
//         size="lg"
//         footer={
//           <div className="flex justify-end space-x-2">
//             <Button variant="outline" onClick={() => setIsPreviewOpen(false)}>
//               Editar
//             </Button>
//             <Button
//               onClick={publishContent}
//               className="bg-gradient to-r from-primary to-secondary"
//             >
//               Publicar
//             </Button>
//           </div>
//         }
//       >
//         <div className="bg-white dark:bg-dark-300 p-6 rounded-md border border-gray-200 dark:border-dark-400 shadow-inner">
//           <div dangerouslySetInnerHTML={{ __html: previewContent }} />
//         </div>
//       </Modal>

//       {/* Product Selector Modal */}
//       <Modal
//         isOpen={isProductSelectorOpen}
//         onClose={() => setIsProductSelectorOpen(false)}
//         title="Seleccionar Productos"
//         size="lg"
//         footer={
//           <div className="flex justify-end space-x-2">
//             <Button
//               variant="outline"
//               onClick={() => setIsProductSelectorOpen(false)}
//             >
//               Cancelar
//             </Button>
//             <Button
//               onClick={confirmProductSelection}
//               className="bg-gradient-to-r from-primary to-secondary"
//             >
//               Confirmar Selección ({selectedProducts.length})
//             </Button>
//           </div>
//         }
//       >
//         <div className="mb-4">
//           <Input
//             placeholder="Buscar productos..."
//             leftIcon={<MdSearch className="w-5 h-5" />}
//             className="border-2 focus:border-primary"
//           />
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto">
//           {products.map((product) => (
//             <div
//               key={product.id}
//               className={`border rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
//                 selectedProducts.includes(product.id)
//                   ? "border-primary ring-2 ring-primary/20 shadow-md transform scale-105"
//                   : "border-gray-200 dark:border-dark-400 hover:border-primary hover:shadow-md"
//               }`}
//               onClick={() => toggleProductSelection(product.id)}
//             >
//               <div className="aspect-square bg-gray-100 dark:bg-dark-300 relative">
//                 <img
//                   src={product.image}
//                   alt={product.name}
//                   className="w-full h-full object-cover"
//                 />
//                 {selectedProducts.includes(product.id) && (
//                   <div className="absolute top-2 right-2 bg-primary text-white rounded-full p-1">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-4 w-4"
//                       viewBox="0 0 20 20"
//                       fill="currentColor"
//                     >
//                       <path
//                         fillRule="evenodd"
//                         d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                         clipRule="evenodd"
//                       />
//                     </svg>
//                   </div>
//                 )}
//               </div>
//               <div className="p-4">
//                 <h3 className="font-medium text-sm truncate">{product.name}</h3>
//                 <p className="text-gray-500 dark:text-gray-400 text-xs">
//                   {product.brand}
//                 </p>
//                 <p className="text-primary font-bold mt-1">
//                   ${product.price.toLocaleString()}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </Modal>

//       {/* Collection Details Modal */}
//       <Modal
//         isOpen={isDetailsModalOpen}
//         onClose={() => setIsDetailsModalOpen(false)}
//         title="Detalles de la Colección"
//         size="lg"
//       >
//         {selectedCollection && (
//           <div className="space-y-6">
//             <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 rounded-lg">
//               <div className="flex justify-between items-start">
//                 <div>
//                   <h2 className="text-2xl font-bold">
//                     {selectedCollection.name}
//                   </h2>
//                   <p className="text-primary">{selectedCollection.customUrl}</p>
//                 </div>
//                 <div>{getStatusBadge(selectedCollection.status)}</div>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <h3 className="text-lg font-medium mb-3 flex items-center">
//                   <MdSearch className="mr-2 text-primary" />
//                   Intención de Búsqueda
//                 </h3>
//                 <p className="bg-gray-50 dark:bg-dark-300 p-3 rounded-md">
//                   {selectedCollection.searchIntent}
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-lg font-medium mb-3 flex items-center">
//                   <MdCategory className="mr-2 text-primary" />
//                   Categoría
//                 </h3>
//                 <p className="bg-gray-50 dark:bg-dark-300 p-3 rounded-md">
//                   {getCategoryName(selectedCollection.category)}
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-lg font-medium mb-3 flex items-center">
//                   <MdCalendarToday className="mr-2 text-primary" />
//                   Fecha de Creación
//                 </h3>
//                 <p className="bg-gray-50 dark:bg-dark-300 p-3 rounded-md">
//                   {formatDate(selectedCollection.createdAt)}
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-lg font-medium mb-3 flex items-center">
//                   <MdSchedule className="mr-2 text-primary" />
//                   Programada para
//                 </h3>
//                 <p className="bg-gray-50 dark:bg-dark-300 p-3 rounded-md">
//                   {formatDate(selectedCollection.scheduledFor) ||
//                     "No programada"}
//                 </p>
//               </div>
//             </div>

//             <div>
//               <h3 className="text-lg font-medium mb-3 flex items-center">
//                 <MdKeyboard className="mr-2 text-primary" />
//                 Keywords
//               </h3>
//               <div className="flex flex-wrap gap-2 mt-1">
//                 {selectedCollection.keywords.map((keyword, index) => (
//                   <span
//                     key={index}
//                     className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
//                   >
//                     {keyword}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {selectedCollection.products.length > 0 && (
//               <div>
//                 <h3 className="text-lg font-medium mb-3 flex items-center">
//                   <MdShoppingCart className="mr-2 text-primary" />
//                   Productos Incluidos
//                 </h3>
//                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
//                   {selectedCollection.products.map((productId) => {
//                     const product = MOCK_PRODUCTS.find(
//                       (p) => p.id === productId
//                     );
//                     return product ? (
//                       <div
//                         key={productId}
//                         className="flex items-center p-3 bg-gray-50 dark:bg-dark-300 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
//                       >
//                         <img
//                           src={product.image}
//                           alt={product.name}
//                           className="w-12 h-12 object-cover rounded-md mr-3"
//                         />
//                         <div className="truncate">
//                           <p className="text-sm font-medium truncate">
//                             {product.name}
//                           </p>
//                           <p className="text-xs text-gray-500 dark:text-gray-400">
//                             ${product.price.toLocaleString()}
//                           </p>
//                         </div>
//                       </div>
//                     ) : null;
//                   })}
//                 </div>
//               </div>
//             )}

//             <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-dark-300">
//               {selectedCollection.status === "pending" && (
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     cancelScheduledCollection(selectedCollection.id);
//                     setIsDetailsModalOpen(false);
//                   }}
//                   className="border-2 border-error text-error hover:bg-error/10"
//                   iconLeft={<MdDelete />}
//                 >
//                   Cancelar Programación
//                 </Button>
//               )}

//               <Button
//                 onClick={() => {
//                   duplicateCollection(selectedCollection);
//                   setIsDetailsModalOpen(false);
//                 }}
//                 className="bg-gradient-to-r from-primary to-secondary"
//                 iconLeft={<MdContentCopy />}
//               >
//                 Duplicar Colección
//               </Button>
//             </div>
//           </div>
//         )}
//       </Modal>

//       <ToastContainer />
//     </div>
//   );
// };
