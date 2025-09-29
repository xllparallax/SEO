import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { TemplateSection, TemplateComponent } from "../types";
import SortableComponent from "./SortableComponent";
import { Plus, Trash2, Settings } from "lucide-react";

interface SectionDropZoneProps {
  section: TemplateSection;
  isSelected: boolean;
  onSectionSelect: (sectionId: string) => void;
  onComponentClick: (componentId: string) => void;
  onComponentEdit: (component: TemplateComponent) => void;
  onComponentRemove: (componentId: string) => void;
  selectedComponent?: string | null;
}

export default function SectionDropZone({
  section,
  isSelected,
  onSectionSelect,
  onComponentClick,
  onComponentEdit,
  onComponentRemove,
  selectedComponent,
}: SectionDropZoneProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: `section-${section.id}`,
    data: {
      type: "section",
      sectionId: section.id,
    },
  });

  const componentIds = section.components.map((comp) => comp.id);

  return (
    <div
      ref={setNodeRef}
      className={`border rounded-lg p-4 transition-all ${
        isSelected
          ? "border-blue-500 bg-blue-50"
          : isOver
          ? "border-green-500 bg-green-50"
          : "border-gray-200 bg-white"
      }`}
    >
      {/* Header de la sección */}
      <div
        className="cursor-pointer mb-4"
        onClick={() => onSectionSelect(section.id)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-sm font-medium text-gray-600">
                {section.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="font-medium text-gray-900">{section.name}</h3>
              <p className="text-sm text-gray-500">
                {section.components.length} componente
                {section.components.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-1 text-gray-400 hover:text-gray-600">
              <Settings className="h-4 w-4" />
            </button>
            <button className="p-1 text-gray-400 hover:text-red-600">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Área de drop para componentes */}
      <SortableContext
        items={componentIds}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-3">
          {section.components.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
              <div className="text-gray-500 text-sm mb-2">
                Arrastra componentes aquí
              </div>
              <div className="text-xs text-gray-400">
                O selecciona componentes del panel lateral
              </div>
            </div>
          ) : (
            section.components
              .sort((a, b) => a.order - b.order)
              .map((component) => (
                <SortableComponent
                  key={component.id}
                  component={component}
                  isSelected={selectedComponent === component.id}
                  onClick={() => onComponentClick(component.id)}
                  onEdit={() => onComponentEdit(component)}
                  onRemove={() => onComponentRemove(component.id)}
                />
              ))
          )}
        </div>
      </SortableContext>

      {/* Indicador visual cuando se está arrastrando sobre la sección */}
      {isOver && (
        <div className="absolute inset-0 bg-green-100 bg-opacity-50 rounded-lg pointer-events-none" />
      )}
    </div>
  );
}
