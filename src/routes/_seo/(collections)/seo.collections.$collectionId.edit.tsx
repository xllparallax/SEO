import { useState } from "react";
import { ArrowLeft, Edit, BarChart2, Users, Clock } from "lucide-react";
import {
  createFileRoute,
  useNavigate,
  useRouter,
} from "@tanstack/react-router";
import {
  Content,
  FAQSection,
  MetricsCard,
} from "../../../components/collections";

const mockCollections = [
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

// const faqs = [
//   {
//     question: `¿Cuáles son los mejores ${collection.searchIntent} en 2025?`,
//     answer: `Los mejores ${collection.searchIntent} en 2025 incluyen modelos con tecnología OLED, resolución 8K y funciones de inteligencia artificial avanzadas. Las marcas líderes ofrecen opciones con excelente calidad de imagen y sonido.`,
//   },
//   {
//     question: `¿Qué características debo buscar al comprar ${collection.searchIntent}?`,
//     answer: `Al comprar ${collection.searchIntent}, es importante considerar la resolución de pantalla, tecnología de panel, tasa de refresco, conectividad, sistema operativo y funciones inteligentes. También debes evaluar el tamaño adecuado para tu espacio.`,
//   },
//   {
//     question: `¿Cuál es el precio promedio de ${collection.searchIntent}?`,
//     answer: `El precio promedio de ${collection.searchIntent} varía según el tamaño y las características. Los modelos básicos comienzan alrededor de $500, mientras que los premium con tecnología avanzada pueden costar entre $1,500 y $3,000 o más.`,
//   },
// ];

export function CollectionDetailsPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "analytics">(
    "overview"
  );
  const router = useRouter();

  const collection = mockCollections.find((c) => c.id === "1");

  const goBack = () => router.history.back();

  if (!collection) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-medium text-gray-900">
          Colección no encontrada
        </h2>
        <button
          onClick={goBack}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Volver a colecciones
        </button>
      </div>
    );
  }

  return (
    <div className="w-full px-6">
      <div className="flex items-center mb-6 pt-4">
        <button
          onClick={goBack}
          className="mr-4 p-2 rounded-full hover:bg-gray-100 cursor-pointer"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {collection.name}
          </h1>
          <p className="text-[#6B7280]">
            Intención de búsqueda: {collection.searchIntent}
          </p>
        </div>
      </div>

      <div className="bg-white mb-4 rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab("overview")}
              className={`py-4 px-6 border-b-2 font-medium text-sm cursor-pointer ${
                activeTab === "overview"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Resumen
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`py-4 px-6 border-b-2 font-medium text-sm cursor-pointer ${
                activeTab === "analytics"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Analíticas
            </button>
          </nav>
        </div>

        <div>
          {activeTab === "overview" && (
            <div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <MetricsCard
                    title="Vistas totales"
                    value={collection.views}
                    change={{ value: "+12%", positive: true }}
                    icon={<BarChart2 size={24} className="text-indigo-600" />}
                  />
                  <MetricsCard
                    title="Usuarios únicos"
                    value={Math.floor(collection.views * 0.7)}
                    change={{ value: "+8%", positive: true }}
                    icon={<Users size={24} className="text-indigo-600" />}
                  />
                  <MetricsCard
                    title="Tiempo promedio"
                    value="2m 45s"
                    change={{ value: "+15s", positive: true }}
                    icon={<Clock size={24} className="text-indigo-600" />}
                  />
                </div>

                <div className="mt-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Información general
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-md">
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Estado
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${
                              collection.status === "active"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {collection.status === "active"
                              ? "Activa"
                              : "Borrador"}
                          </span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Fecha de creación
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          15 de mayo, 2025
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Última actualización
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          2 de junio, 2025
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          URL base
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 flex items-center">
                          <a
                            href="#"
                            className="text-indigo-600 hover:underline"
                          >
                            /colecciones/
                            {collection.searchIntent
                              .toLowerCase()
                              .replace(/\s+/g, "-")}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Categorías
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          <div className="flex flex-wrap gap-1">
                            <span className="px-2 py-1 bg-gray-200 rounded-full text-xs cursor-pointer hover:bg-gray-300">
                              Electrónicos
                            </span>
                            <span className="px-2 py-1 bg-gray-200 rounded-full text-xs cursor-pointer hover:bg-gray-300">
                              Televisores
                            </span>
                            <span className="px-2 py-1 bg-gray-200 rounded-full text-xs cursor-pointer hover:bg-gray-300">
                              Smart TV
                            </span>
                          </div>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Keywords
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          <div className="flex flex-wrap gap-1">
                            <span className="px-2 py-1 bg-gray-200 rounded-full text-xs">
                              Electrónicos
                            </span>
                            <span className="px-2 py-1 bg-gray-200 rounded-full text-xs">
                              Televisores
                            </span>
                            <span className="px-2 py-1 bg-gray-200 rounded-full text-xs">
                              Smart TV
                            </span>
                          </div>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Productos
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          12 productos
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>

              <Content />
            </div>
          )}

          {activeTab === "analytics" && (
            <div>
              <div className="bg-white p-6 rounded-md text-center">
                <BarChart2 size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Analíticas detalladas
                </h3>
                <p className="text-gray-500 mb-4">
                  Aquí podrás ver estadísticas detalladas sobre el rendimiento
                  de esta colección.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-white p-4 rounded-md shadow-sm">
                    <h4 className="text-sm font-medium text-gray-500 mb-1">
                      Impresiones
                    </h4>
                    <p className="text-2xl font-semibold text-gray-900">
                      2,456
                    </p>
                    <p className="text-xs text-green-600">
                      +18% vs. mes anterior
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-md shadow-sm">
                    <h4 className="text-sm font-medium text-gray-500 mb-1">
                      Clicks
                    </h4>
                    <p className="text-2xl font-semibold text-gray-900">843</p>
                    <p className="text-xs text-green-600">
                      +12% vs. mes anterior
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-md shadow-sm">
                    <h4 className="text-sm font-medium text-gray-500 mb-1">
                      CTR
                    </h4>
                    <p className="text-2xl font-semibold text-gray-900">
                      34.3%
                    </p>
                    <p className="text-xs text-red-600">
                      -2.1% vs. mes anterior
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute(
  "/_seo/(collections)/seo/collections/$collectionId/edit"
)({
  component: CollectionDetailsPage,
});
