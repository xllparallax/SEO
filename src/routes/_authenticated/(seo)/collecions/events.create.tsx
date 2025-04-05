/* eslint-disable @typescript-eslint/ban-ts-comment */
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { GoBackButton } from '../../../../components/ui/button-go-back'
import { Title } from '../../../../components/ui/title'
import { InputText } from '../../../../components/ui/input'
import { KeywordInput } from '../../../../components/ui/keyword'
import { Search, X } from 'lucide-react'
import { SaveButton } from '../../../../components/ui/save-button'
import { Button } from '../../../../components/ui/button'

export const Route = createFileRoute(
  '/_authenticated/(seo)/collecions/events/create',
)({
  component: CreateEventPage,
})

// export const mockCollections = [
//   {
//     id: "1",
//     name: "Televisores LG",
//     searchIntent: "televisores lg",
//     status: "active",
//     views: 1245,
//     indexedPages: 18,
//     totalPages: 24,
//   },
//   {
//     id: "2",
//     name: "Laptops Gaming",
//     searchIntent: "laptops gaming",
//     status: "active",
//     views: 2356,
//     indexedPages: 32,
//     totalPages: 36,
//   },
//   {
//     id: "3",
//     name: "Smartphones Samsung",
//     searchIntent: "smartphones samsung",
//     status: "active",
//     views: 3421,
//     indexedPages: 28,
//     totalPages: 30,
//   },
//   {
//     id: "4",
//     name: "Auriculares Inalámbricos",
//     searchIntent: "auriculares inalambricos",
//     status: "draft",
//     views: 0,
//     indexedPages: 0,
//     totalPages: 18,
//   },
//   {
//     id: "5",
//     name: "Cámaras Digitales",
//     searchIntent: "camaras digitales",
//     status: "active",
//     views: 876,
//     indexedPages: 12,
//     totalPages: 15,
//   },
//   {
//     id: "6",
//     name: "Tablets Apple",
//     searchIntent: "tablets apple",
//     status: "active",
//     views: 1532,
//     indexedPages: 8,
//     totalPages: 10,
//   },
// ];

function CreateEventPage() {
  const [name, setName] = useState('')
  // const [keywords, setKeywords] = useState<string[]>([]);
  // const [startDate, setStartDate] = useState("");
  // const [endDate, setEndDate] = useState("");
  const [searchQuery, setSearchQuery] = useState('')
  // const [selectedCollections, setSelectedCollections] = useState<string[]>([]);
  // const [customMetaKeyword, setCustomMetaKeyword] = useState("");
  // const [metaKeywords, setMetaKeywords] = useState<string[]>([]);
  const navigate = useNavigate()

  // const filteredCollections = mockCollections.filter(
  //   (collection) =>
  //     collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //     collection.searchIntent.toLowerCase().includes(searchQuery.toLowerCase())
  // );

  // const handleToggleCollection = (collectionId: string) => {
  //   if (selectedCollections.includes(collectionId)) {
  //     setSelectedCollections((prev) =>
  //       prev.filter((id) => id !== collectionId)
  //     );
  //   } else {
  //     setSelectedCollections((prev) => [...prev, collectionId]);
  //   }
  // };

  // const handleAddKeyword = (type: "content" | "meta") => {
  //   const keyword = type === "content" ? customKeyword : customMetaKeyword;
  //   const currentKeywords = type === "content" ? keywords : metaKeywords;
  //   const setKeywordsFn = type === "content" ? setKeywords : setMetaKeywords;
  //   const setCustomKeywordFn =
  //     type === "content" ? setCustomKeyword : setCustomMetaKeyword;

  //   if (keyword.trim() && !currentKeywords.includes(keyword.trim())) {
  //     setKeywordsFn([...currentKeywords, keyword.trim()]);
  //     setCustomKeywordFn("");
  //   }
  // };

  // const handleRemoveKeyword = (keyword: string, type: "content" | "meta") => {
  //   const setKeywordsFn = type === "content" ? setKeywords : setMetaKeywords;
  //   const currentKeywords = type === "content" ? keywords : metaKeywords;
  //   setKeywordsFn(currentKeywords.filter((k) => k !== keyword));
  // };

  return (
    <div className="w-full pb-6">
      <div className="flex items-center gap-2 mb-6 px-6 pt-4">
        <GoBackButton
        // onClick={() => {
        //   navigate({ to: '/_authentica' })
        // }}
        />
        <Title level="h1">Nuevo Evento</Title>
      </div>

      <div className="flex flex-col gap-6">
        <div className="px-6">
          <div className="bg-white rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <InputText
                  label="URL"
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <InputText
                  label="Nombre del evento"
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <KeywordInput
                // keywords={metaKeywords}
                //@ts-ignore
                onAddKeyword={{}}
                //@ts-ignore
                onRemoveKeyword={{}}
                placeholder="Agregar meta keyword"
              />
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
                    onClick={() => setSearchQuery('')}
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
                        // checked={
                        //   selectedCollections.length ===
                        //     filteredCollections.length &&
                        //   filteredCollections.length > 0
                        // }
                        // onChange={() => {
                        //   if (
                        //     selectedCollections.length ===
                        //     filteredCollections.length
                        //   ) {
                        //     setSelectedCollections([]);
                        //   } else {
                        //     setSelectedCollections(
                        //       filteredCollections.map((c) => c.id)
                        //     );
                        //   }
                        // }}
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
                  {/* {filteredCollections.map((collection) => (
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
                  )} */}
                </tbody>
              </table>
            </div>

            <div className="mt-4 text-sm text-gray-500">
              {/* {selectedCollections.length} colecciones seleccionadas */}
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <Button
              as="link"
              to="/seo/collections/events"
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancelar
            </Button>
            <SaveButton />
          </div>
        </div>
      </div>
    </div>
  )
}
