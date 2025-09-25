import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Search, Filter, Star, Bot, CheckCircle } from "lucide-react";
import { useTemplates } from "../hooks/useTemplates";
import { useOrganizations } from "../hooks/useOrganizations";
import { useState } from "react";

export default function TemplateAssignment() {
  const { orgId, pageType } = useParams();
  const { templates, loading } = useTemplates();
  const { getOrganizationById, assignTemplateToPage } = useOrganizations();
  const [searchTerm, setSearchTerm] = useState("");

  const organization = orgId ? getOrganizationById(orgId) : null;
  const currentPage = organization?.pages.find(p => p.type === pageType);

  const pageTypeNames = {
    "business-categories": "Categorías de Negocio",
    products: "Productos",
    "content-categories": "Categorías de Contenido",
    content: "Contenido",
  };

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAssignTemplate = (templateId: string) => {
    if (orgId && currentPage) {
      assignTemplateToPage(orgId, currentPage.id, templateId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link
          to={`/organization/${orgId}/pages`}
          className="p-2 text-gray-400 hover:text-gray-600"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {pageTypeNames[pageType as keyof typeof pageTypeNames]}
          </h1>
          <p className="text-gray-600">
            {currentPage?.templateName 
              ? `Plantilla actual: ${currentPage.templateName}` 
              : "Selecciona una plantilla para asignar"
            }
          </p>
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar plantillas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </button>
        </div>
      </div>

      {/* Lista de plantillas */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Plantillas Disponibles
          </h2>
        </div>

        {loading ? (
          <div className="p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Cargando plantillas...</p>
          </div>
        ) : (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map((template) => {
                const isAssigned = currentPage?.templateId === template.id;
                
                return (
                  <div
                    key={template.id}
                    className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${
                      isAssigned ? 'border-green-500 bg-green-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">{template.name}</h3>
                      <div className="flex items-center space-x-1">
                        {template.isStarred && (
                          <Star className="h-4 w-4 text-yellow-500" />
                        )}
                        {template.hasAI && (
                          <Bot className="h-4 w-4 text-blue-500" />
                        )}
                        {isAssigned && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{template.description}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span>Uso: {template.usage}</span>
                      <span>Conversión: {template.conversionRate}</span>
                    </div>

                    <div className="flex space-x-2">
                      {isAssigned ? (
                        <div className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg text-sm text-center">
                          ✓ Asignada
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAssignTemplate(template.id)}
                          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 text-sm"
                        >
                          Asignar
                        </button>
                      )}
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                        Vista previa
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
