import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Save, Eye, ArrowLeft, Edit3 } from "lucide-react";
import { useOrganizations } from "../hooks/useOrganizations";
import { useTemplateComponents } from "../hooks/useTemplateComponents";
import ComponentPreview from "../components/ComponentPreview";
import ComponentPropertyEditor from "../components/ComponentPropertyEditor";

export default function ClientTemplateEditor() {
  const { orgId, pageId } = useParams<{ orgId: string; pageId: string }>();
  const navigate = useNavigate();
  const { getOrganizationById } = useOrganizations();
  const { getTemplateComponents, updateComponent } = useTemplateComponents();

  const [organization, setOrganization] = useState<any>(null);
  const [page, setPage] = useState<any>(null);
  const [components, setComponents] = useState<any[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);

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

  const handleComponentUpdate = (componentId: string, updates: any) => {
    const updatedComponents = components.map((comp) =>
      comp.id === componentId ? { ...comp, ...updates } : comp
    );
    setComponents(updatedComponents);
    console.log("Actualizando contenido del componente:", componentId, updates);
  };

  const handleSave = () => {
    console.log("Guardando cambios del contenido...", components);
    alert("Contenido guardado exitosamente");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-400 mx-auto mb-4"></div>
          <p className="text-gray-500">Cargando contenido...</p>
        </div>
      </div>
    );
  }

  if (!organization || !page) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Página no encontrada
          </h2>
          <p className="text-gray-600 mb-6">
            La página que buscas no existe o no tienes acceso a ella.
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
                onClick={() => navigate(`/organizations/${orgId}/templates`)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-medium text-gray-900">
                  {page.name}
                </h1>
                <p className="text-sm text-gray-500">{organization.name}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  previewMode
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Eye className="h-4 w-4 mr-2 inline" />
                {previewMode ? "Editar" : "Vista previa"}
              </button>

              <button
                onClick={handleSave}
                className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Save className="h-4 w-4 mr-2 inline" />
                Guardar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {previewMode ? (
          /* Vista previa minimalista */
          <div className="space-y-4">
            {components.map((component) => (
              <div
                key={component.id}
                className="bg-white rounded-lg border border-gray-200 p-6"
              >
                <ComponentPreview component={component} isPreview={true} />
              </div>
            ))}
          </div>
        ) : (
          /* Editor minimalista */
          <div className="space-y-4">
            {components.map((component, index) => (
              <div
                key={component.id}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-gray-300 transition-colors"
              >
                {/* Header del componente */}
                <div className="px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {component.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {component.type}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedComponent(component)}
                      className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <Edit3 className="h-4 w-4 mr-2 inline" />
                      Editar
                    </button>
                  </div>
                </div>

                {/* Contenido del componente */}
                <div className="p-6">
                  <ComponentPreview component={component} isPreview={true} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal minimalista */}
        {selectedComponent && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">
                    Editar: {selectedComponent.name}
                  </h3>
                  <button
                    onClick={() => setSelectedComponent(null)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6 max-h-[calc(90vh-80px)] overflow-y-auto">
                <ComponentPropertyEditor
                  component={selectedComponent}
                  onUpdate={(updates) => {
                    handleComponentUpdate(selectedComponent.id, updates);
                    setSelectedComponent({ ...selectedComponent, ...updates });
                  }}
                  onClose={() => setSelectedComponent(null)}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
