import { useState, useEffect } from "react";
import {
  useSearchParams,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

import {
  ArrowLeft,
  Eye,
  Loader2,
  Plus,
  Save,
  AlertTriangle,
  Layers,
} from "lucide-react";
import CustomDragOverlay from "../components/CustomDragOverlay";
import ComponentPropertyEditor from "../components/ComponentPropertyEditor";
import SectionDropZone from "../components/SectionDropZone";
import { useTemplateEditor } from "../hooks/useTemplateEditor";
import AvailableComponents from "../components/AvailableComponents";

export default function Template() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const id = searchParams.get("id");

  const {
    template,
    isLoading,
    error,
    availableComponents,
    selectedSection,
    setSelectedSection,
    addComponent,
    removeComponent,
    updateComponent,
    addSection,
    saveTemplate,
    reorderComponents,
    moveComponentBetweenSections,
    isSaving,
  } = useTemplateEditor(id as string);

  const [selectedComponent, setSelectedComponent] = useState<string | null>(
    null
  );
  const [showAddSection, setShowAddSection] = useState(false);
  const [newSectionName, setNewSectionName] = useState("");
  const [newSectionType, setNewSectionType] = useState("content");
  const [editingComponent, setEditingComponent] = useState<any>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeComponent, setActiveComponent] = useState<any>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showUnsavedChangesModal, setShowUnsavedChangesModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(
    null
  );

  // Detectar cambios no guardados
  useEffect(() => {
    if (template) {
      // Aquí podrías implementar una lógica más sofisticada para detectar cambios
      // Por ahora, asumimos que hay cambios si se han hecho modificaciones
      const hasChanges = hasUnsavedChanges;
      setHasUnsavedChanges(hasChanges);
    }
  }, [template, hasUnsavedChanges]);

  // Interceptar navegación cuando hay cambios no guardados
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    const handlePopState = (e: PopStateEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        setShowUnsavedChangesModal(true);
        setPendingNavigation(location.pathname);
        // Mantener el estado actual
        window.history.pushState(null, "", location.pathname);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [hasUnsavedChanges, location.pathname]);

  const handleAddComponent = (sectionId: string, componentType: string) => {
    addComponent(sectionId, componentType);
    setHasUnsavedChanges(true);
  };

  const handleRemoveComponent = (componentId: string) => {
    removeComponent(componentId);
    setHasUnsavedChanges(true);
    if (selectedComponent === componentId) {
      setSelectedComponent(null);
    }
  };

  const handleAddSection = () => {
    if (newSectionName.trim()) {
      addSection(newSectionName, newSectionType);
      setNewSectionName("");
      setShowAddSection(false);
      setHasUnsavedChanges(true);
    }
  };

  const handleSaveTemplate = async () => {
    try {
      await saveTemplate(template);
      setHasUnsavedChanges(false);
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  const handleNavigation = (url: string) => {
    if (hasUnsavedChanges) {
      setShowUnsavedChangesModal(true);
      setPendingNavigation(url);
    } else {
      navigate(url);
    }
  };

  const handleConfirmNavigation = () => {
    if (pendingNavigation) {
      navigate(pendingNavigation);
    }
    setShowUnsavedChangesModal(false);
    setPendingNavigation(null);
  };

  const handleCancelNavigation = () => {
    setShowUnsavedChangesModal(false);
    setPendingNavigation(null);
  };

  const handleSaveAndNavigate = async () => {
    try {
      await handleSaveTemplate();
      if (pendingNavigation) {
        navigate(pendingNavigation);
      }
      setShowUnsavedChangesModal(false);
      setPendingNavigation(null);
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveId(active.id as string);

    if (!active.id.toString().startsWith("draggable-") && template) {
      const component = template.template?.sections
        ?.flatMap((section) => section.components)
        .find((comp) => comp.id === active.id);
      setActiveComponent(component);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    setActiveComponent(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId.startsWith("draggable-")) {
      const componentType = active.data.current?.componentType;
      if (componentType && over.data.current?.type === "section") {
        const sectionId = over.data.current.sectionId;
        addComponent(sectionId, componentType);
        setHasUnsavedChanges(true);
      }
      return;
    }

    if (activeId !== overId) {
      const activeSection = template?.template.find((section) =>
        section.components.some((comp) => comp.id === activeId)
      );
      const overSection = template?.template.find((section) =>
        section.components.some((comp) => comp.id === overId)
      );

      if (activeSection && overSection) {
        if (activeSection.id === overSection.id) {
          const oldIndex = activeSection.components.findIndex(
            (comp) => comp.id === activeId
          );
          const newIndex = activeSection.components.findIndex(
            (comp) => comp.id === overId
          );

          const newComponents = arrayMove(
            activeSection.components,
            oldIndex,
            newIndex
          );

          const componentIds = newComponents.map((comp) => comp.id);
          reorderComponents(activeSection.id, componentIds);
          setHasUnsavedChanges(true);
        } else {
          const newIndex = overSection.components.findIndex(
            (comp) => comp.id === overId
          );
          moveComponentBetweenSections(
            activeId,
            activeSection.id,
            overSection.id,
            newIndex
          );
          setHasUnsavedChanges(true);
        }
      }
    }
  };

  const handleComponentClick = (componentId: string) => {
    setSelectedComponent(
      selectedComponent === componentId ? null : componentId
    );
  };

  const handleEditComponent = (component: any) => {
    setEditingComponent(component);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Cargando plantilla...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-red-600 mb-4">❌</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Error al cargar la plantilla
          </h2>
          <p className="text-gray-600 mb-4">{error.message}</p>
          <Link
            to="/templates"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a plantillas
          </Link>
        </div>
      </div>
    );
  }

  if (!template) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-gray-400 mb-4">📄</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Plantilla no encontrada
          </h2>
          <p className="text-gray-600 mb-4">
            La plantilla que buscas no existe o ha sido eliminada.
          </p>
          <Link
            to="/templates"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a plantillas
          </Link>
        </div>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() =>
                handleNavigation(
                  `/templates?organizationId=${template.organizationId}`
                )
              }
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Editor de Plantilla
              </h1>
              <p className="text-gray-600">
                {template.name} - Personaliza los componentes de la plantilla
              </p>
            </div>
          </div>

          <div className="flex space-x-2">
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Eye className="h-4 w-4 mr-2" />
              Vista previa
            </button>
            <button
              onClick={handleSaveTemplate}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                "Guardar"
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <AvailableComponents
              availableComponents={availableComponents || []}
              onAddComponent={handleAddComponent}
              selectedSection={selectedSection || undefined}
            />
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">
                  Estructura de la Plantilla
                </h3>
                <button
                  onClick={() => setShowAddSection(!showAddSection)}
                  className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Nueva Sección
                </button>
              </div>

              {showAddSection && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nombre de la Sección
                      </label>
                      <input
                        type="text"
                        value={newSectionName}
                        onChange={(e) => setNewSectionName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Ej: Sección Footer"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tipo
                      </label>
                      <select
                        value={newSectionType}
                        onChange={(e) => setNewSectionType(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="content">Contenido</option>
                        <option value="hero">Hero</option>
                        <option value="footer">Footer</option>
                        <option value="sidebar">Sidebar</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleAddSection}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                    >
                      Crear Sección
                    </button>
                    <button
                      onClick={() => setShowAddSection(false)}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {template.template?.sections?.map((section) => (
                  <SectionDropZone
                    key={section.id}
                    section={section}
                    isSelected={selectedSection === section.id}
                    onSectionSelect={setSelectedSection}
                    onComponentClick={handleComponentClick}
                    onComponentEdit={handleEditComponent}
                    onComponentRemove={handleRemoveComponent}
                    selectedComponent={selectedComponent}
                  />
                )) || (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Layers className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No hay secciones
                    </h3>
                    <p className="text-gray-500 mb-6">
                      Crea tu primera sección para comenzar
                    </p>
                    <button
                      onClick={() => setShowAddSection(true)}
                      className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      Crear primera sección
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <CustomDragOverlay
          availableComponents={availableComponents || []}
          activeId={activeId}
          activeComponent={activeComponent}
        />

        {editingComponent && (
          <ComponentPropertyEditor
            component={editingComponent}
            onUpdate={updateComponent}
            onClose={() => setEditingComponent(null)}
          />
        )}

        {/* Modal de confirmación para cambios no guardados */}
        {showUnsavedChangesModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-lg w-full mx-4">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-6 w-6 text-orange-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Cambios sin guardar
                </h3>
              </div>
              <p className="text-gray-600 mb-6">
                Tienes cambios sin guardar. ¿Qué deseas hacer?
              </p>
              <div className="flex flex-col space-y-3">
                <button
                  onClick={handleSaveAndNavigate}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                >
                  Guardar y salir
                </button>
                <button
                  onClick={handleConfirmNavigation}
                  className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors"
                >
                  Salir sin guardar
                </button>
                <button
                  onClick={handleCancelNavigation}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DndContext>
  );
}
