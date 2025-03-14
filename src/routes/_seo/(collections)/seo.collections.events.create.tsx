import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { useState } from "react";
import { ArrowLeft, Hash, Plus, Save, Search, X } from "lucide-react";

export const mockCollections = [
  {
    id: "1",
    name: "Televisores LG",
    searchIntent: "televisores lg",
    status: "active",
    views: 1245,
    indexedPages: 18,
    totalPages: 24,
  },
  {
    id: "2",
    name: "Laptops Gaming",
    searchIntent: "laptops gaming",
    status: "active",
    views: 2356,
    indexedPages: 32,
    totalPages: 36,
  },
  {
    id: "3",
    name: "Smartphones Samsung",
    searchIntent: "smartphones samsung",
    status: "active",
    views: 3421,
    indexedPages: 28,
    totalPages: 30,
  },
  {
    id: "4",
    name: "Auriculares Inalámbricos",
    searchIntent: "auriculares inalambricos",
    status: "draft",
    views: 0,
    indexedPages: 0,
    totalPages: 18,
  },
  {
    id: "5",
    name: "Cámaras Digitales",
    searchIntent: "camaras digitales",
    status: "active",
    views: 876,
    indexedPages: 12,
    totalPages: 15,
  },
  {
    id: "6",
    name: "Tablets Apple",
    searchIntent: "tablets apple",
    status: "active",
    views: 1532,
    indexedPages: 8,
    totalPages: 10,
  },
];

function CreateEventPage() {
  const [name, setName] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCollections, setSelectedCollections] = useState<string[]>([]);
  const [customMetaKeyword, setCustomMetaKeyword] = useState("");
  const [metaKeywords, setMetaKeywords] = useState<string[]>([]);
  const navigate = useNavigate();

  const filteredCollections = mockCollections.filter(
    (collection) =>
      collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.searchIntent.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleCollection = (collectionId: string) => {
    if (selectedCollections.includes(collectionId)) {
      setSelectedCollections((prev) =>
        prev.filter((id) => id !== collectionId)
      );
    } else {
      setSelectedCollections((prev) => [...prev, collectionId]);
    }
  };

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

  return (
    <div className="w-full pb-6">
      <div className="flex items-center mb-6 px-6 pt-4">
        <button
          className="mr-4 p-2 rounded-full hover:bg-gray-100 cursor-pointer"
          onClick={() => {
            navigate({ to: "/seo/collections/events" });
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Nuevo Evento</h1>
      </div>

      <div className="flex flex-col gap-6">
        <div className="px-6">
          <div className="bg-white rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  URL
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Ej. black-friday-2025"
                />
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Nombre del evento
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Ej. Black Friday 2025"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Keywords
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
          </div>
        </div>

        <div className="px-6">
          <div className="bg-white rounded-lg mb-6 p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Seleccionar colecciones
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Selecciona las colecciones que deseas incluir en este evento. Se
              crearán versiones específicas para el evento basadas en estas
              colecciones.
            </p>

            <div className="mb-4 flex justify-end">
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
            </div>

            <div className="rounded-md overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        checked={
                          selectedCollections.length ===
                            filteredCollections.length &&
                          filteredCollections.length > 0
                        }
                        onChange={() => {
                          if (
                            selectedCollections.length ===
                            filteredCollections.length
                          ) {
                            setSelectedCollections([]);
                          } else {
                            setSelectedCollections(
                              filteredCollections.map((c) => c.id)
                            );
                          }
                        }}
                      />
                    </th>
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
                      Intención de búsqueda
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCollections.map((collection) => (
                    <tr key={collection.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                          checked={selectedCollections.includes(collection.id)}
                          onChange={() => handleToggleCollection(collection.id)}
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {collection.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">
                          {collection.searchIntent}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            collection.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {collection.status === "active"
                            ? "Activa"
                            : "Borrador"}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredCollections.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-8 text-center text-sm text-gray-500"
                      >
                        No se encontraron colecciones
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-4 text-sm text-gray-500">
              {selectedCollections.length} colecciones seleccionadas
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <Link
              to="/seo/collections/events"
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancelar
            </Link>
            <button className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 flex items-center cursor-pointer">
              <Save size={16} className="mr-2" />
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute(
  "/_seo/(collections)/seo/collections/events/create"
)({
  component: CreateEventPage,
});
