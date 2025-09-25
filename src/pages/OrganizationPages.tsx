import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Plus, File, CheckCircle, XCircle, Star, Bot, Edit3, Trash2 } from "lucide-react";
import { useOrganizations } from "../hooks/useOrganizations";

export default function OrganizationPages() {
  const { orgId } = useParams();
  const { organizations, getOrganizationById } = useOrganizations();

  const organization = orgId ? getOrganizationById(orgId) : null;

  if (!organization) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Organización no encontrada</div>
      </div>
    );
  }

  const topologyTypes = [
    {
      name: "Categorías de Negocio",
      type: "business-categories",
      icon: "🏢",
      description: "Gestiona las categorías principales de tu negocio",
      color: "bg-blue-500",
    },
    {
      name: "Productos",
      type: "products",
      icon: "🛍️",
      description: "Configura las páginas de productos",
      color: "bg-green-500",
    },
    {
      name: "Categorías de Contenido",
      type: "content-categories",
      icon: "📂",
      description: "Organiza las categorías de contenido",
      color: "bg-purple-500",
    },
    {
      name: "Contenido",
      type: "content",
      icon: "📄",
      description: "Gestiona el contenido de las páginas",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link to="/" className="p-2 text-gray-400 hover:text-gray-600">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Páginas de {organization.name}
          </h1>
          <p className="text-gray-600">
            Gestiona las plantillas de las páginas
          </p>
        </div>
      </div>

      {/* Resumen de la organización */}
      <div className="bg-blue-50 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-blue-900">{organization.name}</h3>
            <p className="text-sm text-blue-700">{organization.description}</p>
          </div>
          <div className="flex items-center space-x-4 text-sm text-blue-600">
            <span>{organization.userCount} usuarios</span>
            <span>{organization.pageCount} páginas</span>
            <span>Última actividad: {organization.lastActive}</span>
          </div>
        </div>
      </div>

      {/* Páginas y sus plantillas asignadas */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Plantillas Asignadas
          </h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Asignar Plantilla
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topologyTypes.map((topology) => {
            const page = organization.pages.find(p => p.type === topology.type);
            const hasTemplate = page?.templateId;
            const templateName = page?.templateName;

            return (
              <div
                key={topology.type}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg ${topology.color} text-white`}>
                      <span className="text-lg">{topology.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{topology.name}</h3>
                      <p className="text-sm text-gray-600">{topology.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {hasTemplate ? (
                      <div className="flex items-center space-x-1 text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-xs">Asignada</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 text-gray-400">
                        <XCircle className="h-4 w-4" />
                        <span className="text-xs">Sin asignar</span>
                      </div>
                    )}
                  </div>
                </div>

                {hasTemplate ? (
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="font-medium text-green-800">{templateName}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Bot className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-blue-600">IA</span>
                        </div>
                      </div>
                      <p className="text-xs text-green-700 mt-1">
                        Última actualización: {page?.updatedAt}
                      </p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Link
                        to={`/organization/${organization.id}/template/${page?.templateId}/edit`}
                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 text-sm text-center flex items-center justify-center"
                      >
                        <Edit3 className="h-4 w-4 mr-1" />
                        Editar
                      </Link>
                      <button className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 text-sm flex items-center justify-center">
                        <Trash2 className="h-4 w-4 mr-1" />
                        Desasignar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-sm text-gray-500 mb-3">No hay plantilla asignada</p>
                    <Link
                      to={`/organization/${organization.id}/pages/${topology.type}`}
                      className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 text-sm"
                    >
                      Asignar Plantilla
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
