import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  Calendar,
  Plus,
  Search,
  Filter,
  ChevronDown,
  Image,
  Clock,
  ListFilter,
  SortAsc,
  Star,
  Megaphone,
  ArrowLeft,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_authenticated/(seo)/collections/banners/"
)({
  component: BannersPage,
});

interface Banner {
  id: number;
  name: string;
  type: "sponsored" | "generic";
  startDate: string;
  endDate: string;
  collectionType: "category" | "manual";
  collections: string[];
  image: string;
  status: "active" | "scheduled" | "expired";
}

function BannersPage() {
  // const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    "todas" | "activos" | "programados" | "expirados"
  >("todas");
  // const [showActionMenu, setShowActionMenu] = useState(false);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [sortField, setSortField] = useState<"name" | "date" | "type">("date");
  const [filterType, setFilterType] = useState<"all" | "sponsored" | "generic">(
    "all"
  );
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  // Mock data for banners
  const banners: Banner[] = [
    {
      id: 1,
      name: "Promoción Verano 2025",
      type: "generic",
      startDate: "2025-06-01",
      endDate: "2025-08-31",
      collectionType: "category",
      collections: ["Moda Verano", "Accesorios Playa"],
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60",
      status: "scheduled",
    },
    {
      id: 2,
      name: "Especial Marcas Premium",
      type: "sponsored",
      startDate: "2025-04-15",
      endDate: "2025-05-15",
      collectionType: "manual",
      collections: ["Marcas Premium", "Relojes", "Joyas"],
      image:
        "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60",
      status: "active",
    },
    {
      id: 3,
      name: "Semana Santa Ofertas",
      type: "generic",
      startDate: "2025-03-20",
      endDate: "2025-03-27",
      collectionType: "category",
      collections: ["Viajes", "Hogar"],
      image:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60",
      status: "expired",
    },
    {
      id: 4,
      name: "Prime Days Tecnología",
      type: "sponsored",
      startDate: "2025-07-10",
      endDate: "2025-07-12",
      collectionType: "manual",
      collections: ["Smartphones", "Portátiles", "Smart Home"],
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60",
      status: "scheduled",
    },
  ];

  const handleTabChange = (
    tab: "todas" | "activos" | "programados" | "expirados"
  ) => {
    setActiveTab(tab);
  };

  const toggleSortDirection = () => {
    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
  };

  const handleSort = (field: "name" | "date" | "type") => {
    if (sortField === field) {
      toggleSortDirection();
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleCreateBanner = () => {
    // Navigate to banner creation page
    // navigate("/banners/new");
  };

  // const handleEditBanner = (id: number) => {
  // Navigate to banner edit page
  // navigate(`/banners/edit/${id}`);
  // };

  const handleTypeFilter = (type: "all" | "sponsored" | "generic") => {
    setFilterType(type);
    setShowFilterDropdown(false);
  };

  const toggleFilterDropdown = () => {
    setShowFilterDropdown(!showFilterDropdown);
  };

  // Filter banners based on the active tab and type filter
  const filteredBanners = banners.filter((banner) => {
    let matchesTab = true;
    if (activeTab === "activos") matchesTab = banner.status === "active";
    if (activeTab === "programados") matchesTab = banner.status === "scheduled";
    if (activeTab === "expirados") matchesTab = banner.status === "expired";

    let matchesType = true;
    if (filterType === "sponsored") matchesType = banner.type === "sponsored";
    if (filterType === "generic") matchesType = banner.type === "generic";

    return matchesTab && matchesType;
  });

  // Format date range
  const formatDateRange = (startDate: string, endDate: string) => {
    return `${startDate} - ${endDate}`;
  };

  // Get status badge class
  const getStatusBadge = (status: "active" | "scheduled" | "expired") => {
    if (status === "active") return "bg-green-100 text-green-800";
    if (status === "scheduled") return "bg-blue-100 text-blue-800";
    if (status === "expired") return "bg-gray-100 text-gray-800";
    return "";
  };

  // Get status text
  const getStatusText = (status: "active" | "scheduled" | "expired") => {
    if (status === "active") return "Activo";
    if (status === "scheduled") return "Programado";
    if (status === "expired") return "Expirado";
    return "";
  };

  // Get banner type badge
  const getTypeBadge = (type: "sponsored" | "generic") => {
    if (type === "sponsored") return "bg-amber-100 text-amber-800";
    return "bg-blue-100 text-blue-800";
  };

  // Get banner type text
  const getTypeText = (type: "sponsored" | "generic") => {
    if (type === "sponsored") return "Patrocinado";
    return "Genérico";
  };

  // Get banner type icon
  const getTypeIcon = (type: "sponsored" | "generic") => {
    if (type === "sponsored")
      return <Star className="w-4 h-4 text-amber-500" />;
    return <Image className="w-4 h-4 text-blue-500" />;
  };

  return (
    <>
      {/* Main content area */}
      <section className="flex-1 py-6 px-6">
        <div className="bg-amber-600 py-8 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center mb-1">
                  <Link to="/" className="text-amber-100 hover:text-white mr-3">
                    <ArrowLeft className="w-5 h-5" />
                  </Link>
                  <h1 className="text-3xl font-bold text-white">Banners</h1>
                </div>
                <p className="text-amber-100 max-w-xl">
                  Gestiona banners promocionales para tus colecciones, mejorando
                  la visibilidad de tus productos.
                </p>
              </div>

              <Link
                to="/collections/banners/program"
                // onClick={handleCreateBanner}
                className="bg-white text-amber-600 rounded-md px-4 py-2 flex items-center hover:bg-amber-50 shadow-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nuevo Banner
              </Link>
            </div>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1 bg-amber-500"></div>
            <h3 className="text-sm text-gray-500 mb-2">Total Banners</h3>
            <p className="text-3xl font-bold">{banners.length}</p>
            <div className="mt-4 flex justify-end">
              <Image className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1 bg-green-500"></div>
            <h3 className="text-sm text-gray-500 mb-2">Activos</h3>
            <p className="text-3xl font-bold">
              {banners.filter((b) => b.status === "active").length}
            </p>
            <div className="mt-4 flex justify-end">
              <Eye className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1 bg-blue-500"></div>
            <h3 className="text-sm text-gray-500 mb-2">Programados</h3>
            <p className="text-3xl font-bold">
              {banners.filter((b) => b.status === "scheduled").length}
            </p>
            <div className="mt-4 flex justify-end">
              <Clock className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-1 bg-amber-500"></div>
            <h3 className="text-sm text-gray-500 mb-2">Patrocinados</h3>
            <p className="text-3xl font-bold">
              {banners.filter((b) => b.type === "sponsored").length}
            </p>
            <div className="mt-4 flex justify-end">
              <Megaphone className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Search and filter bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
          <div className="relative w-full sm:w-auto">
            <input
              type="text"
              placeholder="Buscar banners..."
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 w-full sm:w-64"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>

          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <div className="relative">
              <button
                onClick={toggleFilterDropdown}
                className="border border-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm flex items-center hover:bg-gray-50"
              >
                <Filter className="w-4 h-4 mr-2" />
                {filterType === "all"
                  ? "Todos los tipos"
                  : filterType === "sponsored"
                    ? "Patrocinados"
                    : "Genéricos"}
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              {showFilterDropdown && (
                <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg z-10 py-1 border border-gray-200">
                  <button
                    onClick={() => handleTypeFilter("all")}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                  >
                    Todos los tipos
                  </button>
                  <button
                    onClick={() => handleTypeFilter("sponsored")}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                  >
                    Patrocinados
                  </button>
                  <button
                    onClick={() => handleTypeFilter("generic")}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                  >
                    Genéricos
                  </button>
                </div>
              )}
            </div>
            <button className="border border-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm flex items-center hover:bg-gray-50">
              <SortAsc className="w-4 h-4 mr-2" />
              Ordenar
            </button>
          </div>
        </div>

        {/* Banners grid for mobile view */}
        <div className="block md:hidden mb-6 space-y-4">
          {filteredBanners.map((banner) => (
            <div
              key={banner.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm"
            >
              <div className="h-40 relative">
                <img
                  src={banner.image}
                  alt={banner.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeBadge(banner.type)}`}
                  >
                    {getTypeText(banner.type)}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-800">{banner.name}</h3>
                <div className="flex items-center text-xs text-gray-500 mt-1 mb-2">
                  <Calendar className="w-3 h-3 mr-1" />
                  {formatDateRange(banner.startDate, banner.endDate)}
                </div>
                <div className="flex justify-between items-center">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(banner.status)}`}
                  >
                    {getStatusText(banner.status)}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      // onClick={() => handleEditBanner(banner.id)}
                      className="text-gray-400 hover:text-amber-600 p-1 rounded-full hover:bg-amber-50"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      // onClick={() => handleEditBanner(banner.id)}
                      className="text-gray-400 hover:text-amber-600 p-1 rounded-full hover:bg-amber-50"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button className="text-gray-400 hover:text-red-600 p-1 rounded-full hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Table section for desktop view */}
        <div className="hidden md:block bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          {/* Tab filters */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => handleTabChange("todas")}
              className={`px-4 py-3 border-gray-200 text-sm font-medium ${
                activeTab === "todas"
                  ? "border-b-2 border-amber-600 text-amber-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => handleTabChange("activos")}
              className={`px-4 py-3 border-gray-200 text-sm font-medium ${
                activeTab === "activos"
                  ? "border-b-2 border-amber-600 text-amber-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Activos
            </button>
            <button
              onClick={() => handleTabChange("programados")}
              className={`px-4 py-3 border-gray-200 text-sm font-medium ${
                activeTab === "programados"
                  ? "border-b-2 border-amber-600 text-amber-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Programados
            </button>
            <button
              onClick={() => handleTabChange("expirados")}
              className={`px-4 py-3 border-gray-200 text-sm font-medium ${
                activeTab === "expirados"
                  ? "border-b-2 border-amber-600 text-amber-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Expirados
            </button>
          </div>

          {/* Table headers */}
          <div className="grid grid-cols-12 gap-4 px-4 py-3 border-gray-200 border-b text-sm font-medium text-gray-500">
            <div className="col-span-1">Imagen</div>
            <button
              className="col-span-3 flex items-center cursor-pointer"
              onClick={() => handleSort("name")}
            >
              Nombre
              {sortField === "name" && (
                <ChevronDown
                  className={`w-4 h-4 ml-1 transition-transform ${sortDirection === "desc" ? "rotate-180" : ""}`}
                />
              )}
            </button>
            <button
              className="col-span-2 flex items-center cursor-pointer"
              onClick={() => handleSort("type")}
            >
              Tipo
              {sortField === "type" && (
                <ChevronDown
                  className={`w-4 h-4 ml-1 transition-transform ${sortDirection === "desc" ? "rotate-180" : ""}`}
                />
              )}
            </button>
            <button
              className="col-span-2 flex items-center cursor-pointer"
              onClick={() => handleSort("date")}
            >
              Fechas
              {sortField === "date" && (
                <ChevronDown
                  className={`w-4 h-4 ml-1 transition-transform ${sortDirection === "desc" ? "rotate-180" : ""}`}
                />
              )}
            </button>
            <div className="col-span-2">Colecciones</div>
            <div className="col-span-1">Estado</div>
            <div className="col-span-1 text-right">Acciones</div>
          </div>

          {/* Table rows */}
          {filteredBanners.map((banner) => (
            <div
              key={banner.id}
              className="grid grid-cols-12 gap-4 px-4 py-4 border-b border-gray-200 hover:bg-gray-50 text-sm"
            >
              <div className="col-span-1">
                <div className="w-12 h-12 rounded-md overflow-hidden border border-gray-200">
                  <img
                    src={banner.image}
                    alt={banner.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="col-span-3 flex items-center">
                <div className="font-medium text-gray-800">{banner.name}</div>
              </div>
              <div className="col-span-2 flex items-center">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeBadge(banner.type)}`}
                >
                  {getTypeIcon(banner.type)}
                  <span className="ml-1">{getTypeText(banner.type)}</span>
                </span>
              </div>
              <div className="col-span-2 flex items-center text-gray-600">
                <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                {formatDateRange(banner.startDate, banner.endDate)}
              </div>
              <div className="col-span-2">
                <div className="flex flex-wrap gap-1">
                  {banner.collections.slice(0, 2).map((collection, idx) => (
                    <span
                      key={idx}
                      className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-0.5 rounded"
                    >
                      {collection}
                    </span>
                  ))}
                  {banner.collections.length > 2 && (
                    <span className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-0.5 rounded">
                      +{banner.collections.length - 2}
                    </span>
                  )}
                </div>
              </div>
              <div className="col-span-1 flex items-center">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(banner.status)}`}
                >
                  {getStatusText(banner.status)}
                </span>
              </div>
              <div className="col-span-1 flex justify-end space-x-2">
                <button
                  // onClick={() => handleEditBanner(banner.id)}
                  className="text-gray-400 hover:text-amber-600 p-1 rounded-full hover:bg-amber-50"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  // onClick={() => handleEditBanner(banner.id)}
                  className="text-gray-400 hover:text-amber-600 p-1 rounded-full hover:bg-amber-50"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button className="text-gray-400 hover:text-red-600 p-1 rounded-full hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {filteredBanners.length === 0 && (
            <div className="py-16 text-center">
              <Image className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-800 mb-1">
                No hay banners
              </h3>
              <p className="text-gray-500 mb-4">
                Crea banners para promocionar tus colecciones
              </p>
              <button
                onClick={handleCreateBanner}
                className="bg-amber-600 text-white rounded-md px-4 py-2 inline-flex items-center hover:bg-amber-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Crear banner
              </button>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 text-sm border-t border-gray-200">
            <div className="text-gray-500">
              Mostrando {filteredBanners.length} de {banners.length}
            </div>
            <div className="flex space-x-1">
              <button
                disabled
                className="px-3 py-1 border border-gray-200 rounded text-gray-400 bg-gray-50 cursor-not-allowed"
              >
                Anterior
              </button>
              <button className="px-3 py-1 border border-gray-200 rounded text-gray-600 bg-white hover:bg-gray-50">
                Siguiente
              </button>
            </div>
          </div>
        </div>

        {/* Quick tips section */}
        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <ListFilter className="w-5 h-5 text-amber-600 mr-2" />
            <h3 className="font-medium text-gray-800">
              Consejos para banners efectivos
            </h3>
          </div>
          <ul className="pl-7 space-y-1">
            <li className="text-sm text-gray-600 list-disc">
              Utiliza imágenes de alta calidad y optimizadas para carga rápida
            </li>
            <li className="text-sm text-gray-600 list-disc">
              Establece fechas estratégicas que coincidan con eventos o
              temporadas
            </li>
            <li className="text-sm text-gray-600 list-disc">
              Asigna los banners a colecciones relevantes para mejorar la
              conversión
            </li>
            <li className="text-sm text-gray-600 list-disc">
              Los banners patrocinados reciben un 30% más de visibilidad en la
              plataforma
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
