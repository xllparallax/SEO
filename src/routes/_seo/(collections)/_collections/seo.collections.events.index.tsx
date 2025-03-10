import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { useState } from "react";
import {
  Plus,
  Search,
  Calendar,
  Tag,
  Eye,
  BarChart,
  Edit,
  Trash2,
  X,
  View,
} from "lucide-react";

export const mockEvents = [
  {
    id: "1",
    name: "Black Friday 2025",
    keyword: "black friday",
    startDate: "2025-11-25",
    endDate: "2025-11-30",
    status: "scheduled",
    collectionsCount: 12,
  },
  {
    id: "2",
    name: "Cyber Monday 2025",
    keyword: "cyber monday",
    startDate: "2025-12-01",
    endDate: "2025-12-02",
    status: "scheduled",
    collectionsCount: 8,
  },
  {
    id: "3",
    name: "Día de la Madre 2025",
    keyword: "día de la madre",
    startDate: "2025-05-01",
    endDate: "2025-05-10",
    status: "finished",
    collectionsCount: 6,
  },
  {
    id: "4",
    name: "Verano 2025",
    keyword: "verano",
    startDate: "2025-06-15",
    endDate: "2025-08-31",
    status: "active",
    collectionsCount: 15,
  },
];

function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();

  const filteredEvents = mockEvents.filter((event) =>
    event.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 pt-4 flex-1">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Eventos</h1>
          <p className="text-[#6B7280]">
            Duplica y adapta tus colecciones para eventos especiales,
            optimizando su contenido para SEO.
          </p>
        </div>
        <Link
          to="/seo/collections/events/create"
          className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 flex items-center"
        >
          <Plus size={16} className="mr-2" />
          Nuevo evento
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0 p-4">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-2 text-sm font-medium rounded-md ${
                activeTab === "all"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Todos
            </button>
          </div>
          <div className="flex space-x-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar eventos..."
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
          </div>
        </div>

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
                Fecha
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Colecciones
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Estado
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
            {filteredEvents.map((event) => (
              <tr key={event.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <Tag className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {event.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {event.keyword}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                    <div className="text-sm text-gray-900">
                      {event.startDate} - {event.endDate}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {event.collectionsCount} colecciones
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      event.status === "active"
                        ? "bg-green-100 text-green-800"
                        : event.status === "scheduled"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {event.status === "active"
                      ? "Activo"
                      : event.status === "scheduled"
                        ? "Programado"
                        : "Finalizado"}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end space-x-2">
                    <button
                      className="p-1 text-gray-500 hover:text-indigo-600"
                      onClick={() => {
                        navigate({ to: "/seo/collections/event/asdfasdfad" });
                      }}
                    >
                      <Eye size={16} />
                    </button>
                    <button className="p-1 text-gray-500 hover:text-red-600">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredEvents.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center">
                    <Calendar size={32} className="text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-1">
                      No se encontraron eventos
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Crea un nuevo evento para comenzar
                    </p>
                    <Link
                      to="/seo/collections/events/create"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md flex items-center"
                    >
                      <Plus size={20} className="mr-1" />
                      Nuevo Evento
                    </Link>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Mostrando
            <span className="font-medium">
              {/* {filteredCollections.length} */}
            </span>{" "}
            de <span className="font-medium">24</span> eventos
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
    </div>
  );
}

export const Route = createFileRoute(
  "/_seo/(collections)/_collections/seo/collections/events/"
)({
  component: EventsPage,
});
