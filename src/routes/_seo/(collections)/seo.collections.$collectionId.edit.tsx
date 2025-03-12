import { useState } from "react";
import {
  ArrowLeft,
  BarChart2,
  Users,
  Clock,
  CheckCircle,
  Globe,
} from "lucide-react";
import {
  createFileRoute,
  useLoaderData,
  useRouter,
} from "@tanstack/react-router";
import { SEOFields, MetricsCard } from "../../../components/collections";
import { Button } from "../../../components/button";

function formatDate(fechaISO: string) {
  const fecha = new Date(fechaISO);

  return fecha.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

type Category = {
  id: string;
  name: string;
  subcategories: Category[];
};

const flattenCategories = (categories: Category[]): string[] => {
  const result: string[] = [];

  const traverse = (cats: Category[]) => {
    cats?.forEach((cat) => {
      result?.push(cat.name);
      if (cat.subcategories.length > 0) {
        traverse(cat.subcategories);
      }
    });
  };

  traverse(categories);

  return result;
};

function CategoryTags({ categories }: { categories: Category[] }) {
  const tags = flattenCategories(categories);

  return (
    <div className="flex flex-wrap gap-1">
      {tags?.map((tag) => (
        <span
          key={tag}
          className="px-2 py-1 bg-gray-200 rounded-full text-xs cursor-pointer hover:bg-gray-300"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export function CollectionDetailsPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "analytics">(
    "overview"
  );
  const router = useRouter();
  const { collection } = useLoaderData({
    from: "/_seo/(collections)/seo/collections/$collectionId/edit",
  });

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
                          <Button className="cursor-pointer p-0">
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
                          </Button>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Fecha de creación
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {collection.createdAt}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Última actualización
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {collection.updatedAt}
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
                            {collection.url}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Categor
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          <CategoryTags categories={collection.categories} />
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
                      {/* <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Productos
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          12 productos
                        </dd>
                      </div> */}
                    </dl>
                  </div>
                </div>
              </div>

              <SEOFields collection={collection} />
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
  loader: async ({ params }) => {
    const collectionId = params.collectionId;
    const response = await fetch(
      `http://localhost:3000/collections/single/${collectionId}`
    );

    if (!response.ok) throw Error();

    const data = await response.json();

    return {
      collection: {
        ...data,
        createdAt: formatDate(data.createdAt),
        updatedAt: formatDate(data.updatedAt),
      },
    };
  },
});
