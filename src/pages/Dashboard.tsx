import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  ShoppingBag,
  FileText,
  FolderOpen,
  Plus,
  ArrowRight,
  CheckCircle,
  XCircle,
  Star,
  Bot,
  Edit3, // Agregar este icono
} from "lucide-react";
import { useOrganizations } from "../hooks/useOrganizations";

const topologyTypes = [
  {
    name: "Categorías de Negocio",
    type: "business-categories",
    icon: Building2,
    description: "Gestiona las categorías principales de tu negocio",
    color: "bg-blue-500",
  },
  {
    name: "Productos",
    type: "products",
    icon: ShoppingBag,
    description: "Configura las páginas de productos",
    color: "bg-green-500",
  },
  {
    name: "Categorías de Contenido",
    type: "content-categories",
    icon: FolderOpen,
    description: "Organiza las categorías de contenido",
    color: "bg-purple-500",
  },
  {
    name: "Contenido",
    type: "content",
    icon: FileText,
    description: "Gestiona el contenido de las páginas",
    color: "bg-orange-500",
  },
];

export default function Dashboard() {
  const { organizations, loading } = useOrganizations();
  const [selectedOrg, setSelectedOrg] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Cargando organizaciones...</span>
      </div>
    );
  }

  const selectedOrganization = selectedOrg
    ? organizations.find((org) => org.id === selectedOrg)
    : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Gestiona las plantillas de tus organizaciones
          </p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Nueva Organización
        </button>
      </div>

      {/* Selector de Organización */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Seleccionar Organización
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {organizations.map((org) => (
            <div
              key={org.id}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedOrg === org.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() => setSelectedOrg(org.id)}
            >
              <div className="flex items-center justify-between">
                <Building2 className="h-8 w-8 text-blue-600" />
                <span className="text-sm text-gray-500">{org.lastActive}</span>
              </div>
              <h3 className="font-semibold text-gray-900 mt-2">{org.name}</h3>
              <p className="text-sm text-gray-600">{org.description}</p>
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>{org.userCount} usuarios</span>
                <span>{org.pageCount} páginas</span>
              </div>

              {/* Agregar botón para gestionar plantillas del cliente */}
              {selectedOrg === org.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Link
                    to={`/organizations/${org.id}/templates`}
                    className="flex items-center justify-center w-full px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    Gestionar Plantillas del Cliente
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Topologías de Páginas */}
      {selectedOrganization && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Páginas de {selectedOrganization.name}
              </h2>
              <p className="text-gray-600">
                Selecciona el tipo de página para gestionar sus plantillas
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topologyTypes.map((topology) => {
              const page = selectedOrganization.pages.find(
                (p) => p.type === topology.type
              );
              const hasTemplate = page?.templateId;
              const templateName = page?.templateName;

              return (
                <Link
                  key={topology.type}
                  to={`/organization/${selectedOrganization.id}/pages/${topology.type}`}
                  className="group p-6 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`p-3 rounded-lg ${topology.color} text-white`}
                    >
                      <topology.icon className="h-6 w-6" />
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
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mt-4">
                    {topology.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    {topology.description}
                  </p>

                  {hasTemplate && (
                    <div className="mt-3 p-2 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center space-x-2">
                        <Star className="h-3 w-3 text-yellow-500" />
                        <span className="text-xs font-medium text-green-800">
                          {templateName}
                        </span>
                        {page?.templateId && (
                          <Link
                            to={`/organization/${selectedOrganization.id}/template/${page.templateId}/edit`}
                            className="text-xs text-blue-600 hover:text-blue-700"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Editar
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Resumen de Plantillas Asignadas */}
      {selectedOrganization && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Resumen de Plantillas Asignadas
            </h2>
            <Link
              to={`/organizations/${selectedOrganization.id}/templates`}
              className="flex items-center px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              Vista del Cliente
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedOrganization.pages
              .filter((page) => page.templateId)
              .map((page) => (
                <div
                  key={page.id}
                  className="p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {topologyTypes.find((t) => t.type === page.type)
                        ?.icon && (
                        <div
                          className={`p-2 rounded-lg ${
                            topologyTypes.find((t) => t.type === page.type)
                              ?.color
                          } text-white`}
                        >
                          {React.createElement(
                            topologyTypes.find((t) => t.type === page.type)
                              ?.icon!,
                            { className: "h-4 w-4" }
                          )}
                        </div>
                      )}
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {page.name}
                        </h4>
                        <p className="text-xs text-gray-500">{page.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-green-600">Activa</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    {page.templateName}
                  </p>
                  <div className="flex space-x-2">
                    <Link
                      to={`/organization/${selectedOrganization.id}/template/${page.templateId}/edit`}
                      className="flex-1 text-center bg-blue-600 text-white py-1 px-3 rounded text-xs hover:bg-blue-700"
                    >
                      Editar
                    </Link>
                    <button className="flex-1 text-center bg-gray-500 text-white py-1 px-3 rounded text-xs hover:bg-gray-600">
                      Desasignar
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
