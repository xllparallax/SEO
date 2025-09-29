import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, Building2, FileText, Package, Folder } from "lucide-react";
import { TemplatesService } from "../services/template";

interface Topology {
  type: string;
  name: string;
  items: any[];
  assignedTemplates: Record<string, string>;
}

export default function TemplateAssignment() {
  const [searchParams] = useSearchParams();
  const organizationId = searchParams.get("organizationId");
  const [selectedTopology, setSelectedTopology] = useState<string | null>(null);

  const { data: topologiesData, isLoading } = useQuery({
    queryKey: ["topologies", organizationId],
    queryFn: () => TemplatesService.getTopologies(organizationId!),
    enabled: !!organizationId,
  });

  const assignTemplateMutation = useMutation({
    mutationFn: (data: {
      templateId: string;
      entityType: string;
      entityId: string;
    }) => TemplatesService.assignTemplate(data),
  });

  const handleAssignTemplate = (entityId: string, templateId: string) => {
    if (!selectedTopology) return;

    assignTemplateMutation.mutate({
      templateId,
      entityType: selectedTopology,
      entityId,
    });
  };

  if (isLoading) {
    return <div>Cargando topologías...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link
              to={`/templates?organizationId=${organizationId}`}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 mb-2">
                Asignar Plantillas
              </h1>
              <p className="text-gray-500 text-sm">
                Asigna plantillas a las topologías de página
              </p>
            </div>
          </div>
        </div>

        {/* Lista de topologías */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topologiesData?.topologies?.map((topology: Topology) => (
            <div
              key={topology.type}
              className={`bg-white rounded-lg border-2 p-6 cursor-pointer transition-all ${
                selectedTopology === topology.type
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() => setSelectedTopology(topology.type)}
            >
              <div className="flex items-center mb-4">
                {getTopologyIcon(topology.type)}
                <h3 className="text-lg font-semibold text-gray-900 ml-3">
                  {topology.name}
                </h3>
              </div>
              <p className="text-sm text-gray-500 mb-2">
                {topology.items.length} elementos
              </p>
              <p className="text-sm text-gray-500">
                {Object.keys(topology.assignedTemplates).length} con plantilla
                asignada
              </p>
            </div>
          ))}
        </div>

        {/* Detalle de la topología seleccionada */}
        {selectedTopology && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {
                topologiesData?.topologies?.find(
                  (t) => t.type === selectedTopology
                )?.name
              }
            </h2>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="space-y-4">
                {topologiesData?.topologies
                  ?.find((t) => t.type === selectedTopology)
                  ?.items?.map((item: any) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {item.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm text-gray-500">
                          {topologiesData?.topologies?.find(
                            (t) => t.type === selectedTopology
                          )?.assignedTemplates?.[item.id]
                            ? "Plantilla asignada"
                            : "Sin plantilla"}
                        </span>
                        <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                          Asignar
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getTopologyIcon(type: string) {
  switch (type) {
    case "businessCategories":
      return <Building2 className="h-6 w-6 text-blue-600" />;
    case "contentCategories":
      return <Folder className="h-6 w-6 text-green-600" />;
    case "contents":
      return <FileText className="h-6 w-6 text-purple-600" />;
    case "products":
      return <Package className="h-6 w-6 text-orange-600" />;
    default:
      return <FileText className="h-6 w-6 text-gray-600" />;
  }
}
