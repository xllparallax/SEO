import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Edit3, Trash2, Move } from "lucide-react";
import ComponentPreview from "./ComponentPreview";
import type { TemplateComponent } from "../types";

interface SortableComponentProps {
  component: TemplateComponent;
  isSelected?: boolean;
  onEdit: (component: TemplateComponent) => void;
  onRemove: (componentId: string) => void;
  onClick: (componentId: string) => void;
}

export default function SortableComponent({
  component,
  isSelected = false,
  onEdit,
  onRemove,
  onClick,
}: SortableComponentProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: component.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group ${isDragging ? "opacity-50" : ""}`}
    >
      <div
        className={`border rounded-lg transition-all ${
          isSelected
            ? "border-blue-500 bg-blue-50"
            : "border-gray-200 bg-white hover:border-gray-300"
        }`}
      >
        {/* Header del componente */}
        <div className="flex items-center justify-between p-3 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <button
              {...attributes}
              {...listeners}
              className="p-1 text-gray-400 hover:text-gray-600 cursor-move"
            >
              <GripVertical className="h-4 w-4" />
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-lg">{component.icon}</span>
              <div>
                <div className="text-sm font-medium text-gray-900">
                  {component.name}
                </div>
                <div className="text-xs text-gray-500">
                  {component.component_type === "section"
                    ? "Sección"
                    : "Componente"}{" "}
                  • {component.category}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => onEdit(component)}
              className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
              title="Editar componente"
            >
              <Edit3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => onRemove(component.id)}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors"
              title="Eliminar componente"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Preview del componente */}
        <div onClick={() => onClick(component.id)} className="cursor-pointer">
          <ComponentPreview
            component={component}
            isSelected={isSelected}
            onClick={() => onClick(component.id)}
          />
        </div>
      </div>
    </div>
  );
}
