import { createFileRoute } from "@tanstack/react-router";

// import { useState } from "react";
import { Plus } from "lucide-react";
import { Title } from "../../../../components/ui/title";
import { Text } from "../../../../components/ui/text";
import { Button } from "../../../../components/ui/button";
// import { DataTable } from "../../../../components/ui/data-table";
// import { InputSearch } from "../../../../components/ui/input-search";
// import { DeleteButton, ViewButton } from "../../../../components/ui/actions";
// import {
//   NextButton,
//   PreviousButton,
// } from "../../../../components/ui/pagination";
// import { Tab } from "../../../../components/ui/tab";

// export const mockEvents = [
//   {
//     id: "1",
//     name: "Black Friday 2025",
//     keyword: "black friday",
//     startDate: "2025-11-25",
//     endDate: "2025-11-30",
//     status: "scheduled",
//     collectionsCount: 12,
//   },
//   {
//     id: "2",
//     name: "Cyber Monday 2025",
//     keyword: "cyber monday",
//     startDate: "2025-12-01",
//     endDate: "2025-12-02",
//     status: "scheduled",
//     collectionsCount: 8,
//   },
//   {
//     id: "3",
//     name: "Día de la Madre 2025",
//     keyword: "día de la madre",
//     startDate: "2025-05-01",
//     endDate: "2025-05-10",
//     status: "finished",
//     collectionsCount: 6,
//   },
//   {
//     id: "4",
//     name: "Verano 2025",
//     keyword: "verano",
//     startDate: "2025-06-15",
//     endDate: "2025-08-31",
//     status: "active",
//     collectionsCount: 15,
//   },
// ];

function EventsPage() {
  // const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-6 pt-4 flex-1">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title>Eventos</Title>
          <Text>
            Duplica y adapta tus colecciones para eventos especiales,
            optimizando su contenido para SEO.
          </Text>
        </div>
        <Button
          icon={<Plus size={16} />}
          as="link"
          to="/seo/collections/events/create"
        >
          Evento
        </Button>
      </div>
      {/* <DataTable
        data={mockEvents}
        columns={[
          {
            key: "name",
            header: "Nombre",
            render: (item) => (
              <div className="flex items-center">
                <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Tag className="h-5 w-5 text-indigo-600" />
                </div>
                <div className="ml-4">
                  <div className="text-sm font-medium text-gray-900">
                    {item.name}
                  </div>
                  <div className="text-sm text-gray-500">{item.keyword}</div>
                </div>
              </div>
            ),
          },
          {
            key: "startDate",
            header: "Fecha",
            render: (item) => (
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                <div className="text-sm text-gray-900">
                  {item.startDate} - {item.endDate}
                </div>
              </div>
            ),
          },
          { key: "collectionsCount", header: "Colecciones" },
          {
            key: "status",
            header: "Estado",
            render: (item) => (
              <span
                className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  item.status === "active"
                    ? "bg-green-100 text-green-800"
                    : item.status === "scheduled"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                }`}
              >
                {item.status === "active"
                  ? "Activo"
                  : item.status === "scheduled"
                    ? "Programado"
                    : "Finalizado"}
              </span>
            ),
          },
        ]}
        search={
          <InputSearch
            placeholder="Busca tus eventos..."
            searchQuery={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery("")}
          />
        }
        actions={() => (
          <div className="flex justify-end space-x-2">
            <div className="flex justify-end space-x-2">
              <ViewButton onClick={() => console.log("Ver")} />
              <DeleteButton onClick={() => console.log("Eliminar")} />
            </div>
          </div>
        )}
        tabs={
          <div className="flex space-x-4">
            <Tab variant="filled">Todas</Tab>
          </div>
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
      /> */}
    </div>
  );
}

export const Route = createFileRoute(
  "/_seo/(collections)/_collections/seo/collections/events/"
)({
  component: EventsPage,
});
