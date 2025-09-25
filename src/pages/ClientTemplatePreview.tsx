import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit3, Share2 } from "lucide-react";
import { useOrganizations } from "../hooks/useOrganizations";
import { useTemplateComponents } from "../hooks/useTemplateComponents";
import ComponentPreview from "../components/ComponentPreview";

export default function ClientTemplatePreview() {
  const { orgId, pageId } = useParams<{ orgId: string; pageId: string }>();
  const navigate = useNavigate();
  const { getOrganizationById } = useOrganizations();
  const { getTemplateComponents } = useTemplateComponents();

  const [organization, setOrganization] = useState<any>(null);
  const [page, setPage] = useState<any>(null);
  const [components, setComponents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orgId && pageId) {
      const org = getOrganizationById(orgId);
      if (org) {
        setOrganization(org);
        const pageData = org.pages.find((p: any) => p.id === pageId);
        if (pageData) {
          setPage(pageData);
          const templateComponents = getTemplateComponents(pageData.templateId);
          setComponents(templateComponents);
        }
      }
      setLoading(false);
    }
  }, [orgId, pageId, getOrganizationById, getTemplateComponents]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando vista previa...</p>
        </div>
      </div>
    );
  }

  if (!organization || !page) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Página no encontrada</h2>
          <p className="text-gray-600 mb-6">La página que buscas no existe o no tienes acceso a ella.</p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate(`/organizations/${orgId}/templates`)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">
                  Vista previa: {page.name}
                </h1>
                <p className="text-sm text-gray-500">
                  {organization.name} • {page.templateName}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate(`/organizations/${orgId}/pages/${pageId}/edit`)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Editar plantilla
              </button>
              
              <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                <Share2 className="h-4 w-4 mr-2" />
                Compartir
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="space-y-6">
            {components.map((component) => (
              <ComponentPreview
                key={component.id}
                component={component}
                isPreview={true}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
