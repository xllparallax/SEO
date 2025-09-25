import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Save, Eye, Plus } from "lucide-react";
import { useTemplateComponents } from "../hooks/useTemplateComponents";
import { useState } from "react";
import ComponentPropertyEditor from "../components/ComponentPropertyEditor";
import AvailableComponents from "../components/AvailableComponents";
import SectionDropZone from "../components/SectionDropZone";
import CustomDragOverlay from "../components/DragOverlay";
import {
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

export default function ComponentEditor() {
  const { orgId, templateId } = useParams();
  const {
    template,
    loading,
    error,
    addComponent,
    removeComponent,
    updateComponent,
    addSection,
    saveTemplate,
    reorderComponents,
    moveComponentBetweenSections,
  } = useTemplateComponents(templateId || "");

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

  // Configuración de sensores según la documentación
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

    // Si es un componente existente, guardar referencia
    if (!active.id.toString().startsWith("draggable-") && template) {
      const component = template.sections
        .flatMap((section) => section.components)
        .find((comp) => comp.id === active.id);
      setActiveComponent(component);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    // Feedback visual durante el drag
    const { active, over } = event;
    if (over && over.data.current?.type === "section") {
      // Aquí puedes agregar lógica para mostrar feedback visual
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    setActiveComponent(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Si es un componente draggable desde la barra lateral
    if (activeId.startsWith("draggable-")) {
      const componentType = active.data.current?.componentType;
      if (componentType && over.data.current?.type === "section") {
        const sectionId = over.data.current.sectionId;
        addComponent(sectionId, componentType);
      }
      return;
    }

    // Si es reordenamiento de componentes
    if (activeId !== overId) {
      // Encontrar las secciones que contienen los componentes
      const activeSection = template?.sections.find((section) =>
        section.components.some((comp) => comp.id === activeId)
      );
      const overSection = template?.sections.find((section) =>
        section.components.some((comp) => comp.id === overId)
      );

      if (activeSection && overSection) {
        // Si están en la misma sección, reordenar
        if (activeSection.id === overSection.id) {
          const oldIndex = activeSection.components.findIndex(
            (comp) => comp.id === activeId
          );
          const newIndex = activeSection.components.findIndex(
            (comp) => comp.id === overId
          );

          // Crear nuevo array con el componente movido
          const newComponents = arrayMove(
            activeSection.components,
            oldIndex,
            newIndex
          );

          // Actualizar el orden usando la función del hook
          const componentIds = newComponents.map((comp) => comp.id);
          reorderComponents(activeSection.id, componentIds);
        } else {
          // Si están en secciones diferentes, mover el componente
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

  const handleAddComponent = (sectionId: string, componentType: string) => {
    addComponent(sectionId, componentType);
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

  const handleSave = async () => {
    await saveTemplate();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Cargando plantilla...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-600">Error: {error}</div>
      </div>
    );
  }

  if (!template) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Plantilla no encontrada</div>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              to={`/organization/${orgId}/pages`}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Editor de Componentes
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
              onClick={handleSave}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Guardar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Panel de componentes disponibles */}
          <div className="lg:col-span-1">
            <AvailableComponents
              onAddComponent={handleAddComponent}
              selectedSection={selectedSection || undefined}
            />
          </div>

          {/* Editor principal */}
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

              {/* Formulario para nueva sección */}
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
                {template.sections.map((section) => (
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
            </div>
          </div>
        </div>

        {/* Drag Overlay */}
        <CustomDragOverlay
          activeId={activeId}
          activeComponent={activeComponent}
        />

        {/* Modal de edición de componente */}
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
