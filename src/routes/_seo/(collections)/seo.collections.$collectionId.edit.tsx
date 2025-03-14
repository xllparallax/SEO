import { useState } from "react";
import { BarChart2, Users, Clock } from "lucide-react";
import {
  createFileRoute,
  useLoaderData,
  useRouter,
} from "@tanstack/react-router";
import { SEOFields, MetricsCard } from "../../../components/collections";
import { Tab } from "../../../components/ui/tab";
import { Title } from "../../../components/ui/title";
import { Text } from "../../../components/ui/text";
import { Statu } from "../../../components/ui/statu";
import { GoBackButton } from "../../../components/ui/button-go-back";
import { CategoryTags } from "../../../components/collections/categories";
import { Span } from "../../../components/ui/span";

function formatDate(fechaISO: string) {
  const fecha = new Date(fechaISO);

  return fecha.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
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
        <Title level="h2">Colección no encontrada</Title>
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
        <GoBackButton onClick={goBack} />
        <div>
          <Title level="h1">{collection.name}</Title>
          <Text>Intención de búsqueda: {collection.searchIntent}</Text>
        </div>
      </div>

      <div className="bg-white mb-4 rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <Tab
              onClick={() => setActiveTab("overview")}
              active={activeTab === "overview"}
            >
              Resumen
            </Tab>
            <Tab
              onClick={() => setActiveTab("analytics")}
              active={activeTab === "analytics"}
            >
              Analíticas
            </Tab>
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
                  <Title level="h3">Información general</Title>
                  <div className="bg-gray-50 p-4 rounded-md">
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Estado
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          <Statu value={collection.statu} />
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
                          Categorias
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
                            <Span>Electrónicos</Span>
                            <Span>Televisores</Span>
                            <Span>Smart TV</Span>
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
                <Title level="h3">Analíticas detalladas</Title>
                <Text>
                  Aquí podrás ver estadísticas detalladas sobre el rendimiento
                  de esta colección.
                </Text>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-white p-4 rounded-md shadow-sm">
                    <Title level="h4">Impresiones</Title>
                    <Text>2,456</Text>
                    <Text>+18% vs. mes anterior</Text>
                  </div>
                  <div className="bg-white p-4 rounded-md shadow-sm">
                    <Title level="h4">Clicks</Title>
                    <Text>843</Text>
                    <Text>+12% vs. mes anterior</Text>
                  </div>
                  <div className="bg-white p-4 rounded-md shadow-sm">
                    <Title level="h4">CTR</Title>
                    <Text>34.3%</Text>
                    <Text>-2.1% vs. mes anterior</Text>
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
