import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { TemplatesService } from "../services/template";
import type { TemplateListItem } from "../types";
import TemplateCard from "../components/TemplateCard";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Building2,
  Plus,
  ChevronRight,
  Sparkles,
  ArrowLeft,
  Settings,
  FileText,
  Package,
  Folder,
  Layout,
  Eye,
  Code,
  X,
} from "lucide-react";

// Tipos actualizados para la nueva estructura de datos
interface TopologyItem {
  id: string;
  name: string;
  description?: string;
  title?: string;
  slug?: string;
  templateId?: string;
  // Para joins con templates
  templates?: {
    id: string;
    name: string;
    description: string;
    template: any;
  };
}

interface Topology {
  type: string;
  name: string;
  items: TopologyItem[];
  assignedTemplates: Record<string, string>;
}

export default function Templates() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const organizationId = searchParams.get("organizationId");
  const [activeTab, setActiveTab] = useState<"templates" | "assignment">(
    "templates"
  );
  const [selectedTopology, setSelectedTopology] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<TopologyItem | null>(null);
  const [previewMode, setPreviewMode] = useState<"template" | "content" | null>(
    null
  );

  // Query para organizaciones
  const {
    data: organizationsData,
    isLoading: isLoadingOrganizations,
    error: organizationsError,
  } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => TemplatesService.getOrganizations(),
  });

  // Query para plantillas de organización específica
  const {
    data: organizationTemplatesData,
    isLoading: isLoadingOrganizationTemplates,
    error: organizationTemplatesError,
  } = useQuery({
    queryKey: ["templates-by-organization", organizationId],
    queryFn: () => TemplatesService.getTemplatesByOrganization(organizationId!),
    enabled: !!organizationId,
  });

  // Query para plantillas genéricas
  const { data: genericTemplatesData, isLoading: isLoadingGenericTemplates } =
    useQuery({
      queryKey: ["generic-templates"],
      queryFn: () => TemplatesService.getGenericTemplates(),
    });

  // Query para topologías (solo cuando está en modo asignación)
  const { data: topologiesData, isLoading: isLoadingTopologies } = useQuery({
    queryKey: ["topologies", organizationId],
    queryFn: () => TemplatesService.getTopologies(organizationId!),
    enabled: !!organizationId && activeTab === "assignment",
  });

  // Mutation para asignar plantillas
  const assignTemplateMutation = useMutation({
    mutationFn: (data: {
      templateId: string;
      entityType: string;
      entityId: string;
    }) => TemplatesService.assignTemplate(data),
  });

  const handleSelectTemplate = (template: TemplateListItem) => {
    console.log("Seleccionar plantilla:", template);
  };

  const handleEditTemplate = (template: TemplateListItem) => {
    console.log("Editar plantilla:", template);
  };

  const handleDeleteTemplate = (template: TemplateListItem) => {
    console.log("Eliminar plantilla:", template);
  };

  const handleOrganizationClick = (organizationId: string) => {
    navigate(`/templates?organizationId=${organizationId}`);
  };

  const handleBackToOrganizations = () => {
    navigate("/templates");
  };

  const handleAssignTemplate = (entityId: string, templateId: string) => {
    if (!selectedTopology) return;

    assignTemplateMutation.mutate({
      templateId,
      entityType: selectedTopology,
      entityId,
    });
  };

  const handlePreviewTemplate = (item: TopologyItem) => {
    setSelectedItem(item);
    setPreviewMode("template");
  };

  const handlePreviewContent = (item: TopologyItem) => {
    setSelectedItem(item);
    setPreviewMode("content");
  };

  const closePreview = () => {
    setSelectedItem(null);
    setPreviewMode(null);
  };

  // Función para procesar los items de topología y extraer la información correcta
  const processTopologyItems = (items: any[], type: string) => {
    return items.map((item) => {
      // Extraer la información correcta según el tipo de topología
      let entityData, templateData;

      switch (type) {
        case "business_category":
          entityData = item.business_categories;
          templateData = item.templates;
          break;
        case "content_category":
          entityData = item.content_categories;
          templateData = item.templates;
          break;
        case "product":
          entityData = item.products;
          templateData = item.templates;
          break;
        default:
          entityData = item;
          templateData = null;
      }

      return {
        id: entityData.id,
        name: entityData.name || entityData.title,
        description: entityData.description,
        title: entityData.title,
        slug: entityData.slug,
        templateId: entityData.templateId,
        assignedTemplate: templateData
          ? {
              id: templateData.id,
              name: templateData.name,
              description: templateData.description,
              template: templateData.template,
            }
          : null,
      };
    });
  };

  // Función para contar elementos con plantilla asignada
  const countAssignedTemplates = (items: any[], type: string) => {
    const processedItems = processTopologyItems(items, type);
    return processedItems.filter((item) => item.assignedTemplate).length;
  };

  // Función para renderizar la vista previa de la plantilla
  const renderTemplatePreview = (template: any) => {
    if (!template || !template.sections) {
      return (
        <div className="text-center py-8 text-gray-500">
          <Code className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No hay estructura de plantilla disponible</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">
            Estructura de la Plantilla
          </h4>
          <div className="space-y-2">
            {template.sections.map((section: any, index: number) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-2 bg-white rounded border"
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  {section.type}
                </span>
                {section.props && (
                  <span className="text-xs text-gray-500">
                    {Object.keys(section.props).length} propiedades
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Vista Previa</h4>
          <div className="bg-white border rounded-lg p-4 min-h-[200px]">
            <div className="space-y-4">
              {template.sections.map((section: any, index: number) => (
                <div
                  key={index}
                  className="border border-dashed border-gray-300 rounded p-4"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-sm font-medium text-gray-600">
                      {section.type}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {section.props && JSON.stringify(section.props, null, 2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Función para renderizar la vista previa del contenido
  const renderContentPreview = (item: TopologyItem) => {
    return (
      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">
            Información del Contenido
          </h4>
          <div className="space-y-2">
            <div>
              <span className="text-sm font-medium text-gray-600">Nombre:</span>
              <span className="ml-2 text-sm text-gray-900">{item.name}</span>
            </div>
            {item.description && (
              <div>
                <span className="text-sm font-medium text-gray-600">
                  Descripción:
                </span>
                <span className="ml-2 text-sm text-gray-900">
                  {item.description}
                </span>
              </div>
            )}
            {item.slug && (
              <div>
                <span className="text-sm font-medium text-gray-600">Slug:</span>
                <span className="ml-2 text-sm text-gray-900">{item.slug}</span>
              </div>
            )}
            {item.assignedTemplate && (
              <div>
                <span className="text-sm font-medium text-gray-600">
                  Plantilla asignada:
                </span>
                <span className="ml-2 text-sm text-gray-900">
                  {item.assignedTemplate.name}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">
            Vista Previa del Contenido
          </h4>
          <div className="bg-white border rounded-lg p-4 min-h-[200px]">
            <div className="text-center py-8 text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>Contenido específico de "{item.name}"</p>
              <p className="text-sm mt-2">
                Aquí se mostraría el contenido real cuando esté disponible
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (isLoadingOrganizations) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-6 h-6 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (organizationsError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-gray-400 text-4xl mb-3">⚠️</div>
          <div className="text-gray-600">Error al cargar organizaciones</div>
        </div>
      </div>
    );
  }

  const { organizations = [] } = organizationsData || {};

  // Si hay organizationId, mostrar vista de organización con pestañas
  if (organizationId) {
    if (isLoadingOrganizationTemplates) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-6 h-6 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      );
    }

    if (organizationTemplatesError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="text-gray-400 text-4xl mb-3">⚠️</div>
            <div className="text-gray-600">
              Error al cargar plantillas de la organización
            </div>
          </div>
        </div>
      );
    }

    const { organization, templates = [] } = organizationTemplatesData || {};

    return (
      <div className="min-h-screen bg-gray-50/50">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToOrganizations}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900 mb-2">
                  {organization?.name}
                </h1>
                <p className="text-gray-500 text-sm">
                  {organization?.description}
                </p>
              </div>
            </div>
            <div>
              <Link
                to="/template/editor/create"
                className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Crear Plantilla
              </Link>
            </div>
          </div>

          {/* Pestañas */}
          <div className="mb-8">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab("templates")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "templates"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Plantillas ({templates.length})
                </button>
                <button
                  onClick={() => setActiveTab("assignment")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "assignment"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Asignación de Plantillas
                </button>
              </nav>
            </div>
          </div>

          {/* Contenido de las pestañas */}
          {activeTab === "templates" && (
            <div>
              {templates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {templates.map((template) => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      onSelect={handleSelectTemplate}
                      onEdit={handleEditTemplate}
                      onDelete={handleDeleteTemplate}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="text-gray-300 text-5xl mb-4">📄</div>
                  <h3 className="text-lg font-medium text-gray-700 mb-2">
                    No hay plantillas en esta organización
                  </h3>
                  <p className="text-gray-500 mb-8 text-sm">
                    Crea la primera plantilla para esta organización
                  </p>
                  <Link
                    to="/template/editor/create"
                    className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Crear Plantilla
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === "assignment" && (
            <div>
              {isLoadingTopologies ? (
                <div className="flex items-center justify-center py-16">
                  <div className="w-6 h-6 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
                </div>
              ) : (
                <>
                  {/* Lista de topologías */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {topologiesData?.topologies?.map((topology: Topology) => {
                      const processedItems = processTopologyItems(
                        topology.items,
                        topology.type
                      );
                      const assignedCount = countAssignedTemplates(
                        topology.items,
                        topology.type
                      );

                      return (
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
                            {processedItems.length} elementos
                          </p>
                          <p className="text-sm text-gray-500">
                            {assignedCount} con plantilla asignada
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Detalle de la topología seleccionada */}
                  {selectedTopology && (
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 mb-6">
                        {
                          topologiesData?.topologies?.find(
                            (t) => t.type === selectedTopology
                          )?.name
                        }
                      </h2>

                      <div className="bg-white rounded-lg border border-gray-200 p-6">
                        <div className="space-y-4">
                          {(() => {
                            const selectedTopologyData =
                              topologiesData?.topologies?.find(
                                (t) => t.type === selectedTopology
                              );
                            if (!selectedTopologyData) return null;

                            const processedItems = processTopologyItems(
                              selectedTopologyData.items,
                              selectedTopology
                            );

                            return processedItems.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                              >
                                <div className="flex-1">
                                  <h4 className="font-medium text-gray-900">
                                    {item.name}
                                  </h4>
                                  <p className="text-sm text-gray-500">
                                    {item.description}
                                  </p>
                                  {item.assignedTemplate && (
                                    <div className="mt-2">
                                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        {item.assignedTemplate.name}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <div className="flex items-center space-x-3">
                                  <span className="text-sm text-gray-500">
                                    {item.assignedTemplate
                                      ? "Plantilla asignada"
                                      : "Sin plantilla"}
                                  </span>

                                  {/* Botones de vista previa */}
                                  {item.assignedTemplate && (
                                    <div className="flex space-x-2">
                                      <button
                                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                        onClick={() =>
                                          handlePreviewTemplate(item)
                                        }
                                        title="Ver plantilla"
                                      >
                                        <Code className="h-4 w-4" />
                                      </button>
                                      <button
                                        className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                                        onClick={() =>
                                          handlePreviewContent(item)
                                        }
                                        title="Ver contenido"
                                      >
                                        <Eye className="h-4 w-4" />
                                      </button>
                                    </div>
                                  )}

                                  <button
                                    className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                                    onClick={() =>
                                      handleAssignTemplate(
                                        item.id,
                                        "template-id"
                                      )
                                    }
                                  >
                                    {item.assignedTemplate
                                      ? "Cambiar"
                                      : "Asignar"}
                                  </button>
                                </div>
                              </div>
                            ));
                          })()}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Modal de vista previa */}
        {previewMode && selectedItem && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
              {/* Header del modal */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {previewMode === "template"
                      ? "Vista Previa de Plantilla"
                      : "Vista Previa de Contenido"}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedItem.name}
                  </p>
                </div>
                <button
                  onClick={closePreview}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Contenido del modal */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                {previewMode === "template" && selectedItem.assignedTemplate
                  ? renderTemplatePreview(
                      selectedItem.assignedTemplate.template
                    )
                  : renderContentPreview(selectedItem)}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Vista principal con organizaciones
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Plantillas
            </h1>
            <p className="text-gray-500 text-sm">
              Gestiona tus plantillas organizadas por departamento
            </p>
          </div>
          <div>
            <Link
              to="/template/editor/create"
              className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Crear Plantilla
            </Link>
          </div>
        </div>

        {/* Organizaciones en grilla */}
        {organizations.length > 0 && (
          <div className="space-y-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Building2 className="h-5 w-5 mr-2 text-blue-600" />
              Organizaciones
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {organizations.map((organization) => (
                <Link
                  key={organization.id}
                  to={`/templates?organizationId=${organization.id}`}
                  className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleOrganizationClick(organization.id)}
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Building2 className="h-8 w-8 text-blue-600" />
                      <div className="flex items-center space-x-2">
                        <button
                          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log(
                              "Crear plantilla en:",
                              organization.name
                            );
                          }}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {organization.name}
                      </h3>
                      <p className="text-sm text-gray-500 mb-4">
                        {organization.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          Ver plantillas
                        </span>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Sección de Plantillas Genéricas - Siempre visible */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    Plantillas Genéricas
                  </h3>
                  <p className="text-sm text-gray-500">
                    Plantillas de uso general y plantillas base
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-500">
                  {genericTemplatesData?.templates?.length || 0} plantillas
                </span>
                <button
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  onClick={() => console.log("Crear plantilla genérica")}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {isLoadingGenericTemplates ? (
              <div className="text-center py-8">
                <div className="w-6 h-6 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
              </div>
            ) : genericTemplatesData?.templates?.length &&
              genericTemplatesData.templates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {genericTemplatesData.templates.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onSelect={handleSelectTemplate}
                    onEdit={handleEditTemplate}
                    onDelete={handleDeleteTemplate}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Sparkles className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h4 className="text-lg font-medium text-gray-700 mb-2">
                  No hay plantillas genéricas
                </h4>
                <p className="text-sm text-gray-500 mb-4">
                  Crea plantillas de uso general para toda la organización
                </p>
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  Crear primera plantilla genérica
                </button>
              </div>
            )}
          </div>
        </div>

        {organizations.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-300 text-5xl mb-4">🏢</div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">
              No hay organizaciones
            </h3>
            <p className="text-gray-500 mb-8 text-sm">
              Contacta al administrador para configurar organizaciones
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function getTopologyIcon(type: string) {
  switch (type) {
    case "business_category":
      return <Building2 className="h-6 w-6 text-blue-600" />;
    case "content_category":
      return <Folder className="h-6 w-6 text-green-600" />;
    case "product":
      return <Package className="h-6 w-6 text-orange-600" />;
    default:
      return <FileText className="h-6 w-6 text-gray-600" />;
  }
}
