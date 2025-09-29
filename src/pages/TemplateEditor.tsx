import { useState } from "react";
import AvailableComponents from "../components/AvailableComponents";
import { useTemplateComponents } from "../hooks/useTemplateComponents";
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
import CustomDragOverlay from "../components/CustomDragOverlay";
import SectionDropZone from "../components/SectionDropZone";
import {
  ArrowLeft,
  Eye,
  Loader2,
  Plus,
  Save,
  Menu,
  X,
  Layers,
  Edit3,
  Check,
} from "lucide-react";
import { Link } from "react-router-dom";
import ComponentPropertyEditor from "../components/ComponentPropertyEditor";

export default function TemplateEditor() {
  const {
    template,
    isLoading,
    error,
    addComponent,
    removeComponent,
    updateComponent,
    addSection,
    saveTemplate,
    reorderComponents,
    moveComponentBetweenSections,
    availableComponents,
    isLoadingSaveTemplate,
    updateTemplateName,
  } = useTemplateComponents();

  const [selectedComponent, setSelectedComponent] = useState<string | null>(
    null
  );
  const [showAddSection, setShowAddSection] = useState(false);
  const [newSectionName, setNewSectionName] = useState("");
  const [newSectionType, setNewSectionType] = useState("content");
  const [editingComponent, setEditingComponent] = useState<any>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeComponent, setActiveComponent] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isEditingName, setIsEditingName] = useState(false);
  const [templateName, setTemplateName] = useState(template?.name || "");

  const handleAddComponent = (sectionId: string, componentType: string) => {
    addComponent(sectionId, componentType);
    setSelectedSection(sectionId);
  };

  const handleNameEdit = () => {
    setIsEditingName(true);
    setTemplateName(template?.name || "");
  };

  const handleNameSave = () => {
    if (templateName.trim() && template) {
      updateTemplateName(templateName.trim());
      setIsEditingName(false);
    }
  };

  const handleNameCancel = () => {
    setTemplateName(template?.name || "");
    setIsEditingName(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleNameSave();
    } else if (e.key === "Escape") {
      handleNameCancel();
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
      const component = template.template.sections
        .flatMap((section) => section.components)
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
        setSelectedSection(sectionId);
      }
      return;
    }

    if (activeId !== overId) {
      const activeSection = template?.template.sections.find((section) =>
        section.components.some((comp) => comp.id === activeId)
      );
      const overSection = template?.template.sections.find((section) =>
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
        }
      }
    }
  };

  const handleRemoveComponent = (componentId: string) => {
    removeComponent(componentId);
    if (selectedComponent === componentId) {
      setSelectedComponent(null);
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

  const handleAddSection = () => {
    if (newSectionName.trim()) {
      addSection(newSectionName, newSectionType);
      setNewSectionName("");
      setShowAddSection(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400 mx-auto mb-4" />
          <div className="text-gray-600">Cargando...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg font-medium">
            {error.message}
          </div>
        </div>
      </div>
    );
  }

  if (!template) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-600 text-lg font-medium">
            Plantilla no encontrada
          </div>
        </div>
      </div>
    );
  }

  const layoutComponents = availableComponents?.filter(
    (component) => component.category === "layout"
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-gray-50">
        {/* Header minimalista */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link
                  to="/templates"
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Link>
                <div className="flex items-center space-x-3">
                  {isEditingName ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={templateName}
                        onChange={(e) => setTemplateName(e.target.value)}
                        onKeyDown={handleKeyPress}
                        className="text-xl font-semibold text-gray-900 bg-transparent border-b-2 border-gray-300 focus:border-gray-900 focus:outline-none px-1 py-1"
                        autoFocus
                      />
                      <button
                        onClick={handleNameSave}
                        className="p-1 text-green-600 hover:text-green-700 transition-colors"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={handleNameCancel}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <h1 className="text-xl font-semibold text-gray-900">
                        {template.name}
                      </h1>
                      <button
                        onClick={handleNameEdit}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-500">Editor</p>
              </div>

              <div className="flex items-center space-x-3">
                <button className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors">
                  <Eye className="h-4 w-4 mr-2" />
                  Vista previa
                </button>
                <button
                  onClick={() => saveTemplate(template)}
                  className="flex items-center px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  {isLoadingSaveTemplate ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex">
          {/* Sidebar minimalista */}
          <div
            className={`${
              sidebarOpen ? "w-72" : "w-0"
            } transition-all duration-300 bg-white border-r border-gray-200 overflow-hidden`}
          >
            <div className="h-full flex flex-col">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="font-medium text-gray-900">Componentes</h2>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <AvailableComponents
                  availableComponents={availableComponents || []}
                  onAddComponent={handleAddComponent}
                  selectedSection={selectedSection || undefined}
                />
              </div>
            </div>
          </div>

          {/* Área principal */}
          <div className="flex-1 flex flex-col">
            {/* Barra de herramientas */}
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {!sidebarOpen && (
                    <button
                      onClick={() => setSidebarOpen(true)}
                      className="p-2 text-gray-400 hover:text-gray-600"
                    >
                      <Menu className="h-5 w-5" />
                    </button>
                  )}
                  <span className="text-sm text-gray-600">
                    {template.template?.sections?.length || 0} secciones
                  </span>
                </div>

                <button
                  onClick={() => setShowAddSection(!showAddSection)}
                  className="flex items-center px-3 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva sección
                </button>
              </div>

              {showAddSection && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nombre
                      </label>
                      <input
                        type="text"
                        value={newSectionName}
                        onChange={(e) => setNewSectionName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                        placeholder="Nombre de la sección"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tipo
                      </label>
                      <select
                        value={newSectionType}
                        onChange={(e) => setNewSectionType(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      >
                        {layoutComponents?.map((component) => (
                          <option value={component.type}>
                            {component.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleAddSection}
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      Crear
                    </button>
                    <button
                      onClick={() => setShowAddSection(false)}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Contenido */}
            <div className="flex-1 overflow-y-auto p-6">
              {template.template &&
              template.template.sections &&
              template.template.sections.length > 0 ? (
                <div className="space-y-6">
                  {template.template.sections.map((section) => (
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
                  ))}
                </div>
              ) : (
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
      </div>
    </DndContext>
  );
}
