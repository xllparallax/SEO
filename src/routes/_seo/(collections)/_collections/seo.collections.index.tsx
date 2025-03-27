import { Tab } from "../../../../components/ui/tab";
import { Card } from "../../../../components/collections";
import { Text } from "../../../../components/ui/text";
import { Statu } from "../../../../components/ui/statu";
import { Title } from "../../../../components/ui/title";
import { Button } from "../../../../components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { DataTable } from "../../../../components/ui/data-table";
import { CategoryLabel } from "../../../../components/collections/category-label";
import { InputSearch } from "../../../../components/ui/input-search";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { MdCategory, MdPublish, MdVisibility } from "react-icons/md";
import { ArrowUpRight, Plus, Calendar, Layers } from "lucide-react";
import {
  EditButton,
  ViewButton,
  DeleteButton,
} from "../../../../components/ui/actions";
import {
  NextButton,
  PreviousButton,
} from "../../../../components/ui/pagination";

function formatDate(dateString: string) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface Collection {
  id: string;
  name: string;
  categories: Category[];
  statu: "published" | "pending" | "indexed";
  updatedAt: string;
}

interface Category {
  id: string;
  name: string;
  subcategories?: Category[];
}

export const Route = createFileRoute(
  "/_seo/(collections)/_collections/seo/collections/"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const { data: collections } = useQuery<Collection[]>({
    queryKey: ["collections"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/collections", {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Error al obtener las colecciones");
      }

      const collections: Collection[] = await response.json();

      console.log(collections);

      return collections.map((collection) => ({
        ...collection,
        updatedAt: formatDate(collection.updatedAt),
      }));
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

  return (
    <section className="flex flex-col">
      <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-3xl font-bold text-white">Colecciones</p>
        <span className="text-sm text-white font-semibold tracking-wide">
          Gestiona y optimiza tus colecciones de productos para un mejor SEO.
        </span>
        <Layers className="absolute -right-7 text-indigo-500" size={170} />
      </div>
      <div className="p-6 pt-4 flex-1">
        <div className="flex w-full justify-end items-center mb-4">
          <div className="flex gap-2">
            <Button
              icon={<Plus size={16} />}
              as="link"
              size={"sm"}
              to="/seo/collections/generate"
            >
              Generar
            </Button>
            <Button
              as="link"
              icon={<Calendar size={16} />}
              variant="outline"
              size={"sm"}
              to="/seo/collections/program"
            >
              Programar
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-3">
                <Text size="sm">Total Colecciones</Text>
                <Title level="h3">{collectionsStats?.totalOfCollections}</Title>
              </div>
              <MdCategory
                size={32}
                className="text-gray-500 p-1.5 rounded-lg bg-gray-200"
              />
            </div>
          </Card>

          <Card className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-3">
                <Text size="sm">Publicadas</Text>
                <Title level="h3">
                  {collectionsStats?.publishedCollections}
                </Title>
              </div>
              <MdPublish
                size={32}
                className="text-green-500 p-1.5 rounded-lg bg-green-200"
              />
            </div>
          </Card>

          <Card className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-3">
                <Text size="sm">Publicadas</Text>
                <Title level="h3">
                  {collectionsStats?.publishedCollections}
                </Title>
              </div>
              <MdPublish
                size={32}
                className="text-green-500 p-1.5 rounded-lg bg-green-200"
              />
            </div>
          </Card>

          <Card className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-center">
              <div className="flex flex-col gap-3">
                <Text size="sm">Impresiones</Text>
                <Title level="h3">0</Title>
              </div>
              <MdVisibility
                size={32}
                className="text-blue-500 p-1.5 rounded-lg bg-blue-200"
              />
            </div>
          </Card>
        </div>

        {collections && (
          <DataTable
            data={collections}
            columns={[
              {
                key: "name",
                header: "Nombre",
                render: (item) => <span className="text-xs">{item.name}</span>,
              },
              {
                key: "categories",
                header: "Categoría",
                render: (item) => (
                  <CategoryLabel categories={item.categories} />
                ),
              },
              {
                key: "statu",
                header: "Estado",
                render: (item) => <Statu value={item.statu} />,
              },
              {
                key: "updatedAt",
                header: "Última Actualización",
                render: (item) => (
                  <div className="flex items-center text-xs">
                    <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                    {item.updatedAt}
                  </div>
                ),
              },
            ]}
            actions={(item) => (
              <div className="flex justify-start space-x-2">
                <ViewButton onClick={() => console.log("Ver", item)} />
                <EditButton
                  onClick={() =>
                    navigate({ to: `/seo/collections/${item.id}/edit` })
                  }
                />
                <DeleteButton onClick={() => console.log("Eliminar", item)} />
              </div>
            )}
            tabs={
              <div className="flex space-x-4 px-5 py-2">
                <Tab variant="filled">Todas</Tab>
                <Tab variant="filled">Publicadas</Tab>
                <Tab variant="filled">Pendientes</Tab>
              </div>
            }
            search={
              <InputSearch
                placeholder="Busca tus colecciones..."
                searchQuery={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClear={() => setSearchQuery("")}
              />
            }
            pagination={
              <div className="flex space-x-2">
                <PreviousButton
                  onClick={() => console.log("Página anterior")}
                  disabled={false}
                />
                <NextButton
                  onClick={() => console.log("Página siguiente")}
                  disabled={false}
                />
              </div>
            }
          />
        )}

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <Title>Colecciones Destacadas</Title>
            <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center">
              Ver todas
              <ArrowUpRight size={14} className="ml-1" />
            </button>
          </div>
          <div className="space-y-4">
            {/* {collections?.filter(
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
          )} */}
          </div>
        </div>
      </div>
    </section>
  );
}
