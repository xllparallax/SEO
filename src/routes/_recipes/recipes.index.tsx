import { useState } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  Upload,
  Plus,
  Search,
  Filter,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  Clock,
  Settings,
  HelpCircle,
  BookOpen,
  Sliders,
  FileText,
  ListFilter,
  SortAsc,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_recipes/recipes/")({
  component: RecipesPage,
});

function RecipesPage() {
  const [activeTab, setActiveTab] = useState<
    "todas" | "publicadas" | "pendientes"
  >("todas");

  const [showHelpTip, setShowHelpTip] = useState(true);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [sortField, setSortField] = useState<"name" | "date" | "category">(
    "date"
  );

  const collections = [
    {
      id: 1,
      name: "Televisores LG",
      category: "Electrónica",
      subcategory: "TV y Video",
      subsubcategory: "Televisores",
      status: "pendiente",
      lastUpdate: "2025-03-13",
    },
  ];

  const handleTabChange = (tab: "todas" | "publicadas" | "pendientes") => {
    setActiveTab(tab);
  };

  const toggleSortDirection = () => {
    setSortDirection(sortDirection === "asc" ? "desc" : "asc");
  };

  const handleSort = (field: "name" | "date" | "category") => {
    if (sortField === field) {
      toggleSortDirection();
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleCreateCollection = () => {
    // Logic for creating a new collection
    console.log("Creating new collection");
  };

  const handleScheduleCollection = () => {
    // Logic for scheduling a collection
    console.log("Scheduling collection");
  };

  const dismissHelpTip = () => {
    setShowHelpTip(false);
  };

  return (
    <div className="bg-gray-50 flex flex-col">
      <div className="flex-1 py-6 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-1 bg-blue-500"></div>
              <h3 className="text-sm text-gray-500 mb-2">Total Colecciones</h3>
              <p className="text-3xl font-bold">1</p>
              <div className="mt-4 flex justify-end">
                <LayoutGrid className="w-5 h-5 text-gray-400" />
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border  border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-1 bg-green-500"></div>
              <h3 className="text-sm text-gray-500 mb-2">Publicadas</h3>
              <p className="text-3xl font-bold">0</p>
              <div className="mt-4 flex justify-end">
                <Upload className="w-5 h-5 text-gray-400" />
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-1 bg-yellow-500"></div>
              <h3 className="text-sm text-gray-500 mb-2">Pendientes</h3>
              <p className="text-3xl font-bold">1</p>
              <div className="mt-4 flex justify-end">
                <Clock className="w-5 h-5 text-gray-400" />
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-1 bg-purple-500"></div>
              <h3 className="text-sm text-gray-500 mb-2">Impresiones</h3>
              <p className="text-3xl font-bold">0</p>
              <div className="mt-4 flex justify-end">
                <Eye className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Search and filter bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
            <div className="relative w-full sm:w-auto">
              <input
                type="text"
                placeholder="Buscar colecciones..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-64"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>

            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <button className="border border-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm flex items-center hover:bg-gray-50">
                <Filter className="w-4 h-4 mr-2" />
                Filtrar
              </button>
              <button className="border border-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm flex items-center hover:bg-gray-50">
                <SortAsc className="w-4 h-4 mr-2" />
                Ordenar
              </button>
              <button className="border border-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm flex items-center hover:bg-gray-50">
                <Settings className="w-4 h-4 mr-2" />
                Columnas
              </button>
            </div>
          </div>

          {/* Table section */}
          <div className="bg-white border  border-gray-200 rounded-lg shadow-sm overflow-hidden">
            {/* Tab filters */}
            <div className="flex border-b  border-gray-200">
              <button
                onClick={() => handleTabChange("todas")}
                className={`px-4 py-3 text-sm font-medium ${
                  activeTab === "todas"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => handleTabChange("publicadas")}
                className={`px-4 border-gray-200 py-3 text-sm font-medium ${
                  activeTab === "publicadas"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Publicadas
              </button>
              <button
                onClick={() => handleTabChange("pendientes")}
                className={`px-4 py-3 border-gray-200 text-sm font-medium ${
                  activeTab === "pendientes"
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Pendientes
              </button>
            </div>

            {/* Table headers */}
            <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-gray-200 text-sm font-medium text-gray-500">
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
                className="col-span-5 flex items-center cursor-pointer"
                onClick={() => handleSort("category")}
              >
                Categoría
                {sortField === "category" && (
                  <ChevronDown
                    className={`w-4 h-4 ml-1 transition-transform ${sortDirection === "desc" ? "rotate-180" : ""}`}
                  />
                )}
              </button>
              <div className="col-span-2">Estado</div>
              <button
                className="col-span-1 flex items-center cursor-pointer"
                onClick={() => handleSort("date")}
              >
                Actualización
                {sortField === "date" && (
                  <ChevronDown
                    className={`w-4 h-4 ml-1 transition-transform ${sortDirection === "desc" ? "rotate-180" : ""}`}
                  />
                )}
              </button>
              <div className="col-span-1 text-right">Acciones</div>
            </div>

            {/* Table rows */}
            {collections.map((collection) => (
              <div
                key={collection.id}
                className="grid grid-cols-12 gap-4 px-4 py-4 border-b border-gray-200 hover:bg-gray-50 text-sm"
              >
                <div className="col-span-3 font-medium text-gray-800">
                  {collection.name}
                </div>
                <div className="col-span-5 text-gray-600">
                  <div className="flex items-center space-x-1">
                    <span>{collection.category}</span>
                    <ChevronRight className="w-3 h-3" />
                    <span>{collection.subcategory}</span>
                    <ChevronRight className="w-3 h-3" />
                    <span>{collection.subsubcategory}</span>
                  </div>
                </div>
                <div className="col-span-2">
                  {collection.status === "pendiente" ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      Pendiente
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Publicado
                    </span>
                  )}
                </div>
                <div className="col-span-1 text-gray-500">
                  {collection.lastUpdate}
                </div>
                <div className="col-span-1 flex justify-end space-x-2">
                  <button className="text-gray-400 hover:text-blue-600 p-1 rounded-full hover:bg-blue-50">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-blue-600 p-1 rounded-full hover:bg-blue-50">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-red-600 p-1 rounded-full hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {collections.length === 0 && (
              <div className="py-16 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-800 mb-1">
                  No hay colecciones
                </h3>
                <p className="text-gray-500 mb-4">
                  Comienza a crear tus colecciones para mejorar el SEO
                </p>
                <button
                  onClick={handleCreateCollection}
                  className="bg-blue-600 text-white rounded-md px-4 py-2 inline-flex items-center hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Crear colección
                </button>
              </div>
            )}

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 text-sm border-t border-gray-200">
              <div className="text-gray-500">
                Mostrando {collections.length} de {collections.length}
              </div>
              <div className="flex space-x-1">
                <button
                  disabled
                  className="px-3 py-1 border border-gray-200 rounded text-gray-400 bg-gray-50 cursor-not-allowed"
                >
                  Anterior
                </button>
                <button
                  disabled
                  className="px-3 py-1 border border-gray-200 rounded text-gray-400 bg-gray-50 cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
            </div>
          </div>

          {/* Quick tips section */}
          <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <ListFilter className="w-5 h-5 text-blue-600 mr-2" />
              <h3 className="font-medium text-gray-800">
                Optimiza tus colecciones
              </h3>
            </div>
            <ul className="pl-7 space-y-1">
              <li className="text-sm text-gray-600 list-disc">
                Utiliza palabras clave relevantes en los títulos de las
                colecciones
              </li>
              <li className="text-sm text-gray-600 list-disc">
                Incluye descripciones detalladas con términos de búsqueda
                populares
              </li>
              <li className="text-sm text-gray-600 list-disc">
                Organiza productos relacionados en la misma colección para
                mejorar la navegación
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
