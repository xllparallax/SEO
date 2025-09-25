import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type {
  TemplateSection,
  TemplateComponent,
} from "../hooks/useTemplateComponents";
import SortableComponent from "./SortableComponent";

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
          : "border-gray-200"
      }`}
    >
      <div
        className="cursor-pointer mb-4"
        onClick={() => onSectionSelect(section.id)}
      >
        <h4 className="font-medium text-gray-900">
          {section.name}
          {isSelected && (
            <span className="ml-2 text-xs text-blue-600">✓ Seleccionada</span>
          )}
        </h4>
        <p className="text-sm text-gray-600">{section.description}</p>
        {isOver && (
          <div className="mt-2 p-2 bg-green-100 border border-green-300 rounded text-sm text-green-700">
            📦 Suelta aquí para agregar el componente
          </div>
        )}
      </div>

      <SortableContext
        items={componentIds}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4">
          {section.components.map((component) => (
            <SortableComponent
              key={component.id}
              component={component}
              isSelected={selectedComponent === component.id}
              onEdit={onComponentEdit}
              onRemove={onComponentRemove}
              onClick={onComponentClick}
            />
          ))}

          {section.components.length === 0 && (
            <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
              <p className="text-sm mb-2">No hay componentes en esta sección</p>
              <p className="text-xs">
                Arrastra un componente desde la barra lateral o selecciona esta
                sección
              </p>
              <button
                onClick={() => onSectionSelect(section.id)}
                className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Seleccionar Sección
              </button>
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
}
