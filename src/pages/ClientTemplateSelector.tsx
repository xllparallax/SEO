import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useOrganizations } from "../hooks/useOrganizations";
import {
  Building2,
  FileText,
  ShoppingBag,
  Tag,
  Edit3,
  Eye,
  ArrowLeft,
} from "lucide-react";

export default function ClientTemplateSelector() {
  const { orgId } = useParams<{ orgId: string }>();
  const navigate = useNavigate();
  const { getOrganizationById } = useOrganizations();

  const [organization, setOrganization] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orgId) {
      const org = getOrganizationById(orgId);
      if (org) {
        setOrganization(org);
      }
      setLoading(false);
    }
  }, [orgId, getOrganizationById]);

  const getPageTypeIcon = (type: string) => {
    switch (type) {
      case "business-categories":
        return <Building2 className="h-6 w-6" />;
      case "products":
        return <ShoppingBag className="h-6 w-6" />;
      case "content-categories":
        return <Tag className="h-6 w-6" />;
      case "content":
        return <FileText className="h-6 w-6" />;
      default:
        return <FileText className="h-6 w-6" />;
    }
  };

  const getPageTypeLabel = (type: string) => {
    switch (type) {
      case "business-categories":
        return "Categorías de Negocio";
      case "products":
        return "Productos";
      case "content-categories":
        return "Categorías de Contenido";
      case "content":
        return "Contenido";
      default:
        return "Página";
    }
  };

  const getPageTypeDescription = (type: string) => {
    switch (type) {
      case "business-categories":
        return "Gestiona las categorías principales de tu negocio";
      case "products":
        return "Configura la presentación de tus productos";
      case "content-categories":
        return "Organiza tu contenido por categorías";
      case "content":
        return "Personaliza tus páginas de contenido";
      default:
        return "Página personalizable";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-400 mx-auto mb-4"></div>
          <p className="text-gray-500">Cargando organización...</p>
        </div>
      </div>
    );
  }

  if (!organization) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Organización no encontrada
          </h2>
          <p className="text-gray-600 mb-6">
            La organización que buscas no existe o no tienes acceso a ella.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header minimalista */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate("/")}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-medium text-gray-900">
                  Gestionar Contenido
                </h1>
                <p className="text-sm text-gray-500">{organization.name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-medium text-gray-900 mb-2">
            Tipos de páginas
          </h2>
          <p className="text-gray-600">
            Selecciona el tipo de página para modificar su contenido
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {organization.pages.map((page: any) => (
            <div
              key={page.id}
              className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-gray-100 text-gray-600 rounded-lg">
                      {getPageTypeIcon(page.type)}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {getPageTypeLabel(page.type)}
                      </h3>
                      <p className="text-sm text-gray-500">{page.name}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1">
                    {page.isActive ? (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        Activa
                      </span>
                    ) : (
                      <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                        Inactiva
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4">
                  {getPageTypeDescription(page.type)}
                </p>

                {page.templateId ? (
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {page.templateName}
                          </p>
                          <p className="text-xs text-gray-500">
                            Plantilla asignada
                          </p>
                        </div>
                        <div className="text-xs text-gray-400">
                          {page.updatedAt}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() =>
                          navigate(
                            `/organizations/${orgId}/pages/${page.id}/edit`
                          )
                        }
                        className="flex-1 flex items-center justify-center px-3 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        <Edit3 className="h-4 w-4 mr-2" />
                        Editar contenido
                      </button>

                      <button
                        onClick={() =>
                          navigate(
                            `/organizations/${orgId}/pages/${page.id}/preview`
                          )
                        }
                        className="flex-1 flex items-center justify-center px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Vista previa
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-sm text-gray-500 mb-3">
                      No hay plantilla asignada
                    </p>
                    <button
                      onClick={() =>
                        navigate(
                          `/organizations/${orgId}/pages/${page.id}/assign`
                        )
                      }
                      className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      Asignar plantilla
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
