/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
// import { Link } from "@tanstack/react-router";
// import { ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, LineChart, Search } from "lucide-react";

export const Route = createFileRoute("/_layout/agents/")({
  component: Catalog,
});

function Catalog() {
  const { data: service } = useQuery({
    queryKey: ["seo-automation"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/automations/agents");
      const data = await response.json();

      return data[0];
    },
  });

  return (
    <div className="p-6">
      <div className="space-y-10">
        <div className="mb-5 flex flex-col">
          <div className="flex">
            <span className="flex items-center justify-center w-8 h-8 rounded-full mr-3 bg-blue-50 text-blue-600">
              <Search />
            </span>
            <h2 className="text-xl font-medium text-gray-800">
              {service?.serviceName.toLowerCase()}
            </h2>
          </div>
          <p>
            Optimiza tu contenido y mejora el posicionamiento de tu negocio en
            los buscadores.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {service?.automations?.map((automation: any) => (
            <Link
              key={automation.id}
              //@ts-ignore
              to={`/${automation.slug}`}
              className="flex flex-col justify-evenly border-2 bg-white border-gray-200 p-4 hover:border-gray-300 transition-colors rounded-xl"
            >
              <div className="flex items-center mb-2">
                <span className="text-blue-600 mr-2 p-2 rounded bg-blue-50">
                  <LineChart className="w-4 h-4" />
                </span>
                <h3 className="font-medium text-gray-800">{automation.name}</h3>
              </div>
              <p className="text-xs text-gray-600 mb-3">
                {automation.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">{automation.name}</span>
                <span className="text-xs text-blue-600 hover:text-blue-800 flex items-center">
                  Usar <ChevronRight className="w-3 h-3 ml-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
